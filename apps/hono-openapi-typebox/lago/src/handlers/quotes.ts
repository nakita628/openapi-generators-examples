import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  QuotesPaginatedSchema,
  QuoteSchema,
  QuoteVersionsPaginatedSchema,
  UnauthorizedResponse,
  ForbiddenResponse,
  UnprocessableEntityResponse,
  NotFoundResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const quotesHandler = new Hono()
  .get(
    '/quotes',
    describeRoute({
      tags: ['quotes'],
      summary: 'List all quotes',
      description:
        'This endpoint is used to list all existing quotes.\nQuotes are ordered by creation date, from the most recent to the oldest.\nThis is a premium feature.',
      operationId: 'findAllQuotes',
      responses: {
        '200': {
          description: 'Quotes',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(QuotesPaginatedSchema)) },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'status[]': Type.Optional(
            Type.Array(
              Type.Union([Type.Literal('draft'), Type.Literal('approved'), Type.Literal('voided')]),
            ),
          ),
          'order_type[]': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('subscription_creation'),
                Type.Literal('subscription_amendment'),
                Type.Literal('one_off'),
              ]),
            ),
          ),
          'number[]': Type.Optional(
            Type.Array(Type.String({ pattern: '^QT-\\d{4}-\\d{4,}$' }), {
              examples: [['QT-2026-0001', 'QT-2026-0002']],
            }),
          ),
          'owner_id[]': Type.Optional(
            Type.Array(Type.String({ format: 'uuid' }), {
              examples: [['1a901a90-1a90-1a90-1a90-1a901a901a90']],
            }),
          ),
          'external_customer_id[]': Type.Optional(
            Type.Array(Type.String(), { examples: [['external_id_1234']] }),
          ),
          from_date: Type.Optional(Type.String({ format: 'date', examples: ['2026-01-01'] })),
          to_date: Type.Optional(Type.String({ format: 'date', examples: ['2026-12-31'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/quotes/:lago_id',
    describeRoute({
      tags: ['quotes'],
      summary: 'Retrieve a quote',
      description:
        'This endpoint retrieves a specific quote, along with its owners and its current version.\nThis is a premium feature.',
      operationId: 'findQuote',
      responses: {
        '200': {
          description: 'Quote',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(QuoteSchema)) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          lago_id: Type.String({
            format: 'uuid',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/quotes/:lago_id/versions',
    describeRoute({
      tags: ['quotes'],
      summary: 'List all versions of a quote',
      description:
        'This endpoint is used to list all the versions of a specific quote, from the most recent to the oldest.\nThe `content` and `billing_items` of each version are omitted; retrieve a version to get them.\nThis is a premium feature.',
      operationId: 'findAllQuoteVersions',
      responses: {
        '200': {
          description: 'Quote versions',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(QuoteVersionsPaginatedSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          lago_id: Type.String({
            format: 'uuid',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

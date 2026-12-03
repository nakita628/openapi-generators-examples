import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { LinkCreateRequestSchema, LinkResponseSchema, PageLinkResponseSchema } from '../components'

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

export const v1Handler = new Hono()
  .get(
    '/v1/payment-links',
    describeRoute({
      operationId: 'getPaymentLinks',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PageLinkResponseSchema)) },
          },
          description: 'default response',
        },
      },
      security: [{ getMultipleAuth: [] }],
      summary: 'List all payment links.',
      tags: ['Link Management'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          merchantId: Type.String({ pattern: '[0-9]+' }),
          accountId: Type.String({ pattern: '[0-9]+' }),
          portalId: Type.String({ pattern: '[0-9]+' }),
          mode: Type.String({ pattern: 'live|test' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/payment-links',
    describeRoute({
      operationId: 'createPaymentLink',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LinkResponseSchema)) },
          },
          description: 'default response',
        },
      },
      security: [{ createAuth: [] }],
      summary: 'Create a payment link.',
      tags: ['Link Management'],
    }),
    validator('json', toStandardSchemaV1(LinkCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payment-links/:linkId',
    describeRoute({
      operationId: 'getPaymentLink',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LinkResponseSchema)) },
          },
          description: 'default response',
        },
      },
      security: [{ getSingleAuth: [] }],
      summary: 'Get payment link by id.',
      tags: ['Link Management'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          linkId: Type.String({ pattern: '[0N1RWU4X6F8Z9ALBQC3EG5HJKM2PS7TVDY]{32}' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/payment-links/:linkId',
    describeRoute({
      operationId: 'updatePaymentLink',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LinkResponseSchema)) },
          },
          description: 'default response',
        },
      },
      security: [{ createAuth: [] }],
      summary: 'Update a payment link.',
      tags: ['Link Management'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          linkId: Type.String({ pattern: '[0N1RWU4X6F8Z9ALBQC3EG5HJKM2PS7TVDY]{32}' }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(LinkCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )

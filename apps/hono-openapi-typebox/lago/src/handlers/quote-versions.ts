import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  QuoteVersionSchema,
  QuoteVersionApproveInputSchema,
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

export const quoteVersionsHandler = new Hono()
  .get(
    '/quote_versions/:lago_id',
    describeRoute({
      tags: ['quotes'],
      summary: 'Retrieve a quote version',
      description:
        'This endpoint retrieves a specific quote version, along with its document `content` and its `billing_items`.\nThis is a premium feature.',
      operationId: 'findQuoteVersion',
      responses: {
        '200': {
          description: 'Quote version',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(QuoteVersionSchema)) },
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quote_versions/:lago_id/approve',
    describeRoute({
      tags: ['quotes'],
      summary: 'Approve a quote version',
      description:
        "This endpoint approves a quote version and generates the order form to send to the customer for signature.\nOnly a `draft` version can be approved, and its `billing_items` must be complete: approval validates them against the catalog and against the customer, and returns a `422` when the deal cannot be executed as quoted.\nThe `expires_at` of the generated order form is bounded by the deal's own term, so a signing window reaching beyond the day the deal stops being executable is rejected.\nA concurrent write on the same quote is reported as a `422` rather than retried, so a duplicated call can fail while the first one is still in flight.\nThis is a premium feature.",
      operationId: 'approveQuoteVersion',
      responses: {
        '200': {
          description: 'Quote version approved',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(QuoteVersionSchema)) },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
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
    validator('json', toStandardSchemaV1(QuoteVersionApproveInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quote_versions/:lago_id/void',
    describeRoute({
      tags: ['quotes'],
      summary: 'Void a quote version',
      description:
        'This endpoint voids a quote version, which makes it definitive: a voided version can neither be edited nor approved again.\nOnly a `draft` version can be voided through this endpoint, and the resulting `void_reason` is `manual`. An `approved` version is voided by Lago itself, through the order form generated from it.\nA concurrent write on the same quote is reported as a `422` rather than retried, so a duplicated call can fail while the first one is still in flight.\nThis is a premium feature.',
      operationId: 'voidQuoteVersion',
      responses: {
        '200': {
          description: 'Quote version voided',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(QuoteVersionSchema)) },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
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
  .post(
    '/quote_versions/:lago_id/clone',
    describeRoute({
      tags: ['quotes'],
      summary: 'Clone a quote version',
      description:
        'This endpoint copies a quote version into a new `draft` version of the same quote, so that the deal can be renegotiated.\nAny version of the quote can be cloned, but a quote can only carry one active version: the draft the quote currently holds, if any, is voided with the `superseded` reason. Cloning is therefore rejected with a `422` once a version of the quote has been approved.\nA concurrent write on the same quote is reported as a `422` rather than retried, so a duplicated call can fail while the first one is still in flight.\nThis is a premium feature.',
      operationId: 'cloneQuoteVersion',
      responses: {
        '200': {
          description: 'Quote version cloned',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(QuoteVersionSchema)) },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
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

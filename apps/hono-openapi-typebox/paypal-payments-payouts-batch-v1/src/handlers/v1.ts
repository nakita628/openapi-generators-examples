import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CreatePayoutRequestSchema,
  ErrorSchema,
  PayoutSchema,
  PayoutBatchSchema,
  PayoutItemSchema,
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

export const v1Handler = new Hono()
  .post(
    '/v1/payments/payouts',
    describeRoute({
      summary: 'Create batch payout',
      description:
        'Creates a batch payout. In the JSON request body, pass a `sender_batch_header` and an `items` array. The `sender_batch_header` defines how to handle the payout. The `items` array defines the payout items.<br/>You can make payouts to one or more recipients.<blockquote><strong>Notes:</strong> <ul><li><p>PayPal does not process duplicate payouts. If you specify a <code>sender_batch_id</code> that was used in the last 30 days, the API rejects the request with an error message that shows the duplicate <code>sender_batch_id</code> and includes a HATEOAS link to the original payout with the same <code>sender_batch_id</code>.</p><p>If you receive an HTTP <code>5<i>nn</i></code> status code, you can safely retry the request with the same <code>sender_batch_id</code>.</p></li><li><p>The Payouts API does not support build notation (BN) codes. In a future Payouts release, you can optionally provide BN codes in the <code>PayPal-Partner-Attribution-Id</code> request header.</p><p>For information about the <code>PayPal-Partner-Attribution-Id</code> header, see <a href="/api/rest/requests/#http-request-headers">HTTP request headers</a>. To learn about or request a BN code, contact your partner manager or see <a href="https://www.paypal.com/us/webapps/mpp/partner-program">PayPal Partner Program</a>.</p></li></ul></blockquote>',
      operationId: 'payouts.post',
      responses: {
        '201': {
          description:
            'A successful request returns the HTTP <code>201 Created</code> status code and a JSON response body that shows the ID for the payout and payout details. To show payout status, use the <code>payout_batch_id</code> value that appears in the response. If the initial scan that checks for syntax errors, missing or duplicated keywords, and more succeeds, the <code>batch_status</code> is <code>PENDING</code>. The initial scan checks for syntax errors and missing or duplicated keywords. The API does not immediately validate some payout item values, such as the receiver phone numbers.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(PayoutSchema)) } },
        },
        '400': {
          description: 'Request is not well-formed, syntactically incorrect, or violates schema.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '403': {
          description: 'Authorization failed due to insufficient permissions.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '500': {
          description: 'An internal server error has occurred.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        default: {
          description: 'The error response.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
      security: [{ Oauth2: ['https://uri.paypal.com/payments/payouts'] }],
      tags: ['payouts'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'paypal-request-id': Type.Optional(
            Type.String({ pattern: '^.*$', minLength: 1, maxLength: 1000 }),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CreatePayoutRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payments/payouts/:id',
    describeRoute({
      summary: 'Show payout batch details',
      description:
        'Shows the latest status of a batch payout. Includes the transaction status and other data for individual payout items.',
      operationId: 'payouts.get',
      responses: {
        '200': {
          description:
            'A successful request returns the HTTP `200 OK` status code and a JSON response body that shows batch payout details.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PayoutBatchSchema)) },
          },
        },
        '404': {
          description: 'Resource Not Found.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '500': {
          description: 'An internal server error has occurred.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        default: {
          description: 'The error response.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
      security: [{ Oauth2: ['https://uri.paypal.com/payments/payouts'] }],
      tags: ['payouts'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ id: Type.String({ pattern: '^.*$', minLength: 1, maxLength: 1000 }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(Type.String({ pattern: '^.*$', minLength: 1, maxLength: 1000 })),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          total_required: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payments/payouts-item/:payout_item_id',
    describeRoute({
      summary: 'Show payout item details',
      description:
        'Shows details for a payout item, by ID. A <code>payout_item_id</code> helps you identify denied payments. If a payment is denied, you can use the <code>payout_item_id</code> to identify the payment even if it lacks a <code>transaction_id</code>.',
      operationId: 'payouts-item.get',
      responses: {
        '200': {
          description:
            'A successful request returns the HTTP <code>200 OK</code> status code and a JSON response body with a <code>payout_item_details</code> object, which contains data about a payout item including the transaction status.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PayoutItemSchema)) },
          },
        },
        '404': {
          description: 'Resource Not Found.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '500': {
          description: 'An internal server error has occurred.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        default: {
          description: 'The error response.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
      security: [{ Oauth2: ['https://uri.paypal.com/payments/payouts'] }],
      tags: ['payouts-item'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          payout_item_id: Type.String({ pattern: '^.*$', minLength: 1, maxLength: 32 }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/payments/payouts-item/:payout_item_id/cancel',
    describeRoute({
      summary: 'Cancel unclaimed payout item',
      description:
        'Cancels an unclaimed payout item, by ID. If no one claims the unclaimed item within 30 days, the API automatically returns the funds to the sender. Use this call to cancel the unclaimed item before the automatic 30-day refund. You can cancel payout items with a <code>transaction_status</code> of <code>UNCLAIMED</code>.',
      operationId: 'payouts-item.cancel',
      responses: {
        '200': {
          description:
            'A successful request returns the HTTP `200 OK` status code with a JSON response body that shows payout item details.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PayoutItemSchema)) },
          },
        },
        '400': {
          description: 'Request is not well-formed, syntactically incorrect, or violates schema.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '404': {
          description: 'Resource Not Found.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '500': {
          description: 'An internal server error has occurred.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        default: {
          description: 'The error response.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
      security: [{ Oauth2: ['https://uri.paypal.com/payments/payouts'] }],
      tags: ['payouts-item'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          payout_item_id: Type.String({ pattern: '^.*$', minLength: 1, maxLength: 32 }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ApiKeySchema,
  ApiSecretSchema,
  SearchErrorResponseSchema,
  SearchResponseSchema,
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

export const searchHandler = new Hono().get(
  '/search/:format',
  describeRoute({
    description:
      'Use Verify search to check the status of past or current verification requests:\n\n1. Send a Verify search request containing the `request_id`s of the verification requests you are interested in.\n2. Use the `status` of each verification request in the `checks` array of the response object to determine the outcome.\n\n*Note that this endpoint is available by `POST` request as well as `GET`.*',
    operationId: 'verifySearch',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              'internal-error': {
                summary: 'Internal Error',
                value: { error_text: 'Internal Error', status: '5' },
              },
              'invalid-creds': {
                summary: 'Invalid credentials',
                value: { error_text: 'Bad credentials', status: '4' },
              },
              'invalid-param': {
                summary: 'Invalid parameter',
                value: { error_text: 'Invalid value for param: request_id', status: '3' },
              },
              'missing-param': {
                summary: 'Missing a parameter',
                value: { error_text: 'Missing api_key', status: '2' },
              },
              'not-found': {
                summary:
                  'Request not found (this also occurs immediately after completion, wait 60 seconds and try again)',
                value: { error_text: 'No response found', status: '101' },
              },
              success: {
                summary: 'The request was found',
                value: {
                  account_id: 'abcdef01',
                  checks: [
                    {
                      code: '1111',
                      date_received: '2020-01-01 12:00:00',
                      ip_address: '',
                      status: 'INVALID',
                    },
                    {
                      code: '1234',
                      date_received: '2020-01-01 12:02:00',
                      ip_address: '',
                      status: 'VALID',
                    },
                  ],
                  currency: 'EUR',
                  date_finalized: '2020-01-01 12:00:00',
                  date_submitted: '2020-01-01 12:00:00',
                  estimated_price_messages_sent: '0.06660000',
                  events: [
                    { id: '0A00000012345678', type: 'sms' },
                    { id: '0A00000012345679', type: 'sms' },
                  ],
                  first_event_date: '2020-01-01 12:00:00',
                  last_event_date: '2020-01-01 12:00:00',
                  number: '447700900000',
                  price: '0.1000000',
                  request_id: 'abcdef0123456789abcdef0123456789',
                  sender_id: 'verify',
                  status: 'SUCCESS',
                },
              },
              throttled: {
                summary: 'Request limit exceeded',
                value: { error_text: 'Throttled', status: '1' },
              },
            },
            schema: resolver(
              toStandardSchemaV1(Type.Union([SearchResponseSchema, SearchErrorResponseSchema])),
            ),
          },
          'text/xml': {
            schema: resolver(
              toStandardSchemaV1(Type.Union([SearchResponseSchema, SearchErrorResponseSchema])),
            ),
          },
        },
        description: 'OK',
      },
    },
    summary: 'Verify Search',
  }),
  validator(
    'param',
    toStandardSchemaV1(
      Type.Object({ format: Type.Union([Type.Literal('json'), Type.Literal('xml')]) }),
    ),
  ),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        api_key: ApiKeySchema,
        api_secret: ApiSecretSchema,
        request_id: Type.String(),
        request_ids: Type.Optional(
          Type.Array(Type.String({ examples: ['abcdef0123456789abcdef0123456789'] }), {
            maxItems: 10,
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)

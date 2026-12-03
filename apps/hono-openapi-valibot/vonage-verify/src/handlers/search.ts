import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ApiKeySchema,
  ApiSecretSchema,
  SearchErrorResponseSchema,
  SearchResponseSchema,
} from '../components'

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
            schema: resolver(v.union([SearchResponseSchema, SearchErrorResponseSchema])),
          },
          'text/xml': {
            schema: resolver(v.union([SearchResponseSchema, SearchErrorResponseSchema])),
          },
        },
        description: 'OK',
      },
    },
    summary: 'Verify Search',
  }),
  validator('param', v.object({ format: v.picklist(['json', 'xml']) })),
  validator(
    'query',
    v.object({
      api_key: ApiKeySchema,
      api_secret: ApiSecretSchema,
      request_id: v.string(),
      request_ids: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(v.string(), v.metadata({ examples: ['abcdef0123456789abcdef0123456789'] })),
          ),
          v.maxLength(10),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

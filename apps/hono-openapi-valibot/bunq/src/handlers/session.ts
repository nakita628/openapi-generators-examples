import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { SessionDeleteSchema, GenericErrorResponse } from '../components'

export const sessionHandler = new Hono().delete(
  '/session/:itemId',
  describeRoute({
    tags: ['session'],
    summary: '',
    operationId: 'DELETE_Session',
    description: 'Deletes the current session.',
    responses: {
      '200': {
        description: 'Endpoint for operations over the current session.',
        content: { 'application/json': { schema: resolver(SessionDeleteSchema) } },
        headers: {
          'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
          'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
          'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
        },
      },
      '400': GenericErrorResponse,
    },
  }),
  validator(
    'param',
    v.object({
      itemId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  validator(
    'header',
    v.object({
      'cache-control': v.optional(v.string()),
      'user-agent': v.string(),
      'x-bunq-language': v.optional(v.string()),
      'x-bunq-region': v.optional(v.string()),
      'x-bunq-client-request-id': v.optional(v.string()),
      'x-bunq-geolocation': v.optional(v.string()),
      'x-bunq-client-authentication': v.string(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

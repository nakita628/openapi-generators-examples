import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { As2OutgoingMessageEntitySchema } from '../components'

export const as2OutgoingMessagesHandler = new Hono().get(
  '/as2_outgoing_messages',
  describeRoute({
    description: 'List As2 Outgoing Messages',
    operationId: 'GetAs2OutgoingMessages',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(v.array(As2OutgoingMessageEntitySchema)) },
        },
        description: 'A list of As2OutgoingMessages objects.',
        'x-ms-summary': 'A list of As2OutgoingMessages objects.',
      },
      '400': { description: 'Bad Request', 'x-ms-summary': 'Bad Request' },
      '401': { description: 'Unauthorized', 'x-ms-summary': 'Unauthorized' },
      '403': { description: 'Forbidden', 'x-ms-summary': 'Forbidden' },
      '404': { description: 'Not Found', 'x-ms-summary': 'Not Found' },
      '405': { description: 'Method Not Allowed', 'x-ms-summary': 'Method Not Allowed' },
      '409': { description: 'Conflict', 'x-ms-summary': 'Conflict' },
      '412': { description: 'Precondition Failed', 'x-ms-summary': 'Precondition Failed' },
      '422': { description: 'Unprocessable Entity', 'x-ms-summary': 'Unprocessable Entity' },
      '423': { description: 'Locked', 'x-ms-summary': 'Locked' },
      '429': { description: 'Too Many Requests', 'x-ms-summary': 'Too Many Requests' },
    },
    summary: 'List As2 Outgoing Messages',
    tags: ['as2_outgoing_messages'],
  }),
  validator(
    'query',
    v.partial(
      v.object({
        cursor: v.string(),
        per_page: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        sort_by: v.object({}),
        filter: v.object({}),
        filter_gt: v.object({}),
        filter_gteq: v.object({}),
        filter_like: v.object({}),
        filter_lt: v.object({}),
        filter_lteq: v.object({}),
        as2_partner_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)

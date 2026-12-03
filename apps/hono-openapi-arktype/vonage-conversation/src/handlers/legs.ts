import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ChannelTypeSchema,
  ConversationIdSchema,
  LegIdSchema,
  LegStateSchema,
  PageSizeSchema,
  RecordIndexSchema,
  TimestampLegEndTimeSchema,
  TimestampLegStartTimeSchema,
  SuccessEmptyJSONResponse,
} from '../components'

export const legsHandler = new Hono()
  .get(
    '/legs',
    describeRoute({
      operationId: 'listLegs',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  _embedded: type({
                    legs: type(
                      type({
                        '_embedded?': type({}),
                        '_links?': type({}),
                        'conversation_uuid?': ConversationIdSchema,
                        'from?': type({}),
                        'start_end?': TimestampLegEndTimeSchema,
                        'start_time?': TimestampLegStartTimeSchema,
                        'state?': LegStateSchema,
                        'to?': type({}),
                        'type?': ChannelTypeSchema,
                        uuid: LegIdSchema,
                        name: 'unknown',
                        href: 'unknown',
                      }),
                    ).array(),
                  }).describe(
                    'A list of conversation objects. See the [get details of a specific conversation](#retrieveConversation) response fields for a description of the nested objects',
                  ),
                  _links: type({ self: type({ 'href?': 'string' }) }),
                  count: type('number').describe(
                    'The total number of records returned by your request.',
                  ),
                  page_size: PageSizeSchema,
                  record_index: RecordIndexSchema,
                }).describe('List Legs Response Payload Object'),
              ),
            },
          },
          description: 'List Legs Successfully',
        },
      },
      summary: 'List legs',
      tags: ['leg'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/legs/:leg_id',
    describeRoute({
      operationId: 'deleteLeg',
      responses: { '200': SuccessEmptyJSONResponse },
      summary: 'Delete a leg',
      tags: ['leg'],
    }),
    validator('param', type({ leg_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )

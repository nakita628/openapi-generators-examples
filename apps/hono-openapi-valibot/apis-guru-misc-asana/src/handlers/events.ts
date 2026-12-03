import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  EventResponseSchema,
  BadRequestResponse,
  ForbiddenResponse,
  InternalServerErrorResponse,
  NotFoundResponse,
  UnauthorizedResponse,
} from '../components'

export const eventsHandler = new Hono().get(
  '/events',
  describeRoute({
    description:
      'Returns the full record for all events that have occurred since the sync\ntoken was created.\n\nA `GET` request to the endpoint `/[path_to_resource]/events` can be made in\nlieu of including the resource ID in the data for the request.\n\nAsana limits a single sync token to 100 events. If more than 100 events exist\nfor a given resource, `has_more: true` will be returned in the response, indicating\nthat there are more events to pull. \n\n*Note: The resource returned will be the resource that triggered the\nevent. This may be different from the one that the events were requested\nfor. For example, a subscription to a project will contain events for\ntasks contained within the project.*',
    operationId: 'getEvents',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              v.pipe(
                v.partial(
                  v.object({
                    data: v.array(EventResponseSchema),
                    has_more: v.pipe(
                      v.boolean(),
                      v.description('Indicates whether there are more events to pull.'),
                      v.metadata({ examples: [true] }),
                    ),
                    sync: v.pipe(
                      v.string(),
                      v.description(
                        'A sync token to be used with the next call to the /events endpoint.',
                      ),
                      v.metadata({ examples: ['de4774f6915eae04714ca93bb2f5ee81'] }),
                    ),
                  }),
                ),
                v.description(
                  'The full record for all events that have occurred since the sync token was created.',
                ),
              ),
            ),
          },
        },
        description: 'Successfully retrieved events.',
      },
      '400': BadRequestResponse,
      '401': UnauthorizedResponse,
      '403': ForbiddenResponse,
      '404': NotFoundResponse,
      '500': InternalServerErrorResponse,
    },
    summary: 'Get events on a resource',
    tags: ['Events'],
  }),
  validator(
    'query',
    v.object({
      resource: v.string(),
      sync: v.optional(v.string()),
      opt_pretty: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

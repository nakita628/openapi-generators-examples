import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              z
                .object({
                  data: z.array(EventResponseSchema).exactOptional(),
                  has_more: z
                    .boolean()
                    .meta({
                      description: 'Indicates whether there are more events to pull.',
                      examples: [true],
                    })
                    .exactOptional(),
                  sync: z
                    .string()
                    .meta({
                      description:
                        'A sync token to be used with the next call to the /events endpoint.',
                      examples: ['de4774f6915eae04714ca93bb2f5ee81'],
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'The full record for all events that have occurred since the sync token was created.',
                }),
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
    z.object({
      resource: z.string(),
      sync: z.string().exactOptional(),
      opt_pretty: z.stringbool().exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

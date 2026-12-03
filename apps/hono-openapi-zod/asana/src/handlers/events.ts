import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  EventResponseSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  ForbiddenResponse,
  NotFoundResponse,
  InternalServerErrorResponse,
} from '../components'

export const eventsHandler = new Hono().get(
  '/events',
  describeRoute({
    summary: 'Get events on a resource',
    description:
      'Returns the full record for all events that have occurred since the sync\ntoken was created.\n\nA `GET` request to the endpoint `/[path_to_resource]/events` can be made in\nlieu of including the resource ID in the data for the request.\n\nAsana limits a single sync token to 100 events. If more than 100 events exist\nfor a given resource, `has_more: true` will be returned in the response, indicating\nthat there are more events to pull.\n\n*Note: The resource returned will be the resource that triggered the\nevent. This may be different from the one that the events were requested\nfor. For example, a subscription to a project will contain events for\ntasks contained within the project.*',
    tags: ['Events'],
    operationId: 'getEvents',
    responses: {
      '200': {
        description: 'Successfully retrieved events.',
        content: {
          'application/json': {
            schema: resolver(
              z
                .object({
                  data: z.array(EventResponseSchema).exactOptional(),
                  sync: z
                    .string()
                    .meta({
                      description:
                        'A sync token to be used with the next call to the /events endpoint.',
                      examples: ['de4774f6915eae04714ca93bb2f5ee81'],
                    })
                    .exactOptional(),
                  has_more: z
                    .boolean()
                    .meta({
                      description: 'Indicates whether there are more events to pull.',
                      examples: [true],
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
      },
      '400': BadRequestResponse,
      '401': UnauthorizedResponse,
      '403': ForbiddenResponse,
      '404': NotFoundResponse,
      '412': {
        description: 'The request is missing or has an expired sync token.',
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                errors: z
                  .array(
                    z.object({
                      message: z
                        .string()
                        .meta({
                          description:
                            'Message providing more detail about the error that occurred, if available.',
                          examples: [
                            'Sync token invalid or too old. If you are attempting to keep resources in sync, you must fetch the full dataset for this query now and use the new sync token for the next sync.',
                          ],
                          readOnly: true,
                        })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                sync: z
                  .string()
                  .meta({
                    description:
                      'A sync token to be used with the next call to the /events endpoint.',
                    examples: ['de4774f6915eae04714ca93bb2f5ee81'],
                    readOnly: true,
                  })
                  .exactOptional(),
              }),
            ),
          },
        },
      },
      '500': InternalServerErrorResponse,
    },
    security: [{ personalAccessToken: [] }, { oauth2: [] }],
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
          z.array(
            z.enum([
              'action',
              'change',
              'change.action',
              'change.added_value',
              'change.field',
              'change.new_value',
              'change.removed_value',
              'created_at',
              'parent',
              'parent.name',
              'resource',
              'resource.name',
              'type',
              'user',
              'user.name',
            ]),
          ),
        )
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

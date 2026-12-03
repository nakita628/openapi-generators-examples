import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
              type({
                'data?': type(EventResponseSchema).array(),
                'sync?': type('string').describe(
                  'A sync token to be used with the next call to the /events endpoint.',
                ),
                'has_more?': type('boolean').describe(
                  'Indicates whether there are more events to pull.',
                ),
              }).describe(
                'The full record for all events that have occurred since the sync token was created.',
              ),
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
              type({
                'errors?': type(
                  type({
                    'message?': type('string').describe(
                      'Message providing more detail about the error that occurred, if available.',
                    ),
                  }),
                ).array(),
                'sync?': type('string').describe(
                  'A sync token to be used with the next call to the /events endpoint.',
                ),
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
    type({
      resource: 'string',
      'sync?': 'string',
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'action' | 'change' | 'change.action' | 'change.added_value' | 'change.field' | 'change.new_value' | 'change.removed_value' | 'created_at' | 'parent' | 'parent.name' | 'resource' | 'resource.name' | 'type' | 'user' | 'user.name'",
        ).array(),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

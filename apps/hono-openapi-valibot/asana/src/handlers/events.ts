import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.pipe(
                v.partial(
                  v.object({
                    data: v.array(EventResponseSchema),
                    sync: v.pipe(
                      v.string(),
                      v.description(
                        'A sync token to be used with the next call to the /events endpoint.',
                      ),
                      v.metadata({ examples: ['de4774f6915eae04714ca93bb2f5ee81'] }),
                    ),
                    has_more: v.pipe(
                      v.boolean(),
                      v.description('Indicates whether there are more events to pull.'),
                      v.metadata({ examples: [true] }),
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
              v.partial(
                v.object({
                  errors: v.array(
                    v.partial(
                      v.object({
                        message: v.pipe(
                          v.string(),
                          v.description(
                            'Message providing more detail about the error that occurred, if available.',
                          ),
                          v.metadata({
                            examples: [
                              'Sync token invalid or too old. If you are attempting to keep resources in sync, you must fetch the full dataset for this query now and use the new sync token for the next sync.',
                            ],
                            readOnly: true,
                          }),
                        ),
                      }),
                    ),
                  ),
                  sync: v.pipe(
                    v.string(),
                    v.description(
                      'A sync token to be used with the next call to the /events endpoint.',
                    ),
                    v.metadata({ examples: ['de4774f6915eae04714ca93bb2f5ee81'], readOnly: true }),
                  ),
                }),
              ),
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
          v.array(
            v.picklist([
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
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

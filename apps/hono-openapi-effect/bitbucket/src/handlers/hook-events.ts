import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { SubjectTypesSchema, PaginatedHookEventsSchema, ErrorSchema } from '../components'

export const hookEventsHandler = new Hono()
  .get(
    '/hook_events',
    describeRoute({
      operationId: 'list_hook_events',
      summary: 'Get a webhook resource',
      description:
        'Returns the webhook resource or subject types on which webhooks can be registered.\nEach resource/subject type contains an `events` link that returns the paginated list of specific events each individual subject type can emit.\nThis endpoint is publicly accessible and does not require authentication or scopes.',
      tags: ['Webhooks'],
      responses: {
        '200': {
          description:
            'A mapping of resource/subject types pointing to their individual event types.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SubjectTypesSchema)),
              examples: {
                response: {
                  value: {
                    repository: {
                      links: {
                        events: { href: 'https://api.bitbucket.org/2.0/hook_events/repository' },
                      },
                    },
                    workspace: {
                      links: {
                        events: { href: 'https://api.bitbucket.org/2.0/hook_events/workspace' },
                      },
                    },
                  },
                },
              },
            },
          },
        },
      },
      security: [{ oauth2: [] }, { basic: [] }, { api_key: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hook_events/:subject_type',
    describeRoute({
      operationId: 'list_hook_events_for_resource',
      summary: 'List subscribable webhook types',
      description:
        'Returns a paginated list of all valid webhook events for the specified entity.\n**The team and user webhooks are deprecated, and you should use workspace instead. For more information, see [the announcement](https://developer.atlassian.com/cloud/bitbucket/bitbucket-api-teams-deprecation/).**\nThis is public data that does not require any scopes or authentication.\nNOTE: The example response is a truncated response object for the `workspace` `subject_type`. We return the same structure for the other `subject_type` objects.',
      tags: ['Webhooks'],
      responses: {
        '200': {
          description: 'A paginated list of webhook types available to subscribe on.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedHookEventsSchema)),
              examples: {
                response: {
                  value: {
                    page: 1,
                    pagelen: 30,
                    size: 4,
                    values: [
                      {
                        category: 'Repository',
                        description: 'Whenever a repository push occurs',
                        event: 'repo:push',
                        label: 'Push',
                      },
                      {
                        category: 'Repository',
                        description: 'Whenever a repository fork occurs',
                        event: 'repo:fork',
                        label: 'Fork',
                      },
                      {
                        category: 'Repository',
                        description: 'Whenever a repository import occurs',
                        event: 'repo:imported',
                        label: 'Import',
                      },
                      {
                        category: 'Pull Request',
                        label: 'Approved',
                        description: 'When someone has approved a pull request',
                        event: 'pullrequest:approved',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'If an invalid `{subject_type}` value was specified.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: [] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ subject_type: Schema.Literals(['repository', 'workspace']) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

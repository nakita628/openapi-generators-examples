import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ErrorSchema, PaginatedHookEventsSchema, SubjectTypesSchema } from '../components'

export const hookEventsHandler = new Hono()
  .get(
    '/hook_events',
    describeRoute({
      description:
        'Returns the webhook resource or subject types on which webhooks can\nbe registered.\n\nEach resource/subject type contains an `events` link that returns the\npaginated list of specific events each individual subject type can\nemit.\n\nThis endpoint is publicly accessible and does not require\nauthentication or scopes.\n\nExample:\n\n```\n$ curl https://api.bitbucket.org/2.0/hook_events\n\n{\n    "repository": {\n        "links": {\n            "events": {\n                "href": "https://api.bitbucket.org/2.0/hook_events/repository"\n            }\n        }\n    },\n    "workspace": {\n        "links": {\n            "events": {\n                "href": "https://api.bitbucket.org/2.0/hook_events/workspace"\n            }\n        }\n    }\n}\n```',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SubjectTypesSchema)) },
          },
          description:
            'A mapping of resource/subject types pointing to their individual event types.',
        },
      },
      security: [{ oauth2: [] }, { basic: [] }, { api_key: [] }],
      summary: 'Get a webhook resource',
      tags: ['Webhooks'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hook_events/:subject_type',
    describeRoute({
      description:
        'Returns a paginated list of all valid webhook events for the\nspecified entity.\n**The team and user webhooks are deprecated, and you should use workspace instead.\nFor more information, see [the announcement](https://developer.atlassian.com/cloud/bitbucket/bitbucket-api-teams-deprecation/).**\n\nThis is public data that does not require any scopes or authentication.\n\nExample:\n\nNOTE: The following example is a truncated response object for the `workspace` `subject_type`.\nWe return the same structure for the other `subject_type` objects.\n\n```\n$ curl https://api.bitbucket.org/2.0/hook_events/workspace\n{\n    "page": 1,\n    "pagelen": 30,\n    "size": 21,\n    "values": [\n        {\n            "category": "Repository",\n            "description": "Whenever a repository push occurs",\n            "event": "repo:push",\n            "label": "Push"\n        },\n        {\n            "category": "Repository",\n            "description": "Whenever a repository fork occurs",\n            "event": "repo:fork",\n            "label": "Fork"\n        },\n        {\n            "category": "Repository",\n            "description": "Whenever a repository import occurs",\n            "event": "repo:imported",\n            "label": "Import"\n        },\n        ...\n        {\n            "category":"Pull Request",\n            "label":"Approved",\n            "description":"When someone has approved a pull request",\n            "event":"pullrequest:approved"\n        },\n    ]\n}\n```',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedHookEventsSchema)),
            },
          },
          description: 'A paginated list of webhook types available to subscribe on.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'If an invalid `{subject_type}` value was specified.',
        },
      },
      security: [{ oauth2: [] }, { basic: [] }, { api_key: [] }],
      summary: 'List subscribable webhook types',
      tags: ['Webhooks'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ subject_type: Schema.Literals(['repository', 'workspace']) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

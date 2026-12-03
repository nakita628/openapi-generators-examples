import { Elysia } from 'elysia'
import {
  ErrorSchema,
  HookEventSchema,
  PaginatedHookEventsSchema,
  SubjectTypesSchema,
} from '../../components/schemas'
import { HookEventsModel } from './model'

export const hookEvents = new Elysia()
  .model({
    Error: ErrorSchema,
    HookEvent: HookEventSchema,
    PaginatedHookEvents: PaginatedHookEventsSchema,
    SubjectTypes: SubjectTypesSchema,
  })
  .get('/hook_events', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SubjectTypes' },
    detail: {
      tags: ['Webhooks'],
      summary: 'Get a webhook resource',
      description:
        'Returns the webhook resource or subject types on which webhooks can\nbe registered.\n\nEach resource/subject type contains an `events` link that returns the\npaginated list of specific events each individual subject type can\nemit.\n\nThis endpoint is publicly accessible and does not require\nauthentication or scopes.\n\nExample:\n\n```\n$ curl https://api.bitbucket.org/2.0/hook_events\n\n{\n    "repository": {\n        "links": {\n            "events": {\n                "href": "https://api.bitbucket.org/2.0/hook_events/repository"\n            }\n        }\n    },\n    "workspace": {\n        "links": {\n            "events": {\n                "href": "https://api.bitbucket.org/2.0/hook_events/workspace"\n            }\n        }\n    }\n}\n```',
      operationId: 'getHook_events',
      security: [{ oauth2: [] }, { basic: [] }, { api_key: [] }],
    },
  })
  .get('/hook_events/:subject_type', ({ params }) => { throw new Error('Not implemented') }, {
    params: HookEventsModel.getHook_eventsBySubject_typeParams,
    response: { 200: 'PaginatedHookEvents', 404: 'Error' },
    detail: {
      tags: ['Webhooks'],
      summary: 'List subscribable webhook types',
      description:
        'Returns a paginated list of all valid webhook events for the\nspecified entity.\n**The team and user webhooks are deprecated, and you should use workspace instead.\nFor more information, see [the announcement](https://developer.atlassian.com/cloud/bitbucket/bitbucket-api-teams-deprecation/).**\n\nThis is public data that does not require any scopes or authentication.\n\nExample:\n\nNOTE: The following example is a truncated response object for the `workspace` `subject_type`.\nWe return the same structure for the other `subject_type` objects.\n\n```\n$ curl https://api.bitbucket.org/2.0/hook_events/workspace\n{\n    "page": 1,\n    "pagelen": 30,\n    "size": 21,\n    "values": [\n        {\n            "category": "Repository",\n            "description": "Whenever a repository push occurs",\n            "event": "repo:push",\n            "label": "Push"\n        },\n        {\n            "category": "Repository",\n            "description": "Whenever a repository fork occurs",\n            "event": "repo:fork",\n            "label": "Fork"\n        },\n        {\n            "category": "Repository",\n            "description": "Whenever a repository import occurs",\n            "event": "repo:imported",\n            "label": "Import"\n        },\n        ...\n        {\n            "category":"Pull Request",\n            "label":"Approved",\n            "description":"When someone has approved a pull request",\n            "event":"pullrequest:approved"\n        },\n    ]\n}\n```',
      operationId: 'getHook_eventsBySubject_type',
      security: [{ oauth2: [] }, { basic: [] }, { api_key: [] }],
    },
  })

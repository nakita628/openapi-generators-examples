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
        'Returns the webhook resource or subject types on which webhooks can be registered.\nEach resource/subject type contains an `events` link that returns the paginated list of specific events each individual subject type can emit.\nThis endpoint is publicly accessible and does not require authentication or scopes.',
      operationId: 'list_hook_events',
      security: [{ oauth2: [] }, { basic: [] }, { api_key: [] }],
    },
  })
  .get('/hook_events/:subject_type', ({ params }) => { throw new Error('Not implemented') }, {
    params: HookEventsModel.list_hook_events_for_resourceParams,
    response: { 200: 'PaginatedHookEvents', 404: 'Error' },
    detail: {
      tags: ['Webhooks'],
      summary: 'List subscribable webhook types',
      description:
        'Returns a paginated list of all valid webhook events for the specified entity.\n**The team and user webhooks are deprecated, and you should use workspace instead. For more information, see [the announcement](https://developer.atlassian.com/cloud/bitbucket/bitbucket-api-teams-deprecation/).**\nThis is public data that does not require any scopes or authentication.\nNOTE: The example response is a truncated response object for the `workspace` `subject_type`. We return the same structure for the other `subject_type` objects.',
      operationId: 'list_hook_events_for_resource',
      security: [{ oauth2: [] }, { basic: [] }, { api_key: [] }],
    },
  })

import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const TaskSchema = type({
  'completed?': type('string').describe(
    'Completion date of the task (as a RFC 3339 timestamp). This field is omitted if the task has not been completed.',
  ),
  'deleted?': type('boolean').describe(
    'Flag indicating whether the task has been deleted. The default is False.',
  ),
  'due?': type('string').describe(
    "Due date of the task (as a RFC 3339 timestamp). Optional. The due date only records date information; the time portion of the timestamp is discarded when setting the due date. It isn't possible to read or write the time that a task is due via the API.",
  ),
  'etag?': type('string').describe('ETag of the resource.'),
  'hidden?': type('boolean').describe(
    'Flag indicating whether the task is hidden. This is the case if the task had been marked completed when the task list was last cleared. The default is False. This field is read-only.',
  ),
  'id?': type('string').describe('Task identifier.'),
  'kind?': type('string').describe('Type of the resource. This is always "tasks#task".'),
  'links?': type(
    type({
      'description?': type('string').describe(
        'The description. In HTML speak: Everything between <a> and </a>.',
      ),
      'link?': type('string').describe('The URL.'),
      'type?': type('string').describe('Type of the link, e.g. "email".'),
    }),
  )
    .array()
    .describe('Collection of links. This collection is read-only.'),
  'notes?': type('string').describe('Notes describing the task. Optional.'),
  'parent?': type('string').describe(
    'Parent task identifier. This field is omitted if it is a top-level task. This field is read-only. Use the "move" method to move the task under a different parent or to the top level.',
  ),
  'position?': type('string').describe(
    'String indicating the position of the task among its sibling tasks under the same parent task or at the top level. If this string is greater than another task\'s corresponding position string according to lexicographical ordering, the task is positioned after the other task under the same parent task (or at the top level). This field is read-only. Use the "move" method to move the task to another position.',
  ),
  'selfLink?': type('string').describe(
    'URL pointing to this task. Used to retrieve, update, or delete this task.',
  ),
  'status?': type('string').describe(
    'Status of the task. This is either "needsAction" or "completed".',
  ),
  'title?': type('string').describe('Title of the task.'),
  'updated?': type('string').describe(
    'Last modification time of the task (as a RFC 3339 timestamp).',
  ),
}).configure({ ref: 'Task' })

export type Task = typeof TaskSchema.infer

export const TaskListSchema = type({
  'etag?': type('string').describe('ETag of the resource.'),
  'id?': type('string').describe('Task list identifier.'),
  'kind?': type('string').describe('Type of the resource. This is always "tasks#taskList".'),
  'selfLink?': type('string').describe(
    'URL pointing to this task list. Used to retrieve, update, or delete this task list.',
  ),
  'title?': type('string').describe('Title of the task list.'),
  'updated?': type('string').describe(
    'Last modification time of the task list (as a RFC 3339 timestamp).',
  ),
}).configure({ ref: 'TaskList' })

export type TaskList = typeof TaskListSchema.infer

export const TaskListsSchema = type({
  'etag?': type('string').describe('ETag of the resource.'),
  'items?': type(TaskListSchema).array().describe('Collection of task lists.'),
  'kind?': type('string').describe('Type of the resource. This is always "tasks#taskLists".'),
  'nextPageToken?': type('string').describe(
    'Token that can be used to request the next page of this result.',
  ),
}).configure({ ref: 'TaskLists' })

export type TaskLists = typeof TaskListsSchema.infer

export const TasksSchema = type({
  'etag?': type('string').describe('ETag of the resource.'),
  'items?': type(TaskSchema).array().describe('Collection of tasks.'),
  'kind?': type('string').describe('Type of the resource. This is always "tasks#tasks".'),
  'nextPageToken?': type('string').describe('Token used to access the next page of this result.'),
}).configure({ ref: 'Tasks' })

export type Tasks = typeof TasksSchema.infer

export const XgafvParamsSchema = resolver(type("'1' | '2'"))
export const AccessTokenParamsSchema = resolver(type('string'))
export const AltParamsSchema = resolver(type("'json' | 'media' | 'proto'"))
export const CallbackParamsSchema = resolver(type('string'))
export const FieldsParamsSchema = resolver(type('string'))
export const KeyParamsSchema = resolver(type('string'))
export const OauthTokenParamsSchema = resolver(type('string'))
export const PrettyPrintParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const QuotaUserParamsSchema = resolver(type('string'))
export const UploadTypeParamsSchema = resolver(type('string'))
export const UploadProtocolParamsSchema = resolver(type('string'))

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/tasks':
          'Create, edit, organize, and delete all your tasks',
        'https://www.googleapis.com/auth/tasks.readonly': 'View your tasks',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/tasks':
          'Create, edit, organize, and delete all your tasks',
        'https://www.googleapis.com/auth/tasks.readonly': 'View your tasks',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

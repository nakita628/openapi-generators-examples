import { resolver } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const TaskSchema = Schema.Struct({
  completed: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Completion date of the task (as a RFC 3339 timestamp). This field is omitted if the task has not been completed.',
    }),
  ),
  deleted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Flag indicating whether the task has been deleted. The default is False.',
    }),
  ),
  due: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Due date of the task (as a RFC 3339 timestamp). Optional. The due date only records date information; the time portion of the timestamp is discarded when setting the due date. It isn't possible to read or write the time that a task is due via the API.",
    }),
  ),
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'ETag of the resource.' })),
  hidden: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Flag indicating whether the task is hidden. This is the case if the task had been marked completed when the task list was last cleared. The default is False. This field is read-only.',
    }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'Task identifier.' })),
  kind: Schema.optionalKey(
    Schema.String.annotate({ description: 'Type of the resource. This is always "tasks#task".' }),
  ),
  links: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        description: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The description. In HTML speak: Everything between <a> and </a>.',
          }),
        ),
        link: Schema.optionalKey(Schema.String.annotate({ description: 'The URL.' })),
        type: Schema.optionalKey(
          Schema.String.annotate({ description: 'Type of the link, e.g. "email".' }),
        ),
      }),
    ).annotate({ description: 'Collection of links. This collection is read-only.' }),
  ),
  notes: Schema.optionalKey(
    Schema.String.annotate({ description: 'Notes describing the task. Optional.' }),
  ),
  parent: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Parent task identifier. This field is omitted if it is a top-level task. This field is read-only. Use the "move" method to move the task under a different parent or to the top level.',
    }),
  ),
  position: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'String indicating the position of the task among its sibling tasks under the same parent task or at the top level. If this string is greater than another task\'s corresponding position string according to lexicographical ordering, the task is positioned after the other task under the same parent task (or at the top level). This field is read-only. Use the "move" method to move the task to another position.',
    }),
  ),
  selfLink: Schema.optionalKey(
    Schema.String.annotate({
      description: 'URL pointing to this task. Used to retrieve, update, or delete this task.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Status of the task. This is either "needsAction" or "completed".',
    }),
  ),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'Title of the task.' })),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Last modification time of the task (as a RFC 3339 timestamp).',
    }),
  ),
}).annotate({ identifier: 'Task' })

export type Task = Schema.Schema.Type<typeof TaskSchema>

export const TaskListSchema = Schema.Struct({
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'ETag of the resource.' })),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'Task list identifier.' })),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of the resource. This is always "tasks#taskList".',
    }),
  ),
  selfLink: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'URL pointing to this task list. Used to retrieve, update, or delete this task list.',
    }),
  ),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'Title of the task list.' })),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Last modification time of the task list (as a RFC 3339 timestamp).',
    }),
  ),
}).annotate({ identifier: 'TaskList' })

export type TaskList = Schema.Schema.Type<typeof TaskListSchema>

export const TaskListsSchema = Schema.Struct({
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'ETag of the resource.' })),
  items: Schema.optionalKey(
    Schema.Array(TaskListSchema).annotate({ description: 'Collection of task lists.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of the resource. This is always "tasks#taskLists".',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Token that can be used to request the next page of this result.',
    }),
  ),
}).annotate({ identifier: 'TaskLists' })

export type TaskLists = Schema.Schema.Type<typeof TaskListsSchema>

export const TasksSchema = Schema.Struct({
  etag: Schema.optionalKey(Schema.String.annotate({ description: 'ETag of the resource.' })),
  items: Schema.optionalKey(
    Schema.Array(TaskSchema).annotate({ description: 'Collection of tasks.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({ description: 'Type of the resource. This is always "tasks#tasks".' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'Token used to access the next page of this result.' }),
  ),
}).annotate({ identifier: 'Tasks' })

export type Tasks = Schema.Schema.Type<typeof TasksSchema>

export const XgafvParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.Literals(['1', '2'])))
export const AccessTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const AltParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['json', 'media', 'proto'])),
)
export const CallbackParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const FieldsParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const KeyParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const OauthTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const PrettyPrintParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    ).pipe(
      Schema.decodeTo(
        Schema.Boolean,
        SchemaTransformation.transform({
          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
          encode: (output) => (output ? 'true' : 'false'),
        }),
      ),
    ),
  ),
)
export const QuotaUserParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UploadTypeParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UploadProtocolParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))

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

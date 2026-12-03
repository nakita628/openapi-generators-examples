import { Type, Codec, type Static } from 'typebox'

export const TaskSchema = Type.Object({
  completed: Type.Optional(
    Type.String({
      description:
        'Completion date of the task (as a RFC 3339 timestamp). This field is omitted if the task has not been completed.',
    }),
  ),
  deleted: Type.Optional(
    Type.Boolean({
      description: 'Flag indicating whether the task has been deleted. The default is False.',
    }),
  ),
  due: Type.Optional(
    Type.String({
      description:
        "Due date of the task (as a RFC 3339 timestamp). Optional. The due date only records date information; the time portion of the timestamp is discarded when setting the due date. It isn't possible to read or write the time that a task is due via the API.",
    }),
  ),
  etag: Type.Optional(Type.String({ description: 'ETag of the resource.' })),
  hidden: Type.Optional(
    Type.Boolean({
      description:
        'Flag indicating whether the task is hidden. This is the case if the task had been marked completed when the task list was last cleared. The default is False. This field is read-only.',
    }),
  ),
  id: Type.Optional(Type.String({ description: 'Task identifier.' })),
  kind: Type.Optional(
    Type.String({ description: 'Type of the resource. This is always "tasks#task".' }),
  ),
  links: Type.Optional(
    Type.Array(
      Type.Object({
        description: Type.Optional(
          Type.String({
            description: 'The description. In HTML speak: Everything between <a> and </a>.',
          }),
        ),
        link: Type.Optional(Type.String({ description: 'The URL.' })),
        type: Type.Optional(Type.String({ description: 'Type of the link, e.g. "email".' })),
      }),
      { description: 'Collection of links. This collection is read-only.' },
    ),
  ),
  notes: Type.Optional(Type.String({ description: 'Notes describing the task. Optional.' })),
  parent: Type.Optional(
    Type.String({
      description:
        'Parent task identifier. This field is omitted if it is a top-level task. This field is read-only. Use the "move" method to move the task under a different parent or to the top level.',
    }),
  ),
  position: Type.Optional(
    Type.String({
      description:
        'String indicating the position of the task among its sibling tasks under the same parent task or at the top level. If this string is greater than another task\'s corresponding position string according to lexicographical ordering, the task is positioned after the other task under the same parent task (or at the top level). This field is read-only. Use the "move" method to move the task to another position.',
    }),
  ),
  selfLink: Type.Optional(
    Type.String({
      description: 'URL pointing to this task. Used to retrieve, update, or delete this task.',
    }),
  ),
  status: Type.Optional(
    Type.String({
      description: 'Status of the task. This is either "needsAction" or "completed".',
    }),
  ),
  title: Type.Optional(Type.String({ description: 'Title of the task.' })),
  updated: Type.Optional(
    Type.String({ description: 'Last modification time of the task (as a RFC 3339 timestamp).' }),
  ),
})

export type Task = Static<typeof TaskSchema>

export const TaskListSchema = Type.Object({
  etag: Type.Optional(Type.String({ description: 'ETag of the resource.' })),
  id: Type.Optional(Type.String({ description: 'Task list identifier.' })),
  kind: Type.Optional(
    Type.String({ description: 'Type of the resource. This is always "tasks#taskList".' }),
  ),
  selfLink: Type.Optional(
    Type.String({
      description:
        'URL pointing to this task list. Used to retrieve, update, or delete this task list.',
    }),
  ),
  title: Type.Optional(Type.String({ description: 'Title of the task list.' })),
  updated: Type.Optional(
    Type.String({
      description: 'Last modification time of the task list (as a RFC 3339 timestamp).',
    }),
  ),
})

export type TaskList = Static<typeof TaskListSchema>

export const TaskListsSchema = Type.Object({
  etag: Type.Optional(Type.String({ description: 'ETag of the resource.' })),
  items: Type.Optional(Type.Array(TaskListSchema, { description: 'Collection of task lists.' })),
  kind: Type.Optional(
    Type.String({ description: 'Type of the resource. This is always "tasks#taskLists".' }),
  ),
  nextPageToken: Type.Optional(
    Type.String({ description: 'Token that can be used to request the next page of this result.' }),
  ),
})

export type TaskLists = Static<typeof TaskListsSchema>

export const TasksSchema = Type.Object({
  etag: Type.Optional(Type.String({ description: 'ETag of the resource.' })),
  items: Type.Optional(Type.Array(TaskSchema, { description: 'Collection of tasks.' })),
  kind: Type.Optional(
    Type.String({ description: 'Type of the resource. This is always "tasks#tasks".' }),
  ),
  nextPageToken: Type.Optional(
    Type.String({ description: 'Token used to access the next page of this result.' }),
  ),
})

export type Tasks = Static<typeof TasksSchema>

export const XgafvParamsSchema = Type.Union([Type.Literal('1'), Type.Literal('2')])
export const AccessTokenParamsSchema = Type.String()
export const AltParamsSchema = Type.Union([
  Type.Literal('json'),
  Type.Literal('media'),
  Type.Literal('proto'),
])
export const CallbackParamsSchema = Type.String()
export const FieldsParamsSchema = Type.String()
export const KeyParamsSchema = Type.String()
export const OauthTokenParamsSchema = Type.String()
export const PrettyPrintParamsSchema = Codec(
  Type.String({
    pattern:
      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
  }),
)
  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
  .Encode((value) => (value ? 'true' : 'false'))
export const QuotaUserParamsSchema = Type.String()
export const UploadTypeParamsSchema = Type.String()
export const UploadProtocolParamsSchema = Type.String()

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

import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const TaskSchema = z.object({
  completed: z
    .string()
    .meta({
      description:
        'Completion date of the task (as a RFC 3339 timestamp). This field is omitted if the task has not been completed.',
    })
    .exactOptional(),
  deleted: z
    .boolean()
    .meta({
      description: 'Flag indicating whether the task has been deleted. The default is False.',
    })
    .exactOptional(),
  due: z
    .string()
    .meta({
      description:
        "Due date of the task (as a RFC 3339 timestamp). Optional. The due date only records date information; the time portion of the timestamp is discarded when setting the due date. It isn't possible to read or write the time that a task is due via the API.",
    })
    .exactOptional(),
  etag: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
  hidden: z
    .boolean()
    .meta({
      description:
        'Flag indicating whether the task is hidden. This is the case if the task had been marked completed when the task list was last cleared. The default is False. This field is read-only.',
    })
    .exactOptional(),
  id: z.string().meta({ description: 'Task identifier.' }).exactOptional(),
  kind: z
    .string()
    .meta({ description: 'Type of the resource. This is always "tasks#task".' })
    .exactOptional(),
  links: z
    .array(
      z.object({
        description: z
          .string()
          .meta({ description: 'The description. In HTML speak: Everything between <a> and </a>.' })
          .exactOptional(),
        link: z.string().meta({ description: 'The URL.' }).exactOptional(),
        type: z.string().meta({ description: 'Type of the link, e.g. "email".' }).exactOptional(),
      }),
    )
    .meta({ description: 'Collection of links. This collection is read-only.' })
    .exactOptional(),
  notes: z.string().meta({ description: 'Notes describing the task. Optional.' }).exactOptional(),
  parent: z
    .string()
    .meta({
      description:
        'Parent task identifier. This field is omitted if it is a top-level task. This field is read-only. Use the "move" method to move the task under a different parent or to the top level.',
    })
    .exactOptional(),
  position: z
    .string()
    .meta({
      description:
        'String indicating the position of the task among its sibling tasks under the same parent task or at the top level. If this string is greater than another task\'s corresponding position string according to lexicographical ordering, the task is positioned after the other task under the same parent task (or at the top level). This field is read-only. Use the "move" method to move the task to another position.',
    })
    .exactOptional(),
  selfLink: z
    .string()
    .meta({
      description: 'URL pointing to this task. Used to retrieve, update, or delete this task.',
    })
    .exactOptional(),
  status: z
    .string()
    .meta({ description: 'Status of the task. This is either "needsAction" or "completed".' })
    .exactOptional(),
  title: z.string().meta({ description: 'Title of the task.' }).exactOptional(),
  updated: z
    .string()
    .meta({ description: 'Last modification time of the task (as a RFC 3339 timestamp).' })
    .exactOptional(),
})

export type Task = z.infer<typeof TaskSchema>

export const TaskListSchema = z.object({
  etag: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
  id: z.string().meta({ description: 'Task list identifier.' }).exactOptional(),
  kind: z
    .string()
    .meta({ description: 'Type of the resource. This is always "tasks#taskList".' })
    .exactOptional(),
  selfLink: z
    .string()
    .meta({
      description:
        'URL pointing to this task list. Used to retrieve, update, or delete this task list.',
    })
    .exactOptional(),
  title: z.string().meta({ description: 'Title of the task list.' }).exactOptional(),
  updated: z
    .string()
    .meta({ description: 'Last modification time of the task list (as a RFC 3339 timestamp).' })
    .exactOptional(),
})

export type TaskList = z.infer<typeof TaskListSchema>

export const TaskListsSchema = z.object({
  etag: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
  items: z.array(TaskListSchema).meta({ description: 'Collection of task lists.' }).exactOptional(),
  kind: z
    .string()
    .meta({ description: 'Type of the resource. This is always "tasks#taskLists".' })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({ description: 'Token that can be used to request the next page of this result.' })
    .exactOptional(),
})

export type TaskLists = z.infer<typeof TaskListsSchema>

export const TasksSchema = z.object({
  etag: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
  items: z.array(TaskSchema).meta({ description: 'Collection of tasks.' }).exactOptional(),
  kind: z
    .string()
    .meta({ description: 'Type of the resource. This is always "tasks#tasks".' })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({ description: 'Token used to access the next page of this result.' })
    .exactOptional(),
})

export type Tasks = z.infer<typeof TasksSchema>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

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

export const postTasksV1ListsTasklistClearHandler = defineHandler({
  param: z.object({ tasklist: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
})

export const getTasksV1ListsTasklistTasksHandler = defineHandler({
  param: z.object({ tasklist: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    completedMax: z.string().exactOptional(),
    completedMin: z.string().exactOptional(),
    dueMax: z.string().exactOptional(),
    dueMin: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    showCompleted: z.stringbool().exactOptional(),
    showDeleted: z.stringbool().exactOptional(),
    showHidden: z.stringbool().exactOptional(),
    updatedMin: z.string().exactOptional(),
  }),
  response: TasksSchema,
})

export const postTasksV1ListsTasklistTasksHandler = defineHandler({
  param: z.object({ tasklist: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    parent: z.string().exactOptional(),
    previous: z.string().exactOptional(),
  }),
  json: TaskSchema,
  response: TaskSchema,
})

export const getTasksV1ListsTasklistTasksTaskHandler = defineHandler({
  param: z.object({ tasklist: z.string(), task: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: TaskSchema,
})

export const putTasksV1ListsTasklistTasksTaskHandler = defineHandler({
  param: z.object({ tasklist: z.string(), task: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: TaskSchema,
  response: TaskSchema,
})

export const deleteTasksV1ListsTasklistTasksTaskHandler = defineHandler({
  param: z.object({ tasklist: z.string(), task: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
})

export const patchTasksV1ListsTasklistTasksTaskHandler = defineHandler({
  param: z.object({ tasklist: z.string(), task: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: TaskSchema,
  response: TaskSchema,
})

export const postTasksV1ListsTasklistTasksTaskMoveHandler = defineHandler({
  param: z.object({ tasklist: z.string(), task: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    parent: z.string().exactOptional(),
    previous: z.string().exactOptional(),
  }),
  response: TaskSchema,
})

export const getTasksV1UsersMeListsHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: TaskListsSchema,
})

export const postTasksV1UsersMeListsHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: TaskListSchema,
  response: TaskListSchema,
})

export const getTasksV1UsersMeListsTasklistHandler = defineHandler({
  param: z.object({ tasklist: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: TaskListSchema,
})

export const putTasksV1UsersMeListsTasklistHandler = defineHandler({
  param: z.object({ tasklist: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: TaskListSchema,
  response: TaskListSchema,
})

export const deleteTasksV1UsersMeListsTasklistHandler = defineHandler({
  param: z.object({ tasklist: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
})

export const patchTasksV1UsersMeListsTasklistHandler = defineHandler({
  param: z.object({ tasklist: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: TaskListSchema,
  response: TaskListSchema,
})

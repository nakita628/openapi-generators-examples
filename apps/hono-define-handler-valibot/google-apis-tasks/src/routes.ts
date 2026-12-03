import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const TaskSchema = v.partial(
  v.object({
    completed: v.pipe(
      v.string(),
      v.description(
        'Completion date of the task (as a RFC 3339 timestamp). This field is omitted if the task has not been completed.',
      ),
    ),
    deleted: v.pipe(
      v.boolean(),
      v.description('Flag indicating whether the task has been deleted. The default is False.'),
    ),
    due: v.pipe(
      v.string(),
      v.description(
        "Due date of the task (as a RFC 3339 timestamp). Optional. The due date only records date information; the time portion of the timestamp is discarded when setting the due date. It isn't possible to read or write the time that a task is due via the API.",
      ),
    ),
    etag: v.pipe(v.string(), v.description('ETag of the resource.')),
    hidden: v.pipe(
      v.boolean(),
      v.description(
        'Flag indicating whether the task is hidden. This is the case if the task had been marked completed when the task list was last cleared. The default is False. This field is read-only.',
      ),
    ),
    id: v.pipe(v.string(), v.description('Task identifier.')),
    kind: v.pipe(v.string(), v.description('Type of the resource. This is always "tasks#task".')),
    links: v.pipe(
      v.array(
        v.partial(
          v.object({
            description: v.pipe(
              v.string(),
              v.description('The description. In HTML speak: Everything between <a> and </a>.'),
            ),
            link: v.pipe(v.string(), v.description('The URL.')),
            type: v.pipe(v.string(), v.description('Type of the link, e.g. "email".')),
          }),
        ),
      ),
      v.description('Collection of links. This collection is read-only.'),
    ),
    notes: v.pipe(v.string(), v.description('Notes describing the task. Optional.')),
    parent: v.pipe(
      v.string(),
      v.description(
        'Parent task identifier. This field is omitted if it is a top-level task. This field is read-only. Use the "move" method to move the task under a different parent or to the top level.',
      ),
    ),
    position: v.pipe(
      v.string(),
      v.description(
        'String indicating the position of the task among its sibling tasks under the same parent task or at the top level. If this string is greater than another task\'s corresponding position string according to lexicographical ordering, the task is positioned after the other task under the same parent task (or at the top level). This field is read-only. Use the "move" method to move the task to another position.',
      ),
    ),
    selfLink: v.pipe(
      v.string(),
      v.description('URL pointing to this task. Used to retrieve, update, or delete this task.'),
    ),
    status: v.pipe(
      v.string(),
      v.description('Status of the task. This is either "needsAction" or "completed".'),
    ),
    title: v.pipe(v.string(), v.description('Title of the task.')),
    updated: v.pipe(
      v.string(),
      v.description('Last modification time of the task (as a RFC 3339 timestamp).'),
    ),
  }),
)

export type Task = v.InferOutput<typeof TaskSchema>

export const TaskListSchema = v.partial(
  v.object({
    etag: v.pipe(v.string(), v.description('ETag of the resource.')),
    id: v.pipe(v.string(), v.description('Task list identifier.')),
    kind: v.pipe(
      v.string(),
      v.description('Type of the resource. This is always "tasks#taskList".'),
    ),
    selfLink: v.pipe(
      v.string(),
      v.description(
        'URL pointing to this task list. Used to retrieve, update, or delete this task list.',
      ),
    ),
    title: v.pipe(v.string(), v.description('Title of the task list.')),
    updated: v.pipe(
      v.string(),
      v.description('Last modification time of the task list (as a RFC 3339 timestamp).'),
    ),
  }),
)

export type TaskList = v.InferOutput<typeof TaskListSchema>

export const TaskListsSchema = v.partial(
  v.object({
    etag: v.pipe(v.string(), v.description('ETag of the resource.')),
    items: v.pipe(v.array(TaskListSchema), v.description('Collection of task lists.')),
    kind: v.pipe(
      v.string(),
      v.description('Type of the resource. This is always "tasks#taskLists".'),
    ),
    nextPageToken: v.pipe(
      v.string(),
      v.description('Token that can be used to request the next page of this result.'),
    ),
  }),
)

export type TaskLists = v.InferOutput<typeof TaskListsSchema>

export const TasksSchema = v.partial(
  v.object({
    etag: v.pipe(v.string(), v.description('ETag of the resource.')),
    items: v.pipe(v.array(TaskSchema), v.description('Collection of tasks.')),
    kind: v.pipe(v.string(), v.description('Type of the resource. This is always "tasks#tasks".')),
    nextPageToken: v.pipe(
      v.string(),
      v.description('Token used to access the next page of this result.'),
    ),
  }),
)

export type Tasks = v.InferOutput<typeof TasksSchema>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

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
  param: v.object({ tasklist: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
})

export const getTasksV1ListsTasklistTasksHandler = defineHandler({
  param: v.object({ tasklist: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      completedMax: v.string(),
      completedMin: v.string(),
      dueMax: v.string(),
      dueMin: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      showCompleted: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      showDeleted: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      showHidden: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      updatedMin: v.string(),
    }),
  ),
  response: TasksSchema,
})

export const postTasksV1ListsTasklistTasksHandler = defineHandler({
  param: v.object({ tasklist: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      parent: v.string(),
      previous: v.string(),
    }),
  ),
  json: TaskSchema,
  response: TaskSchema,
})

export const getTasksV1ListsTasklistTasksTaskHandler = defineHandler({
  param: v.object({ tasklist: v.string(), task: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: TaskSchema,
})

export const putTasksV1ListsTasklistTasksTaskHandler = defineHandler({
  param: v.object({ tasklist: v.string(), task: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: TaskSchema,
  response: TaskSchema,
})

export const deleteTasksV1ListsTasklistTasksTaskHandler = defineHandler({
  param: v.object({ tasklist: v.string(), task: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
})

export const patchTasksV1ListsTasklistTasksTaskHandler = defineHandler({
  param: v.object({ tasklist: v.string(), task: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: TaskSchema,
  response: TaskSchema,
})

export const postTasksV1ListsTasklistTasksTaskMoveHandler = defineHandler({
  param: v.object({ tasklist: v.string(), task: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      parent: v.string(),
      previous: v.string(),
    }),
  ),
  response: TaskSchema,
})

export const getTasksV1UsersMeListsHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: TaskListsSchema,
})

export const postTasksV1UsersMeListsHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: TaskListSchema,
  response: TaskListSchema,
})

export const getTasksV1UsersMeListsTasklistHandler = defineHandler({
  param: v.object({ tasklist: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: TaskListSchema,
})

export const putTasksV1UsersMeListsTasklistHandler = defineHandler({
  param: v.object({ tasklist: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: TaskListSchema,
  response: TaskListSchema,
})

export const deleteTasksV1UsersMeListsTasklistHandler = defineHandler({
  param: v.object({ tasklist: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
})

export const patchTasksV1UsersMeListsTasklistHandler = defineHandler({
  param: v.object({ tasklist: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: TaskListSchema,
  response: TaskListSchema,
})

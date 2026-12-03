import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TaskListSchema, TaskListsSchema, TaskSchema, TasksSchema } from '../components'

const t = initTRPC.create()

export const tasksRouter = t.router({
  postTasksV1ListsTasklistClear: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        tasklist: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksV1ListsTasklistTasks: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        tasklist: 'string',
        'completedMax?': 'string',
        'completedMin?': 'string',
        'dueMax?': 'string',
        'dueMin?': 'string',
        'maxResults?': 'number.integer',
        'pageToken?': 'string',
        'showCompleted?': 'boolean',
        'showDeleted?': 'boolean',
        'showHidden?': 'boolean',
        'updatedMin?': 'string',
      }),
    )
    .output(TasksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksV1ListsTasklistTasks: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        tasklist: 'string',
        'parent?': 'string',
        'previous?': 'string',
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
      }),
    )
    .output(TaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksV1ListsTasklistTasksTask: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        tasklist: 'string',
        task: 'string',
      }),
    )
    .output(TaskSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTasksV1ListsTasklistTasksTask: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        tasklist: 'string',
        task: 'string',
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
      }),
    )
    .output(TaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTasksV1ListsTasklistTasksTask: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        tasklist: 'string',
        task: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTasksV1ListsTasklistTasksTask: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        tasklist: 'string',
        task: 'string',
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
      }),
    )
    .output(TaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksV1ListsTasklistTasksTaskMove: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        tasklist: 'string',
        task: 'string',
        'parent?': 'string',
        'previous?': 'string',
      }),
    )
    .output(TaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksV1UsersMeLists: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'maxResults?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(TaskListsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksV1UsersMeLists: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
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
      }),
    )
    .output(TaskListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksV1UsersMeListsTasklist: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        tasklist: 'string',
      }),
    )
    .output(TaskListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTasksV1UsersMeListsTasklist: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        tasklist: 'string',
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
      }),
    )
    .output(TaskListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTasksV1UsersMeListsTasklist: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        tasklist: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTasksV1UsersMeListsTasklist: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        tasklist: 'string',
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
      }),
    )
    .output(TaskListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

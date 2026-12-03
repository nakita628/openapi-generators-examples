import { t } from 'elysia'

export const TaskSchema = t.Object({
  completed: t.Optional(
    t.String({
      description:
        'Completion date of the task (as a RFC 3339 timestamp). This field is omitted if the task has not been completed.',
    }),
  ),
  deleted: t.Optional(
    t.Boolean({
      description: 'Flag indicating whether the task has been deleted. The default is False.',
    }),
  ),
  due: t.Optional(
    t.String({
      description:
        "Due date of the task (as a RFC 3339 timestamp). Optional. The due date only records date information; the time portion of the timestamp is discarded when setting the due date. It isn't possible to read or write the time that a task is due via the API.",
    }),
  ),
  etag: t.Optional(t.String({ description: 'ETag of the resource.' })),
  hidden: t.Optional(
    t.Boolean({
      description:
        'Flag indicating whether the task is hidden. This is the case if the task had been marked completed when the task list was last cleared. The default is False. This field is read-only.',
    }),
  ),
  id: t.Optional(t.String({ description: 'Task identifier.' })),
  kind: t.Optional(t.String({ description: 'Type of the resource. This is always "tasks#task".' })),
  links: t.Optional(
    t.Array(
      t.Object({
        description: t.Optional(
          t.String({
            description: 'The description. In HTML speak: Everything between <a> and </a>.',
          }),
        ),
        link: t.Optional(t.String({ description: 'The URL.' })),
        type: t.Optional(t.String({ description: 'Type of the link, e.g. "email".' })),
      }),
      { description: 'Collection of links. This collection is read-only.' },
    ),
  ),
  notes: t.Optional(t.String({ description: 'Notes describing the task. Optional.' })),
  parent: t.Optional(
    t.String({
      description:
        'Parent task identifier. This field is omitted if it is a top-level task. This field is read-only. Use the "move" method to move the task under a different parent or to the top level.',
    }),
  ),
  position: t.Optional(
    t.String({
      description:
        'String indicating the position of the task among its sibling tasks under the same parent task or at the top level. If this string is greater than another task\'s corresponding position string according to lexicographical ordering, the task is positioned after the other task under the same parent task (or at the top level). This field is read-only. Use the "move" method to move the task to another position.',
    }),
  ),
  selfLink: t.Optional(
    t.String({
      description: 'URL pointing to this task. Used to retrieve, update, or delete this task.',
    }),
  ),
  status: t.Optional(
    t.String({ description: 'Status of the task. This is either "needsAction" or "completed".' }),
  ),
  title: t.Optional(t.String({ description: 'Title of the task.' })),
  updated: t.Optional(
    t.String({ description: 'Last modification time of the task (as a RFC 3339 timestamp).' }),
  ),
})

export const TaskListSchema = t.Object({
  etag: t.Optional(t.String({ description: 'ETag of the resource.' })),
  id: t.Optional(t.String({ description: 'Task list identifier.' })),
  kind: t.Optional(
    t.String({ description: 'Type of the resource. This is always "tasks#taskList".' }),
  ),
  selfLink: t.Optional(
    t.String({
      description:
        'URL pointing to this task list. Used to retrieve, update, or delete this task list.',
    }),
  ),
  title: t.Optional(t.String({ description: 'Title of the task list.' })),
  updated: t.Optional(
    t.String({ description: 'Last modification time of the task list (as a RFC 3339 timestamp).' }),
  ),
})

export const TaskListsSchema = t.Object({
  etag: t.Optional(t.String({ description: 'ETag of the resource.' })),
  items: t.Optional(t.Array(TaskListSchema, { description: 'Collection of task lists.' })),
  kind: t.Optional(
    t.String({ description: 'Type of the resource. This is always "tasks#taskLists".' }),
  ),
  nextPageToken: t.Optional(
    t.String({ description: 'Token that can be used to request the next page of this result.' }),
  ),
})

export const TasksSchema = t.Object({
  etag: t.Optional(t.String({ description: 'ETag of the resource.' })),
  items: t.Optional(t.Array(TaskSchema, { description: 'Collection of tasks.' })),
  kind: t.Optional(
    t.String({ description: 'Type of the resource. This is always "tasks#tasks".' }),
  ),
  nextPageToken: t.Optional(
    t.String({ description: 'Token used to access the next page of this result.' }),
  ),
})

import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const tasksHandler = new Hono()
  .post(
    '/tasks',
    tbValidator(
      'json',
      Type.Object({
        item: Type.Object(
          {
            id: Type.Optional(
              Type.String({ description: 'The ID of the file.', examples: ['11446498'] }),
            ),
            type: Type.Optional(
              Type.Literal('file', {
                description: 'The value will always be `file`.',
                examples: ['file'],
              }),
            ),
          },
          { description: 'The file to attach the task to.' },
        ),
        action: Type.Optional(
          Type.Union([Type.Literal('review'), Type.Literal('complete')], {
            description:
              'The action the task assignee will be prompted to do. Must be\n\n* `review` defines an approval task that can be approved or,\nrejected\n* `complete` defines a general task which can be completed.',
            examples: ['review'],
            default: 'review',
          }),
        ),
        message: Type.Optional(
          Type.String({
            description: 'An optional message to include with the task.',
            examples: ['Please review'],
            default: '',
          }),
        ),
        due_at: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'Defines when the task is due. Defaults to `null` if not\nprovided.',
            examples: ['2012-12-12T10:53:43-08:00'],
          }),
        ),
        completion_rule: Type.Optional(
          Type.Union([Type.Literal('all_assignees'), Type.Literal('any_assignee')], {
            description:
              'Defines which assignees need to complete this task before the task\nis considered completed.\n\n* `all_assignees` (default) requires all assignees to review or\napprove the task in order for it to be considered completed.\n* `any_assignee` accepts any one assignee to review or\napprove the task in order for it to be considered completed.',
            examples: ['all_assignees'],
            default: 'all_assignees',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/tasks/:task_id', tbValidator('param', Type.Object({ task_id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/tasks/:task_id',
    tbValidator('param', Type.Object({ task_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        action: Type.Optional(
          Type.Union([Type.Literal('review'), Type.Literal('complete')], {
            description:
              'The action the task assignee will be prompted to do. Must be\n\n* `review` defines an approval task that can be approved or\nrejected,\n* `complete` defines a general task which can be completed.',
            examples: ['review'],
          }),
        ),
        message: Type.Optional(
          Type.String({
            description: 'The message included with the task.',
            examples: ['Please review'],
          }),
        ),
        due_at: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'When the task is due at.',
            examples: ['2012-12-12T10:53:43-08:00'],
          }),
        ),
        completion_rule: Type.Optional(
          Type.Union([Type.Literal('all_assignees'), Type.Literal('any_assignee')], {
            description:
              'Defines which assignees need to complete this task before the task\nis considered completed.\n\n* `all_assignees` (default) requires all assignees to review or\napprove the task in order for it to be considered completed.\n* `any_assignee` accepts any one assignee to review or\napprove the task in order for it to be considered completed.',
            examples: ['all_assignees'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tasks/:task_id',
    tbValidator('param', Type.Object({ task_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/:task_id/assignments',
    tbValidator('param', Type.Object({ task_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )

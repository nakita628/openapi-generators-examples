import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const tasksHandler = new Hono()
  .post(
    '/tasks',
    sValidator(
      'json',
      z.object({
        action: z
          .enum(['review', 'complete'])
          .default('review')
          .meta({
            description:
              'The action the task assignee will be prompted to do. Must be\n\n* `review` defines an approval task that can be approved or\nrejected\n* `complete` defines a general task which can be completed',
            examples: ['review'],
          })
          .exactOptional(),
        completion_rule: z
          .enum(['all_assignees', 'any_assignee'])
          .default('all_assignees')
          .meta({
            description:
              'Defines which assignees need to complete this task before the task\nis considered completed.\n\n* `all_assignees` (default) requires all assignees to review or\napprove the the task in order for it to be considered completed.\n* `any_assignee` accepts any one assignee to review or\napprove the the task in order for it to be considered completed.',
            examples: ['all_assignees'],
          })
          .exactOptional(),
        due_at: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'Defines when the task is due. Defaults to `null` if not\nprovided.',
            examples: ['2012-12-12T10:53:43-08:00'],
          })
          .exactOptional(),
        item: z
          .object({
            id: z.string().meta({ description: 'The ID of the file', examples: ['11446498'] }),
            type: z.literal('file').meta({ description: '`file`', examples: ['file'] }),
          })
          .meta({ description: 'The file to attach the task to.' }),
        message: z
          .string()
          .default('')
          .meta({
            description: 'An optional message to include with the task.',
            examples: ['Please review'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/tasks/:task_id', sValidator('param', z.object({ task_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/tasks/:task_id',
    sValidator('param', z.object({ task_id: z.string() })),
    sValidator(
      'json',
      z.object({
        action: z
          .enum(['review', 'complete'])
          .meta({
            description:
              'The action the task assignee will be prompted to do. Must be\n\n* `review` defines an approval task that can be approved or\nrejected\n* `complete` defines a general task which can be completed',
            examples: ['review'],
          })
          .exactOptional(),
        completion_rule: z
          .enum(['all_assignees', 'any_assignee'])
          .meta({
            description:
              'Defines which assignees need to complete this task before the task\nis considered completed.\n\n* `all_assignees` (default) requires all assignees to review or\napprove the the task in order for it to be considered completed.\n* `any_assignee` accepts any one assignee to review or\napprove the the task in order for it to be considered completed.',
            examples: ['all_assignees'],
          })
          .exactOptional(),
        due_at: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'When the task is due at.',
            examples: ['2012-12-12T10:53:43-08:00'],
          })
          .exactOptional(),
        message: z
          .string()
          .meta({ description: 'The message included with the task.', examples: ['Please review'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/tasks/:task_id', sValidator('param', z.object({ task_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/tasks/:task_id/assignments',
    sValidator('param', z.object({ task_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )

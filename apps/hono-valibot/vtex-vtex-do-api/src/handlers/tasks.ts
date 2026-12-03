import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { AddCommentRequestSchema, EditTaskRequestSchema, NewTaskRequestSchema } from '../components'

export const tasksHandler = new Hono()
  .get(
    '/tasks',
    sValidator(
      'query',
      v.partial(
        v.object({
          'assignee.email': v.pipe(v.string(), v.metadata({ examples: ['{{assigneeEmail}}'] })),
          'target.id': v.pipe(v.string(), v.metadata({ examples: ['{{targetId}}'] })),
          context: v.pipe(v.string(), v.metadata({ examples: ['{{context}}'] })),
          page: v.pipe(v.string(), v.metadata({ examples: ['{{page}}'] })),
          perPage: v.pipe(v.string(), v.metadata({ examples: ['{{desired number per page}}'] })),
          status: v.pipe(v.string(), v.metadata({ examples: ['open'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tasks',
    sValidator(
      'header',
      v.object({
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    sValidator('json', NewTaskRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/:taskId',
    sValidator(
      'param',
      v.object({ taskId: v.pipe(v.string(), v.metadata({ examples: ['123456abc'] })) }),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tasks/:taskId',
    sValidator(
      'param',
      v.object({ taskId: v.pipe(v.string(), v.metadata({ examples: ['123456abc'] })) }),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    sValidator('json', EditTaskRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tasks/:taskId/comments',
    sValidator(
      'param',
      v.object({ taskId: v.pipe(v.string(), v.metadata({ examples: ['123456abc'] })) }),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    sValidator('json', AddCommentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )

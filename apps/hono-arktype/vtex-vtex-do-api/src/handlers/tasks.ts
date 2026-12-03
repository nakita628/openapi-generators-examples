import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AddCommentRequestSchema, EditTaskRequestSchema, NewTaskRequestSchema } from '../components'

export const tasksHandler = new Hono()
  .get(
    '/tasks',
    sValidator(
      'query',
      type({
        'assignee.email?': 'string',
        'target.id?': 'string',
        'context?': 'string',
        'page?': 'string',
        'perPage?': 'string',
        'status?': 'string',
      }),
    ),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tasks',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator('json', NewTaskRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/:taskId',
    sValidator('param', type({ taskId: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tasks/:taskId',
    sValidator('param', type({ taskId: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    sValidator('json', EditTaskRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tasks/:taskId/comments',
    sValidator('param', type({ taskId: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    sValidator('json', AddCommentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )

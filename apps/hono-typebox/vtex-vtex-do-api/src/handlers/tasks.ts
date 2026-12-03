import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { AddCommentRequestSchema, EditTaskRequestSchema, NewTaskRequestSchema } from '../components'

export const tasksHandler = new Hono()
  .get(
    '/tasks',
    tbValidator(
      'query',
      Type.Object({
        'assignee.email': Type.Optional(Type.String({ examples: ['{{assigneeEmail}}'] })),
        'target.id': Type.Optional(Type.String({ examples: ['{{targetId}}'] })),
        context: Type.Optional(Type.String({ examples: ['{{context}}'] })),
        page: Type.Optional(Type.String({ examples: ['{{page}}'] })),
        perPage: Type.Optional(Type.String({ examples: ['{{desired number per page}}'] })),
        status: Type.Optional(Type.String({ examples: ['open'] })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.String({ examples: ['application/json'] }),
        'content-type': Type.String({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tasks',
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    tbValidator('json', NewTaskRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/:taskId',
    tbValidator('param', Type.Object({ taskId: Type.String({ examples: ['123456abc'] }) })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.String({ examples: ['application/json'] }),
        'content-type': Type.String({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tasks/:taskId',
    tbValidator('param', Type.Object({ taskId: Type.String({ examples: ['123456abc'] }) })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.String({ examples: ['application/json'] }),
        'content-type': Type.String({ examples: ['application/json'] }),
      }),
    ),
    tbValidator('json', EditTaskRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tasks/:taskId/comments',
    tbValidator('param', Type.Object({ taskId: Type.String({ examples: ['123456abc'] }) })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.String({ examples: ['application/json'] }),
        'content-type': Type.String({ examples: ['application/json'] }),
      }),
    ),
    tbValidator('json', AddCommentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )

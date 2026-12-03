import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { AddCommentRequestSchema, EditTaskRequestSchema, NewTaskRequestSchema } from '../components'

export const tasksHandler = new Hono()
  .get(
    '/tasks',
    sValidator(
      'query',
      z.object({
        'assignee.email': z
          .string()
          .meta({ examples: ['{{assigneeEmail}}'] })
          .exactOptional(),
        'target.id': z
          .string()
          .meta({ examples: ['{{targetId}}'] })
          .exactOptional(),
        context: z
          .string()
          .meta({ examples: ['{{context}}'] })
          .exactOptional(),
        page: z
          .string()
          .meta({ examples: ['{{page}}'] })
          .exactOptional(),
        perPage: z
          .string()
          .meta({ examples: ['{{desired number per page}}'] })
          .exactOptional(),
        status: z
          .string()
          .meta({ examples: ['open'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().meta({ examples: ['application/json'] }),
        'content-type': z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tasks',
    sValidator(
      'header',
      z.object({
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    sValidator('json', NewTaskRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/:taskId',
    sValidator('param', z.object({ taskId: z.string().meta({ examples: ['123456abc'] }) })),
    sValidator(
      'header',
      z.object({
        accept: z.string().meta({ examples: ['application/json'] }),
        'content-type': z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tasks/:taskId',
    sValidator('param', z.object({ taskId: z.string().meta({ examples: ['123456abc'] }) })),
    sValidator(
      'header',
      z.object({
        accept: z.string().meta({ examples: ['application/json'] }),
        'content-type': z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    sValidator('json', EditTaskRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tasks/:taskId/comments',
    sValidator('param', z.object({ taskId: z.string().meta({ examples: ['123456abc'] }) })),
    sValidator(
      'header',
      z.object({
        accept: z.string().meta({ examples: ['application/json'] }),
        'content-type': z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    sValidator('json', AddCommentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )

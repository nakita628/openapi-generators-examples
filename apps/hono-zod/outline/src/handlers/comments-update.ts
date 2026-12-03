import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const commentsUpdateHandler = new Hono().post(
  '/comments.update',
  sValidator(
    'json',
    z.object({
      id: z.uuid(),
      data: z.object({}).meta({ description: 'The body of the comment.' }).exactOptional(),
      text: z
        .string()
        .max(10000)
        .meta({ description: 'The body of the comment in markdown.', examples: ['Sounds great'] })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

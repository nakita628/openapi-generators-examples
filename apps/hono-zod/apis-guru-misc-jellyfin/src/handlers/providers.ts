import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const providersHandler = new Hono().get(
  '/Providers/Subtitles/Subtitles/:id',
  sValidator('param', z.object({ id: z.string().meta({ description: 'The item id.' }) })),
  (c) => { throw new Error('Not implemented') },
)

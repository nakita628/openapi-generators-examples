import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const providersHandler = new Hono().get(
  '/Providers/Subtitles/Subtitles/:id',
  sValidator('param', v.object({ id: v.pipe(v.string(), v.description('The item id.')) })),
  (c) => { throw new Error('Not implemented') },
)

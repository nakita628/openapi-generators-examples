import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const providersHandler = new Hono().get(
  '/Providers/Subtitles/Subtitles/:id',
  sValidator('param', type({ id: type('string').describe('The item id.') })),
  (c) => { throw new Error('Not implemented') },
)

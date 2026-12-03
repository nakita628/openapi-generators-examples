import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CreatenewsessionRequestSchema, EditsessionRequestSchema } from '../components'

export const sessionsHandler = new Hono()
  .get(
    '/sessions',
    sValidator(
      'query',
      z.object({ items: z.string().meta({ examples: ['namespace1.key1,namespace2.key2'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/sessions', sValidator('json', CreatenewsessionRequestSchema), (c) => { throw new Error('Not implemented') })
  .patch('/sessions', sValidator('json', EditsessionRequestSchema), (c) => { throw new Error('Not implemented') })

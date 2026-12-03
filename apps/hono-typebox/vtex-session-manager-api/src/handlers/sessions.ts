import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { CreatenewsessionRequestSchema, EditsessionRequestSchema } from '../components'

export const sessionsHandler = new Hono()
  .get(
    '/sessions',
    tbValidator(
      'query',
      Type.Object({ items: Type.String({ examples: ['namespace1.key1,namespace2.key2'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/sessions', tbValidator('json', CreatenewsessionRequestSchema), (c) => { throw new Error('Not implemented') })
  .patch('/sessions', tbValidator('json', EditsessionRequestSchema), (c) => { throw new Error('Not implemented') })

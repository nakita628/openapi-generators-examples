import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { CreateSearchRequestSchema } from '../components'

export const enginesHandler = new Hono()
  .get('/engines', (c) => { throw new Error('Not implemented') })
  .get(
    '/engines/:engine_id',
    tbValidator('param', Type.Object({ engine_id: Type.String({ examples: ['davinci'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/engines/:engine_id/search',
    tbValidator('param', Type.Object({ engine_id: Type.String({ examples: ['davinci'] }) })),
    tbValidator('json', CreateSearchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CreateSearchRequestSchema } from '../components'

export const enginesHandler = new Hono()
  .get('/engines', (c) => { throw new Error('Not implemented') })
  .get(
    '/engines/:engine_id',
    sValidator(
      'param',
      v.object({ engine_id: v.pipe(v.string(), v.metadata({ examples: ['davinci'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/engines/:engine_id/search',
    sValidator(
      'param',
      v.object({ engine_id: v.pipe(v.string(), v.metadata({ examples: ['davinci'] })) }),
    ),
    sValidator('json', CreateSearchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )

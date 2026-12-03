import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ImageUrlSchema } from '../components'

export const modelsHandler = new Hono()
  .get('/models', (c) => { throw new Error('Not implemented') })
  .post(
    '/models/:model/analyze',
    sValidator('param', v.object({ model: v.string() })),
    sValidator(
      'query',
      v.object({ language: v.optional(v.picklist(['en', 'es', 'ja', 'pt', 'zh']), 'en') }),
    ),
    sValidator('json', ImageUrlSchema),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ImageUrlSchema } from '../components'

export const modelsHandler = new Hono()
  .get('/models', (c) => { throw new Error('Not implemented') })
  .post(
    '/models/:model/analyze',
    sValidator('param', z.object({ model: z.string() })),
    sValidator(
      'query',
      z.object({ language: z.enum(['en', 'es', 'ja', 'pt', 'zh']).default('en').exactOptional() }),
    ),
    sValidator('json', ImageUrlSchema),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ImageUrlSchema } from '../components'

export const modelsHandler = new Hono()
  .get('/models', (c) => { throw new Error('Not implemented') })
  .post(
    '/models/:model/analyze',
    sValidator('param', type({ model: 'string' })),
    sValidator('query', type({ 'language?': "'en' | 'es' | 'ja' | 'pt' | 'zh'" })),
    sValidator('json', ImageUrlSchema),
    (c) => { throw new Error('Not implemented') },
  )

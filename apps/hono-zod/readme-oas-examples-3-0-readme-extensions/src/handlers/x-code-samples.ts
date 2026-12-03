import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { TagSchema } from '../components'

export const xCodeSamplesHandler = new Hono()
  .get('/x-code-samples', (c) => { throw new Error('Not implemented') })
  .post('/x-code-samples', sValidator('json', TagSchema), (c) => { throw new Error('Not implemented') })

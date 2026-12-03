import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { TagSchema } from '../components'

export const xCodeSamplesHandler = new Hono()
  .get('/x-code-samples', (c) => { throw new Error('Not implemented') })
  .post('/x-code-samples', tbValidator('json', TagSchema), (c) => { throw new Error('Not implemented') })

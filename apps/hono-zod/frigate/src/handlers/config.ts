import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { AppConfigSetBodySchema } from '../components'

export const configHandler = new Hono()
  .get('/config/schema.json', (c) => { throw new Error('Not implemented') })
  .get('/config', (c) => { throw new Error('Not implemented') })
  .get('/config/raw_paths', (c) => { throw new Error('Not implemented') })
  .get('/config/raw', (c) => { throw new Error('Not implemented') })
  .post('/config/save', sValidator('query', z.object({ save_option: z.string() })), (c) => { throw new Error('Not implemented') })
  .put('/config/set', sValidator('json', AppConfigSetBodySchema), (c) => { throw new Error('Not implemented') })

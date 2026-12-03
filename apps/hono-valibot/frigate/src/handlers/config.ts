import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { AppConfigSetBodySchema } from '../components'

export const configHandler = new Hono()
  .get('/config/schema.json', (c) => { throw new Error('Not implemented') })
  .get('/config', (c) => { throw new Error('Not implemented') })
  .get('/config/raw_paths', (c) => { throw new Error('Not implemented') })
  .get('/config/raw', (c) => { throw new Error('Not implemented') })
  .post('/config/save', sValidator('query', v.object({ save_option: v.string() })), (c) => { throw new Error('Not implemented') })
  .put('/config/set', sValidator('json', AppConfigSetBodySchema), (c) => { throw new Error('Not implemented') })

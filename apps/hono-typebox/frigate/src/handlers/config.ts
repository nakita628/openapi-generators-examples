import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { AppConfigSetBodySchema } from '../components'

export const configHandler = new Hono()
  .get('/config/schema.json', (c) => { throw new Error('Not implemented') })
  .get('/config', (c) => { throw new Error('Not implemented') })
  .get('/config/raw_paths', (c) => { throw new Error('Not implemented') })
  .get('/config/raw', (c) => { throw new Error('Not implemented') })
  .post(
    '/config/save',
    tbValidator('query', Type.Object({ save_option: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/config/set', tbValidator('json', AppConfigSetBodySchema), (c) => { throw new Error('Not implemented') })

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { AppConfigSetBodySchema } from '../components'

export const configHandler = new Hono()
  .get('/config/schema.json', (c) => { throw new Error('Not implemented') })
  .get('/config', (c) => { throw new Error('Not implemented') })
  .get('/config/raw_paths', (c) => { throw new Error('Not implemented') })
  .get('/config/raw', (c) => { throw new Error('Not implemented') })
  .post(
    '/config/save',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ save_option: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/config/set',
    sValidator('json', Schema.toStandardSchemaV1(AppConfigSetBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )

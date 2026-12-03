import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { UpsertPushProviderRequestSchema } from '../components'

export const pushProvidersHandler = new Hono()
  .get('/push_providers', (c) => { throw new Error('Not implemented') })
  .post(
    '/push_providers',
    sValidator('json', Schema.toStandardSchemaV1(UpsertPushProviderRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/push_providers/:type/:name', (c) => { throw new Error('Not implemented') })

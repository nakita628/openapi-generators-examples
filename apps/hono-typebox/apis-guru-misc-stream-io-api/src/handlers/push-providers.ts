import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { UpsertPushProviderRequestSchema } from '../components'

export const pushProvidersHandler = new Hono()
  .get('/push_providers', (c) => { throw new Error('Not implemented') })
  .post('/push_providers', tbValidator('json', UpsertPushProviderRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete('/push_providers/:type/:name', (c) => { throw new Error('Not implemented') })

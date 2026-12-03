import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { DiscoverableParticipantSchema } from '../components'

export const discoveryHandler = new Hono()
  .post('/discovery/exists', tbValidator('json', DiscoverableParticipantSchema), (c) => { throw new Error('Not implemented') })
  .get('/discovery/identifiers', (c) => { throw new Error('Not implemented') })
  .post('/discovery/receives', tbValidator('json', DiscoverableParticipantSchema), (c) => { throw new Error('Not implemented') })

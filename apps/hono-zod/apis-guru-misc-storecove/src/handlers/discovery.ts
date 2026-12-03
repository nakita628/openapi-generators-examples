import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { DiscoverableParticipantSchema } from '../components'

export const discoveryHandler = new Hono()
  .post('/discovery/exists', sValidator('json', DiscoverableParticipantSchema), (c) => { throw new Error('Not implemented') })
  .get('/discovery/identifiers', (c) => { throw new Error('Not implemented') })
  .post('/discovery/receives', sValidator('json', DiscoverableParticipantSchema), (c) => { throw new Error('Not implemented') })

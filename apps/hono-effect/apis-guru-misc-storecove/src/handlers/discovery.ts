import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DiscoverableParticipantSchema } from '../components'

export const discoveryHandler = new Hono()
  .post(
    '/discovery/exists',
    sValidator('json', Schema.toStandardSchemaV1(DiscoverableParticipantSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/discovery/identifiers', (c) => { throw new Error('Not implemented') })
  .post(
    '/discovery/receives',
    sValidator('json', Schema.toStandardSchemaV1(DiscoverableParticipantSchema)),
    (c) => { throw new Error('Not implemented') },
  )

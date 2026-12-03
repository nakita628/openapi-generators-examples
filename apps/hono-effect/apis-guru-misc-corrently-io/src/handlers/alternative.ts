import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const alternativeHandler = new Hono()
  .get(
    '/alternative/easee/lastSessions',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.optionalKey(Schema.String),
          password: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/alternative/ocpp/lastSessions', (c) => { throw new Error('Not implemented') })
  .get('/alternative/openmeter/activities', (c) => { throw new Error('Not implemented') })
  .get('/alternative/openmeter/meters', (c) => { throw new Error('Not implemented') })
  .get('/alternative/openmeter/readings', (c) => { throw new Error('Not implemented') })

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const authHandler = new Hono()
  .get('/auth/me', (c) => { throw new Error('Not implemented') })
  .post(
    '/auth/plex',
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({ authToken: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/local',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.String, password: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/auth/logout', (c) => { throw new Error('Not implemented') })
  .post(
    '/auth/reset-password',
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/reset-password/:guid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          guid: Schema.String.annotate({
            jsonSchemaExamples: ['9afef5a7-ec89-4d5f-9397-261e96970b50'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({ password: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )

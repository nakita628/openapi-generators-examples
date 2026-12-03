import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const validatedUsersHandler = new Hono()
  .post(
    '/validatedUsers',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          validatedUsers: Schema.Array(
            Schema.String.annotate({ jsonSchemaExamples: ['John Do'] }),
          ).annotate({ description: 'list of user to put in validated list' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/validatedUsers/:username',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ username: Schema.String.annotate({ jsonSchemaExamples: ['JaneDoe'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

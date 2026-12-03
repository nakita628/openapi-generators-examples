import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const authHandler = new Hono()
  .get('/auth', (c) => { throw new Error('Not implemented') })
  .post(
    '/auth',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          password: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Password to be used for login',
              jsonSchemaExamples: ['abcdef'],
            }),
          ),
          totp: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Time-based one-time password (TOTP) token, required when 2FA is enabled',
              jsonSchemaExamples: [123456],
            }),
          ),
        }).annotate({ description: 'Password to be sent to the API' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/auth', (c) => { throw new Error('Not implemented') })
  .delete(
    '/auth/session/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/auth/sessions', (c) => { throw new Error('Not implemented') })
  .get('/auth/totp', (c) => { throw new Error('Not implemented') })
  .get('/auth/app', (c) => { throw new Error('Not implemented') })

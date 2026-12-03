import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { PublicUserUpdateSchema, UserProvisionRequestSchema } from '../components'

export const settingsHandler = new Hono()
  .get(
    '/settings/users/2026-09',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ jsonSchemaExamples: [null] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/users/2026-09',
    sValidator('json', Schema.toStandardSchemaV1(UserProvisionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/users/2026-09/roles', (c) => { throw new Error('Not implemented') })
  .get('/settings/users/2026-09/seats', (c) => { throw new Error('Not implemented') })
  .get('/settings/users/2026-09/teams', (c) => { throw new Error('Not implemented') })
  .get(
    '/settings/users/2026-09/:userId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idProperty: Schema.optionalKey(
            Schema.Literals(['EMAIL', 'USER_ID']).annotate({ jsonSchemaExamples: [null] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/settings/users/2026-09/:userId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idProperty: Schema.optionalKey(
            Schema.Literals(['EMAIL', 'USER_ID']).annotate({ jsonSchemaExamples: [null] }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PublicUserUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/settings/users/2026-09/:userId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idProperty: Schema.optionalKey(
            Schema.Literals(['EMAIL', 'USER_ID']).annotate({ jsonSchemaExamples: [null] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

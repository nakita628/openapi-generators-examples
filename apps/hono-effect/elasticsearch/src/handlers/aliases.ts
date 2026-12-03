import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'
import { TypesDurationSchema, IndicesUpdateAliasesActionSchema } from '../components'

export const aliasesHandler = new Hono().post(
  '/_aliases',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        master_timeout: TypesDurationSchema.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('30s')),
        ),
        timeout: TypesDurationSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('30s'))),
      }),
    ),
  ),
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        actions: Schema.optionalKey(
          Schema.Array(IndicesUpdateAliasesActionSchema).annotate({
            description: 'Actions to perform.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)

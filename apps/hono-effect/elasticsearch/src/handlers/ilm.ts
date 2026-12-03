import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  TypesDurationSchema,
  TypesIndexNameSchema,
  TypesNameSchema,
  IlmTypesPolicySchema,
  IlmMoveToStepStepKeySchema,
} from '../components'

export const ilmHandler = new Hono()
  .get(
    '/_ilm/policy/:policy',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ policy: TypesNameSchema }))),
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_ilm/policy/:policy',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ policy: TypesNameSchema }))),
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
        Schema.Struct({ policy: Schema.optionalKey(IlmTypesPolicySchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_ilm/policy/:policy',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ policy: TypesNameSchema }))),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ilm/policy',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get('/_ilm/status', (c) => { throw new Error('Not implemented') })
  .post(
    '/_ilm/migrate_to_data_tiers',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dry_run: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('30s')),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          legacy_template_to_delete: Schema.optionalKey(Schema.String),
          node_attribute: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ilm/move/:index',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ index: TypesIndexNameSchema }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          current_step: IlmMoveToStepStepKeySchema.annotate({
            description: 'The step that the index is expected to be in.',
          }),
          next_step: IlmMoveToStepStepKeySchema.annotate({
            description: 'The step that you want to run.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ilm/start',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ilm/stop',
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
    (c) => { throw new Error('Not implemented') },
  )

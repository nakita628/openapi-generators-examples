import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'
import {
  TypesIdSchema,
  TypesDurationSchema,
  TypesScriptSchema,
  TypesNameSchema,
  TypesStoredScriptSchema,
  GlobalScriptsPainlessExecutePainlessContextSchema,
  GlobalScriptsPainlessExecutePainlessContextSetupSchema,
} from '../components'

export const scriptsHandler = new Hono()
  .get(
    '/_scripts/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TypesIdSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('30s')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_scripts/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TypesIdSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          context: Schema.optionalKey(TypesNameSchema),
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
          script: TypesStoredScriptSchema.annotate({
            description: 'The script or search template, its parameters, and its language.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_scripts/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TypesIdSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          context: Schema.optionalKey(TypesNameSchema),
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
          script: TypesStoredScriptSchema.annotate({
            description: 'The script or search template, its parameters, and its language.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_scripts/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TypesIdSchema }))),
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
    '/_scripts/:id/:context',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: TypesIdSchema, context: TypesNameSchema })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          context: Schema.optionalKey(TypesNameSchema),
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
          script: TypesStoredScriptSchema.annotate({
            description: 'The script or search template, its parameters, and its language.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_scripts/:id/:context',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: TypesIdSchema, context: TypesNameSchema })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          context: Schema.optionalKey(TypesNameSchema),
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
          script: TypesStoredScriptSchema.annotate({
            description: 'The script or search template, its parameters, and its language.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_scripts/painless/_execute',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          context: GlobalScriptsPainlessExecutePainlessContextSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('painless_test')),
          ).annotate({
            description:
              'The context that the script should run in.\nNOTE: Result ordering in the field contexts is not guaranteed.',
          }),
          context_setup: Schema.optionalKey(
            GlobalScriptsPainlessExecutePainlessContextSetupSchema.annotate({
              description:
                'Additional parameters for the `context`.\nNOTE: This parameter is required for all contexts except `painless_test`, which is the default if no value is provided for `context`.',
            }),
          ),
          script: Schema.optionalKey(
            TypesScriptSchema.annotate({ description: 'The Painless script to run.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_scripts/painless/_execute',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          context: GlobalScriptsPainlessExecutePainlessContextSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('painless_test')),
          ).annotate({
            description:
              'The context that the script should run in.\nNOTE: Result ordering in the field contexts is not guaranteed.',
          }),
          context_setup: Schema.optionalKey(
            GlobalScriptsPainlessExecutePainlessContextSetupSchema.annotate({
              description:
                'Additional parameters for the `context`.\nNOTE: This parameter is required for all contexts except `painless_test`, which is the default if no value is provided for `context`.',
            }),
          ),
          script: Schema.optionalKey(
            TypesScriptSchema.annotate({ description: 'The Painless script to run.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

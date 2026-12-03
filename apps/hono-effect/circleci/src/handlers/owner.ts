import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { BundlePayloadSchema, DecisionSettingsSchema } from '../components'

export const ownerHandler = new Hono()
  .get(
    '/owner/:ownerID/context/:context/decision',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ ownerID: Schema.String, context: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(Schema.String),
          after: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          before: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          branch: Schema.optionalKey(Schema.String),
          project_id: Schema.optionalKey(Schema.String),
          build_number: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/owner/:ownerID/context/:context/decision',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ ownerID: Schema.String, context: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ input: Schema.String, metadata: Schema.optionalKey(Schema.Struct({})) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/owner/:ownerID/context/:context/decision/settings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ ownerID: Schema.String, context: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/owner/:ownerID/context/:context/decision/settings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ ownerID: Schema.String, context: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DecisionSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/owner/:ownerID/context/:context/decision/:decisionID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ownerID: Schema.String,
          context: Schema.String,
          decisionID: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/owner/:ownerID/context/:context/decision/:decisionID/policy-bundle',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ownerID: Schema.String,
          context: Schema.String,
          decisionID: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/owner/:ownerID/context/:context/policy-bundle',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ ownerID: Schema.String, context: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/owner/:ownerID/context/:context/policy-bundle',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ ownerID: Schema.String, context: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dry: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BundlePayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/owner/:ownerID/context/:context/policy-bundle/:policyName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ownerID: Schema.String,
          context: Schema.String,
          policyName: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

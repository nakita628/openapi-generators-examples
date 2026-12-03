import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  CreateCredentialRequestSchema,
  UpdateCredentialRequestSchema,
  CredentialPurposeSchema,
} from '../components'

export const credentialsHandler = new Hono()
  .get(
    '/credentials',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.optionalKey(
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
              .check(Schema.isInt32(), Schema.isLessThanOrEqualTo(1000)),
          ),
          page_token: Schema.optionalKey(Schema.String),
          purpose: Schema.optionalKey(CredentialPurposeSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credentials',
    sValidator('json', Schema.toStandardSchemaV1(CreateCredentialRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/credentials/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/credentials/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          force: Schema.optionalKey(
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/credentials/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(UpdateCredentialRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )

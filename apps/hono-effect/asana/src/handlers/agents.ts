import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const agentsHandler = new Hono().get(
  '/agents/:agent_gid',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ agent_gid: Schema.String }))),
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        opt_pretty: Schema.optionalKey(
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
        opt_fields: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Literals([
                  'behavior_guidance',
                  'description',
                  'name',
                  'photo',
                  'photo.image_1024x1024',
                  'photo.image_128x128',
                  'photo.image_21x21',
                  'photo.image_27x27',
                  'photo.image_36x36',
                  'photo.image_60x60',
                  'resource_subtype',
                  'workspace',
                ]),
              ),
            ),
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)

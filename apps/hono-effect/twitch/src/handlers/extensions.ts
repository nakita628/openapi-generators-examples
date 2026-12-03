import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  SetExtensionConfigurationSegmentBodySchema,
  SetExtensionRequiredConfigurationBodySchema,
  SendExtensionPubSubMessageBodySchema,
  SendExtensionChatMessageBodySchema,
} from '../components'

export const extensionsHandler = new Hono()
  .get(
    '/extensions/transactions',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          extension_id: Schema.String,
          id: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          first: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          after: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extensions/configurations',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcaster_id: Schema.optionalKey(Schema.String),
          extension_id: Schema.String,
          segment: Schema.Literals(['broadcaster', 'developer', 'global']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/extensions/configurations',
    sValidator('json', Schema.toStandardSchemaV1(SetExtensionConfigurationSegmentBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/extensions/required_configuration',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ broadcaster_id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SetExtensionRequiredConfigurationBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/extensions/pubsub',
    sValidator('json', Schema.toStandardSchemaV1(SendExtensionPubSubMessageBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extensions/live',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          extension_id: Schema.String,
          first: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          after: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/extensions/jwt/secrets', (c) => { throw new Error('Not implemented') })
  .post(
    '/extensions/jwt/secrets',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          extension_id: Schema.String,
          delay: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/extensions/chat',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ broadcaster_id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SendExtensionChatMessageBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extensions',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          extension_id: Schema.String,
          extension_version: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extensions/released',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          extension_id: Schema.String,
          extension_version: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

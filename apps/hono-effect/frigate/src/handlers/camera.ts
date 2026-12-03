import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { CameraSetBodySchema } from '../components'

export const cameraHandler = new Hono()
  .put(
    '/camera/:camera_name/set/:feature/:sub_command',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          camera_name: Schema.String,
          feature: Schema.String,
          sub_command: Schema.Union([
            Schema.String,
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Null),
            ),
          ]),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CameraSetBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/camera/:camera_name/set/:feature',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ camera_name: Schema.String, feature: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sub_command: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CameraSetBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )

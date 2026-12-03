import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const removeClientDeviceHandler = new Hono().post(
  '/remove_client_device',
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        device_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: 'The ID of the device to remove.\n', jsonSchemaExamples: [2] }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)

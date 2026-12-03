import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { SimpleSuccessResponse } from '../components'

export const removeClientDeviceHandler = new Hono().post(
  '/remove_client_device',
  describeRoute({
    operationId: 'remove-client-device',
    summary: 'Remove a registered device',
    tags: ['mobile'],
    description:
      'Mobile devices use this endpoint to remove their device record\nregistered using [`POST /register_client_device`](/api/register-client-device)\nwhen the user logs out.\n\nThis endpoint is currently not useful for clients other than mobile.\n\n**Changes**: New in Zulip 12.0 (feature level 470).\n',
    responses: { '200': SimpleSuccessResponse },
  }),
  validator(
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

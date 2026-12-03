import { t, type UnwrapSchema } from 'elysia'
import { JsonSuccessBaseSchema } from '../../components/schemas'

export const RegisterClientDeviceModel = {
  registerClientDeviceResponse200: t.Intersect([
    JsonSuccessBaseSchema,
    t.Object(
      {
        result: t.Optional(t.Unknown()),
        msg: t.Optional(t.Unknown()),
        ignored_parameters_unsupported: t.Optional(t.Unknown()),
        device_id: t.Integer({
          maximum: 9007199254740991,
          description: 'The ID of the newly registered device.\n',
        }),
      },
      { additionalProperties: false, example: { msg: '', device_id: 2, result: 'success' } },
    ),
  ]),
} as const

export type RegisterClientDeviceModel = {
  [k in keyof typeof RegisterClientDeviceModel]: UnwrapSchema<(typeof RegisterClientDeviceModel)[k]>
}

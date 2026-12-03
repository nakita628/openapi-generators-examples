import { t, type UnwrapSchema } from 'elysia'
import { CodedErrorSchema, JsonSuccessBaseSchema } from '../../components/schemas'

export const GetStreamIdModel = {
  getStreamIdQuery: t.Object({ stream: t.String() }),
  getStreamIdResponse200: t.Intersect([
    JsonSuccessBaseSchema,
    t.Object(
      {
        result: t.Optional(t.Unknown()),
        msg: t.Optional(t.Unknown()),
        ignored_parameters_unsupported: t.Optional(t.Unknown()),
        stream_id: t.Optional(
          t.Integer({ maximum: 9007199254740991, description: 'The ID of the given channel.\n' }),
        ),
      },
      { additionalProperties: false, example: { msg: '', result: 'success', stream_id: 15 } },
    ),
  ]),
  getStreamIdResponse400: t.Intersect([CodedErrorSchema, t.Unknown()]),
} as const

export type GetStreamIdModel = {
  [k in keyof typeof GetStreamIdModel]: UnwrapSchema<(typeof GetStreamIdModel)[k]>
}

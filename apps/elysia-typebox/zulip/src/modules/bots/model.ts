import { t, type UnwrapSchema } from 'elysia'
import { CodedErrorSchema, JsonSuccessBaseSchema } from '../../components/schemas'

export const BotsModel = {
  getBotApiKeyParams: t.Object({ bot_id: t.Integer({ maximum: 9007199254740991 }) }),
  getBotApiKeyResponse200: t.Intersect([
    JsonSuccessBaseSchema,
    t.Object(
      {
        result: t.Optional(t.Unknown()),
        msg: t.Optional(t.Unknown()),
        ignored_parameters_unsupported: t.Optional(t.Unknown()),
        api_key: t.Optional(t.String({ description: 'The API key for the bot.\n' })),
      },
      {
        additionalProperties: false,
        example: { msg: '', result: 'success', api_key: 'hkA04ZYcqXKalvYMA8OeXSfzUOLrtbZv' },
      },
    ),
  ]),
  getBotApiKeyResponse400: t.Intersect([CodedErrorSchema, t.Unknown()]),
  regenerateBotApiKeyParams: t.Object({ bot_id: t.Integer({ maximum: 9007199254740991 }) }),
  regenerateBotApiKeyResponse200: t.Intersect([
    JsonSuccessBaseSchema,
    t.Object(
      {
        result: t.Optional(t.Unknown()),
        msg: t.Optional(t.Unknown()),
        ignored_parameters_unsupported: t.Optional(t.Unknown()),
        api_key: t.Optional(t.String({ description: 'The new API key for the bot.\n' })),
      },
      {
        additionalProperties: false,
        example: { msg: '', result: 'success', api_key: 'hkA04ZYcqXKalvYMA8OeXSfzUOLrtbZv' },
      },
    ),
  ]),
  regenerateBotApiKeyResponse400: t.Intersect([CodedErrorSchema, t.Unknown()]),
} as const

export type BotsModel = { [k in keyof typeof BotsModel]: UnwrapSchema<(typeof BotsModel)[k]> }

import { t, type UnwrapSchema } from 'elysia'
import { CodedErrorSchema, JsonSuccessBaseSchema } from '../../components/schemas'

export const BotStorageModel = {
  getBotStorageQuery: t.Object({
    keys: t.Optional(t.ArrayString(t.String(), { example: ['foo'] })),
  }),
  getBotStorageResponse200: t.Intersect([
    JsonSuccessBaseSchema,
    t.Object(
      {
        result: t.Optional(t.Unknown()),
        msg: t.Optional(t.Unknown()),
        ignored_parameters_unsupported: t.Optional(t.Unknown()),
        storage: t.Optional(
          t.Record(
            t.String(),
            t.String({ description: '`{key}`: The stored string value for this key.\n' }),
            {
              description:
                'A dictionary with string key-value pairs of\ndata stored for the bot user.\n\nIf the `keys` parameter was passed, then only\nthe key-value pairs matching the list of keys\nwill be returned.\n',
            },
          ),
        ),
      },
      {
        additionalProperties: false,
        example: { result: 'success', msg: '', storage: { foo: 'bar' } },
      },
    ),
  ]),
  getBotStorageResponse400: t.Union([
    t.Intersect([CodedErrorSchema, t.Unknown()]),
    t.Intersect([CodedErrorSchema, t.Unknown()]),
  ]),
  updateBotStorageBody: t.Object({
    storage: t.Record(t.String(), t.String(), {
      example: { foo: 'bar' },
      description:
        "A JSON-encoded dictionary mapping string keys to string values\nthat will be added to the bot's storage.\n\nIf the bot's storage already has a specific key, then the value\nstored for that key will be updated for the new value.\n",
    }),
  }),
  updateBotStorageResponse400: t.Union([
    t.Intersect([CodedErrorSchema, t.Unknown()]),
    t.Intersect([CodedErrorSchema, t.Unknown()]),
  ]),
  removeBotStorageBody: t.Object({
    keys: t.Optional(
      t.ArrayQuery(t.String(), {
        example: ['foo'],
        description:
          "A JSON-encoded list of keys to delete from the bot's storage.\n\nIf not provided, then all data that's stored for the bot is\ndeleted.\n",
      }),
    ),
  }),
  removeBotStorageResponse400: t.Union([
    t.Intersect([CodedErrorSchema, t.Unknown()]),
    t.Intersect([CodedErrorSchema, t.Unknown()]),
  ]),
} as const

export type BotStorageModel = {
  [k in keyof typeof BotStorageModel]: UnwrapSchema<(typeof BotStorageModel)[k]>
}

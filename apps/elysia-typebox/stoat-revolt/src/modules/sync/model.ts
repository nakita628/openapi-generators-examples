import { t, type UnwrapSchema } from 'elysia'
import { ChannelUnreadSchema } from '../../components/schemas'

export const SyncModel = {
  get_settings_fetchResponse200: t.Record(
    t.String(),
    t.Tuple([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.String()]),
  ),
  set_settings_setQuery: t.Object({
    timestamp: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                description: 'Timestamp of settings change.\n\nUsed to avoid feedback loops.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
  }),
  set_settings_setBody: t.Record(t.String(), t.String()),
  get_unreads_unreadsResponse200: t.Array(ChannelUnreadSchema),
} as const

export type SyncModel = { [k in keyof typeof SyncModel]: UnwrapSchema<(typeof SyncModel)[k]> }

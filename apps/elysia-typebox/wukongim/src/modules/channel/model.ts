import { t, type UnwrapSchema } from 'elysia'

export const ChannelModel = {
  getChannelMax_message_seqQuery: t.Object({
    channel_id: t.String(),
    channel_type: t
      .Transform(
        t.Union([
          t.Union([t.Literal('1'), t.Literal('2')]),
          t.UnionEnum([1, 2], { default: undefined }),
        ]),
      )
      .Decode((v): 1 | 2 => (typeof v === 'string' ? JSON.parse(v) : v))
      .Encode((v) => v),
  }),
  getChannelMax_message_seqResponse200: t.Object({
    message_seq: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 12345,
        description: 'Maximum message sequence number',
      }),
    ),
  }),
  getChannelLast_messageQuery: t.Object({
    channel_id: t.String(),
    channel_type: t
      .Transform(
        t.Union([
          t.Union([t.Literal('1'), t.Literal('2')]),
          t.UnionEnum([1, 2], { default: undefined }),
        ]),
      )
      .Decode((v): 1 | 2 => (typeof v === 'string' ? JSON.parse(v) : v))
      .Encode((v) => v),
    login_uid: t.Optional(t.String()),
  }),
  getChannelWhitelistQuery: t.Object({
    channel_id: t.String(),
    channel_type: t.Integer({ format: 'int8', maximum: 9007199254740991 }),
  }),
  getChannelWhitelistResponse200: t.Array(t.String()),
} as const

export type ChannelModel = {
  [k in keyof typeof ChannelModel]: UnwrapSchema<(typeof ChannelModel)[k]>
}

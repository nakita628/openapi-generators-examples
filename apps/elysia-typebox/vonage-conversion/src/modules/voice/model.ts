import { t, type UnwrapSchema } from 'elysia'

export const VoiceModel = {
  voiceConversionQuery: t.Object({
    'message-id': t.String(),
    delivered: t
      .Transform(
        t.Union([
          t.Union([t.Literal('true'), t.Literal('false'), t.Literal('0'), t.Literal('1')]),
          t.Union([t.Literal(true), t.Literal(false), t.Literal(0), t.Literal(1)]),
        ]),
      )
      .Decode((v): true | false | 0 | 1 => (typeof v === 'string' ? JSON.parse(v) : v))
      .Encode((v) => v),
    timestamp: t.String(),
  }),
} as const

export type VoiceModel = { [k in keyof typeof VoiceModel]: UnwrapSchema<(typeof VoiceModel)[k]> }

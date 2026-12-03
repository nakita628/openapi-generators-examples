import { t, type UnwrapSchema } from 'elysia'

export const VoiceModel = {
  VoiceQuery: t.Object({
    to: t.String(),
    text: t.String({ maxLength: 10000 }),
    xml: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('1'), t.Literal('0')]),
            t.UnionEnum([1, 0], { default: undefined }),
          ]),
        )
        .Decode((v): 1 | 0 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    from: t.Optional(t.String()),
  }),
} as const

export type VoiceModel = { [k in keyof typeof VoiceModel]: UnwrapSchema<(typeof VoiceModel)[k]> }

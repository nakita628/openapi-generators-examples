import { t, type UnwrapSchema } from 'elysia'

export const UsAutocompletionsModel = {
  autocompletionQuery: t.Object({
    case: t.Optional(t.UnionEnum(['upper', 'proper'], { default: 'upper' })),
    valid_addresses: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('true'), t.Literal('false')]),
            t.Union([t.Literal(true), t.Literal(false)], { default: false }),
          ]),
        )
        .Decode((v): true | false => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
  }),
} as const

export type UsAutocompletionsModel = {
  [k in keyof typeof UsAutocompletionsModel]: UnwrapSchema<(typeof UsAutocompletionsModel)[k]>
}

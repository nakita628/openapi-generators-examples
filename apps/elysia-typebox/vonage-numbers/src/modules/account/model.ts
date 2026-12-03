import { t, type UnwrapSchema } from 'elysia'

export const AccountModel = {
  getOwnedNumbersQuery: t.Object({
    application_id: t.Optional(t.String()),
    has_application: t.Optional(t.Boolean()),
    country: t.Optional(
      t.String({
        minLength: 2,
        maxLength: 2,
        example: 'GB',
        description: 'The two character country code in ISO 3166-1 alpha-2 format',
      }),
    ),
    pattern: t.Optional(t.String()),
    search_pattern: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('0'), t.Literal('1'), t.Literal('2')]),
            t.UnionEnum([0, 1, 2], { default: 0 }),
          ]),
        )
        .Decode((v): 0 | 1 | 2 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    size: t.Optional(t.Integer({ maximum: 100, default: 10 })),
    index: t.Optional(t.Integer({ maximum: 9007199254740991, default: 1 })),
  }),
} as const

export type AccountModel = {
  [k in keyof typeof AccountModel]: UnwrapSchema<(typeof AccountModel)[k]>
}

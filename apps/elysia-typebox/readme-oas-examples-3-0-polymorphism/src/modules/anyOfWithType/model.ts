import { t, type UnwrapSchema } from 'elysia'

export const AnyOfWithTypeModel = {
  postAnyOfWithTypeBody: t.Object({
    event: t.Optional(
      t.Union([
        t.String({ title: 'First type of primitive' }),
        t.String({ title: 'Second type of primitive' }),
      ]),
    ),
  }),
} as const

export type AnyOfWithTypeModel = {
  [k in keyof typeof AnyOfWithTypeModel]: UnwrapSchema<(typeof AnyOfWithTypeModel)[k]>
}

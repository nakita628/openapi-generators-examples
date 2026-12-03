import { t, type UnwrapSchema } from 'elysia'

export const ContactsModel = {
  ContactsGetQuery: t.Object({
    action: t.Literal('read'),
    json: t.Optional(
      t
        .Transform(
          t.Union([t.Union([t.Literal('0'), t.Literal('1')]), t.UnionEnum([0, 1], { default: 0 })]),
        )
        .Decode((v): 0 | 1 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
  }),
  ContactsGetResponse200: t.String({ example: '"1";"Tommy Tester";"0049179876543210"' }),
  ContactsPOSTQuery: t.Object({
    action: t.UnionEnum(['del', 'write'], { default: undefined }),
    json: t.Optional(
      t
        .Transform(
          t.Union([t.Union([t.Literal('0'), t.Literal('1')]), t.UnionEnum([0, 1], { default: 0 })]),
        )
        .Decode((v): 0 | 1 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    id: t.Optional(t.String()),
    nick: t.Optional(t.String()),
    empfaenger: t.Optional(t.String()),
    email: t.Optional(t.String()),
  }),
  ContactsPOSTResponse200: t.String({ example: 152 }),
} as const

export type ContactsModel = {
  [k in keyof typeof ContactsModel]: UnwrapSchema<(typeof ContactsModel)[k]>
}

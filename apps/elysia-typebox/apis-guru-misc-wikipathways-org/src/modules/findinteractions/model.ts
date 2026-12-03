import { t, type UnwrapSchema } from 'elysia'

export const FindinteractionsModel = {
  getFindInteractionsQuery: t.Object({
    query: t.String(),
    format: t.Optional(
      t.UnionEnum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf'], { default: 'xml' }),
    ),
  }),
} as const

export type FindinteractionsModel = {
  [k in keyof typeof FindinteractionsModel]: UnwrapSchema<(typeof FindinteractionsModel)[k]>
}

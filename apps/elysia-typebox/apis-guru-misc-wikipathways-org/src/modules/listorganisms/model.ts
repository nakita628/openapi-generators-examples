import { t, type UnwrapSchema } from 'elysia'

export const ListorganismsModel = {
  getListOrganismsQuery: t.Object({
    format: t.Optional(
      t.UnionEnum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf'], { default: 'xml' }),
    ),
  }),
} as const

export type ListorganismsModel = {
  [k in keyof typeof ListorganismsModel]: UnwrapSchema<(typeof ListorganismsModel)[k]>
}

import { t, type UnwrapSchema } from 'elysia'
import { NamespaceSchema } from '../../components/schemas'

export const NamespacesModel = {
  GetNamespacesQuery: t.Object({
    region: t.Optional(t.String()),
    namespace: t.Optional(t.String()),
    wait: t.Optional(t.String()),
    stale: t.Optional(t.String()),
    prefix: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    next_token: t.Optional(t.String()),
  }),
  GetNamespacesHeaders: t.Object({
    index: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'x-nomad-token': t.Optional(t.String()),
  }),
  GetNamespacesResponse200: t.Array(NamespaceSchema),
} as const

export type NamespacesModel = {
  [k in keyof typeof NamespacesModel]: UnwrapSchema<(typeof NamespacesModel)[k]>
}

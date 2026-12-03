import { t, type UnwrapSchema } from 'elysia'

export const NamespaceModel = {
  CreateNamespaceQuery: t.Object({
    region: t.Optional(t.String()),
    namespace: t.Optional(t.String()),
    idempotency_token: t.Optional(t.String()),
  }),
  CreateNamespaceHeaders: t.Object({ 'x-nomad-token': t.Optional(t.String()) }),
  GetNamespaceParams: t.Object({ namespaceName: t.String() }),
  GetNamespaceQuery: t.Object({
    region: t.Optional(t.String()),
    namespace: t.Optional(t.String()),
    wait: t.Optional(t.String()),
    stale: t.Optional(t.String()),
    prefix: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    next_token: t.Optional(t.String()),
  }),
  GetNamespaceHeaders: t.Object({
    index: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'x-nomad-token': t.Optional(t.String()),
  }),
  PostNamespaceParams: t.Object({ namespaceName: t.String() }),
  PostNamespaceQuery: t.Object({
    region: t.Optional(t.String()),
    namespace: t.Optional(t.String()),
    idempotency_token: t.Optional(t.String()),
  }),
  PostNamespaceHeaders: t.Object({ 'x-nomad-token': t.Optional(t.String()) }),
  DeleteNamespaceParams: t.Object({ namespaceName: t.String() }),
  DeleteNamespaceQuery: t.Object({
    region: t.Optional(t.String()),
    namespace: t.Optional(t.String()),
    idempotency_token: t.Optional(t.String()),
  }),
  DeleteNamespaceHeaders: t.Object({ 'x-nomad-token': t.Optional(t.String()) }),
} as const

export type NamespaceModel = {
  [k in keyof typeof NamespaceModel]: UnwrapSchema<(typeof NamespaceModel)[k]>
}

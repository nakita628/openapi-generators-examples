import { t, type UnwrapSchema } from 'elysia'

export const DomainsModel = {
  Domains_GetQuery: t.Object({
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    type: t.Optional(t.UnionEnum(['system', 'go', 'personal', 'dedicated'], { default: 'system' })),
    name: t.Optional(t.String()),
  }),
  Domains_CountQuery: t.Object({
    type: t.Optional(t.UnionEnum(['system', 'go', 'personal', 'dedicated'], { default: 'system' })),
    name: t.Optional(t.String()),
  }),
  getDomainsByIdParams: t.Object({ id: t.Integer({ format: 'int64', maximum: 9007199254740991 }) }),
  Domains_UpdateParams: t.Object({ id: t.Integer({ format: 'int64', maximum: 9007199254740991 }) }),
  Domains_DeleteParams: t.Object({ id: t.Integer({ format: 'int64', maximum: 9007199254740991 }) }),
} as const

export type DomainsModel = {
  [k in keyof typeof DomainsModel]: UnwrapSchema<(typeof DomainsModel)[k]>
}

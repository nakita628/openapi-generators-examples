import { t, type UnwrapSchema } from 'elysia'

export const DomainsModel = {
  Domains_ListParams: t.Object({ tenantID: t.String() }),
  Domains_ListQuery: t.Object({ $filter: t.Optional(t.String()), 'api-version': t.String() }),
  Domains_GetParams: t.Object({ domainName: t.String(), tenantID: t.String() }),
  Domains_GetQuery: t.Object({ 'api-version': t.String() }),
} as const

export type DomainsModel = {
  [k in keyof typeof DomainsModel]: UnwrapSchema<(typeof DomainsModel)[k]>
}

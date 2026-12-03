import { t, type UnwrapSchema } from 'elysia'

export const DomainsModel = {
  domainsListQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    after: t.Optional(t.String()),
    before: t.Optional(t.String()),
  }),
  domainsGetParams: t.Object({ domain_id: t.String() }),
  domainsRemoveParams: t.Object({ domain_id: t.String() }),
  domainsUpdateParams: t.Object({ domain_id: t.String() }),
  domainsVerifyParams: t.Object({ domain_id: t.String() }),
  domainsEnableForgeParams: t.Object({ domain_id: t.String() }),
  domainsGetClaimParams: t.Object({ domain_id: t.String() }),
  domainsVerifyClaimParams: t.Object({ domain_id: t.String() }),
} as const

export type DomainsModel = {
  [k in keyof typeof DomainsModel]: UnwrapSchema<(typeof DomainsModel)[k]>
}

import { t, type UnwrapSchema } from 'elysia'

export const DomainsModel = {
  checkDomainParams: t.Object({ domain: t.String() }),
  checkDomainResponse200: t.Object({ isAvailable: t.Optional(t.Boolean()) }),
  domainRankParams: t.Object({ domain: t.String() }),
  domainRankResponse200: t.Object({ rank: t.Optional(t.Number()) }),
  whoisParams: t.Object({ domain: t.String() }),
  whoisQuery: t.Object({
    format: t.Optional(t.UnionEnum(['raw', 'formatted', 'json'], { default: undefined })),
  }),
} as const

export type DomainsModel = {
  [k in keyof typeof DomainsModel]: UnwrapSchema<(typeof DomainsModel)[k]>
}

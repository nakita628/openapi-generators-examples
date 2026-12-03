import { t, type UnwrapSchema } from 'elysia'

export const DomainsModel = {
  getDomainVerifyParams: t.Object({ domain: t.String() }),
  CheckDomainVerifyParams: t.Object({ domain: t.String() }),
  removeDomainVerifyParams: t.Object({ domain: t.String() }),
} as const

export type DomainsModel = {
  [k in keyof typeof DomainsModel]: UnwrapSchema<(typeof DomainsModel)[k]>
}

import { t, type UnwrapSchema } from 'elysia'
import { DomainSchema } from '../../components/schemas'

export const DomainsModel = {
  GetDomainsResponse200: t.Array(DomainSchema),
  GetDomainParams: t.Object({ domainId: t.String({ format: 'uuid' }) }),
} as const

export type DomainsModel = {
  [k in keyof typeof DomainsModel]: UnwrapSchema<(typeof DomainsModel)[k]>
}

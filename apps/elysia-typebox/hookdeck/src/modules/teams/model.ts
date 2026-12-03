import { t, type UnwrapSchema } from 'elysia'

export const TeamsModel = { deleteCustomDomainParams: t.Object({ domain_id: t.String() }) } as const

export type TeamsModel = { [k in keyof typeof TeamsModel]: UnwrapSchema<(typeof TeamsModel)[k]> }

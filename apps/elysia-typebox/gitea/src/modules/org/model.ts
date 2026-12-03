import { t, type UnwrapSchema } from 'elysia'

export const OrgModel = { createOrgRepoDeprecatedParams: t.Object({ org: t.String() }) } as const

export type OrgModel = { [k in keyof typeof OrgModel]: UnwrapSchema<(typeof OrgModel)[k]> }

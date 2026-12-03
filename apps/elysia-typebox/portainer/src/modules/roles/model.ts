import { t, type UnwrapSchema } from 'elysia'
import { PortainerRoleSchema } from '../../components/schemas'

export const RolesModel = { RoleListResponse200: t.Array(PortainerRoleSchema) } as const

export type RolesModel = { [k in keyof typeof RolesModel]: UnwrapSchema<(typeof RolesModel)[k]> }

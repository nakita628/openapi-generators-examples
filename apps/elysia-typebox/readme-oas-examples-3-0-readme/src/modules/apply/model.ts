import { t, type UnwrapSchema } from 'elysia'
import { JobOpeningSchema } from '../../components/schemas'

export const ApplyModel = { getOpenRolesResponse200: t.Array(JobOpeningSchema) } as const

export type ApplyModel = { [k in keyof typeof ApplyModel]: UnwrapSchema<(typeof ApplyModel)[k]> }

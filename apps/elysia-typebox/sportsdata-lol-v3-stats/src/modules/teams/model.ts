import { t, type UnwrapSchema } from 'elysia'
import { TeamSchema } from '../../components/schemas'

export const TeamsModel = {
  TeamsParams: t.Object({ format: t.UnionEnum(['xml', 'json'], { default: 'xml' }) }),
  TeamsResponse200: t.Array(TeamSchema),
} as const

export type TeamsModel = { [k in keyof typeof TeamsModel]: UnwrapSchema<(typeof TeamsModel)[k]> }

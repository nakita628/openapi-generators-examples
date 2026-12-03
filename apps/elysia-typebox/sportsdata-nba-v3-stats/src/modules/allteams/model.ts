import { t, type UnwrapSchema } from 'elysia'
import { TeamSchema } from '../../components/schemas'

export const AllteamsModel = {
  TeamsAllParams: t.Object({ format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }) }),
  TeamsAllResponse200: t.Array(TeamSchema),
} as const

export type AllteamsModel = {
  [k in keyof typeof AllteamsModel]: UnwrapSchema<(typeof AllteamsModel)[k]>
}

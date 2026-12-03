import { t, type UnwrapSchema } from 'elysia'
import { TeamRecordSchema } from '../../components/schemas'

export const RecordsModel = {
  getTeamRecordsQuery: t.Object({
    year: t.Optional(t.Integer({ minimum: 1869, maximum: 9007199254740991 })),
    team: t.Optional(t.String()),
    conference: t.Optional(t.String()),
  }),
  getTeamRecordsResponse200: t.Array(TeamRecordSchema),
} as const

export type RecordsModel = {
  [k in keyof typeof RecordsModel]: UnwrapSchema<(typeof RecordsModel)[k]>
}

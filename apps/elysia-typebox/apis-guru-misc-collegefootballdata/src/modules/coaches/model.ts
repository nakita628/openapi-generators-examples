import { t, type UnwrapSchema } from 'elysia'
import { CoachSchema } from '../../components/schemas'

export const CoachesModel = {
  getCoachesQuery: t.Object({
    firstName: t.Optional(t.String()),
    lastName: t.Optional(t.String()),
    team: t.Optional(t.String()),
    year: t.Optional(t.Integer({ minimum: 1869, maximum: 9007199254740991 })),
    minYear: t.Optional(t.Integer({ minimum: 1869, maximum: 9007199254740991 })),
    maxYear: t.Optional(t.Integer({ minimum: 1869, maximum: 9007199254740991 })),
  }),
  getCoachesResponse200: t.Array(CoachSchema),
} as const

export type CoachesModel = {
  [k in keyof typeof CoachesModel]: UnwrapSchema<(typeof CoachesModel)[k]>
}

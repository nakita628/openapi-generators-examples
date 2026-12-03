import { t, type UnwrapSchema } from 'elysia'
import { DriveSchema } from '../../components/schemas'

export const DrivesModel = {
  getDrivesQuery: t.Object({
    seasonType: t.Optional(t.String({ default: 'regular' })),
    year: t.Integer({ minimum: 2001, maximum: 9007199254740991 }),
    week: t.Optional(t.Integer({ minimum: 1, maximum: 16 })),
    team: t.Optional(t.String()),
    offense: t.Optional(t.String()),
    defense: t.Optional(t.String()),
    conference: t.Optional(t.String()),
    offenseConference: t.Optional(t.String()),
    defenseConference: t.Optional(t.String()),
    classification: t.Optional(t.String()),
  }),
  getDrivesResponse200: t.Array(DriveSchema),
} as const

export type DrivesModel = { [k in keyof typeof DrivesModel]: UnwrapSchema<(typeof DrivesModel)[k]> }

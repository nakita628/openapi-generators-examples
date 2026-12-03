import { t, type UnwrapSchema } from 'elysia'
import {
  AntennaSchema,
  EnvironmentSchema,
  ModelSchema,
  OutputSchema,
  PointSchema,
  ReceiverSchema,
  TransmitterSchema,
} from '../../components/schemas'

export const PointsModel = {
  pointsBody: t.Object({
    antenna: t.Optional(AntennaSchema),
    environment: t.Optional(EnvironmentSchema),
    model: t.Optional(ModelSchema),
    network: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 24,
        description: 'Network name/group',
        default: 'Testing',
      }),
    ),
    output: t.Optional(OutputSchema),
    points: t.Optional(t.Array(PointSchema)),
    receiver: t.Optional(ReceiverSchema),
    site: t.Optional(
      t.String({ minLength: 1, maxLength: 24, description: 'Site name', default: 'Points' }),
    ),
    transmitter: t.Optional(TransmitterSchema),
  }),
} as const

export type PointsModel = { [k in keyof typeof PointsModel]: UnwrapSchema<(typeof PointsModel)[k]> }

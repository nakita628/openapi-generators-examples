import { t, type UnwrapSchema } from 'elysia'
import {
  AntennaSchema,
  EnvironmentSchema,
  ModelSchema,
  OutputSchema,
  ReceiverSchema,
  TransmitterSchema,
} from '../../components/schemas'

export const PathModel = {
  pathBody: t.Object({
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
    receiver: t.Optional(ReceiverSchema),
    site: t.Optional(
      t.String({ minLength: 1, maxLength: 24, description: 'Site name', default: 'Link' }),
    ),
    transmitter: t.Optional(TransmitterSchema),
  }),
} as const

export type PathModel = { [k in keyof typeof PathModel]: UnwrapSchema<(typeof PathModel)[k]> }

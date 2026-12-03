import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  AntennaSchema,
  EnvironmentSchema,
  ModelSchema,
  OutputSchema,
  PointSchema,
  ReceiverSchema,
  TransmitterSchema,
} from '../components'

export const pointsHandler = new Hono().post(
  '/points',
  sValidator(
    'json',
    z.object({
      antenna: AntennaSchema.exactOptional(),
      environment: EnvironmentSchema.exactOptional(),
      model: ModelSchema.exactOptional(),
      network: z
        .string()
        .min(1)
        .max(24)
        .default('Testing')
        .meta({ description: 'Network name/group' })
        .exactOptional(),
      output: OutputSchema.exactOptional(),
      points: z.array(PointSchema).exactOptional(),
      receiver: ReceiverSchema.exactOptional(),
      site: z
        .string()
        .min(1)
        .max(24)
        .default('Points')
        .meta({ description: 'Site name' })
        .exactOptional(),
      transmitter: TransmitterSchema.exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

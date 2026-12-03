import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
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
  describeRoute({
    description:
      'The points function tests many transmitters and one receiver and is designed for route analysis. A minimal request needs a transmitters array of (latitude,longitude,altitude) locations, antenna, receiver and output objects defined as a minimum. Model and environment options will enhance accuracy.',
    operationId: 'points',
    responses: { '200': { content: {}, description: 'Request OK' } },
    security: [{ ApiKeyAuth: [] }],
    summary: 'Point-to-multipoint path profile analysis (Many Tx, one Rx)',
    tags: ['Create'],
  }),
  validator(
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

import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AntennaSchema,
  EnvironmentSchema,
  ModelSchema,
  OutputSchema,
  ReceiverSchema,
  TransmitterSchema,
} from '../components'

export const pathHandler = new Hono().post(
  '/path',
  describeRoute({
    description:
      'A path profile is a single link from A to B. It is much faster than an area calculation and can be used out to 300km. A basic request needs transmitter, receiver, antenna and output objects defined as a minimum. Model and environment options will enhance accuracy.',
    operationId: 'path',
    responses: { '200': { content: {}, description: 'Request OK' } },
    security: [{ ApiKeyAuth: [] }],
    summary: 'Point-to-point path profile analysis (Tx to Rx)',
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
      receiver: ReceiverSchema.exactOptional(),
      site: z
        .string()
        .min(1)
        .max(24)
        .default('Link')
        .meta({ description: 'Site name' })
        .exactOptional(),
      transmitter: TransmitterSchema.exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

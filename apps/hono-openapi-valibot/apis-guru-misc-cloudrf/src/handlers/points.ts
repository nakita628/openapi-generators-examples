import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      antenna: v.optional(AntennaSchema),
      environment: v.optional(EnvironmentSchema),
      model: v.optional(ModelSchema),
      network: v.pipe(
        v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(24)), 'Testing'),
        v.description('Network name/group'),
      ),
      output: v.optional(OutputSchema),
      points: v.optional(v.array(PointSchema)),
      receiver: v.optional(ReceiverSchema),
      site: v.pipe(
        v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(24)), 'Points'),
        v.description('Site name'),
      ),
      transmitter: v.optional(TransmitterSchema),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

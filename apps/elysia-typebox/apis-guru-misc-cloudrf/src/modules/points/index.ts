import { Elysia, t } from 'elysia'
import {
  AntennaSchema,
  EnvironmentSchema,
  ModelSchema,
  OutputSchema,
  PointSchema,
  ReceiverSchema,
  TransmitterSchema,
} from '../../components/schemas'
import { PointsModel } from './model'

export const points = new Elysia()
  .model({
    Antenna: AntennaSchema,
    Environment: EnvironmentSchema,
    Model: ModelSchema,
    Output: OutputSchema,
    Point: PointSchema,
    Receiver: ReceiverSchema,
    Transmitter: TransmitterSchema,
  })
  .post('/points', ({ body }) => { throw new Error('Not implemented') }, {
    body: PointsModel.pointsBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Create'],
      summary: 'Point-to-multipoint path profile analysis (Many Tx, one Rx)',
      description:
        'The points function tests many transmitters and one receiver and is designed for route analysis. A minimal request needs a transmitters array of (latitude,longitude,altitude) locations, antenna, receiver and output objects defined as a minimum. Model and environment options will enhance accuracy.',
      operationId: 'points',
      security: [{ ApiKeyAuth: [] }],
    },
  })

import { Elysia, t } from 'elysia'
import {
  AntennaSchema,
  EnvironmentSchema,
  ModelSchema,
  OutputSchema,
  ReceiverSchema,
  TransmitterSchema,
} from '../../components/schemas'
import { PathModel } from './model'

export const path = new Elysia()
  .model({
    Antenna: AntennaSchema,
    Environment: EnvironmentSchema,
    Model: ModelSchema,
    Output: OutputSchema,
    Receiver: ReceiverSchema,
    Transmitter: TransmitterSchema,
  })
  .post('/path', ({ body }) => { throw new Error('Not implemented') }, {
    body: PathModel.pathBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Create'],
      summary: 'Point-to-point path profile analysis (Tx to Rx)',
      description:
        'A path profile is a single link from A to B. It is much faster than an area calculation and can be used out to 300km. A basic request needs transmitter, receiver, antenna and output objects defined as a minimum. Model and environment options will enhance accuracy.',
      operationId: 'path',
      security: [{ ApiKeyAuth: [] }],
    },
  })

import { Elysia, t } from 'elysia'
import {
  AntennaSchema,
  EnvironmentSchema,
  ModelSchema,
  OutputSchema,
  ReceiverSchema,
  TransmitterSchema,
} from '../../components/schemas'
import { AreaModel } from './model'

export const area = new Elysia()
  .model({
    Antenna: AntennaSchema,
    Environment: EnvironmentSchema,
    Model: ModelSchema,
    Output: OutputSchema,
    Receiver: ReceiverSchema,
    Transmitter: TransmitterSchema,
  })
  .post('/area', ({ body }) => { throw new Error('Not implemented') }, {
    body: AreaModel.areaBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Create'],
      summary: 'Create a point-to-multipoint heatmap',
      description:
        "An area coverage assumes the same receiver height at all locations out to fixed radius (maximum 300km). Due to it's exhaustive processing it is the slowest of all the API calls. Speed can be improved significantly by adjusting the resolution 'res' parameter. A basic request needs transmitter, receiver, antenna and output objects defined as a minimum. Model and environment options will enhance accuracy.",
      operationId: 'area',
      security: [{ ApiKeyAuth: [] }],
    },
  })

import { Elysia } from 'elysia'
import { PositionSchema } from '../../components/schemas'
import { PositionsModel } from './model'

export const positions = new Elysia()
  .model({ Position: PositionSchema })
  .get('/positions', ({ query }) => { throw new Error('Not implemented') }, {
    query: PositionsModel.getPositionsQuery,
    response: { 200: PositionsModel.getPositionsResponse200 },
    detail: {
      tags: ['Positions'],
      summary: 'Fetches a list of Positions',
      description:
        "We strongly recommend using [Traccar WebSocket API](https://www.traccar.org/traccar-api/) instead of periodically polling positions endpoint. Without any params, it returns a list of last known positions for all the user's Devices. _from_ and _to_ fields are not required with _id_.",
      operationId: 'getPositions',
    },
  })

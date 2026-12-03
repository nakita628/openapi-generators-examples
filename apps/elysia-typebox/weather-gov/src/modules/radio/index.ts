import { Elysia, t } from 'elysia'
import { RadioModel } from './model'

export const radio = new Elysia()
  .get('/radio', ({ query }) => { throw new Error('Not implemented') }, {
    query: RadioModel.transmittersQuery,
    response: { 200: t.Void(), default: t.Void() },
    detail: {
      tags: [],
      description: 'Returns a collection of transmitters',
      operationId: 'transmitters',
    },
  })
  .get('/radio/:callSign', ({ params }) => { throw new Error('Not implemented') }, {
    params: RadioModel.transmitterParams,
    response: { 200: t.Void(), default: t.Void() },
    detail: { tags: [], description: 'Returns a single transmitter', operationId: 'transmitter' },
  })
  .get('/radio/:callSign/broadcast', ({ params }) => { throw new Error('Not implemented') }, {
    params: RadioModel.area_radioParams,
    response: { 200: t.Void(), default: t.Void() },
    detail: {
      tags: [],
      description: 'Returns NOAA Weather Radio broadcast script for a transmitter',
      operationId: 'area_radio',
    },
  })

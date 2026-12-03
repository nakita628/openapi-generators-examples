import { Elysia, t } from 'elysia'
import { StreamModel } from './model'

export const stream = new Elysia().get('/stream/:n', ({ params }) => { throw new Error('Not implemented') }, {
  params: StreamModel.getStreamByNParams,
  response: { 200: t.Void() },
  detail: {
    tags: ['Dynamic data'],
    summary: 'Stream n JSON responses',
    operationId: 'getStreamByN',
  },
})

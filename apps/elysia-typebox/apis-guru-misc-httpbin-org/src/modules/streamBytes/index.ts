import { Elysia, t } from 'elysia'
import { StreamBytesModel } from './model'

export const streamBytes = new Elysia().get('/stream-bytes/:n', ({ params }) => { throw new Error('Not implemented') }, {
  params: StreamBytesModel.getStreamBytesByNParams,
  response: { 200: t.Void() },
  detail: {
    tags: ['Dynamic data'],
    summary: 'Streams n random bytes generated with given seed, at given chunk size per packet.',
    operationId: 'getStreamBytesByN',
  },
})

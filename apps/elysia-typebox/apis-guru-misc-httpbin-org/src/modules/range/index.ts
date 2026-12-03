import { Elysia, t } from 'elysia'
import { RangeModel } from './model'

export const range = new Elysia().get('/range/:numbytes', ({ params }) => { throw new Error('Not implemented') }, {
  params: RangeModel.getRangeByNumbytesParams,
  response: { 200: t.Void() },
  detail: {
    tags: ['Dynamic data'],
    summary: 'Streams n random bytes generated with given seed, at given chunk size per packet.',
    operationId: 'getRangeByNumbytes',
  },
})

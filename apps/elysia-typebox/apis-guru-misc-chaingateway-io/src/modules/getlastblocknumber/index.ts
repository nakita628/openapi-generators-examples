import { Elysia } from 'elysia'
import { GetLastBlockNumberSchema } from '../../components/schemas'
import { GetlastblocknumberModel } from './model'

export const getlastblocknumber = new Elysia()
  .model({ GetLastBlockNumber: GetLastBlockNumberSchema })
  .post('/getLastBlockNumber', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: GetlastblocknumberModel.getLastBlockNumberHeaders,
    response: { 200: 'GetLastBlockNumber' },
    detail: {
      tags: ['Info Requests'],
      summary: 'getLastBlockNumber',
      description: 'Returns the block number of the last mined ethereum block.',
      operationId: 'getLastBlockNumber',
    },
  })

import { Elysia } from 'elysia'
import { GetBlockSchema, GetBlockRequestSchema } from '../../components/schemas'
import { GetblockModel } from './model'

export const getblock = new Elysia()
  .model({ GetBlock: GetBlockSchema, GetBlockRequest: GetBlockRequestSchema })
  .post('/getBlock', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: GetblockModel.getBlockHeaders,
    body: 'GetBlockRequest',
    response: { 200: 'GetBlock' },
    detail: {
      tags: ['Info Requests'],
      summary: 'getBlock',
      description: 'Returns information of an ethereum block with or without transactions',
      operationId: 'getBlock',
    },
  })

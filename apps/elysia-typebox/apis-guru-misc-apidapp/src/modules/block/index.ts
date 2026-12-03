import { Elysia } from 'elysia'
import { EmptySchema } from '../../components/schemas'
import { BlockModel } from './model'

export const block = new Elysia()
  .model({ Empty: EmptySchema })
  .get('/block', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Empty' },
    detail: {
      tags: [],
      description: 'Access detailed block information',
      operationId: 'getBlock',
      security: [{ Key2: [] }],
    },
  })
  .options('/block', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Empty' },
    detail: { tags: [], operationId: 'optionsBlock' },
  })
  .get('/block/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: BlockModel.getBlockByIdParams,
    response: { 200: 'Empty' },
    detail: {
      tags: [],
      description: 'Get information about particular block',
      operationId: 'getBlockById',
      security: [{ Key2: [] }],
    },
  })
  .options('/block/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: BlockModel.optionsBlockByIdParams,
    response: { 200: 'Empty' },
    detail: { tags: [], operationId: 'optionsBlockById' },
  })
  .get('/block/:id/transaction', ({ params }) => { throw new Error('Not implemented') }, {
    params: BlockModel.getBlockByIdTransactionParams,
    response: { 200: 'Empty' },
    detail: {
      tags: [],
      description: 'Get transaction count within block',
      operationId: 'getBlockByIdTransaction',
      security: [{ Key2: [] }],
    },
  })
  .options('/block/:id/transaction', ({ params }) => { throw new Error('Not implemented') }, {
    params: BlockModel.optionsBlockByIdTransactionParams,
    response: { 200: 'Empty' },
    detail: { tags: [], operationId: 'optionsBlockByIdTransaction' },
  })
  .get('/block/:id/transaction/:index', ({ params }) => { throw new Error('Not implemented') }, {
    params: BlockModel.getBlockByIdTransactionByIndexParams,
    response: { 200: 'Empty' },
    detail: {
      tags: [],
      description: 'Get information about particular transaction within block',
      operationId: 'getBlockByIdTransactionByIndex',
      security: [{ Key2: [] }],
    },
  })
  .options('/block/:id/transaction/:index', ({ params }) => { throw new Error('Not implemented') }, {
    params: BlockModel.optionsBlockByIdTransactionByIndexParams,
    response: { 200: 'Empty' },
    detail: { tags: [], operationId: 'optionsBlockByIdTransactionByIndex' },
  })

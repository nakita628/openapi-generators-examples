import { Elysia } from 'elysia'
import { EmptySchema } from '../../components/schemas'
import { BlockchainModel } from './model'

export const blockchain = new Elysia()
  .model({ Empty: EmptySchema })
  .get('/blockchain', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Empty' },
    detail: {
      tags: [],
      description: 'Get a list of supported blockchains',
      operationId: 'getBlockchain',
      security: [{ Key2: [] }],
    },
  })
  .options('/blockchain', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Empty' },
    detail: { tags: [], operationId: 'optionsBlockchain' },
  })
  .get('/blockchain/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: BlockchainModel.getBlockchainByIdParams,
    response: { 200: 'Empty' },
    detail: {
      tags: [],
      description: 'Get information about blockchain woth given id',
      operationId: 'getBlockchainById',
      security: [{ Key2: [] }],
    },
  })
  .options('/blockchain/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: BlockchainModel.optionsBlockchainByIdParams,
    response: { 200: 'Empty' },
    detail: { tags: [], operationId: 'optionsBlockchainById' },
  })

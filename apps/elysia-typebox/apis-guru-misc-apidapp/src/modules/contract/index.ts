import { Elysia } from 'elysia'
import { EmptySchema } from '../../components/schemas'
import { ContractModel } from './model'

export const contract = new Elysia()
  .model({ Empty: EmptySchema })
  .post('/contract', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Empty' },
    detail: { tags: [], description: 'Create a new smart contract', operationId: 'postContract' },
  })
  .options('/contract', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Empty' },
    detail: { tags: [], operationId: 'optionsContract' },
  })
  .get('/contract/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ContractModel.getContractByIdParams,
    response: { 200: 'Empty' },
    detail: {
      tags: [],
      description: 'Get contract balance',
      operationId: 'getContractById',
      security: [{ Key2: [] }],
    },
  })
  .post('/contract/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ContractModel.postContractByIdParams,
    response: { 200: 'Empty' },
    detail: {
      tags: [],
      description: 'Call the contract',
      operationId: 'postContractById',
      security: [{ Key2: [] }],
    },
  })
  .options('/contract/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ContractModel.optionsContractByIdParams,
    response: { 200: 'Empty' },
    detail: { tags: [], operationId: 'optionsContractById' },
  })

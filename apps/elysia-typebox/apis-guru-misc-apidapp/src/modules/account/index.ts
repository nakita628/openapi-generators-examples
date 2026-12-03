import { Elysia } from 'elysia'
import { EmptySchema } from '../../components/schemas'
import { AccountModel } from './model'

export const account = new Elysia()
  .model({ Empty: EmptySchema })
  .post('/account', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Empty' },
    detail: {
      tags: [],
      description: 'Create new account',
      operationId: 'postAccount',
      security: [{ Key2: [] }],
    },
  })
  .options('/account', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Empty' },
    detail: { tags: [], operationId: 'optionsAccount' },
  })
  .get('/account/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.getAccountByIdParams,
    response: { 200: 'Empty' },
    detail: {
      tags: [],
      description: 'Get account balance',
      operationId: 'getAccountById',
      security: [{ Key2: [] }],
    },
  })
  .options('/account/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.optionsAccountByIdParams,
    response: { 200: 'Empty' },
    detail: { tags: [], operationId: 'optionsAccountById' },
  })

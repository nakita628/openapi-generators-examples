import { Elysia } from 'elysia'
import { EmptySchema } from '../../components/schemas'
import { Erc20Model } from './model'

export const erc20 = new Elysia()
  .model({ Empty: EmptySchema })
  .get('/erc20', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Empty' },
    detail: {
      tags: [],
      description: 'Get token information such as name, total amount in circulation, etc',
      operationId: 'getErc20',
    },
  })
  .post('/erc20', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Empty' },
    detail: { tags: [], operationId: 'postErc20' },
  })
  .options('/erc20', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Empty' },
    detail: { tags: [], operationId: 'optionsErc20' },
  })
  .get('/erc20/:address', ({ params }) => { throw new Error('Not implemented') }, {
    params: Erc20Model.getErc20ByAddressParams,
    response: { 200: 'Empty' },
    detail: {
      tags: [],
      description: 'Get information amout token balance in the account',
      operationId: 'getErc20ByAddress',
    },
  })
  .post('/erc20/:address', ({ params }) => { throw new Error('Not implemented') }, {
    params: Erc20Model.postErc20ByAddressParams,
    response: { 200: 'Empty' },
    detail: {
      tags: [],
      description: 'Transfer tokens to another account',
      operationId: 'postErc20ByAddress',
    },
  })
  .options('/erc20/:address', ({ params }) => { throw new Error('Not implemented') }, {
    params: Erc20Model.optionsErc20ByAddressParams,
    response: { 200: 'Empty' },
    detail: { tags: [], operationId: 'optionsErc20ByAddress' },
  })

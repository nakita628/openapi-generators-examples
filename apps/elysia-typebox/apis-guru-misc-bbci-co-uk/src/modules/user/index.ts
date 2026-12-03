import { Elysia } from 'elysia'
import { IblSchema } from '../../components/schemas'
import { UserModel } from './model'

export const user = new Elysia()
  .model({ Ibl: IblSchema })
  .get('/user/purchases', ({ query }) => { throw new Error('Not implemented') }, {
    query: UserModel.GetUserStorePurchasesQuery,
    response: { 200: 'Ibl' },
    detail: {
      tags: ['User'],
      summary: 'Get user store purchases',
      description: 'Get user store purchases',
      operationId: 'Get_User store purchases_',
      security: [{ basic: [] }],
    },
  })
  .get('/user/recommendations', ({ query }) => { throw new Error('Not implemented') }, {
    query: UserModel.GetUserStoreRecommendationsQuery,
    response: { 200: 'Ibl' },
    detail: {
      tags: ['User'],
      summary: 'Get user store recommendations',
      description: 'Get user store recommendations',
      operationId: 'Get_User store recommendations_',
    },
  })
  .get('/user/watching', ({ query }) => { throw new Error('Not implemented') }, {
    query: UserModel.GetUserWatchingQuery,
    response: { 200: 'Ibl' },
    detail: {
      tags: ['User'],
      summary: 'Get user watching',
      description: 'Get user watching',
      operationId: 'Get_User watching_',
    },
  })

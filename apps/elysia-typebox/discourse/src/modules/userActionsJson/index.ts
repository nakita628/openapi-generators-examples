import { Elysia } from 'elysia'
import { UserActionsJsonModel } from './model'

export const userActionsJson = new Elysia().get('/user_actions.json', ({ query }) => { throw new Error('Not implemented') }, {
  query: UserActionsJsonModel.listUserActionsQuery,
  response: { 200: UserActionsJsonModel.listUserActionsResponse200 },
  detail: {
    tags: ['Users'],
    summary: 'Get a list of user actions',
    operationId: 'listUserActions',
  },
})

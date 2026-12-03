import { Elysia } from 'elysia'
import { DirectoryItemsJsonModel } from './model'

export const directoryItemsJson = new Elysia().get('/directory_items.json', ({ query }) => { throw new Error('Not implemented') }, {
  query: DirectoryItemsJsonModel.listUsersPublicQuery,
  response: { 200: DirectoryItemsJsonModel.listUsersPublicResponse200 },
  detail: {
    tags: ['Users'],
    summary: 'Get a public list of users',
    operationId: 'listUsersPublic',
  },
})

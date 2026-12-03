import { Elysia, t } from 'elysia'
import { GetuserbyorcidModel } from './model'

export const getuserbyorcid = new Elysia().get('/getUserByOrcid', ({ query }) => { throw new Error('Not implemented') }, {
  query: GetuserbyorcidModel.getGetUserByOrcidQuery,
  response: { 200: t.Void() },
  detail: {
    tags: ['User management', 'All functions'],
    description: 'getUserByOrcid',
    operationId: 'getGetUserByOrcid',
  },
})

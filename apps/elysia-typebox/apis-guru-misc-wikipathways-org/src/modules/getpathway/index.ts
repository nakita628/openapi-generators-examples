import { Elysia, t } from 'elysia'
import { GetpathwayModel } from './model'

export const getpathway = new Elysia().get('/getPathway', ({ query }) => { throw new Error('Not implemented') }, {
  query: GetpathwayModel.getGetPathwayQuery,
  response: { 200: t.Void() },
  detail: {
    tags: ['Pathway information', 'All functions'],
    description: 'getPathway',
    operationId: 'getGetPathway',
  },
})

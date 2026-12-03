import { Elysia, t } from 'elysia'
import { GetpathwayhistoryModel } from './model'

export const getpathwayhistory = new Elysia().get('/getPathwayHistory', ({ query }) => { throw new Error('Not implemented') }, {
  query: GetpathwayhistoryModel.getGetPathwayHistoryQuery,
  response: { 200: t.Void() },
  detail: {
    tags: ['History', 'All functions'],
    description: 'getPathwayHistoryGet the revision history of a pathway.',
    operationId: 'getGetPathwayHistory',
  },
})

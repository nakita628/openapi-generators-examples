import { Elysia, t } from 'elysia'
import { GetrecentchangesModel } from './model'

export const getrecentchanges = new Elysia().get('/getRecentChanges', ({ query }) => { throw new Error('Not implemented') }, {
  query: GetrecentchangesModel.getGetRecentChangesQuery,
  response: { 200: t.Void() },
  detail: {
    tags: ['History', 'All functions'],
    description:
      'getRecentChangesGet the recently changed pathways.<br>Note: the recent changes table only retains items for a limited time (2 months), so there is no guarantee that you will get all changes when the timestamp points to a date that is more than 2 months in the past.',
    operationId: 'getGetRecentChanges',
  },
})

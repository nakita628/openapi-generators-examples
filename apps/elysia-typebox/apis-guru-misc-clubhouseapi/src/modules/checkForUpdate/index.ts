import { Elysia, t } from 'elysia'
import { CheckForUpdateModel } from './model'

export const checkForUpdate = new Elysia().get('/check_for_update', ({ query }) => { throw new Error('Not implemented') }, {
  query: CheckForUpdateModel.getCheck_for_updateQuery,
  response: { 200: t.Void() },
  detail: {
    tags: [],
    summary:
      'Clubhouse uses this to check for updates when app is not installed from App Store (eg TestFlight)',
    operationId: 'getCheck_for_update',
  },
})

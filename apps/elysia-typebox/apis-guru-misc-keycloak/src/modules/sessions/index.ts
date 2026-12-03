import { Elysia, t } from 'elysia'
import { SessionsModel } from './model'

export const sessions = new Elysia().delete('/:realm/sessions/:session', ({ params }) => { throw new Error('Not implemented') }, {
  params: SessionsModel.deleteByRealmSessionsBySessionParams,
  response: { '2XX': t.Void() },
  detail: {
    tags: ['Realms Admin'],
    summary: 'Remove a specific user session.',
    operationId: 'deleteByRealmSessionsBySession',
  },
})

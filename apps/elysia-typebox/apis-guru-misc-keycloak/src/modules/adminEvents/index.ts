import { Elysia, t } from 'elysia'
import {
  AdminEventRepresentationSchema,
  AuthDetailsRepresentationSchema,
} from '../../components/schemas'
import { AdminEventsModel } from './model'

export const adminEvents = new Elysia()
  .model({
    AdminEventRepresentation: AdminEventRepresentationSchema,
    AuthDetailsRepresentation: AuthDetailsRepresentationSchema,
  })
  .get('/:realm/admin-events', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminEventsModel.getByRealmAdminEventsParams,
    query: AdminEventsModel.getByRealmAdminEventsQuery,
    response: { '2XX': AdminEventsModel.getByRealmAdminEventsResponse2XX },
    detail: {
      tags: ['Realms Admin'],
      summary:
        'Get admin events   Returns all admin events, or filters events based on URL query parameters listed here',
      operationId: 'getByRealmAdminEvents',
    },
  })
  .delete('/:realm/admin-events', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminEventsModel.deleteByRealmAdminEventsParams,
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Realms Admin'],
      summary: 'Delete all admin events',
      operationId: 'deleteByRealmAdminEvents',
    },
  })

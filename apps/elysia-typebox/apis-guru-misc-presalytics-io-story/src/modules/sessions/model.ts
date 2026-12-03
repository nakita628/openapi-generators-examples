import { t, type UnwrapSchema } from 'elysia'
import { SessionSchema, ViewSchema } from '../../components/schemas'

export const SessionsModel = {
  session_id_getParams: t.Object({ session_id: t.String({ format: 'uuid' }) }),
  session_id_getQuery: t.Object({ include_relationships: t.Optional(t.Boolean()) }),
  session_id_deleteParams: t.Object({ session_id: t.String({ format: 'uuid' }) }),
  sessions_id_views_getParams: t.Object({ session_id: t.String({ format: 'uuid' }) }),
  sessions_id_views_getResponse200: t.Array(ViewSchema),
  sessions_id_views_postParams: t.Object({ session_id: t.String({ format: 'uuid' }) }),
  sessions_id_views_postBody: t.Object(
    {
      activeMSecs: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      additional: t.Optional(t.String()),
      endTime: t.Date(),
      pageNumber: t.Integer({ maximum: 9007199254740991 }),
      startTime: t.Date(),
    },
    {
      title: 'Required parameters to create a view',
      description: 'A page view required a page number from the story outline to be created',
    },
  ),
  story_id_sessions_getParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  story_id_sessions_getQuery: t.Object({ include_relationships: t.Optional(t.Boolean()) }),
  story_id_sessions_getResponse200: t.Array(SessionSchema),
  story_id_session_postParams: t.Object({ id: t.String({ format: 'uuid' }) }),
} as const

export type SessionsModel = {
  [k in keyof typeof SessionsModel]: UnwrapSchema<(typeof SessionsModel)[k]>
}

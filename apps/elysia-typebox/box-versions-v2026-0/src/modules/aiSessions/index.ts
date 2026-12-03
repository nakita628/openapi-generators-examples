import { Elysia, t } from 'elysia'
import {
  AiSessionSchema,
  AiSessionsSchema,
  ClientErrorSchema,
  UserBaseSchema,
} from '../../components/schemas'
import { AiSessionsModel } from './model'

export const aiSessions = new Elysia()
  .model({
    AiSession: AiSessionSchema,
    AiSessions: AiSessionsSchema,
    ClientError: ClientErrorSchema,
    UserBase: UserBaseSchema,
  })
  .get('/ai_sessions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AiSessionsModel.getAiSessionsV20260Query,
    headers: AiSessionsModel.getAiSessionsV20260Headers,
    response: {
      200: 'AiSessions',
      400: 'ClientError',
      401: 'ClientError',
      403: 'ClientError',
      429: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['AI Sessions'],
      summary: 'List AI sessions',
      description:
        'Returns a marker-paginated list of the AI sessions that the authenticated\nuser can read and that were created through the Box public API. Entries are\nordered by `sort` and `direction`, defaulting to `updated_at` descending so\nthe most recently active session appears first.\n\nThe access token must have both the `ai.readwrite` and `root_readwrite`\nscopes.\n\nA page may contain fewer than `limit` entries while further pages remain.\nTreat a non-null `next_marker` as the only signal that more results exist.',
      operationId: 'get_ai_sessions_v2026.0',
    },
  })
  .delete('/ai_sessions/:ai_session_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AiSessionsModel.deleteAiSessionsIdV20260Params,
    headers: AiSessionsModel.deleteAiSessionsIdV20260Headers,
    response: {
      204: t.Void(),
      400: 'ClientError',
      401: 'ClientError',
      403: 'ClientError',
      404: 'ClientError',
      429: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['AI Sessions'],
      summary: 'Delete AI session',
      description:
        "Deletes an AI session created through the Box public API, together with its\nagent tasks. The session's agent-generated files and uploaded files are\nmoved to the trash. Files attached as sources from elsewhere in Box are not\naffected. Deleting a session does not stop a running task or notify the\nagent.\n\nThe access token must have both the `ai.readwrite` and `root_readwrite`\nscopes.",
      operationId: 'delete_ai_sessions_id_v2026.0',
    },
  })

import { Elysia, t } from 'elysia'
import { UsersModel } from './model'

export const users = new Elysia()
  .get('/users/me', () => { throw new Error('Not implemented') }, {
    response: { 200: UsersModel.getCurrentUserResponse200, 401: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Get current user info',
      description:
        'Retrieve profile information for the currently authenticated user, including their name, email, and avatar.',
      operationId: 'getCurrentUser',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/users/me/stats', () => { throw new Error('Not implemented') }, {
    response: { 200: UsersModel.getCurrentUserStatsResponse200, 401: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Get current user stats',
      description:
        'Retrieve usage statistics for the currently authenticated user, including bookmark counts by type, top domains, tag usage, bookmarking activity patterns, and storage usage.',
      operationId: 'getCurrentUserStats',
      security: [{ bearerAuth: [] }],
    },
  })

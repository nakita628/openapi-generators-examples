import { Elysia } from 'elysia'
import { ProfileModel } from './model'

export const profile = new Elysia()
  .get('/profile', () => { throw new Error('Not implemented') }, {
    response: { 200: ProfileModel.profile_profile_getResponse200 },
    detail: {
      tags: ['Auth'],
      summary: 'Get user profile',
      description:
        "**Access:** Any authenticated user.\n\nReturns the current authenticated user's profile including username, role, and allowed cameras. This endpoint requires authentication and returns information about the user's permissions.",
      operationId: 'profile_profile_get',
      security: [{ frigateUserAuth: [] }],
    },
  })
  .get('/profile/active', () => { throw new Error('Not implemented') }, {
    response: { 200: ProfileModel.get_active_profile_profile_active_getResponse200 },
    detail: {
      tags: ['App'],
      summary: 'Get Active Profile',
      description: '**Access:** Admin role required.\n\nGet the currently active profile.',
      operationId: 'get_active_profile_profile_active_get',
      security: [{ frigateAdminAuth: [] }],
    },
  })

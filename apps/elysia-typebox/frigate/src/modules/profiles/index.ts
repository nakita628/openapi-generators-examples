import { Elysia } from 'elysia'
import { ProfilesModel } from './model'

export const profiles = new Elysia().get('/profiles', () => { throw new Error('Not implemented') }, {
  response: { 200: ProfilesModel.get_profiles_profiles_getResponse200 },
  detail: {
    tags: ['App'],
    summary: 'Get Profiles',
    description:
      '**Access:** Any authenticated user.\n\nList all available profiles and the currently active profile.',
    operationId: 'get_profiles_profiles_get',
    security: [{ frigateUserAuth: [] }],
  },
})

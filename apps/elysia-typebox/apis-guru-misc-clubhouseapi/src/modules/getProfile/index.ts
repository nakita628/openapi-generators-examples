import { Elysia, t } from 'elysia'
import { GetProfileModel } from './model'

export const getProfile = new Elysia().post('/get_profile', ({ body }) => { throw new Error('Not implemented') }, {
  body: GetProfileModel.postGet_profileBody,
  response: { 200: t.Void() },
  detail: { tags: [], summary: 'looks up user profile by ID.', operationId: 'postGet_profile' },
})

import { Elysia } from 'elysia'
import { AdminModel } from './model'

export const admin = new Elysia().post('/admin/jwt', ({ body }) => { throw new Error('Not implemented') }, {
  body: AdminModel.postAdminJwtBody,
  response: { 200: AdminModel.postAdminJwtResponse200 },
  detail: {
    tags: ['Authentication'],
    summary: 'Generate a jwt manage token',
    description:
      'This endpoint generates a new jwt manage token. It requires an admin manage token to be used<br><br>',
    operationId: 'postAdminJwt',
  },
})

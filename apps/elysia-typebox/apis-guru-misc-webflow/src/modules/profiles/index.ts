import { Elysia } from 'elysia'
import { EmptySchema, ErrorSchema, ProfileSchema } from '../../components/schemas'
import { ProfilesModel } from './model'

export const profiles = new Elysia()
  .model({ Empty: EmptySchema, Error: ErrorSchema, Profile: ProfileSchema })
  .get('/profiles/:profileId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProfilesModel.getProfilesByProfileIdParams,
    response: {
      200: 'Profile',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      415: 'Error',
      500: 'Error',
    },
    detail: {
      tags: [],
      operationId: 'getProfilesByProfileId',
      security: [{ OAuth2: ['api.lucidtech.ai/assets:read'] }],
    },
  })
  .options('/profiles/:profileId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProfilesModel.optionsProfilesByProfileIdParams,
    body: 'Empty',
    response: { 200: 'Empty' },
    detail: { tags: [], operationId: 'optionsProfilesByProfileId' },
  })
  .patch('/profiles/:profileId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProfilesModel.patchProfilesByProfileIdParams,
    response: {
      200: 'Profile',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      415: 'Error',
      500: 'Error',
    },
    detail: {
      tags: [],
      operationId: 'patchProfilesByProfileId',
      security: [{ OAuth2: ['api.lucidtech.ai/assets:write'] }],
    },
  })

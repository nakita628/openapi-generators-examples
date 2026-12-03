import { Elysia } from 'elysia'
import { AccessDeniedSchema, ProfilesSchema } from '../../components/schemas'
import { ProfilesModel } from './model'

export const profiles = new Elysia()
  .model({ AccessDenied: AccessDeniedSchema, Profiles: ProfilesSchema })
  .get('/profiles', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Profiles', 401: 'AccessDenied' },
    detail: {
      tags: ['Get Profiles'],
      summary: 'Fetch login profiles',
      description: 'Fetch login profiles',
      operationId: 'Profiles',
      security: [{ basicAuth: [] }],
    },
  })

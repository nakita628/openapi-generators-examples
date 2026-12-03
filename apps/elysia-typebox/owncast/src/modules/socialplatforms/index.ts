import { Elysia } from 'elysia'
import { ErrorSchema, SocialHandleSchema } from '../../components/schemas'
import { SocialplatformsModel } from './model'

export const socialplatforms = new Elysia()
  .model({ Error: ErrorSchema, SocialHandle: SocialHandleSchema })
  .get('/socialplatforms', () => { throw new Error('Not implemented') }, {
    response: { 200: SocialplatformsModel.GetAllSocialPlatformsResponse200, 500: 'Error' },
    detail: {
      tags: ['Internal'],
      summary: 'Get all social platforms',
      operationId: 'GetAllSocialPlatforms',
    },
  })

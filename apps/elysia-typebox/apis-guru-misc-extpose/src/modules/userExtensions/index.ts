import { Elysia, t } from 'elysia'
import { ExtensionSchema } from '../../components/schemas'
import { UserExtensionsModel } from './model'

export const userExtensions = new Elysia()
  .model({ Extension: ExtensionSchema })
  .get('/user-extensions', () => { throw new Error('Not implemented') }, {
    response: { 200: UserExtensionsModel.getUserExtensionsResponse200, 400: t.Void() },
    detail: {
      tags: ['user'],
      summary: 'Get User Extensions',
      description:
        'This endpoint allows you to get list of your extensions including extensions from the watchlist.',
      operationId: 'getUserExtensions',
      security: [{ api_key: [] }],
    },
  })

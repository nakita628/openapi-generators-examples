import { Elysia, t } from 'elysia'
import { UserCipherUseEntitySchema } from '../../components/schemas'
import { UserCipherUsesModel } from './model'

export const userCipherUses = new Elysia()
  .model({ UserCipherUseEntity: UserCipherUseEntitySchema })
  .get('/user_cipher_uses', ({ query }) => { throw new Error('Not implemented') }, {
    query: UserCipherUsesModel.GetUserCipherUsesQuery,
    response: {
      200: UserCipherUsesModel.GetUserCipherUsesResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['user_cipher_uses'],
      summary: 'List User Cipher Uses',
      description: 'List User Cipher Uses',
      operationId: 'GetUserCipherUses',
    },
  })

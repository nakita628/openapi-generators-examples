import { Elysia } from 'elysia'
import { StorageAccessDtoSchema } from '../../components/schemas'
import { ObjectStorageModel } from './model'

export const objectStorage = new Elysia()
  .model({ StorageAccessDto: StorageAccessDtoSchema })
  .get('/object-storage/push-access', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ObjectStorageModel.getPushAccessHeaders,
    response: { 200: 'StorageAccessDto' },
    detail: {
      tags: ['object-storage'],
      summary: 'Get temporary storage access for pushing objects',
      operationId: 'getPushAccess',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })

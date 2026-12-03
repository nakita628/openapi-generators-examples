import { Elysia, t } from 'elysia'
import { TokenSchema } from '../../components/schemas'
import { AnythingModel } from './model'

export const anything = new Elysia()
  .model({ Token: TokenSchema })
  .post('/anything', ({ body }) => { throw new Error('Not implemented') }, {
    body: AnythingModel.demoFormDataBody,
    response: { 200: 'Token', 401: t.Void() },
    detail: { tags: [], summary: 'Demo handling of formData', operationId: 'demoFormData' },
  })

import { Elysia, t } from 'elysia'
import { TokenSchema } from '../../components/schemas'
import { RequestbodyFormDataExampleModel } from './model'

export const requestbodyFormDataExample = new Elysia()
  .model({ Token: TokenSchema })
  .post('/requestBody-form-data-example', ({ body }) => { throw new Error('Not implemented') }, {
    body: RequestbodyFormDataExampleModel.demoFormDataBody,
    response: { 200: 'Token', 401: t.Void() },
    detail: { tags: [], summary: 'Demo handling of formData', operationId: 'demoFormData' },
  })

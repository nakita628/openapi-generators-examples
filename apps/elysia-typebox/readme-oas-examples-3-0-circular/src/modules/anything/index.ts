import { Elysia, t } from 'elysia'
import { ErrorMessageSchema } from '../../components/schemas'
import { AnythingModel } from './model'

export const anything = new Elysia()
  .model({ ErrorMessage: ErrorMessageSchema })
  .get('/anything', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 404: 'ErrorMessage' },
    detail: { tags: [], operationId: 'getAnything' },
  })

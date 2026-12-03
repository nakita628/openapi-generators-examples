import { Elysia, t } from 'elysia'
import { ErrorModelSchema } from '../../components/schemas'
import { RootModel } from './model'

export const root = new Elysia()
  .model({ ErrorModel: ErrorModelSchema })
  .get('/', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), default: 'ErrorModel' },
    detail: {
      tags: ['schema'],
      summary: 'Get API definition',
      description: 'Get API definition',
      operationId: 'getAPI',
    },
  })

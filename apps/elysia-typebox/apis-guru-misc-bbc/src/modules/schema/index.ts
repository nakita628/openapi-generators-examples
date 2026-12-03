import { Elysia, t } from 'elysia'
import { ErrorModelSchema } from '../../components/schemas'
import { SchemaModel } from './model'

export const schema = new Elysia()
  .model({ ErrorModel: ErrorModelSchema })
  .get('/schema', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), default: 'ErrorModel' },
    detail: {
      tags: ['schema'],
      summary: 'Get Schema definition',
      description: 'Get Schema definition',
      operationId: 'getXSD',
    },
  })

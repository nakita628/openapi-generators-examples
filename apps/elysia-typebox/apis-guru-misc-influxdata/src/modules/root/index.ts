import { Elysia } from 'elysia'
import { RoutesSchema } from '../../components/schemas'
import { RootModel } from './model'

export const root = new Elysia()
  .model({ Routes: RoutesSchema })
  .get('/', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: RootModel.GetRoutesHeaders,
    response: { default: 'Routes' },
    detail: { tags: ['Routes'], summary: 'List all top level routes', operationId: 'GetRoutes' },
  })

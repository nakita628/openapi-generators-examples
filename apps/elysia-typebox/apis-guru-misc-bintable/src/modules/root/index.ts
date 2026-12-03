import { Elysia, t } from 'elysia'
import { ResponseItemSchema } from '../../components/schemas'
import { RootModel } from './model'

export const root = new Elysia()
  .model({ ResponseItem: ResponseItemSchema })
  .get('/:bin', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RootModel.binLookupParams,
    query: RootModel.binLookupQuery,
    response: { 200: RootModel.binLookupResponse200, 401: t.Void(), 403: t.Void(), 422: t.Void() },
    detail: {
      tags: ['Lookup'],
      summary: 'Lookup for bin',
      description:
        'By passing in the appropriate BIN, you can lookup for\ncard meta data in bintable.com API\n',
      operationId: 'binLookup',
    },
  })

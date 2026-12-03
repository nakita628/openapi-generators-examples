import { Elysia } from 'elysia'
import { MediaSchema } from '../../components/schemas'
import { RootModel } from './model'

export const root = new Elysia()
  .model({ Media: MediaSchema })
  .get('/', ({ query }) => { throw new Error('Not implemented') }, {
    query: RootModel.listAndSearchMediaItemsQuery,
    response: { 200: RootModel.listAndSearchMediaItemsResponse200 },
    detail: {
      tags: [],
      summary: 'List and search media items',
      description:
        'Retrieve information about multiple media items with the ability to search and paginate.',
      operationId: 'list-and-search-media-items',
    },
  })

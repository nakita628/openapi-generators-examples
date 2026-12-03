import { Elysia } from 'elysia'
import { ListTagsResponseSchema, TagResourceSchema } from '../../components/schemas'
import { TagsModel } from './model'

export const tags = new Elysia()
  .model({ ListTagsResponse: ListTagsResponseSchema, TagResource: TagResourceSchema })
  .get('/tags', ({ query }) => { throw new Error('Not implemented') }, {
    query: TagsModel.getTagsQuery,
    response: { 200: 'ListTagsResponse' },
    detail: {
      tags: ['Tags'],
      summary: 'List tags',
      description:
        'Retrieve a list of all tags currently in use. The returned list is\n[paginated](#pagination) and can be scrolled by following the `next`\nand `prev` links where present. Results are ordered lexicographically.\nThe `transactions` relationship for each tag exposes a link\nto get the transactions with the given tag.\n',
      operationId: 'getTags',
    },
  })

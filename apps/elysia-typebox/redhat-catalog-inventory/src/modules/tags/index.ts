import { Elysia } from 'elysia'
import {
  CollectionLinksSchema,
  CollectionMetadataSchema,
  TagSchema,
  TagsCollectionSchema,
} from '../../components/schemas'
import { TagsModel } from './model'

export const tags = new Elysia()
  .model({
    CollectionLinks: CollectionLinksSchema,
    CollectionMetadata: CollectionMetadataSchema,
    Tag: TagSchema,
    TagsCollection: TagsCollectionSchema,
  })
  .get('/tags', ({ query }) => { throw new Error('Not implemented') }, {
    query: TagsModel.listTagsQuery,
    response: { 200: 'TagsCollection' },
    detail: {
      tags: ['Tags'],
      summary: 'List Tags',
      description: 'Returns an array of Tag objects',
      operationId: 'listTags',
    },
  })

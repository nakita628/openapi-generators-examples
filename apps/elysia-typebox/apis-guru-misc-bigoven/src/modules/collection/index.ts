import { Elysia } from 'elysia'
import {
  BigOvenModelAPI2CollectionInfoSchema,
  BigOvenModelAPI2RecipeInfoxSchema,
  BigOvenModelAPI2RecipeSearchResultSchema,
  BigOvenModelAPI2UserInfoTinyxSchema,
} from '../../components/schemas'
import { CollectionModel } from './model'

export const collection = new Elysia()
  .model({
    BigOvenModelAPI2CollectionInfo: BigOvenModelAPI2CollectionInfoSchema,
    BigOvenModelAPI2RecipeInfox: BigOvenModelAPI2RecipeInfoxSchema,
    BigOvenModelAPI2RecipeSearchResult: BigOvenModelAPI2RecipeSearchResultSchema,
    BigOvenModelAPI2UserInfoTinyx: BigOvenModelAPI2UserInfoTinyxSchema,
  })
  .get('/collection/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CollectionModel.Collection_GetCollectionParams,
    query: CollectionModel.Collection_GetCollectionQuery,
    response: { 200: 'BigOvenModelAPI2RecipeSearchResult' },
    detail: {
      tags: ['Collection'],
      summary: 'Gets a recipe collection. A recipe collection is a curated set of recipes.',
      operationId: 'Collection_GetCollection',
    },
  })
  .get('/collection/:id/meta', ({ params }) => { throw new Error('Not implemented') }, {
    params: CollectionModel.Collection_GetCollectionMetaParams,
    response: { 200: 'BigOvenModelAPI2CollectionInfo' },
    detail: {
      tags: ['Collection'],
      summary:
        'Gets a recipe collection metadata. A recipe collection is a curated set of recipes.',
      operationId: 'Collection_GetCollectionMeta',
    },
  })

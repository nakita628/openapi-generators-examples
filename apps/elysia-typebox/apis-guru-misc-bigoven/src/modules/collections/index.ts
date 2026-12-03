import { Elysia } from 'elysia'
import {
  BigOvenModelAPI2CollectionInfoSchema,
  BigOvenModelAPI2RecipeInfoxSchema,
  BigOvenModelAPI2UserInfoTinyxSchema,
} from '../../components/schemas'
import { CollectionsModel } from './model'

export const collections = new Elysia()
  .model({
    BigOvenModelAPI2CollectionInfo: BigOvenModelAPI2CollectionInfoSchema,
    BigOvenModelAPI2RecipeInfox: BigOvenModelAPI2RecipeInfoxSchema,
    BigOvenModelAPI2UserInfoTinyx: BigOvenModelAPI2UserInfoTinyxSchema,
  })
  .get('/collections', ({ query }) => { throw new Error('Not implemented') }, {
    query: CollectionsModel.Collection_CollectionsQuery,
    response: { 200: CollectionsModel.Collection_CollectionsResponse200 },
    detail: {
      tags: ['Collection'],
      summary:
        'Get the list of current, seasonal recipe collections. From here, you can use the /collection/{id} endpoint to retrieve the recipes in those collections.',
      operationId: 'Collection_Collections',
    },
  })

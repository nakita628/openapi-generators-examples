import { Elysia } from 'elysia'
import {
  CategorySchema,
  CategoryIdSchema,
  CategoryListSchema,
  CategoryNameSchema,
  ListSkillsStoreCategoriesRequestSchema,
  ListSkillsStoreCategoriesResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
} from '../../components/schemas'
import { XAmzTargetAlexaforbusinessListskillsstorecategoriesModel } from './model'

export const xAmzTargetAlexaforbusinessListskillsstorecategories = new Elysia()
  .model({
    Category: CategorySchema,
    CategoryId: CategoryIdSchema,
    CategoryList: CategoryListSchema,
    CategoryName: CategoryNameSchema,
    ListSkillsStoreCategoriesRequest: ListSkillsStoreCategoriesRequestSchema,
    ListSkillsStoreCategoriesResponse: ListSkillsStoreCategoriesResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
  })
  .post(
    '/#X-Amz-Target=AlexaForBusiness.ListSkillsStoreCategories',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAlexaforbusinessListskillsstorecategoriesModel.ListSkillsStoreCategoriesQuery,
      headers:
        XAmzTargetAlexaforbusinessListskillsstorecategoriesModel.ListSkillsStoreCategoriesHeaders,
      body: 'ListSkillsStoreCategoriesRequest',
      response: { 200: 'ListSkillsStoreCategoriesResponse' },
      detail: {
        tags: [],
        description: 'Lists all categories in the Alexa skill store.',
        operationId: 'ListSkillsStoreCategories',
      },
    },
  )

import { Elysia } from 'elysia'
import {
  ArnSchema,
  DateSchema,
  DomainSchema,
  InvalidInputExceptionSchema,
  InvalidNextTokenExceptionSchema,
  ListRecipesRequestSchema,
  ListRecipesResponseSchema,
  MaxResultsSchema,
  NameSchema,
  NextTokenSchema,
  RecipeProviderSchema,
  RecipeSummarySchema,
  RecipesSchema,
  StatusSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonpersonalizeListrecipesModel } from './model'

export const xAmzTargetAmazonpersonalizeListrecipes = new Elysia()
  .model({
    Arn: ArnSchema,
    Date: DateSchema,
    Domain: DomainSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    ListRecipesRequest: ListRecipesRequestSchema,
    ListRecipesResponse: ListRecipesResponseSchema,
    MaxResults: MaxResultsSchema,
    Name: NameSchema,
    NextToken: NextTokenSchema,
    RecipeProvider: RecipeProviderSchema,
    RecipeSummary: RecipeSummarySchema,
    Recipes: RecipesSchema,
    Status: StatusSchema,
  })
  .post('/#X-Amz-Target=AmazonPersonalize.ListRecipes', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAmazonpersonalizeListrecipesModel.ListRecipesQuery,
    headers: XAmzTargetAmazonpersonalizeListrecipesModel.ListRecipesHeaders,
    body: 'ListRecipesRequest',
    response: {
      200: 'ListRecipesResponse',
      480: 'InvalidNextTokenException',
      481: 'InvalidInputException',
    },
    detail: {
      tags: [],
      description:
        "Returns a list of available recipes. The response provides the properties for each recipe, including the recipe's Amazon Resource Name (ARN).",
      operationId: 'ListRecipes',
    },
  })

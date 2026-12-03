import { Elysia } from 'elysia'
import {
  ArnSchema,
  DateSchema,
  DescribeRecipeRequestSchema,
  DescribeRecipeResponseSchema,
  DescriptionSchema,
  InvalidInputExceptionSchema,
  NameSchema,
  RecipeSchema,
  RecipeTypeSchema,
  ResourceNotFoundExceptionSchema,
  StatusSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonpersonalizeDescriberecipeModel } from './model'

export const xAmzTargetAmazonpersonalizeDescriberecipe = new Elysia()
  .model({
    Arn: ArnSchema,
    Date: DateSchema,
    DescribeRecipeRequest: DescribeRecipeRequestSchema,
    DescribeRecipeResponse: DescribeRecipeResponseSchema,
    Description: DescriptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    Name: NameSchema,
    Recipe: RecipeSchema,
    RecipeType: RecipeTypeSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Status: StatusSchema,
  })
  .post('/#X-Amz-Target=AmazonPersonalize.DescribeRecipe', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonpersonalizeDescriberecipeModel.DescribeRecipeHeaders,
    body: 'DescribeRecipeRequest',
    response: {
      200: 'DescribeRecipeResponse',
      480: 'InvalidInputException',
      481: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Describes a recipe.</p> <p>A recipe contains three items:</p> <ul> <li> <p>An algorithm that trains a model.</p> </li> <li> <p>Hyperparameters that govern the training.</p> </li> <li> <p>Feature transformation information for modifying the input data before training.</p> </li> </ul> <p>Amazon Personalize provides a set of predefined recipes. You specify a recipe when you create a solution with the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateSolution.html">CreateSolution</a> API. <code>CreateSolution</code> trains a model by using the algorithm in the specified recipe and a training dataset. The solution, when deployed as a campaign, can provide recommendations using the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_RS_GetRecommendations.html">GetRecommendations</a> API.</p>',
      operationId: 'DescribeRecipe',
    },
  })

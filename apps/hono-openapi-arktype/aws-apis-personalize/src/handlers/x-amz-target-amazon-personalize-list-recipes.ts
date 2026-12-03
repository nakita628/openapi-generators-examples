import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidInputExceptionSchema,
  InvalidNextTokenExceptionSchema,
  ListRecipesResponseSchema,
  ListRecipesRequestSchema,
} from '../components'

export const xAmzTargetAmazonPersonalizeListRecipesHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.ListRecipes',
  describeRoute({
    operationId: 'ListRecipes',
    description:
      "Returns a list of available recipes. The response provides the properties for each recipe, including the recipe's Amazon Resource Name (ARN).",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListRecipesResponseSchema) } },
      },
      '480': {
        description: 'InvalidNextTokenException',
        content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
      },
      '481': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
    },
  }),
  validator('query', type({ 'maxResults?': 'string', 'nextToken?': 'string' })),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonPersonalize.ListRecipes'",
    }),
  ),
  validator('json', ListRecipesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)

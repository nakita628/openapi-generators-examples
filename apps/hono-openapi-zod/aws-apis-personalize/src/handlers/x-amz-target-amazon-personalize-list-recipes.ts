import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
  validator(
    'query',
    z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
  ),
  validator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AmazonPersonalize.ListRecipes'),
    }),
  ),
  validator('json', ListRecipesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)

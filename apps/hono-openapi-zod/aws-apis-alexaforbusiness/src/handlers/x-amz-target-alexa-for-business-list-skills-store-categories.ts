import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ListSkillsStoreCategoriesResponseSchema,
  ListSkillsStoreCategoriesRequestSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessListSkillsStoreCategoriesHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.ListSkillsStoreCategories',
  describeRoute({
    operationId: 'ListSkillsStoreCategories',
    description: 'Lists all categories in the Alexa skill store.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ListSkillsStoreCategoriesResponseSchema) },
        },
      },
    },
  }),
  validator(
    'query',
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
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
      'x-amz-target': z.literal('AlexaForBusiness.ListSkillsStoreCategories'),
    }),
  ),
  validator('json', ListSkillsStoreCategoriesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)

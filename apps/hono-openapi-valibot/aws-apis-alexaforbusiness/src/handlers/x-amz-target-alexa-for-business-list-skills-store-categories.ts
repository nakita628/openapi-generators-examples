import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
  validator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AlexaForBusiness.ListSkillsStoreCategories'),
    }),
  ),
  validator('json', ListSkillsStoreCategoriesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)

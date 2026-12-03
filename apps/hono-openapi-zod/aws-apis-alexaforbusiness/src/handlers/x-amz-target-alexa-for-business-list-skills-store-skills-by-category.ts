import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ListSkillsStoreSkillsByCategoryResponseSchema,
  ListSkillsStoreSkillsByCategoryRequestSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessListSkillsStoreSkillsByCategoryHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.ListSkillsStoreSkillsByCategory',
  describeRoute({
    operationId: 'ListSkillsStoreSkillsByCategory',
    description: 'Lists all skills in the Alexa skill store by category.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ListSkillsStoreSkillsByCategoryResponseSchema) },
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
      'x-amz-target': z.literal('AlexaForBusiness.ListSkillsStoreSkillsByCategory'),
    }),
  ),
  validator('json', ListSkillsStoreSkillsByCategoryRequestSchema),
  (c) => { throw new Error('Not implemented') },
)

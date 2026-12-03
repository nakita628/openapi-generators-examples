import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
  validator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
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
      'x-amz-target': "'AlexaForBusiness.ListSkillsStoreSkillsByCategory'",
    }),
  ),
  validator('json', ListSkillsStoreSkillsByCategoryRequestSchema),
  (c) => { throw new Error('Not implemented') },
)

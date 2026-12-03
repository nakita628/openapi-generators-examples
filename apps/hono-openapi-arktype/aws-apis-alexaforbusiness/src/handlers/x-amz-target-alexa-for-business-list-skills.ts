import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ListSkillsResponseSchema, ListSkillsRequestSchema } from '../components'

export const xAmzTargetAlexaForBusinessListSkillsHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.ListSkills',
  describeRoute({
    operationId: 'ListSkills',
    description: 'Lists all enabled skills in a specific skill group.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListSkillsResponseSchema) } },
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
      'x-amz-target': "'AlexaForBusiness.ListSkills'",
    }),
  ),
  validator('json', ListSkillsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)

import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      'x-amz-target': v.literal('AlexaForBusiness.ListSkills'),
    }),
  ),
  validator('json', ListSkillsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)

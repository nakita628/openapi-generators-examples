import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  NotFoundExceptionSchema,
  GetSkillGroupResponseSchema,
  GetSkillGroupRequestSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessGetSkillGroupHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.GetSkillGroup',
  describeRoute({
    operationId: 'GetSkillGroup',
    description: 'Gets skill group details by skill group ARN.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetSkillGroupResponseSchema) } },
      },
      '480': {
        description: 'NotFoundException',
        content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
      },
    },
  }),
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
      'x-amz-target': "'AlexaForBusiness.GetSkillGroup'",
    }),
  ),
  validator('json', GetSkillGroupRequestSchema),
  (c) => { throw new Error('Not implemented') },
)

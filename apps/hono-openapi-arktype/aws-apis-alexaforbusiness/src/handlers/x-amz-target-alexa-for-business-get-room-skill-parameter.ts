import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  NotFoundExceptionSchema,
  GetRoomSkillParameterResponseSchema,
  GetRoomSkillParameterRequestSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessGetRoomSkillParameterHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.GetRoomSkillParameter',
  describeRoute({
    operationId: 'GetRoomSkillParameter',
    description: 'Gets room skill parameter details by room, skill, and parameter key ARN.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetRoomSkillParameterResponseSchema) } },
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
      'x-amz-target': "'AlexaForBusiness.GetRoomSkillParameter'",
    }),
  ),
  validator('json', GetRoomSkillParameterRequestSchema),
  (c) => { throw new Error('Not implemented') },
)

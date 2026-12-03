import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AlexaForBusiness.GetRoomSkillParameter'),
    }),
  ),
  validator('json', GetRoomSkillParameterRequestSchema),
  (c) => { throw new Error('Not implemented') },
)

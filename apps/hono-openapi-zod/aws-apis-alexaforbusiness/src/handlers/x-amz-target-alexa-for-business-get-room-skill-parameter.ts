import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AlexaForBusiness.GetRoomSkillParameter'),
    }),
  ),
  validator('json', GetRoomSkillParameterRequestSchema),
  (c) => { throw new Error('Not implemented') },
)

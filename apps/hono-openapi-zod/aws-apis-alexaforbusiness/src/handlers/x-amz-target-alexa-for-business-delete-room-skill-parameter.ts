import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ConcurrentModificationExceptionSchema,
  DeleteRoomSkillParameterResponseSchema,
  DeleteRoomSkillParameterRequestSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessDeleteRoomSkillParameterHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.DeleteRoomSkillParameter',
  describeRoute({
    operationId: 'DeleteRoomSkillParameter',
    description: 'Deletes room skill parameter details by room, skill, and parameter key ID.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DeleteRoomSkillParameterResponseSchema) },
        },
      },
      '480': {
        description: 'ConcurrentModificationException',
        content: {
          'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
        },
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
      'x-amz-target': z.literal('AlexaForBusiness.DeleteRoomSkillParameter'),
    }),
  ),
  validator('json', DeleteRoomSkillParameterRequestSchema),
  (c) => { throw new Error('Not implemented') },
)

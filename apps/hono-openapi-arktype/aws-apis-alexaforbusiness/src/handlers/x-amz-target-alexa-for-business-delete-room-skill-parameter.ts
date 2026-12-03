import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.DeleteRoomSkillParameter'",
    }),
  ),
  validator('json', DeleteRoomSkillParameterRequestSchema),
  (c) => { throw new Error('Not implemented') },
)

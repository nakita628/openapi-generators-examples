import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ConcurrentModificationExceptionSchema,
  PutRoomSkillParameterResponseSchema,
  PutRoomSkillParameterRequestSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessPutRoomSkillParameterHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.PutRoomSkillParameter',
  describeRoute({
    operationId: 'PutRoomSkillParameter',
    description:
      'Updates room skill parameter details by room, skill, and parameter key ID. Not all skills have a room skill parameter.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(PutRoomSkillParameterResponseSchema) } },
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AlexaForBusiness.PutRoomSkillParameter'),
    }),
  ),
  validator('json', PutRoomSkillParameterRequestSchema),
  (c) => { throw new Error('Not implemented') },
)

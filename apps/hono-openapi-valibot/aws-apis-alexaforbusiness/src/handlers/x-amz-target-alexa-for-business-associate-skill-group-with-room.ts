import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ConcurrentModificationExceptionSchema,
  AssociateSkillGroupWithRoomResponseSchema,
  AssociateSkillGroupWithRoomRequestSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessAssociateSkillGroupWithRoomHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.AssociateSkillGroupWithRoom',
  describeRoute({
    operationId: 'AssociateSkillGroupWithRoom',
    description:
      'Associates a skill group with a given room. This enables all skills in the associated skill group on all devices in the room.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(AssociateSkillGroupWithRoomResponseSchema) },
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AlexaForBusiness.AssociateSkillGroupWithRoom'),
    }),
  ),
  validator('json', AssociateSkillGroupWithRoomRequestSchema),
  (c) => { throw new Error('Not implemented') },
)

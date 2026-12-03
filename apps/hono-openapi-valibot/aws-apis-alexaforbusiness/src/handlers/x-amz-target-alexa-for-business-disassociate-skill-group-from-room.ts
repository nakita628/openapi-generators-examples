import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ConcurrentModificationExceptionSchema,
  DisassociateSkillGroupFromRoomResponseSchema,
  DisassociateSkillGroupFromRoomRequestSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessDisassociateSkillGroupFromRoomHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.DisassociateSkillGroupFromRoom',
  describeRoute({
    operationId: 'DisassociateSkillGroupFromRoom',
    description:
      'Disassociates a skill group from a specified room. This disables all skills in the skill group on all devices in the room.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DisassociateSkillGroupFromRoomResponseSchema) },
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
      'x-amz-target': v.literal('AlexaForBusiness.DisassociateSkillGroupFromRoom'),
    }),
  ),
  validator('json', DisassociateSkillGroupFromRoomRequestSchema),
  (c) => { throw new Error('Not implemented') },
)

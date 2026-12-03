import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.DisassociateSkillGroupFromRoom'",
    }),
  ),
  validator('json', DisassociateSkillGroupFromRoomRequestSchema),
  (c) => { throw new Error('Not implemented') },
)

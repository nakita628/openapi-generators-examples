import { Elysia } from 'elysia'
import {
  ArnSchema,
  ConcurrentModificationExceptionSchema,
  DisassociateSkillGroupFromRoomRequestSchema,
  DisassociateSkillGroupFromRoomResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAlexaforbusinessDisassociateskillgroupfromroomModel } from './model'

export const xAmzTargetAlexaforbusinessDisassociateskillgroupfromroom = new Elysia()
  .model({
    Arn: ArnSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    DisassociateSkillGroupFromRoomRequest: DisassociateSkillGroupFromRoomRequestSchema,
    DisassociateSkillGroupFromRoomResponse: DisassociateSkillGroupFromRoomResponseSchema,
  })
  .post(
    '/#X-Amz-Target=AlexaForBusiness.DisassociateSkillGroupFromRoom',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAlexaforbusinessDisassociateskillgroupfromroomModel.DisassociateSkillGroupFromRoomHeaders,
      body: 'DisassociateSkillGroupFromRoomRequest',
      response: {
        200: 'DisassociateSkillGroupFromRoomResponse',
        480: 'ConcurrentModificationException',
      },
      detail: {
        tags: [],
        description:
          'Disassociates a skill group from a specified room. This disables all skills in the skill group on all devices in the room.',
        operationId: 'DisassociateSkillGroupFromRoom',
      },
    },
  )

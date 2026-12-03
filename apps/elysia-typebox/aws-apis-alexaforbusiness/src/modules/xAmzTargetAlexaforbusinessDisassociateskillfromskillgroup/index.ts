import { Elysia } from 'elysia'
import {
  ArnSchema,
  ConcurrentModificationExceptionSchema,
  DisassociateSkillFromSkillGroupRequestSchema,
  DisassociateSkillFromSkillGroupResponseSchema,
  NotFoundExceptionSchema,
  SkillIdSchema,
} from '../../components/schemas'
import { XAmzTargetAlexaforbusinessDisassociateskillfromskillgroupModel } from './model'

export const xAmzTargetAlexaforbusinessDisassociateskillfromskillgroup = new Elysia()
  .model({
    Arn: ArnSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    DisassociateSkillFromSkillGroupRequest: DisassociateSkillFromSkillGroupRequestSchema,
    DisassociateSkillFromSkillGroupResponse: DisassociateSkillFromSkillGroupResponseSchema,
    NotFoundException: NotFoundExceptionSchema,
    SkillId: SkillIdSchema,
  })
  .post(
    '/#X-Amz-Target=AlexaForBusiness.DisassociateSkillFromSkillGroup',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAlexaforbusinessDisassociateskillfromskillgroupModel.DisassociateSkillFromSkillGroupHeaders,
      body: 'DisassociateSkillFromSkillGroupRequest',
      response: {
        200: 'DisassociateSkillFromSkillGroupResponse',
        480: 'ConcurrentModificationException',
        481: 'NotFoundException',
      },
      detail: {
        tags: [],
        description: 'Disassociates a skill from a skill group.',
        operationId: 'DisassociateSkillFromSkillGroup',
      },
    },
  )

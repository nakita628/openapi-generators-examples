import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessApproveSkillHandler } from '../routes'

export const xAmzTargetAlexaForBusinessApproveSkillHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.ApproveSkill',
  postXAmzTargetAlexaForBusinessApproveSkillHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

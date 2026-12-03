import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessRejectSkillHandler } from '../routes'

export const xAmzTargetAlexaForBusinessRejectSkillHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.RejectSkill',
  postXAmzTargetAlexaForBusinessRejectSkillHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

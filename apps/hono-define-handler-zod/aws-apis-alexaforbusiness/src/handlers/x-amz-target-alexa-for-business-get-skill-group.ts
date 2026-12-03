import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessGetSkillGroupHandler } from '../routes'

export const xAmzTargetAlexaForBusinessGetSkillGroupHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.GetSkillGroup',
  postXAmzTargetAlexaForBusinessGetSkillGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

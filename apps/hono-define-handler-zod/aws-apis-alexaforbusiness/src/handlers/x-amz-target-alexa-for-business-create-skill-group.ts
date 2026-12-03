import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessCreateSkillGroupHandler } from '../routes'

export const xAmzTargetAlexaForBusinessCreateSkillGroupHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.CreateSkillGroup',
  postXAmzTargetAlexaForBusinessCreateSkillGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

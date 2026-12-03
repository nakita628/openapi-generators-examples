import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessUpdateSkillGroupHandler } from '../routes'

export const xAmzTargetAlexaForBusinessUpdateSkillGroupHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.UpdateSkillGroup',
  postXAmzTargetAlexaForBusinessUpdateSkillGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

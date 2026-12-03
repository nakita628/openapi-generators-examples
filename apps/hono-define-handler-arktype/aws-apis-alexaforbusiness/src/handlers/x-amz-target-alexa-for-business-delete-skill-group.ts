import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessDeleteSkillGroupHandler } from '../routes'

export const xAmzTargetAlexaForBusinessDeleteSkillGroupHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.DeleteSkillGroup',
  postXAmzTargetAlexaForBusinessDeleteSkillGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

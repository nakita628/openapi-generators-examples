import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessDeleteSkillAuthorizationHandler } from '../routes'

export const xAmzTargetAlexaForBusinessDeleteSkillAuthorizationHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.DeleteSkillAuthorization',
  postXAmzTargetAlexaForBusinessDeleteSkillAuthorizationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessPutSkillAuthorizationHandler } from '../routes'

export const xAmzTargetAlexaForBusinessPutSkillAuthorizationHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.PutSkillAuthorization',
  postXAmzTargetAlexaForBusinessPutSkillAuthorizationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

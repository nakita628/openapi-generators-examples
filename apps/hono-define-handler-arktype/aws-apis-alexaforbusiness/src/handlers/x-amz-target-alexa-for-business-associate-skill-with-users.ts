import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessAssociateSkillWithUsersHandler } from '../routes'

export const xAmzTargetAlexaForBusinessAssociateSkillWithUsersHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.AssociateSkillWithUsers',
  postXAmzTargetAlexaForBusinessAssociateSkillWithUsersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

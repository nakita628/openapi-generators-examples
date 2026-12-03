import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessAssociateSkillWithSkillGroupHandler } from '../routes'

export const xAmzTargetAlexaForBusinessAssociateSkillWithSkillGroupHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.AssociateSkillWithSkillGroup',
  postXAmzTargetAlexaForBusinessAssociateSkillWithSkillGroupHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)

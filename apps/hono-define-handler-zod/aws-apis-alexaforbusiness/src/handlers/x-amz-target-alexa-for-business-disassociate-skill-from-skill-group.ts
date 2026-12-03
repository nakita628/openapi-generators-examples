import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessDisassociateSkillFromSkillGroupHandler } from '../routes'

export const xAmzTargetAlexaForBusinessDisassociateSkillFromSkillGroupHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.DisassociateSkillFromSkillGroup',
  postXAmzTargetAlexaForBusinessDisassociateSkillFromSkillGroupHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)

import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessDisassociateSkillFromUsersHandler } from '../routes'

export const xAmzTargetAlexaForBusinessDisassociateSkillFromUsersHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.DisassociateSkillFromUsers',
  postXAmzTargetAlexaForBusinessDisassociateSkillFromUsersHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)

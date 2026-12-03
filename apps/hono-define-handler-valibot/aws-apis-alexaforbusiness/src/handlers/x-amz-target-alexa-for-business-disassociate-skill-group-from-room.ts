import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessDisassociateSkillGroupFromRoomHandler } from '../routes'

export const xAmzTargetAlexaForBusinessDisassociateSkillGroupFromRoomHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.DisassociateSkillGroupFromRoom',
  postXAmzTargetAlexaForBusinessDisassociateSkillGroupFromRoomHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)

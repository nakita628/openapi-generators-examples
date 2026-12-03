import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessAssociateSkillGroupWithRoomHandler } from '../routes'

export const xAmzTargetAlexaForBusinessAssociateSkillGroupWithRoomHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.AssociateSkillGroupWithRoom',
  postXAmzTargetAlexaForBusinessAssociateSkillGroupWithRoomHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)

import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessDeleteRoomSkillParameterHandler } from '../routes'

export const xAmzTargetAlexaForBusinessDeleteRoomSkillParameterHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.DeleteRoomSkillParameter',
  postXAmzTargetAlexaForBusinessDeleteRoomSkillParameterHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

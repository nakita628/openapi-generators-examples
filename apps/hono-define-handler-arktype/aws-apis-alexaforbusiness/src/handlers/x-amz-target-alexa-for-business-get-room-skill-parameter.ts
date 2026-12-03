import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessGetRoomSkillParameterHandler } from '../routes'

export const xAmzTargetAlexaForBusinessGetRoomSkillParameterHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.GetRoomSkillParameter',
  postXAmzTargetAlexaForBusinessGetRoomSkillParameterHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

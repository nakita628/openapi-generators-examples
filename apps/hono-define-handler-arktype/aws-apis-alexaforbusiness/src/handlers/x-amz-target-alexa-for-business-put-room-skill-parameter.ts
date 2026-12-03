import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessPutRoomSkillParameterHandler } from '../routes'

export const xAmzTargetAlexaForBusinessPutRoomSkillParameterHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.PutRoomSkillParameter',
  postXAmzTargetAlexaForBusinessPutRoomSkillParameterHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

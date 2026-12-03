import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessGetRoomHandler } from '../routes'

export const xAmzTargetAlexaForBusinessGetRoomHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.GetRoom',
  postXAmzTargetAlexaForBusinessGetRoomHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

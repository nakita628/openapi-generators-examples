import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessUpdateRoomHandler } from '../routes'

export const xAmzTargetAlexaForBusinessUpdateRoomHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.UpdateRoom',
  postXAmzTargetAlexaForBusinessUpdateRoomHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

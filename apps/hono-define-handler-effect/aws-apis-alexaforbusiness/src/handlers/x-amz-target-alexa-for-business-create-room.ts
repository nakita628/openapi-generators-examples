import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessCreateRoomHandler } from '../routes'

export const xAmzTargetAlexaForBusinessCreateRoomHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.CreateRoom',
  postXAmzTargetAlexaForBusinessCreateRoomHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

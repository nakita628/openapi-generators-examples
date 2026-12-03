import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessDeleteRoomHandler } from '../routes'

export const xAmzTargetAlexaForBusinessDeleteRoomHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.DeleteRoom',
  postXAmzTargetAlexaForBusinessDeleteRoomHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

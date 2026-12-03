import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessResolveRoomHandler } from '../routes'

export const xAmzTargetAlexaForBusinessResolveRoomHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.ResolveRoom',
  postXAmzTargetAlexaForBusinessResolveRoomHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

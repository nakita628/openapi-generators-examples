import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessAssociateDeviceWithRoomHandler } from '../routes'

export const xAmzTargetAlexaForBusinessAssociateDeviceWithRoomHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.AssociateDeviceWithRoom',
  postXAmzTargetAlexaForBusinessAssociateDeviceWithRoomHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

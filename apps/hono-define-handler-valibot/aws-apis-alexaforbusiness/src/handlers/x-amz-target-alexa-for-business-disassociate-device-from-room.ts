import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessDisassociateDeviceFromRoomHandler } from '../routes'

export const xAmzTargetAlexaForBusinessDisassociateDeviceFromRoomHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.DisassociateDeviceFromRoom',
  postXAmzTargetAlexaForBusinessDisassociateDeviceFromRoomHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)

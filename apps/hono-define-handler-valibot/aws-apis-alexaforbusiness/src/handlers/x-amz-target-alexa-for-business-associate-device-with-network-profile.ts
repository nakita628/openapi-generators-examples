import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessAssociateDeviceWithNetworkProfileHandler } from '../routes'

export const xAmzTargetAlexaForBusinessAssociateDeviceWithNetworkProfileHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.AssociateDeviceWithNetworkProfile',
  postXAmzTargetAlexaForBusinessAssociateDeviceWithNetworkProfileHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)

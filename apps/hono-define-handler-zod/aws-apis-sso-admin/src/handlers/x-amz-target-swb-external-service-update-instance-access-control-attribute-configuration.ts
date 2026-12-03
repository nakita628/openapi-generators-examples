import { Hono } from 'hono'
import { postXAmzTargetSWBExternalServiceUpdateInstanceAccessControlAttributeConfigurationHandler } from '../routes'

export const xAmzTargetSwbExternalServiceUpdateInstanceAccessControlAttributeConfigurationHandler =
  new Hono().post(
    '/#X-Amz-Target=SWBExternalService.UpdateInstanceAccessControlAttributeConfiguration',
    postXAmzTargetSWBExternalServiceUpdateInstanceAccessControlAttributeConfigurationHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )

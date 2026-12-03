import { Hono } from 'hono'
import { postXAmzTargetSWBExternalServiceCreateInstanceAccessControlAttributeConfigurationHandler } from '../routes'

export const xAmzTargetSwbExternalServiceCreateInstanceAccessControlAttributeConfigurationHandler =
  new Hono().post(
    '/#X-Amz-Target=SWBExternalService.CreateInstanceAccessControlAttributeConfiguration',
    postXAmzTargetSWBExternalServiceCreateInstanceAccessControlAttributeConfigurationHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )

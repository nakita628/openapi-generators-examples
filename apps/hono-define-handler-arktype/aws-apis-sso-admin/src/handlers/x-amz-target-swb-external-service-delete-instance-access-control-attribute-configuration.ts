import { Hono } from 'hono'
import { postXAmzTargetSWBExternalServiceDeleteInstanceAccessControlAttributeConfigurationHandler } from '../routes'

export const xAmzTargetSwbExternalServiceDeleteInstanceAccessControlAttributeConfigurationHandler =
  new Hono().post(
    '/#X-Amz-Target=SWBExternalService.DeleteInstanceAccessControlAttributeConfiguration',
    postXAmzTargetSWBExternalServiceDeleteInstanceAccessControlAttributeConfigurationHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )

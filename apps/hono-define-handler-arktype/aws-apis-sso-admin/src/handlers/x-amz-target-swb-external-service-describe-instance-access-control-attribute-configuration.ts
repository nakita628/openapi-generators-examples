import { Hono } from 'hono'
import { postXAmzTargetSWBExternalServiceDescribeInstanceAccessControlAttributeConfigurationHandler } from '../routes'

export const xAmzTargetSwbExternalServiceDescribeInstanceAccessControlAttributeConfigurationHandler =
  new Hono().post(
    '/#X-Amz-Target=SWBExternalService.DescribeInstanceAccessControlAttributeConfiguration',
    postXAmzTargetSWBExternalServiceDescribeInstanceAccessControlAttributeConfigurationHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )

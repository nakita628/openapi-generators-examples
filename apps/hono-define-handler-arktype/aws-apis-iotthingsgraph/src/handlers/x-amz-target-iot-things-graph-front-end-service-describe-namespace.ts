import { Hono } from 'hono'
import { postXAmzTargetIotThingsGraphFrontEndServiceDescribeNamespaceHandler } from '../routes'

export const xAmzTargetIotThingsGraphFrontEndServiceDescribeNamespaceHandler = new Hono().post(
  '/#X-Amz-Target=IotThingsGraphFrontEndService.DescribeNamespace',
  postXAmzTargetIotThingsGraphFrontEndServiceDescribeNamespaceHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)

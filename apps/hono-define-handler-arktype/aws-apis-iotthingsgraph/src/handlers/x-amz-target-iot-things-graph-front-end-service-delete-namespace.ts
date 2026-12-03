import { Hono } from 'hono'
import { postXAmzTargetIotThingsGraphFrontEndServiceDeleteNamespaceHandler } from '../routes'

export const xAmzTargetIotThingsGraphFrontEndServiceDeleteNamespaceHandler = new Hono().post(
  '/#X-Amz-Target=IotThingsGraphFrontEndService.DeleteNamespace',
  postXAmzTargetIotThingsGraphFrontEndServiceDeleteNamespaceHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)

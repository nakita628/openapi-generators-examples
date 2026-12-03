import { Hono } from 'hono'
import { postXAmzTargetIotThingsGraphFrontEndServiceGetNamespaceDeletionStatusHandler } from '../routes'

export const xAmzTargetIotThingsGraphFrontEndServiceGetNamespaceDeletionStatusHandler =
  new Hono().post(
    '/#X-Amz-Target=IotThingsGraphFrontEndService.GetNamespaceDeletionStatus',
    postXAmzTargetIotThingsGraphFrontEndServiceGetNamespaceDeletionStatusHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )

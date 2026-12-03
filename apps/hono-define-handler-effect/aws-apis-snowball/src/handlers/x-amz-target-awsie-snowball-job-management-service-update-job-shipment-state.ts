import { Hono } from 'hono'
import { postXAmzTargetAWSIESnowballJobManagementServiceUpdateJobShipmentStateHandler } from '../routes'

export const xAmzTargetAwsieSnowballJobManagementServiceUpdateJobShipmentStateHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSIESnowballJobManagementService.UpdateJobShipmentState',
    postXAmzTargetAWSIESnowballJobManagementServiceUpdateJobShipmentStateHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )

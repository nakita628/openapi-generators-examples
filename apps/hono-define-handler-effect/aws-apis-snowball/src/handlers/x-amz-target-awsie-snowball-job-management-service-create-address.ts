import { Hono } from 'hono'
import { postXAmzTargetAWSIESnowballJobManagementServiceCreateAddressHandler } from '../routes'

export const xAmzTargetAwsieSnowballJobManagementServiceCreateAddressHandler = new Hono().post(
  '/#X-Amz-Target=AWSIESnowballJobManagementService.CreateAddress',
  postXAmzTargetAWSIESnowballJobManagementServiceCreateAddressHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)

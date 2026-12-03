import { Hono } from 'hono'
import { postXAmzTargetAWSSimbaAPIServiceV20180301DescribeStorageVirtualMachinesHandler } from '../routes'

export const xAmzTargetAwsSimbaApiServiceV20180301DescribeStorageVirtualMachinesHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSSimbaAPIService_v20180301.DescribeStorageVirtualMachines',
    postXAmzTargetAWSSimbaAPIServiceV20180301DescribeStorageVirtualMachinesHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )

import { Hono } from 'hono'
import { postXAmzTargetAWSSimbaAPIServiceV20180301UpdateStorageVirtualMachineHandler } from '../routes'

export const xAmzTargetAwsSimbaApiServiceV20180301UpdateStorageVirtualMachineHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSSimbaAPIService_v20180301.UpdateStorageVirtualMachine',
    postXAmzTargetAWSSimbaAPIServiceV20180301UpdateStorageVirtualMachineHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )

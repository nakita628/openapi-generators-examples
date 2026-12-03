import { Hono } from 'hono'
import { postXAmzTargetAWSSimbaAPIServiceV20180301CreateStorageVirtualMachineHandler } from '../routes'

export const xAmzTargetAwsSimbaApiServiceV20180301CreateStorageVirtualMachineHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSSimbaAPIService_v20180301.CreateStorageVirtualMachine',
    postXAmzTargetAWSSimbaAPIServiceV20180301CreateStorageVirtualMachineHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )

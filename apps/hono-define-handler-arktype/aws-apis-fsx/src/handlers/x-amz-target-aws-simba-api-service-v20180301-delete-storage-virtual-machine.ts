import { Hono } from 'hono'
import { postXAmzTargetAWSSimbaAPIServiceV20180301DeleteStorageVirtualMachineHandler } from '../routes'

export const xAmzTargetAwsSimbaApiServiceV20180301DeleteStorageVirtualMachineHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSSimbaAPIService_v20180301.DeleteStorageVirtualMachine',
    postXAmzTargetAWSSimbaAPIServiceV20180301DeleteStorageVirtualMachineHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )

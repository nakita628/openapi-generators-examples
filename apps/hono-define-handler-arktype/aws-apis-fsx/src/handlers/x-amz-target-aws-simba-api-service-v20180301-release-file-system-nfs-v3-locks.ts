import { Hono } from 'hono'
import { postXAmzTargetAWSSimbaAPIServiceV20180301ReleaseFileSystemNfsV3LocksHandler } from '../routes'

export const xAmzTargetAwsSimbaApiServiceV20180301ReleaseFileSystemNfsV3LocksHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSSimbaAPIService_v20180301.ReleaseFileSystemNfsV3Locks',
    postXAmzTargetAWSSimbaAPIServiceV20180301ReleaseFileSystemNfsV3LocksHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )

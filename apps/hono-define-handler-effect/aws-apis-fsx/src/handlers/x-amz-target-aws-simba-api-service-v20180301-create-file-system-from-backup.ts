import { Hono } from 'hono'
import { postXAmzTargetAWSSimbaAPIServiceV20180301CreateFileSystemFromBackupHandler } from '../routes'

export const xAmzTargetAwsSimbaApiServiceV20180301CreateFileSystemFromBackupHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSSimbaAPIService_v20180301.CreateFileSystemFromBackup',
    postXAmzTargetAWSSimbaAPIServiceV20180301CreateFileSystemFromBackupHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )

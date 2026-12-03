import { Hono } from 'hono'
import { postXAmzTargetAWSSimbaAPIServiceV20180301CopyBackupHandler } from '../routes'

export const xAmzTargetAwsSimbaApiServiceV20180301CopyBackupHandler = new Hono().post(
  '/#X-Amz-Target=AWSSimbaAPIService_v20180301.CopyBackup',
  postXAmzTargetAWSSimbaAPIServiceV20180301CopyBackupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

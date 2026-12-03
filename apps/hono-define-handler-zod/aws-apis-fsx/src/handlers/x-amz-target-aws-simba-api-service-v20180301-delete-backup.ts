import { Hono } from 'hono'
import { postXAmzTargetAWSSimbaAPIServiceV20180301DeleteBackupHandler } from '../routes'

export const xAmzTargetAwsSimbaApiServiceV20180301DeleteBackupHandler = new Hono().post(
  '/#X-Amz-Target=AWSSimbaAPIService_v20180301.DeleteBackup',
  postXAmzTargetAWSSimbaAPIServiceV20180301DeleteBackupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

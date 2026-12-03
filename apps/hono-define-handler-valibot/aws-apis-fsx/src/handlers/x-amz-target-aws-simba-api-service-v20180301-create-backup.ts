import { Hono } from 'hono'
import { postXAmzTargetAWSSimbaAPIServiceV20180301CreateBackupHandler } from '../routes'

export const xAmzTargetAwsSimbaApiServiceV20180301CreateBackupHandler = new Hono().post(
  '/#X-Amz-Target=AWSSimbaAPIService_v20180301.CreateBackup',
  postXAmzTargetAWSSimbaAPIServiceV20180301CreateBackupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

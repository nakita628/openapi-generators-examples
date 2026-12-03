import { Hono } from 'hono'
import { postXAmzTargetAWSSimbaAPIServiceV20180301CreateVolumeFromBackupHandler } from '../routes'

export const xAmzTargetAwsSimbaApiServiceV20180301CreateVolumeFromBackupHandler = new Hono().post(
  '/#X-Amz-Target=AWSSimbaAPIService_v20180301.CreateVolumeFromBackup',
  postXAmzTargetAWSSimbaAPIServiceV20180301CreateVolumeFromBackupHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)

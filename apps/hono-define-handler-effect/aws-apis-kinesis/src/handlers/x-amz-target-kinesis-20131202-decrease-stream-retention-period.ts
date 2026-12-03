import { Hono } from 'hono'
import { postXAmzTargetKinesis20131202DecreaseStreamRetentionPeriodHandler } from '../routes'

export const xAmzTargetKinesis20131202DecreaseStreamRetentionPeriodHandler = new Hono().post(
  '/#X-Amz-Target=Kinesis_20131202.DecreaseStreamRetentionPeriod',
  postXAmzTargetKinesis20131202DecreaseStreamRetentionPeriodHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)

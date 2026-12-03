import { Hono } from 'hono'
import { postXAmzTargetKinesis20131202IncreaseStreamRetentionPeriodHandler } from '../routes'

export const xAmzTargetKinesis20131202IncreaseStreamRetentionPeriodHandler = new Hono().post(
  '/#X-Amz-Target=Kinesis_20131202.IncreaseStreamRetentionPeriod',
  postXAmzTargetKinesis20131202IncreaseStreamRetentionPeriodHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)

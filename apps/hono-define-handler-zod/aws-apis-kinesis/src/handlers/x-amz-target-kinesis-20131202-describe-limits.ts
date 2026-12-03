import { Hono } from 'hono'
import { postXAmzTargetKinesis20131202DescribeLimitsHandler } from '../routes'

export const xAmzTargetKinesis20131202DescribeLimitsHandler = new Hono().post(
  '/#X-Amz-Target=Kinesis_20131202.DescribeLimits',
  postXAmzTargetKinesis20131202DescribeLimitsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

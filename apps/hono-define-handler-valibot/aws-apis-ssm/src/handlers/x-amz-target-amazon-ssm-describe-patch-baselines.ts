import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMDescribePatchBaselinesHandler } from '../routes'

export const xAmzTargetAmazonSsmDescribePatchBaselinesHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DescribePatchBaselines',
  postXAmzTargetAmazonSSMDescribePatchBaselinesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)

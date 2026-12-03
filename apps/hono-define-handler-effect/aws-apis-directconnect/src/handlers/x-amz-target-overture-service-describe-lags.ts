import { Hono } from 'hono'
import { postXAmzTargetOvertureServiceDescribeLagsHandler } from '../routes'

export const xAmzTargetOvertureServiceDescribeLagsHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.DescribeLags',
  postXAmzTargetOvertureServiceDescribeLagsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

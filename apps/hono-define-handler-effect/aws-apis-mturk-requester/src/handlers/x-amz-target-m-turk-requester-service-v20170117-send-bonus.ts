import { Hono } from 'hono'
import { postXAmzTargetMTurkRequesterServiceV20170117SendBonusHandler } from '../routes'

export const xAmzTargetMTurkRequesterServiceV20170117SendBonusHandler = new Hono().post(
  '/#X-Amz-Target=MTurkRequesterServiceV20170117.SendBonus',
  postXAmzTargetMTurkRequesterServiceV20170117SendBonusHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

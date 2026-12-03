import { Hono } from 'hono'
import { postXAmzTargetMTurkRequesterServiceV20170117GetAccountBalanceHandler } from '../routes'

export const xAmzTargetMTurkRequesterServiceV20170117GetAccountBalanceHandler = new Hono().post(
  '/#X-Amz-Target=MTurkRequesterServiceV20170117.GetAccountBalance',
  postXAmzTargetMTurkRequesterServiceV20170117GetAccountBalanceHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)

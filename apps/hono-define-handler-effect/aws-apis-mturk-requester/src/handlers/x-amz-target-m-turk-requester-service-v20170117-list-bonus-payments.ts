import { Hono } from 'hono'
import { postXAmzTargetMTurkRequesterServiceV20170117ListBonusPaymentsHandler } from '../routes'

export const xAmzTargetMTurkRequesterServiceV20170117ListBonusPaymentsHandler = new Hono().post(
  '/#X-Amz-Target=MTurkRequesterServiceV20170117.ListBonusPayments',
  postXAmzTargetMTurkRequesterServiceV20170117ListBonusPaymentsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)

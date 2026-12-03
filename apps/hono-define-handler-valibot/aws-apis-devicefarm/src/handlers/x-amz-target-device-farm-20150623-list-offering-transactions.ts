import { Hono } from 'hono'
import { postXAmzTargetDeviceFarm20150623ListOfferingTransactionsHandler } from '../routes'

export const xAmzTargetDeviceFarm20150623ListOfferingTransactionsHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.ListOfferingTransactions',
  postXAmzTargetDeviceFarm20150623ListOfferingTransactionsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)

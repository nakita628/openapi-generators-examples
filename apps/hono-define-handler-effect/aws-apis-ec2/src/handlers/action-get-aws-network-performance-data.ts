import { Hono } from 'hono'
import {
  getActionGetAwsNetworkPerformanceDataHandler,
  postActionGetAwsNetworkPerformanceDataHandler,
} from '../routes'

export const actionGetAwsNetworkPerformanceDataHandler = new Hono()
  .get(
    '/#Action=GetAwsNetworkPerformanceData',
    getActionGetAwsNetworkPerformanceDataHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetAwsNetworkPerformanceData',
    postActionGetAwsNetworkPerformanceDataHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

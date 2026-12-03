import { Hono } from 'hono'
import {
  getActionDescribeElasticGpusHandler,
  postActionDescribeElasticGpusHandler,
} from '../routes'

export const actionDescribeElasticGpusHandler = new Hono()
  .get(
    '/#Action=DescribeElasticGpus',
    getActionDescribeElasticGpusHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeElasticGpus',
    postActionDescribeElasticGpusHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

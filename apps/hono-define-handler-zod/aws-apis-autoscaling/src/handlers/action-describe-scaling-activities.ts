import { Hono } from 'hono'
import {
  getActionDescribeScalingActivitiesHandler,
  postActionDescribeScalingActivitiesHandler,
} from '../routes'

export const actionDescribeScalingActivitiesHandler = new Hono()
  .get(
    '/#Action=DescribeScalingActivities',
    getActionDescribeScalingActivitiesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeScalingActivities',
    postActionDescribeScalingActivitiesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

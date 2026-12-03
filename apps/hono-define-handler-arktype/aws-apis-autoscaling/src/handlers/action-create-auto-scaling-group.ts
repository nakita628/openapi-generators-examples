import { Hono } from 'hono'
import {
  getActionCreateAutoScalingGroupHandler,
  postActionCreateAutoScalingGroupHandler,
} from '../routes'

export const actionCreateAutoScalingGroupHandler = new Hono()
  .get(
    '/#Action=CreateAutoScalingGroup',
    getActionCreateAutoScalingGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateAutoScalingGroup',
    postActionCreateAutoScalingGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

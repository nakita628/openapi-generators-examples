import { Hono } from 'hono'
import {
  getActionDeleteAutoScalingGroupHandler,
  postActionDeleteAutoScalingGroupHandler,
} from '../routes'

export const actionDeleteAutoScalingGroupHandler = new Hono()
  .get(
    '/#Action=DeleteAutoScalingGroup',
    getActionDeleteAutoScalingGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteAutoScalingGroup',
    postActionDeleteAutoScalingGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

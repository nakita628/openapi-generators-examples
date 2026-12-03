import { Hono } from 'hono'
import {
  getActionUpdateAutoScalingGroupHandler,
  postActionUpdateAutoScalingGroupHandler,
} from '../routes'

export const actionUpdateAutoScalingGroupHandler = new Hono()
  .get(
    '/#Action=UpdateAutoScalingGroup',
    getActionUpdateAutoScalingGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=UpdateAutoScalingGroup',
    postActionUpdateAutoScalingGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

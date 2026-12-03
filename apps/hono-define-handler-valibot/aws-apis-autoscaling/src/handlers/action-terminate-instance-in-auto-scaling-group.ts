import { Hono } from 'hono'
import {
  getActionTerminateInstanceInAutoScalingGroupHandler,
  postActionTerminateInstanceInAutoScalingGroupHandler,
} from '../routes'

export const actionTerminateInstanceInAutoScalingGroupHandler = new Hono()
  .get(
    '/#Action=TerminateInstanceInAutoScalingGroup',
    getActionTerminateInstanceInAutoScalingGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=TerminateInstanceInAutoScalingGroup',
    postActionTerminateInstanceInAutoScalingGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

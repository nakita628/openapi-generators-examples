import { Hono } from 'hono'
import { getActionPutScalingPolicyHandler, postActionPutScalingPolicyHandler } from '../routes'

export const actionPutScalingPolicyHandler = new Hono()
  .get(
    '/#Action=PutScalingPolicy',
    getActionPutScalingPolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=PutScalingPolicy',
    postActionPutScalingPolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

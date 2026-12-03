import { Hono } from 'hono'
import { getBucketPolicyStatusHandler } from '../routes'

export const bucketPolicyStatusHandler = new Hono().get(
  '/:Bucket#policyStatus',
  getBucketPolicyStatusHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
)

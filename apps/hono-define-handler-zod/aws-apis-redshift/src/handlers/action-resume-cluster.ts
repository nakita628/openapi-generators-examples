import { Hono } from 'hono'
import { getActionResumeClusterHandler, postActionResumeClusterHandler } from '../routes'

export const actionResumeClusterHandler = new Hono()
  .get(
    '/#Action=ResumeCluster',
    getActionResumeClusterHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ResumeCluster',
    postActionResumeClusterHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

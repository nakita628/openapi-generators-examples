import { Hono } from 'hono'
import { getActionRebootDBClusterHandler, postActionRebootDBClusterHandler } from '../routes'

export const actionRebootDbClusterHandler = new Hono()
  .get(
    '/#Action=RebootDBCluster',
    getActionRebootDBClusterHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=RebootDBCluster',
    postActionRebootDBClusterHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

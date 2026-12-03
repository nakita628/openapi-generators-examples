import { Hono } from 'hono'
import { getActionRebootClusterHandler, postActionRebootClusterHandler } from '../routes'

export const actionRebootClusterHandler = new Hono()
  .get(
    '/#Action=RebootCluster',
    getActionRebootClusterHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=RebootCluster',
    postActionRebootClusterHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

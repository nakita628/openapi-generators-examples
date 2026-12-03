import { Hono } from 'hono'
import {
  getActionCreateDBClusterEndpointHandler,
  postActionCreateDBClusterEndpointHandler,
} from '../routes'

export const actionCreateDbClusterEndpointHandler = new Hono()
  .get(
    '/#Action=CreateDBClusterEndpoint',
    getActionCreateDBClusterEndpointHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateDBClusterEndpoint',
    postActionCreateDBClusterEndpointHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

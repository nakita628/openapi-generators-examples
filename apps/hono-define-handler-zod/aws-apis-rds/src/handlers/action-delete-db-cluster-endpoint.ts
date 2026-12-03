import { Hono } from 'hono'
import {
  getActionDeleteDBClusterEndpointHandler,
  postActionDeleteDBClusterEndpointHandler,
} from '../routes'

export const actionDeleteDbClusterEndpointHandler = new Hono()
  .get(
    '/#Action=DeleteDBClusterEndpoint',
    getActionDeleteDBClusterEndpointHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteDBClusterEndpoint',
    postActionDeleteDBClusterEndpointHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

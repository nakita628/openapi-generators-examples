import { Hono } from 'hono'
import {
  getActionModifyDBClusterEndpointHandler,
  postActionModifyDBClusterEndpointHandler,
} from '../routes'

export const actionModifyDbClusterEndpointHandler = new Hono()
  .get(
    '/#Action=ModifyDBClusterEndpoint',
    getActionModifyDBClusterEndpointHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyDBClusterEndpoint',
    postActionModifyDBClusterEndpointHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

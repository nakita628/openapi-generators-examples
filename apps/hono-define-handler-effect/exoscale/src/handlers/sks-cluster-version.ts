import { Hono } from 'hono'
import { getSksClusterVersionHandler } from '../routes'

export const sksClusterVersionHandler = new Hono().get(
  '/sks-cluster-version',
  getSksClusterVersionHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)

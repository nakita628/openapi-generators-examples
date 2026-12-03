import { Hono } from 'hono'
import { getSksClusterDeprecatedResourcesIdHandler } from '../routes'

export const sksClusterDeprecatedResourcesHandler = new Hono().get(
  '/sks-cluster-deprecated-resources/:id',
  getSksClusterDeprecatedResourcesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)

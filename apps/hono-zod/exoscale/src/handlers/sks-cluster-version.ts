import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const sksClusterVersionHandler = new Hono().get(
  '/sks-cluster-version',
  sValidator('query', z.object({ 'include-deprecated': z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const sksClusterVersionHandler = new Hono().get(
  '/sks-cluster-version',
  sValidator('query', type({ 'include-deprecated?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)

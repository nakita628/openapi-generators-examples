import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const sksClusterVersionHandler = new Hono().get(
  '/sks-cluster-version',
  sValidator('query', v.partial(v.object({ 'include-deprecated': v.string() }))),
  (c) => { throw new Error('Not implemented') },
)

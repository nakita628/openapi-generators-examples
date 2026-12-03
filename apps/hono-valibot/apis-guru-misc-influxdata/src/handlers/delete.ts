import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DeletePredicateRequestSchema } from '../components'

export const deleteHandler = new Hono().post(
  '/delete',
  sValidator(
    'query',
    v.partial(
      v.object({
        org: v.pipe(v.string(), v.description('Only points from this organization are deleted.')),
        bucket: v.pipe(v.string(), v.description('Only points from this bucket are deleted.')),
        orgID: v.string(),
        bucketID: v.pipe(v.string(), v.description('Only points from this bucket ID are deleted.')),
      }),
    ),
  ),
  sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
  sValidator('json', DeletePredicateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)

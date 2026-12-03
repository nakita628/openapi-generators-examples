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
        org: v.pipe(v.string(), v.description('The organization name or ID.')),
        bucket: v.pipe(v.string(), v.description('The bucket name or ID.')),
        orgID: v.pipe(v.string(), v.description('The organization ID.')),
        bucketID: v.pipe(v.string(), v.description('The bucket ID.')),
      }),
    ),
  ),
  sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
  sValidator('json', DeletePredicateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)

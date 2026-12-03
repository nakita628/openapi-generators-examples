import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DeletePredicateRequestSchema } from '../components'

export const deleteHandler = new Hono().post(
  '/delete',
  sValidator(
    'query',
    z.object({
      org: z.string().meta({ description: 'The organization name or ID.' }).exactOptional(),
      bucket: z.string().meta({ description: 'The bucket name or ID.' }).exactOptional(),
      orgID: z.string().meta({ description: 'The organization ID.' }).exactOptional(),
      bucketID: z.string().meta({ description: 'The bucket ID.' }).exactOptional(),
    }),
  ),
  sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
  sValidator('json', DeletePredicateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)

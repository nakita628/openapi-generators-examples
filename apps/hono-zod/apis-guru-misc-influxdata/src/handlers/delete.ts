import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DeletePredicateRequestSchema } from '../components'

export const deleteHandler = new Hono().post(
  '/delete',
  sValidator(
    'query',
    z.object({
      org: z
        .string()
        .meta({ description: 'Only points from this organization are deleted.' })
        .exactOptional(),
      bucket: z
        .string()
        .meta({ description: 'Only points from this bucket are deleted.' })
        .exactOptional(),
      orgID: z.string().exactOptional(),
      bucketID: z
        .string()
        .meta({ description: 'Only points from this bucket ID are deleted.' })
        .exactOptional(),
    }),
  ),
  sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
  sValidator('json', DeletePredicateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)

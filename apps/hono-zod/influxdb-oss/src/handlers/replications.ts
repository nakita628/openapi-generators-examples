import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ReplicationCreationRequestSchema, ReplicationUpdateRequestSchema } from '../components'

export const replicationsHandler = new Hono()
  .get(
    '/replications',
    sValidator(
      'query',
      z.object({
        orgID: z.string(),
        name: z.string().exactOptional(),
        remoteID: z.string().exactOptional(),
        localBucketID: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/replications',
    sValidator('query', z.object({ validate: z.stringbool().default(false).exactOptional() })),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    sValidator('json', ReplicationCreationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/replications/:replicationID',
    sValidator('param', z.object({ replicationID: z.string() })),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/replications/:replicationID',
    sValidator('param', z.object({ replicationID: z.string() })),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/replications/:replicationID',
    sValidator('param', z.object({ replicationID: z.string() })),
    sValidator('query', z.object({ validate: z.stringbool().default(false).exactOptional() })),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    sValidator('json', ReplicationUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/replications/:replicationID/validate',
    sValidator('param', z.object({ replicationID: z.string() })),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )

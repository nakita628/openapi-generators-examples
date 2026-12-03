import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ReplicationCreationRequestSchema, ReplicationUpdateRequestSchema } from '../components'

export const replicationsHandler = new Hono()
  .get(
    '/replications',
    sValidator(
      'query',
      v.object({
        orgID: v.string(),
        name: v.optional(v.string()),
        remoteID: v.optional(v.string()),
        localBucketID: v.optional(v.string()),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/replications',
    sValidator(
      'query',
      v.object({
        validate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    sValidator('json', ReplicationCreationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/replications/:replicationID',
    sValidator('param', v.object({ replicationID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/replications/:replicationID',
    sValidator('param', v.object({ replicationID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/replications/:replicationID',
    sValidator('param', v.object({ replicationID: v.string() })),
    sValidator(
      'query',
      v.object({
        validate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    sValidator('json', ReplicationUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/replications/:replicationID/validate',
    sValidator('param', v.object({ replicationID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )

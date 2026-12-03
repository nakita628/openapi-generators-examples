import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  SandboxNetworkUpdateConfigSchema,
  NewSandboxSchema,
  ResumedSandboxSchema,
  ConnectSandboxSchema,
  SandboxPausedRetentionRequestSchema,
  SandboxTimeoutRequestSchema,
  SandboxRefreshRequestSchema,
  SandboxSnapshotRequestSchema,
  SandboxPauseRequestSchema,
  SandboxForkRequestSchema,
} from '../components'

export const sandboxesHandler = new Hono()
  .get(
    '/sandboxes',
    sValidator('query', z.object({ metadata: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/sandboxes', sValidator('json', NewSandboxSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/sandboxes/metrics',
    sValidator(
      'query',
      z.object({
        sandbox_ids: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z
            .array(z.string())
            .max(100)
            .refine((val) => new Set(val).size === val.length),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandboxes/:sandboxID/logs',
    sValidator('param', z.object({ sandboxID: z.string() })),
    sValidator(
      'query',
      z.object({
        start: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(1000)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/sandboxes/:sandboxID', sValidator('param', z.object({ sandboxID: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/sandboxes/:sandboxID',
    sValidator('param', z.object({ sandboxID: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandboxes/:sandboxID/metrics',
    sValidator('param', z.object({ sandboxID: z.string() })),
    sValidator(
      'query',
      z.object({
        start: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
        end: z.coerce
          .bigint()
          .pipe(z.int64().min(0n))
          .meta({
            description:
              'Unix timestamp for the end of the interval, in seconds, for which the metrics',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandboxes/:sandboxID/pause',
    sValidator('param', z.object({ sandboxID: z.string() })),
    sValidator('json', SandboxPauseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandboxes/:sandboxID/resume',
    sValidator('param', z.object({ sandboxID: z.string() })),
    sValidator('json', ResumedSandboxSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandboxes/:sandboxID/fork',
    sValidator('param', z.object({ sandboxID: z.string() })),
    sValidator('json', SandboxForkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandboxes/:sandboxID/connect',
    sValidator('param', z.object({ sandboxID: z.string() })),
    sValidator('json', ConnectSandboxSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandboxes/:sandboxID/timeout',
    sValidator('param', z.object({ sandboxID: z.string() })),
    sValidator('json', SandboxTimeoutRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sandboxes/:sandboxID/paused-retention',
    sValidator('param', z.object({ sandboxID: z.string() })),
    sValidator('json', SandboxPausedRetentionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sandboxes/:sandboxID/network',
    sValidator('param', z.object({ sandboxID: z.string() })),
    sValidator('json', SandboxNetworkUpdateConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandboxes/:sandboxID/refreshes',
    sValidator('param', z.object({ sandboxID: z.string() })),
    sValidator('json', SandboxRefreshRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandboxes/:sandboxID/snapshots',
    sValidator('param', z.object({ sandboxID: z.string() })),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .regex(/^[a-z0-9-]+$/)
          .min(1)
          .max(255)
          .exactOptional(),
      }),
    ),
    sValidator('json', SandboxSnapshotRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )

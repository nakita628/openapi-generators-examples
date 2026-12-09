import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DLQMultipleIdsRequestSchema } from '../components'

export const v2Handler = new Hono()
  .post(
    '/v2/trigger/:workflowUrl',
    sValidator('param', z.object({ workflowUrl: z.string() })),
    sValidator(
      'header',
      z.object({
        'upstash-workflow-runid': z.string().exactOptional(),
        'upstash-forward-*': z.string().exactOptional(),
        'upstash-retries': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(3)
          .exactOptional(),
        'upstash-delay': z
          .string()
          .meta({ examples: ['50s', '1d10h30m', '10h', '1d'] })
          .exactOptional(),
        'upstash-not-before': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'upstash-label': z.string().exactOptional(),
        'upstash-flow-control-key': z.string().exactOptional(),
        'upstash-flow-control-value': z.string().exactOptional(),
        'upstash-failure-callback': z.string().exactOptional(),
        'upstash-failure-callback-forward-*': z.string().exactOptional(),
        'upstash-retry-delay': z.string().exactOptional(),
      }),
    ),
    sValidator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/batch/trigger',
    sValidator(
      'json',
      z.array(
        z.object({
          destination: z.string().meta({ description: 'The URL of the workflow to trigger.' }),
          body: z
            .string()
            .meta({
              description:
                'The raw request payload passed to the workflow endpoint as is. You can access it via request payload parameter on the context object.',
            })
            .exactOptional(),
          headers: z
            .record(z.string(), z.string())
            .meta({
              description:
                'HTTP headers to forward to the workflow. You can pass any headers supported in the single trigger API.',
            })
            .exactOptional(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/workflows/runs/:workflowRunId',
    sValidator('param', z.object({ workflowRunId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/workflows/runs',
    sValidator(
      'query',
      z.object({
        workflowRunIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        workflowUrl: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        workflowUrlExactMatch: z.stringbool().default(false).exactOptional(),
        fromDate: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        toDate: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        callerIp: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        flowControlKey: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        label: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        host: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        path: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        async: z.stringbool().default(false).exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/messages/:messageId/retry',
    sValidator('param', z.object({ messageId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/workflows/bulkActions',
    sValidator(
      'query',
      z.object({
        cursor: z.string().exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
        state: z.enum(['IN_PROGRESS', 'FINISHED']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/workflows/bulkActions/:actionId',
    sValidator('param', z.object({ actionId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/workflows/logs',
    sValidator(
      'query',
      z.object({
        cursor: z.string().exactOptional(),
        workflowUrl: z.string().exactOptional(),
        workflowRunId: z.string().exactOptional(),
        workflowCreatedAt: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        workflowRuns: z.string().exactOptional(),
        state: z.string().exactOptional(),
        fromDate: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        toDate: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(1000),
          )
          .default(1000)
          .exactOptional(),
        trimBody: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(-1)
          .exactOptional(),
        label: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        flowControlKey: z.string().exactOptional(),
        callerIp: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/workflows/dlq',
    sValidator(
      'query',
      z.object({
        cursor: z.string().exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(100),
          )
          .default(100)
          .exactOptional(),
        fromDate: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        toDate: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        workflowUrl: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        workflowRunId: z.string().exactOptional(),
        workflowCreatedAt: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        label: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        failureFunctionState: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        callerIp: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        flowControlKey: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/workflows/dlq',
    sValidator(
      'query',
      z.object({
        cursor: z.string().exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        fromDate: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        toDate: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        workflowUrl: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        workflowRunId: z.string().exactOptional(),
        workflowCreatedAt: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        label: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        failureFunctionState: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        callerIp: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        flowControlKey: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/workflows/dlq/bulk',
    sValidator(
      'query',
      z.object({
        fromDate: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        toDate: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        workflowUrl: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        workflowRunId: z.string().exactOptional(),
        workflowCreatedAt: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        label: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        failureFunctionState: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        callerIp: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        flowControlKey: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/workflows/dlq/resume/bulk',
    sValidator(
      'query',
      z.object({
        fromDate: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        toDate: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        workflowUrl: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        workflowRunId: z.string().exactOptional(),
        workflowCreatedAt: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        label: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        failureFunctionState: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        callerIp: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        flowControlKey: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'upstash-retries': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'upstash-delay': z.string().exactOptional(),
        'upstash-retry-delay': z.string().exactOptional(),
        'upstash-flow-control-key': z.string().exactOptional(),
        'upstash-flow-control-value': z.string().exactOptional(),
        'upstash-label': z.string().exactOptional(),
        'upstash-failure-callback': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/workflows/dlq/restart/bulk',
    sValidator(
      'query',
      z.object({
        fromDate: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        toDate: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        workflowUrl: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        workflowRunId: z.string().exactOptional(),
        workflowCreatedAt: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        label: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        failureFunctionState: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        callerIp: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        flowControlKey: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'upstash-retries': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'upstash-delay': z.string().exactOptional(),
        'upstash-retry-delay': z.string().exactOptional(),
        'upstash-flow-control-key': z.string().exactOptional(),
        'upstash-flow-control-value': z.string().exactOptional(),
        'upstash-label': z.string().exactOptional(),
        'upstash-failure-callback': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/workflows/dlq/multi',
    sValidator(
      'query',
      z.object({
        dlqIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).min(1),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', DLQMultipleIdsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/workflows/dlq/:dlqId', sValidator('param', z.object({ dlqId: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/v2/workflows/dlq/:dlqId',
    sValidator('param', z.object({ dlqId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/workflows/dlq/resume/multi',
    sValidator(
      'query',
      z.object({
        dlqIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).min(1),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'upstash-retries': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'upstash-delay': z.string().exactOptional(),
        'upstash-retry-delay': z.string().exactOptional(),
        'upstash-flow-control-key': z.string().exactOptional(),
        'upstash-flow-control-value': z.string().exactOptional(),
        'upstash-label': z.string().exactOptional(),
        'upstash-failure-callback': z.string().exactOptional(),
      }),
    ),
    sValidator('json', DLQMultipleIdsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/workflows/dlq/resume/:dlqId',
    sValidator('param', z.object({ dlqId: z.string() })),
    sValidator(
      'header',
      z.object({
        'upstash-retries': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'upstash-delay': z.string().exactOptional(),
        'upstash-retry-delay': z.string().exactOptional(),
        'upstash-flow-control-key': z.string().exactOptional(),
        'upstash-flow-control-value': z.string().exactOptional(),
        'upstash-label': z.string().exactOptional(),
        'upstash-failure-callback': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/workflows/dlq/resume',
    sValidator(
      'query',
      z.object({
        cursor: z.string().exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        fromDate: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        toDate: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        workflowUrl: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        workflowRunId: z.string().exactOptional(),
        workflowCreatedAt: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        label: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        failureFunctionState: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        callerIp: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        flowControlKey: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'upstash-retries': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'upstash-delay': z.string().exactOptional(),
        'upstash-retry-delay': z.string().exactOptional(),
        'upstash-flow-control-key': z.string().exactOptional(),
        'upstash-flow-control-value': z.string().exactOptional(),
        'upstash-label': z.string().exactOptional(),
        'upstash-failure-callback': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/workflows/dlq/restart/multi',
    sValidator(
      'query',
      z.object({
        dlqIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).min(1),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'upstash-retries': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'upstash-delay': z.string().exactOptional(),
        'upstash-retry-delay': z.string().exactOptional(),
        'upstash-flow-control-key': z.string().exactOptional(),
        'upstash-flow-control-value': z.string().exactOptional(),
        'upstash-label': z.string().exactOptional(),
        'upstash-failure-callback': z.string().exactOptional(),
      }),
    ),
    sValidator('json', DLQMultipleIdsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/workflows/dlq/restart/:dlqId',
    sValidator('param', z.object({ dlqId: z.string() })),
    sValidator(
      'header',
      z.object({
        'upstash-retries': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'upstash-delay': z.string().exactOptional(),
        'upstash-retry-delay': z.string().exactOptional(),
        'upstash-flow-control-key': z.string().exactOptional(),
        'upstash-flow-control-value': z.string().exactOptional(),
        'upstash-label': z.string().exactOptional(),
        'upstash-failure-callback': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/workflows/dlq/restart',
    sValidator(
      'query',
      z.object({
        cursor: z.string().exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        fromDate: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        toDate: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        workflowUrl: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        workflowRunId: z.string().exactOptional(),
        workflowCreatedAt: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        label: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        failureFunctionState: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        callerIp: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        flowControlKey: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'upstash-retries': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'upstash-delay': z.string().exactOptional(),
        'upstash-retry-delay': z.string().exactOptional(),
        'upstash-flow-control-key': z.string().exactOptional(),
        'upstash-flow-control-value': z.string().exactOptional(),
        'upstash-label': z.string().exactOptional(),
        'upstash-failure-callback': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/workflows/dlq/callback/:dlqId',
    sValidator('param', z.object({ dlqId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/workflows/dlq/callback/:dlqId',
    sValidator('param', z.object({ dlqId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/flowControl', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/flowControl/:flowControlKey',
    sValidator('param', z.object({ flowControlKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/flowControl/:flowControlKey/pause',
    sValidator('param', z.object({ flowControlKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/flowControl/:flowControlKey/resume',
    sValidator('param', z.object({ flowControlKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/flowControl/:flowControlKey/pin',
    sValidator('param', z.object({ flowControlKey: z.string() })),
    sValidator(
      'query',
      z.object({
        parallelism: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        rate: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        period: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/flowControl/:flowControlKey/unpin',
    sValidator('param', z.object({ flowControlKey: z.string() })),
    sValidator(
      'query',
      z.object({
        parallelism: z.stringbool().default(false).exactOptional(),
        rate: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/flowControl/:flowControlKey/resetRate',
    sValidator('param', z.object({ flowControlKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/globalParallelism', (c) => { throw new Error('Not implemented') })
  .get('/v2/keys', (c) => { throw new Error('Not implemented') })
  .get('/v2/keys/rotate', sValidator('param', z.object({ flowControlKey: z.string() })), (c) => { throw new Error('Not implemented') })
  .post('/v2/keys/rotate', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/notify/:eventId',
    sValidator('param', z.object({ eventId: z.string() })),
    sValidator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/notify/:workflowRunId/:eventId',
    sValidator('param', z.object({ workflowRunId: z.string(), eventId: z.string() })),
    sValidator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/waiters/:eventId', sValidator('param', z.object({ eventId: z.string() })), (c) => { throw new Error('Not implemented') })

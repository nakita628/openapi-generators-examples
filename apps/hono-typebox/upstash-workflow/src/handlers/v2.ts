import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { DLQMultipleIdsRequestSchema } from '../components'

export const v2Handler = new Hono()
  .post(
    '/v2/trigger/:workflowUrl',
    tbValidator('param', Type.Object({ workflowUrl: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'upstash-workflow-runid': Type.Optional(Type.String()),
        'upstash-forward-*': Type.Optional(Type.String()),
        'upstash-retries': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '3' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'upstash-delay': Type.Optional(Type.String({ examples: ['50s', '1d10h30m', '10h', '1d'] })),
        'upstash-not-before': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'upstash-label': Type.Optional(Type.String()),
        'upstash-flow-control-key': Type.Optional(Type.String()),
        'upstash-flow-control-value': Type.Optional(Type.String()),
        'upstash-failure-callback': Type.Optional(Type.String()),
        'upstash-failure-callback-forward-*': Type.Optional(Type.String()),
        'upstash-retry-delay': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', Type.Object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/batch/trigger',
    tbValidator(
      'json',
      Type.Array(
        Type.Object({
          destination: Type.String({ description: 'The URL of the workflow to trigger.' }),
          body: Type.Optional(
            Type.String({
              description:
                'The raw request payload passed to the workflow endpoint as is. You can access it via request payload parameter on the context object.',
            }),
          ),
          headers: Type.Optional(
            Type.Record(Type.String(), Type.String(), {
              description:
                'HTTP headers to forward to the workflow. You can pass any headers supported in the single trigger API.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/workflows/runs/:workflowRunId',
    tbValidator('param', Type.Object({ workflowRunId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/workflows/runs',
    tbValidator(
      'query',
      Type.Object({
        workflowRunIds: Type.Optional(Type.Array(Type.String())),
        workflowUrl: Type.Optional(Type.Array(Type.String())),
        workflowUrlExactMatch: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        fromDate: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        toDate: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        callerIp: Type.Optional(Type.Array(Type.String())),
        flowControlKey: Type.Optional(Type.Array(Type.String())),
        label: Type.Optional(Type.Array(Type.String())),
        host: Type.Optional(Type.Array(Type.String())),
        path: Type.Optional(Type.Array(Type.String())),
        async: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/messages/:messageId/retry',
    tbValidator('param', Type.Object({ messageId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/workflows/bulkActions',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String()),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        state: Type.Optional(Type.Union([Type.Literal('IN_PROGRESS'), Type.Literal('FINISHED')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/workflows/bulkActions/:actionId',
    tbValidator('param', Type.Object({ actionId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/workflows/logs',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String()),
        workflowUrl: Type.Optional(Type.String()),
        workflowRunId: Type.Optional(Type.String()),
        workflowCreatedAt: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?\\d+$' }),
                (value) => BigInt(value) >= -9223372036854775808n,
                () => 'must be >= -9223372036854775808',
              ),
              (value) => BigInt(value) <= 9223372036854775807n,
              () => 'must be <= 9223372036854775807',
            ),
          )
            .Decode((value) => BigInt(value))
            .Encode((value) => String(value)),
        ),
        workflowRuns: Type.Optional(Type.String()),
        state: Type.Optional(Type.String()),
        fromDate: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?\\d+$' }),
                (value) => BigInt(value) >= -9223372036854775808n,
                () => 'must be >= -9223372036854775808',
              ),
              (value) => BigInt(value) <= 9223372036854775807n,
              () => 'must be <= 9223372036854775807',
            ),
          )
            .Decode((value) => BigInt(value))
            .Encode((value) => String(value)),
        ),
        toDate: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?\\d+$' }),
                (value) => BigInt(value) >= -9223372036854775808n,
                () => 'must be >= -9223372036854775808',
              ),
              (value) => BigInt(value) <= 9223372036854775807n,
              () => 'must be <= 9223372036854775807',
            ),
          )
            .Decode((value) => BigInt(value))
            .Encode((value) => String(value)),
        ),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1000' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        trimBody: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '-1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        label: Type.Optional(Type.Array(Type.String())),
        flowControlKey: Type.Optional(Type.String()),
        callerIp: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/workflows/dlq',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String()),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        fromDate: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?\\d+$' }),
                (value) => BigInt(value) >= -9223372036854775808n,
                () => 'must be >= -9223372036854775808',
              ),
              (value) => BigInt(value) <= 9223372036854775807n,
              () => 'must be <= 9223372036854775807',
            ),
          )
            .Decode((value) => BigInt(value))
            .Encode((value) => String(value)),
        ),
        toDate: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?\\d+$' }),
                (value) => BigInt(value) >= -9223372036854775808n,
                () => 'must be >= -9223372036854775808',
              ),
              (value) => BigInt(value) <= 9223372036854775807n,
              () => 'must be <= 9223372036854775807',
            ),
          )
            .Decode((value) => BigInt(value))
            .Encode((value) => String(value)),
        ),
        workflowUrl: Type.Optional(Type.Array(Type.String())),
        workflowRunId: Type.Optional(Type.String()),
        workflowCreatedAt: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?\\d+$' }),
                (value) => BigInt(value) >= -9223372036854775808n,
                () => 'must be >= -9223372036854775808',
              ),
              (value) => BigInt(value) <= 9223372036854775807n,
              () => 'must be <= 9223372036854775807',
            ),
          )
            .Decode((value) => BigInt(value))
            .Encode((value) => String(value)),
        ),
        label: Type.Optional(Type.Array(Type.String())),
        failureFunctionState: Type.Optional(Type.Array(Type.String())),
        callerIp: Type.Optional(Type.Array(Type.String())),
        flowControlKey: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/workflows/dlq',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String()),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        fromDate: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?\\d+$' }),
                (value) => BigInt(value) >= -9223372036854775808n,
                () => 'must be >= -9223372036854775808',
              ),
              (value) => BigInt(value) <= 9223372036854775807n,
              () => 'must be <= 9223372036854775807',
            ),
          )
            .Decode((value) => BigInt(value))
            .Encode((value) => String(value)),
        ),
        toDate: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?\\d+$' }),
                (value) => BigInt(value) >= -9223372036854775808n,
                () => 'must be >= -9223372036854775808',
              ),
              (value) => BigInt(value) <= 9223372036854775807n,
              () => 'must be <= 9223372036854775807',
            ),
          )
            .Decode((value) => BigInt(value))
            .Encode((value) => String(value)),
        ),
        workflowUrl: Type.Optional(Type.Array(Type.String())),
        workflowRunId: Type.Optional(Type.String()),
        workflowCreatedAt: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?\\d+$' }),
                (value) => BigInt(value) >= -9223372036854775808n,
                () => 'must be >= -9223372036854775808',
              ),
              (value) => BigInt(value) <= 9223372036854775807n,
              () => 'must be <= 9223372036854775807',
            ),
          )
            .Decode((value) => BigInt(value))
            .Encode((value) => String(value)),
        ),
        label: Type.Optional(Type.Array(Type.String())),
        failureFunctionState: Type.Optional(Type.Array(Type.String())),
        callerIp: Type.Optional(Type.Array(Type.String())),
        flowControlKey: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/workflows/dlq/bulk',
    tbValidator(
      'query',
      Type.Object({
        fromDate: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?\\d+$' }),
                (value) => BigInt(value) >= -9223372036854775808n,
                () => 'must be >= -9223372036854775808',
              ),
              (value) => BigInt(value) <= 9223372036854775807n,
              () => 'must be <= 9223372036854775807',
            ),
          )
            .Decode((value) => BigInt(value))
            .Encode((value) => String(value)),
        ),
        toDate: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?\\d+$' }),
                (value) => BigInt(value) >= -9223372036854775808n,
                () => 'must be >= -9223372036854775808',
              ),
              (value) => BigInt(value) <= 9223372036854775807n,
              () => 'must be <= 9223372036854775807',
            ),
          )
            .Decode((value) => BigInt(value))
            .Encode((value) => String(value)),
        ),
        workflowUrl: Type.Optional(Type.Array(Type.String())),
        workflowRunId: Type.Optional(Type.String()),
        workflowCreatedAt: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?\\d+$' }),
                (value) => BigInt(value) >= -9223372036854775808n,
                () => 'must be >= -9223372036854775808',
              ),
              (value) => BigInt(value) <= 9223372036854775807n,
              () => 'must be <= 9223372036854775807',
            ),
          )
            .Decode((value) => BigInt(value))
            .Encode((value) => String(value)),
        ),
        label: Type.Optional(Type.Array(Type.String())),
        failureFunctionState: Type.Optional(Type.Array(Type.String())),
        callerIp: Type.Optional(Type.Array(Type.String())),
        flowControlKey: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/workflows/dlq/resume/bulk',
    tbValidator(
      'query',
      Type.Object({
        fromDate: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?\\d+$' }),
                (value) => BigInt(value) >= -9223372036854775808n,
                () => 'must be >= -9223372036854775808',
              ),
              (value) => BigInt(value) <= 9223372036854775807n,
              () => 'must be <= 9223372036854775807',
            ),
          )
            .Decode((value) => BigInt(value))
            .Encode((value) => String(value)),
        ),
        toDate: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?\\d+$' }),
                (value) => BigInt(value) >= -9223372036854775808n,
                () => 'must be >= -9223372036854775808',
              ),
              (value) => BigInt(value) <= 9223372036854775807n,
              () => 'must be <= 9223372036854775807',
            ),
          )
            .Decode((value) => BigInt(value))
            .Encode((value) => String(value)),
        ),
        workflowUrl: Type.Optional(Type.Array(Type.String())),
        workflowRunId: Type.Optional(Type.String()),
        workflowCreatedAt: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?\\d+$' }),
                (value) => BigInt(value) >= -9223372036854775808n,
                () => 'must be >= -9223372036854775808',
              ),
              (value) => BigInt(value) <= 9223372036854775807n,
              () => 'must be <= 9223372036854775807',
            ),
          )
            .Decode((value) => BigInt(value))
            .Encode((value) => String(value)),
        ),
        label: Type.Optional(Type.Array(Type.String())),
        failureFunctionState: Type.Optional(Type.Array(Type.String())),
        callerIp: Type.Optional(Type.Array(Type.String())),
        flowControlKey: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'upstash-retries': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'upstash-delay': Type.Optional(Type.String()),
        'upstash-retry-delay': Type.Optional(Type.String()),
        'upstash-flow-control-key': Type.Optional(Type.String()),
        'upstash-flow-control-value': Type.Optional(Type.String()),
        'upstash-label': Type.Optional(Type.String()),
        'upstash-failure-callback': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/workflows/dlq/restart/bulk',
    tbValidator(
      'query',
      Type.Object({
        fromDate: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?\\d+$' }),
                (value) => BigInt(value) >= -9223372036854775808n,
                () => 'must be >= -9223372036854775808',
              ),
              (value) => BigInt(value) <= 9223372036854775807n,
              () => 'must be <= 9223372036854775807',
            ),
          )
            .Decode((value) => BigInt(value))
            .Encode((value) => String(value)),
        ),
        toDate: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?\\d+$' }),
                (value) => BigInt(value) >= -9223372036854775808n,
                () => 'must be >= -9223372036854775808',
              ),
              (value) => BigInt(value) <= 9223372036854775807n,
              () => 'must be <= 9223372036854775807',
            ),
          )
            .Decode((value) => BigInt(value))
            .Encode((value) => String(value)),
        ),
        workflowUrl: Type.Optional(Type.Array(Type.String())),
        workflowRunId: Type.Optional(Type.String()),
        workflowCreatedAt: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?\\d+$' }),
                (value) => BigInt(value) >= -9223372036854775808n,
                () => 'must be >= -9223372036854775808',
              ),
              (value) => BigInt(value) <= 9223372036854775807n,
              () => 'must be <= 9223372036854775807',
            ),
          )
            .Decode((value) => BigInt(value))
            .Encode((value) => String(value)),
        ),
        label: Type.Optional(Type.Array(Type.String())),
        failureFunctionState: Type.Optional(Type.Array(Type.String())),
        callerIp: Type.Optional(Type.Array(Type.String())),
        flowControlKey: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'upstash-retries': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'upstash-delay': Type.Optional(Type.String()),
        'upstash-retry-delay': Type.Optional(Type.String()),
        'upstash-flow-control-key': Type.Optional(Type.String()),
        'upstash-flow-control-value': Type.Optional(Type.String()),
        'upstash-label': Type.Optional(Type.String()),
        'upstash-failure-callback': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/workflows/dlq/multi',
    tbValidator(
      'query',
      Type.Object({ dlqIds: Type.Optional(Type.Array(Type.String(), { minItems: 1 })) }),
    ),
    tbValidator('json', DLQMultipleIdsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/workflows/dlq/:dlqId',
    tbValidator('param', Type.Object({ dlqId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/workflows/dlq/:dlqId',
    tbValidator('param', Type.Object({ dlqId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/workflows/dlq/resume/multi',
    tbValidator(
      'query',
      Type.Object({ dlqIds: Type.Optional(Type.Array(Type.String(), { minItems: 1 })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'upstash-retries': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'upstash-delay': Type.Optional(Type.String()),
        'upstash-retry-delay': Type.Optional(Type.String()),
        'upstash-flow-control-key': Type.Optional(Type.String()),
        'upstash-flow-control-value': Type.Optional(Type.String()),
        'upstash-label': Type.Optional(Type.String()),
        'upstash-failure-callback': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', DLQMultipleIdsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/workflows/dlq/resume/:dlqId',
    tbValidator('param', Type.Object({ dlqId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'upstash-retries': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'upstash-delay': Type.Optional(Type.String()),
        'upstash-retry-delay': Type.Optional(Type.String()),
        'upstash-flow-control-key': Type.Optional(Type.String()),
        'upstash-flow-control-value': Type.Optional(Type.String()),
        'upstash-label': Type.Optional(Type.String()),
        'upstash-failure-callback': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/workflows/dlq/resume',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String()),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        fromDate: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?\\d+$' }),
                (value) => BigInt(value) >= -9223372036854775808n,
                () => 'must be >= -9223372036854775808',
              ),
              (value) => BigInt(value) <= 9223372036854775807n,
              () => 'must be <= 9223372036854775807',
            ),
          )
            .Decode((value) => BigInt(value))
            .Encode((value) => String(value)),
        ),
        toDate: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?\\d+$' }),
                (value) => BigInt(value) >= -9223372036854775808n,
                () => 'must be >= -9223372036854775808',
              ),
              (value) => BigInt(value) <= 9223372036854775807n,
              () => 'must be <= 9223372036854775807',
            ),
          )
            .Decode((value) => BigInt(value))
            .Encode((value) => String(value)),
        ),
        workflowUrl: Type.Optional(Type.Array(Type.String())),
        workflowRunId: Type.Optional(Type.String()),
        workflowCreatedAt: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?\\d+$' }),
                (value) => BigInt(value) >= -9223372036854775808n,
                () => 'must be >= -9223372036854775808',
              ),
              (value) => BigInt(value) <= 9223372036854775807n,
              () => 'must be <= 9223372036854775807',
            ),
          )
            .Decode((value) => BigInt(value))
            .Encode((value) => String(value)),
        ),
        label: Type.Optional(Type.Array(Type.String())),
        failureFunctionState: Type.Optional(Type.Array(Type.String())),
        callerIp: Type.Optional(Type.Array(Type.String())),
        flowControlKey: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'upstash-retries': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'upstash-delay': Type.Optional(Type.String()),
        'upstash-retry-delay': Type.Optional(Type.String()),
        'upstash-flow-control-key': Type.Optional(Type.String()),
        'upstash-flow-control-value': Type.Optional(Type.String()),
        'upstash-label': Type.Optional(Type.String()),
        'upstash-failure-callback': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/workflows/dlq/restart/multi',
    tbValidator(
      'query',
      Type.Object({ dlqIds: Type.Optional(Type.Array(Type.String(), { minItems: 1 })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'upstash-retries': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'upstash-delay': Type.Optional(Type.String()),
        'upstash-retry-delay': Type.Optional(Type.String()),
        'upstash-flow-control-key': Type.Optional(Type.String()),
        'upstash-flow-control-value': Type.Optional(Type.String()),
        'upstash-label': Type.Optional(Type.String()),
        'upstash-failure-callback': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', DLQMultipleIdsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/workflows/dlq/restart/:dlqId',
    tbValidator('param', Type.Object({ dlqId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'upstash-retries': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'upstash-delay': Type.Optional(Type.String()),
        'upstash-retry-delay': Type.Optional(Type.String()),
        'upstash-flow-control-key': Type.Optional(Type.String()),
        'upstash-flow-control-value': Type.Optional(Type.String()),
        'upstash-label': Type.Optional(Type.String()),
        'upstash-failure-callback': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/workflows/dlq/restart',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String()),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        fromDate: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?\\d+$' }),
                (value) => BigInt(value) >= -9223372036854775808n,
                () => 'must be >= -9223372036854775808',
              ),
              (value) => BigInt(value) <= 9223372036854775807n,
              () => 'must be <= 9223372036854775807',
            ),
          )
            .Decode((value) => BigInt(value))
            .Encode((value) => String(value)),
        ),
        toDate: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?\\d+$' }),
                (value) => BigInt(value) >= -9223372036854775808n,
                () => 'must be >= -9223372036854775808',
              ),
              (value) => BigInt(value) <= 9223372036854775807n,
              () => 'must be <= 9223372036854775807',
            ),
          )
            .Decode((value) => BigInt(value))
            .Encode((value) => String(value)),
        ),
        workflowUrl: Type.Optional(Type.Array(Type.String())),
        workflowRunId: Type.Optional(Type.String()),
        workflowCreatedAt: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?\\d+$' }),
                (value) => BigInt(value) >= -9223372036854775808n,
                () => 'must be >= -9223372036854775808',
              ),
              (value) => BigInt(value) <= 9223372036854775807n,
              () => 'must be <= 9223372036854775807',
            ),
          )
            .Decode((value) => BigInt(value))
            .Encode((value) => String(value)),
        ),
        label: Type.Optional(Type.Array(Type.String())),
        failureFunctionState: Type.Optional(Type.Array(Type.String())),
        callerIp: Type.Optional(Type.Array(Type.String())),
        flowControlKey: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'upstash-retries': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'upstash-delay': Type.Optional(Type.String()),
        'upstash-retry-delay': Type.Optional(Type.String()),
        'upstash-flow-control-key': Type.Optional(Type.String()),
        'upstash-flow-control-value': Type.Optional(Type.String()),
        'upstash-label': Type.Optional(Type.String()),
        'upstash-failure-callback': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/workflows/dlq/callback/:dlqId',
    tbValidator('param', Type.Object({ dlqId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/workflows/dlq/callback/:dlqId',
    tbValidator('param', Type.Object({ dlqId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/flowControl', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/flowControl/:flowControlKey',
    tbValidator('param', Type.Object({ flowControlKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/flowControl/:flowControlKey/pause',
    tbValidator('param', Type.Object({ flowControlKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/flowControl/:flowControlKey/resume',
    tbValidator('param', Type.Object({ flowControlKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/flowControl/:flowControlKey/pin',
    tbValidator('param', Type.Object({ flowControlKey: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        parallelism: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        rate: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        period: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/flowControl/:flowControlKey/unpin',
    tbValidator('param', Type.Object({ flowControlKey: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        parallelism: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        rate: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/flowControl/:flowControlKey/resetRate',
    tbValidator('param', Type.Object({ flowControlKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/globalParallelism', (c) => { throw new Error('Not implemented') })
  .get('/v2/keys', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/keys/rotate',
    tbValidator('param', Type.Object({ flowControlKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/keys/rotate', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/notify/:eventId',
    tbValidator('param', Type.Object({ eventId: Type.String() })),
    tbValidator('json', Type.Object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/notify/:workflowRunId/:eventId',
    tbValidator('param', Type.Object({ workflowRunId: Type.String(), eventId: Type.String() })),
    tbValidator('json', Type.Object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/waiters/:eventId',
    tbValidator('param', Type.Object({ eventId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )

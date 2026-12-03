import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const flowRunsHandler = new Hono()
  .get(
    '/flow-runs',
    sValidator(
      'query',
      z.object({
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
        flowId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .enum([
                  'pending',
                  'running',
                  'succeeded',
                  'failed',
                  'canceled',
                  'paused',
                  'suspended',
                  'sleeping',
                ])
                .meta({ description: 'The status of a flow run.' }),
            ),
          )
          .exactOptional(),
        ownerId: z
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
    '/flow-runs',
    sValidator(
      'json',
      z.object({
        flow: z
          .string()
          .regex(/\S/)
          .meta({
            description:
              'A flow slug in the format workflow-slug/flow-name. An optional version can be appended (workflow-slug/flow-name:version). If no version is provided, the latest version is used. Cannot be blank.',
            examples: ['my-workflow-slug/my-flow'],
          }),
        input: z
          .xor([
            z
              .array(z.any())
              .meta({ description: 'Positional arguments passed to the flow function' }),
            z
              .record(z.string(), z.any())
              .meta({
                description: 'Named parameters passed to the flow function as keyword arguments',
              }),
          ])
          .meta({
            description:
              'Input data for a flow. Can be either an array (for positional arguments) or an object (for named parameters).',
          }),
        idempotencyKey: z
          .lazy(
            () =>
              Paths1taskRunsPostRequestBodyContentApplication1jsonSchemaPropertiesIdempotencyKey,
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/flow-runs/:flowRunId', sValidator('param', z.object({ flowRunId: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/flow-runs/:flowRunId',
    sValidator('param', z.object({ flowRunId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/flow-runs/:flowRunId/signals/:channelName',
    sValidator(
      'param',
      z.object({
        channelName: z
          .string()
          .regex(/^[A-Za-z0-9 ._-]+$/)
          .min(1)
          .max(128),
      }),
    ),
    sValidator(
      'json',
      z.object({
        payload: z
          .any()
          .nullable()
          .meta({
            description:
              'The JSON value the flow receives with the signal, up to 250 KB once whitespace is removed. Omit it, or send null, to deliver a signal with no value.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/flow-runs/:flowRunId/steps',
    sValidator(
      'query',
      z.object({
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/flow-runs/:flowRunId/steps/:stepSeq',
    sValidator(
      'param',
      z.object({
        stepSeq: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        stepKey: z.string().exactOptional(),
        includeAttempts: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/flow-runs/:flowRunId/steps/:stepSeq/attempts/:attempt',
    sValidator(
      'param',
      z.object({ attempt: z.coerce.bigint().pipe(z.int64().min(0n).max(4294967295n)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

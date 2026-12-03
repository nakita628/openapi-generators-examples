import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  TemplateUpdateRequestSchema,
  SandboxStateSchema,
  OrderDirectionSchema,
  NewSandboxV2Schema,
  ConnectSandboxV2Schema,
  TemplateBuildStartV2Schema,
  LogLevelSchema,
  LogsDirectionSchema,
} from '../components'

export const v2Handler = new Hono()
  .get(
    '/v2/sandboxes',
    sValidator(
      'query',
      z.object({
        metadata: z.string().exactOptional(),
        state: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SandboxStateSchema),
          )
          .exactOptional(),
        order: OrderDirectionSchema.exactOptional(),
        startedAfter: z.iso.datetime({ offset: true }).exactOptional(),
        template: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/sandboxes',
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
    sValidator('json', NewSandboxV2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/sandboxes/:sandboxID/logs',
    sValidator('param', z.object({ sandboxID: z.string() })),
    sValidator(
      'query',
      z.object({
        cursor: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0).max(1000),
          )
          .default(1000)
          .exactOptional(),
        direction: LogsDirectionSchema.exactOptional(),
        level: LogLevelSchema.exactOptional(),
        search: z.string().max(256).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/sandboxes/:sandboxID/connect',
    sValidator('param', z.object({ sandboxID: z.string() })),
    sValidator('json', ConnectSandboxV2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/templates',
    sValidator(
      'query',
      z.object({
        teamID: z
          .string()
          .meta({
            description: 'Identifier of the team, as its UUID or its public project ID (prj_)',
          })
          .exactOptional(),
        nextToken: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/templates/:templateID/builds/:buildID',
    sValidator('param', z.object({ templateID: z.string(), buildID: z.string() })),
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
    sValidator('json', TemplateBuildStartV2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/templates/:templateID',
    sValidator('param', z.object({ templateID: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/templates/:templateID',
    sValidator('param', z.object({ templateID: z.string() })),
    sValidator('json', TemplateUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )

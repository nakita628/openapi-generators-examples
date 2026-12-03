import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        metadata: v.optional(v.string()),
        state: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(SandboxStateSchema),
          ),
        ),
        order: v.optional(OrderDirectionSchema),
        startedAfter: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        template: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/sandboxes',
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.regex(/^[a-z0-9-]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(255),
          ),
        }),
      ),
    ),
    sValidator('json', NewSandboxV2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/sandboxes/:sandboxID/logs',
    sValidator('param', v.object({ sandboxID: v.string() })),
    sValidator(
      'query',
      v.object({
        cursor: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
              v.maxValue(1000),
            ),
            '1000',
          ),
          v.metadata({ default: 1000 }),
        ),
        direction: v.optional(LogsDirectionSchema),
        level: v.optional(LogLevelSchema),
        search: v.optional(v.pipe(v.string(), v.maxCodePoints(256))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/sandboxes/:sandboxID/connect',
    sValidator('param', v.object({ sandboxID: v.string() })),
    sValidator('json', ConnectSandboxV2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/templates',
    sValidator(
      'query',
      v.object({
        teamID: v.optional(
          v.pipe(
            v.string(),
            v.description('Identifier of the team, as its UUID or its public project ID (prj_)'),
          ),
        ),
        nextToken: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/templates/:templateID/builds/:buildID',
    sValidator('param', v.object({ templateID: v.string(), buildID: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.regex(/^[a-z0-9-]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(255),
          ),
        }),
      ),
    ),
    sValidator('json', TemplateBuildStartV2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/templates/:templateID',
    sValidator('param', v.object({ templateID: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/templates/:templateID',
    sValidator('param', v.object({ templateID: v.string() })),
    sValidator('json', TemplateUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )

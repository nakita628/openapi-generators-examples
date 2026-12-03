import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const flowRunsHandler = new Hono()
  .get(
    '/flow-runs',
    sValidator(
      'query',
      v.object({
        cursor: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.description('Defaults to 20'),
          v.metadata({ default: 20 }),
        ),
        flowId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.picklist([
                  'pending',
                  'running',
                  'succeeded',
                  'failed',
                  'canceled',
                  'paused',
                  'suspended',
                  'sleeping',
                ]),
                v.description('The status of a flow run.'),
              ),
            ),
          ),
        ),
        ownerId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/flow-runs',
    sValidator(
      'json',
      v.object({
        flow: v.pipe(
          v.pipe(v.string(), v.regex(/\S/)),
          v.description(
            'A flow slug in the format workflow-slug/flow-name. An optional version can be appended (workflow-slug/flow-name:version). If no version is provided, the latest version is used. Cannot be blank.',
          ),
          v.metadata({ examples: ['my-workflow-slug/my-flow'] }),
        ),
        input: v.pipe(
          v.union([
            v.pipe(
              v.array(v.any()),
              v.description('Positional arguments passed to the flow function'),
            ),
            v.pipe(
              v.record(v.string(), v.any()),
              v.description('Named parameters passed to the flow function as keyword arguments'),
            ),
          ]),
          v.description(
            'Input data for a flow. Can be either an array (for positional arguments) or an object (for named parameters).',
          ),
        ),
        idempotencyKey: v.optional(
          v.lazy(
            () =>
              Paths1taskRunsPostRequestBodyContentApplication1jsonSchemaPropertiesIdempotencyKey,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/flow-runs/:flowRunId', sValidator('param', v.object({ flowRunId: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/flow-runs/:flowRunId',
    sValidator('param', v.object({ flowRunId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/flow-runs/:flowRunId/signals/:channelName',
    sValidator(
      'param',
      v.object({
        channelName: v.pipe(
          v.string(),
          v.regex(/^[A-Za-z0-9 ._-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          payload: v.pipe(
            v.nullable(v.any()),
            v.description(
              'The JSON value the flow receives with the signal, up to 250 KB once whitespace is removed. Omit it, or send null, to deliver a signal with no value.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/flow-runs/:flowRunId/steps',
    sValidator(
      'query',
      v.object({
        cursor: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.description('Defaults to 20'),
          v.metadata({ default: 20 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/flow-runs/:flowRunId/steps/:stepSeq',
    sValidator(
      'param',
      v.object({
        stepSeq: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          stepKey: v.string(),
          includeAttempts: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/flow-runs/:flowRunId/steps/:stepSeq/attempts/:attempt',
    sValidator(
      'param',
      v.object({
        attempt: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
          v.maxValue(4294967295n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

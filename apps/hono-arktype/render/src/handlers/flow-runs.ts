import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const flowRunsHandler = new Hono()
  .get(
    '/flow-runs',
    sValidator(
      'query',
      type({
        'cursor?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe('Defaults to 20'),
        'flowId?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'status?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'pending' | 'running' | 'succeeded' | 'failed' | 'canceled' | 'paused' | 'suspended' | 'sleeping'",
            ).describe('The status of a flow run.'),
          ).array(),
        ),
        'ownerId?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/flow-runs',
    sValidator(
      'json',
      type({
        flow: type('string')
          .and(/\S/)
          .describe(
            'A flow slug in the format workflow-slug/flow-name. An optional version can be appended (workflow-slug/flow-name:version). If no version is provided, the latest version is used. Cannot be blank.',
          ),
        input: type(type('unknown[]').describe('Positional arguments passed to the flow function'))
          .or(
            type({ '[string]': 'unknown' }).describe(
              'Named parameters passed to the flow function as keyword arguments',
            ),
          )
          .describe(
            'Input data for a flow. Can be either an array (for positional arguments) or an object (for named parameters).',
          ),
        'idempotencyKey?':
          Paths1taskRunsPostRequestBodyContentApplication1jsonSchemaPropertiesIdempotencyKey,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/flow-runs/:flowRunId', sValidator('param', type({ flowRunId: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/flow-runs/:flowRunId', sValidator('param', type({ flowRunId: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/flow-runs/:flowRunId/signals/:channelName',
    sValidator(
      'param',
      type({
        channelName: type('string')
          .and(/^[A-Za-z0-9 ._-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    sValidator(
      'json',
      type({
        'payload?': type('unknown | null').describe(
          'The JSON value the flow receives with the signal, up to 250 KB once whitespace is removed. Omit it, or send null, to deliver a signal with no value.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/flow-runs/:flowRunId/steps',
    sValidator(
      'query',
      type({
        'cursor?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe('Defaults to 20'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/flow-runs/:flowRunId/steps/:stepSeq',
    sValidator(
      'param',
      type({
        stepSeq: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    ),
    sValidator(
      'query',
      type({
        'stepKey?': 'string',
        'includeAttempts?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/flow-runs/:flowRunId/steps/:stepSeq/attempts/:attempt',
    sValidator(
      'param',
      type({
        attempt: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .narrow((data, ctx) => data <= 4294967295n || ctx.mustBe('at most 4294967295')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

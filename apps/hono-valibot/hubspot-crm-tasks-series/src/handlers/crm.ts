import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { StartTaskSeriesBodySchema, UpdateTaskSeriesBodySchema } from '../components'

export const crmHandler = new Hono()
  .post('/crm/task-series/2026-09', sValidator('json', StartTaskSeriesBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/crm/task-series/2026-09/:taskId',
    sValidator(
      'param',
      v.object({
        taskId: v.pipe(
          v.pipe(
            v.string(),
            v.metadata({ type: 'integer', format: 'int64', examples: [null] }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          properties: v.pipe(
            v.pipe(
              v.unknown(),
              v.metadata({
                type: 'array',
                items: { type: 'string', examples: [null] },
                examples: [null],
              }),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            ),
            v.metadata({ examples: [null] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/task-series/2026-09/:taskId',
    sValidator(
      'param',
      v.object({
        taskId: v.pipe(
          v.pipe(
            v.string(),
            v.metadata({ type: 'integer', format: 'int64', examples: [null] }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/crm/task-series/2026-09/:taskId',
    sValidator(
      'param',
      v.object({
        taskId: v.pipe(
          v.pipe(
            v.string(),
            v.metadata({ type: 'integer', format: 'int64', examples: [null] }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
    sValidator('json', UpdateTaskSeriesBodySchema),
    (c) => { throw new Error('Not implemented') },
  )

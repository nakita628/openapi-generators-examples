import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  TypesIndexNameSchema,
  PrometheusRemoteWritePrometheusWriteMessageSchema,
} from '../components'

export const prometheusHandler = new Hono()
  .get(
    '/_prometheus/api/v1/label/:name/values',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
      'query',
      v.object({
        'match[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        start: v.optional(v.string()),
        end: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_prometheus/:index/api/v1/label/:name/values',
    sValidator('param', v.object({ index: TypesIndexNameSchema, name: v.string() })),
    sValidator(
      'query',
      v.object({
        'match[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        start: v.optional(v.string()),
        end: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_prometheus/api/v1/labels',
    sValidator(
      'query',
      v.object({
        'match[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        start: v.optional(v.string()),
        end: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_prometheus/api/v1/labels',
    sValidator(
      'query',
      v.object({
        'match[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        start: v.optional(v.string()),
        end: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_prometheus/:index/api/v1/labels',
    sValidator('param', v.object({ index: TypesIndexNameSchema })),
    sValidator(
      'query',
      v.object({
        'match[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        start: v.optional(v.string()),
        end: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_prometheus/:index/api/v1/labels',
    sValidator('param', v.object({ index: TypesIndexNameSchema })),
    sValidator(
      'query',
      v.object({
        'match[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        start: v.optional(v.string()),
        end: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_prometheus/api/v1/metadata',
    sValidator(
      'query',
      v.object({
        metric: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        limit_per_metric: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_prometheus/:index/api/v1/metadata',
    sValidator('param', v.object({ index: TypesIndexNameSchema })),
    sValidator(
      'query',
      v.object({
        metric: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        limit_per_metric: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_prometheus/api/v1/query',
    sValidator(
      'query',
      v.object({
        query: v.string(),
        time: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        timeout: v.optional(v.string(), '2m'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_prometheus/api/v1/query',
    sValidator(
      'query',
      v.object({
        query: v.string(),
        time: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        timeout: v.optional(v.string(), '2m'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_prometheus/:index/api/v1/query',
    sValidator('param', v.object({ index: TypesIndexNameSchema })),
    sValidator(
      'query',
      v.object({
        query: v.string(),
        time: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        timeout: v.optional(v.string(), '2m'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_prometheus/:index/api/v1/query',
    sValidator('param', v.object({ index: TypesIndexNameSchema })),
    sValidator(
      'query',
      v.object({
        query: v.string(),
        time: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        timeout: v.optional(v.string(), '2m'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_prometheus/api/v1/query_exemplars',
    sValidator(
      'query',
      v.object({
        query: v.string(),
        start: v.string(),
        end: v.string(),
        timeout: v.optional(v.string(), '2m'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_prometheus/api/v1/query_exemplars',
    sValidator(
      'query',
      v.object({
        query: v.string(),
        start: v.string(),
        end: v.string(),
        timeout: v.optional(v.string(), '2m'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_prometheus/:index/api/v1/query_exemplars',
    sValidator('param', v.object({ index: TypesIndexNameSchema })),
    sValidator(
      'query',
      v.object({
        query: v.string(),
        start: v.string(),
        end: v.string(),
        timeout: v.optional(v.string(), '2m'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_prometheus/:index/api/v1/query_exemplars',
    sValidator('param', v.object({ index: TypesIndexNameSchema })),
    sValidator(
      'query',
      v.object({
        query: v.string(),
        start: v.string(),
        end: v.string(),
        timeout: v.optional(v.string(), '2m'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_prometheus/api/v1/query_range',
    sValidator(
      'query',
      v.object({
        query: v.string(),
        start: v.string(),
        end: v.string(),
        step: v.string(),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        timeout: v.optional(v.string(), '2m'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_prometheus/api/v1/query_range',
    sValidator(
      'query',
      v.object({
        query: v.string(),
        start: v.string(),
        end: v.string(),
        step: v.string(),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        timeout: v.optional(v.string(), '2m'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_prometheus/:index/api/v1/query_range',
    sValidator('param', v.object({ index: TypesIndexNameSchema })),
    sValidator(
      'query',
      v.object({
        query: v.string(),
        start: v.string(),
        end: v.string(),
        step: v.string(),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        timeout: v.optional(v.string(), '2m'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_prometheus/:index/api/v1/query_range',
    sValidator('param', v.object({ index: TypesIndexNameSchema })),
    sValidator(
      'query',
      v.object({
        query: v.string(),
        start: v.string(),
        end: v.string(),
        step: v.string(),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        timeout: v.optional(v.string(), '2m'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_prometheus/api/v1/write',
    sValidator('json', PrometheusRemoteWritePrometheusWriteMessageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_prometheus/metrics/:dataset/api/v1/write',
    sValidator('param', v.object({ dataset: v.optional(v.string(), 'generic') })),
    sValidator('json', PrometheusRemoteWritePrometheusWriteMessageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_prometheus/metrics/:dataset/:namespace/api/v1/write',
    sValidator(
      'param',
      v.object({
        dataset: v.optional(v.string(), 'generic'),
        namespace: v.optional(v.string(), 'default'),
      }),
    ),
    sValidator('json', PrometheusRemoteWritePrometheusWriteMessageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_prometheus/api/v1/series',
    sValidator(
      'query',
      v.object({
        'match[]': v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        start: v.optional(v.string()),
        end: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_prometheus/api/v1/series',
    sValidator(
      'query',
      v.object({
        'match[]': v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        start: v.optional(v.string()),
        end: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_prometheus/:index/api/v1/series',
    sValidator('param', v.object({ index: TypesIndexNameSchema })),
    sValidator(
      'query',
      v.object({
        'match[]': v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        start: v.optional(v.string()),
        end: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_prometheus/:index/api/v1/series',
    sValidator('param', v.object({ index: TypesIndexNameSchema })),
    sValidator(
      'query',
      v.object({
        'match[]': v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        start: v.optional(v.string()),
        end: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/_prometheus/api/v1/status/buildinfo', (c) => { throw new Error('Not implemented') })
  .get(
    '/_prometheus/:index/api/v1/status/buildinfo',
    sValidator('param', v.object({ index: TypesIndexNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )

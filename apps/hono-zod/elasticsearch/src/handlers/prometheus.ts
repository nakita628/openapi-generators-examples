import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  TypesIndexNameSchema,
  PrometheusRemoteWritePrometheusWriteMessageSchema,
} from '../components'

export const prometheusHandler = new Hono()
  .get(
    '/_prometheus/api/v1/label/:name/values',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        'match[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        start: z.string().exactOptional(),
        end: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_prometheus/:index/api/v1/label/:name/values',
    sValidator('param', z.object({ index: TypesIndexNameSchema, name: z.string() })),
    sValidator(
      'query',
      z.object({
        'match[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        start: z.string().exactOptional(),
        end: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_prometheus/api/v1/labels',
    sValidator(
      'query',
      z.object({
        'match[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        start: z.string().exactOptional(),
        end: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_prometheus/api/v1/labels',
    sValidator(
      'query',
      z.object({
        'match[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        start: z.string().exactOptional(),
        end: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_prometheus/:index/api/v1/labels',
    sValidator('param', z.object({ index: TypesIndexNameSchema })),
    sValidator(
      'query',
      z.object({
        'match[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        start: z.string().exactOptional(),
        end: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_prometheus/:index/api/v1/labels',
    sValidator('param', z.object({ index: TypesIndexNameSchema })),
    sValidator(
      'query',
      z.object({
        'match[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        start: z.string().exactOptional(),
        end: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_prometheus/api/v1/metadata',
    sValidator(
      'query',
      z.object({
        metric: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        limit_per_metric: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_prometheus/:index/api/v1/metadata',
    sValidator('param', z.object({ index: TypesIndexNameSchema })),
    sValidator(
      'query',
      z.object({
        metric: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        limit_per_metric: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_prometheus/api/v1/query',
    sValidator(
      'query',
      z.object({
        query: z.string(),
        time: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        timeout: z.string().default('2m').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_prometheus/api/v1/query',
    sValidator(
      'query',
      z.object({
        query: z.string(),
        time: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        timeout: z.string().default('2m').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_prometheus/:index/api/v1/query',
    sValidator('param', z.object({ index: TypesIndexNameSchema })),
    sValidator(
      'query',
      z.object({
        query: z.string(),
        time: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        timeout: z.string().default('2m').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_prometheus/:index/api/v1/query',
    sValidator('param', z.object({ index: TypesIndexNameSchema })),
    sValidator(
      'query',
      z.object({
        query: z.string(),
        time: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        timeout: z.string().default('2m').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_prometheus/api/v1/query_exemplars',
    sValidator(
      'query',
      z.object({
        query: z.string(),
        start: z.string(),
        end: z.string(),
        timeout: z.string().default('2m').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_prometheus/api/v1/query_exemplars',
    sValidator(
      'query',
      z.object({
        query: z.string(),
        start: z.string(),
        end: z.string(),
        timeout: z.string().default('2m').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_prometheus/:index/api/v1/query_exemplars',
    sValidator('param', z.object({ index: TypesIndexNameSchema })),
    sValidator(
      'query',
      z.object({
        query: z.string(),
        start: z.string(),
        end: z.string(),
        timeout: z.string().default('2m').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_prometheus/:index/api/v1/query_exemplars',
    sValidator('param', z.object({ index: TypesIndexNameSchema })),
    sValidator(
      'query',
      z.object({
        query: z.string(),
        start: z.string(),
        end: z.string(),
        timeout: z.string().default('2m').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_prometheus/api/v1/query_range',
    sValidator(
      'query',
      z.object({
        query: z.string(),
        start: z.string(),
        end: z.string(),
        step: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        timeout: z.string().default('2m').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_prometheus/api/v1/query_range',
    sValidator(
      'query',
      z.object({
        query: z.string(),
        start: z.string(),
        end: z.string(),
        step: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        timeout: z.string().default('2m').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_prometheus/:index/api/v1/query_range',
    sValidator('param', z.object({ index: TypesIndexNameSchema })),
    sValidator(
      'query',
      z.object({
        query: z.string(),
        start: z.string(),
        end: z.string(),
        step: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        timeout: z.string().default('2m').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_prometheus/:index/api/v1/query_range',
    sValidator('param', z.object({ index: TypesIndexNameSchema })),
    sValidator(
      'query',
      z.object({
        query: z.string(),
        start: z.string(),
        end: z.string(),
        step: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        timeout: z.string().default('2m').exactOptional(),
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
    sValidator('param', z.object({ dataset: z.string().default('generic') })),
    sValidator('json', PrometheusRemoteWritePrometheusWriteMessageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_prometheus/metrics/:dataset/:namespace/api/v1/write',
    sValidator(
      'param',
      z.object({
        dataset: z.string().default('generic'),
        namespace: z.string().default('default'),
      }),
    ),
    sValidator('json', PrometheusRemoteWritePrometheusWriteMessageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_prometheus/api/v1/series',
    sValidator(
      'query',
      z.object({
        'match[]': z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        start: z.string().exactOptional(),
        end: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_prometheus/api/v1/series',
    sValidator(
      'query',
      z.object({
        'match[]': z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        start: z.string().exactOptional(),
        end: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_prometheus/:index/api/v1/series',
    sValidator('param', z.object({ index: TypesIndexNameSchema })),
    sValidator(
      'query',
      z.object({
        'match[]': z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        start: z.string().exactOptional(),
        end: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_prometheus/:index/api/v1/series',
    sValidator('param', z.object({ index: TypesIndexNameSchema })),
    sValidator(
      'query',
      z.object({
        'match[]': z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        start: z.string().exactOptional(),
        end: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/_prometheus/api/v1/status/buildinfo', (c) => { throw new Error('Not implemented') })
  .get(
    '/_prometheus/:index/api/v1/status/buildinfo',
    sValidator('param', z.object({ index: TypesIndexNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )

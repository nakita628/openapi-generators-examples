import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  TypesIndexNameSchema,
  PrometheusRemoteWritePrometheusWriteMessageSchema,
} from '../components'

export const prometheusHandler = new Hono()
  .get(
    '/_prometheus/api/v1/label/:name/values',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        'match[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'start?': 'string',
        'end?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_prometheus/:index/api/v1/label/:name/values',
    sValidator('param', type({ index: TypesIndexNameSchema, name: 'string' })),
    sValidator(
      'query',
      type({
        'match[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'start?': 'string',
        'end?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_prometheus/api/v1/labels',
    sValidator(
      'query',
      type({
        'match[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'start?': 'string',
        'end?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_prometheus/api/v1/labels',
    sValidator(
      'query',
      type({
        'match[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'start?': 'string',
        'end?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_prometheus/:index/api/v1/labels',
    sValidator('param', type({ index: TypesIndexNameSchema })),
    sValidator(
      'query',
      type({
        'match[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'start?': 'string',
        'end?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_prometheus/:index/api/v1/labels',
    sValidator('param', type({ index: TypesIndexNameSchema })),
    sValidator(
      'query',
      type({
        'match[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'start?': 'string',
        'end?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_prometheus/api/v1/metadata',
    sValidator(
      'query',
      type({
        'metric?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'limit_per_metric?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_prometheus/:index/api/v1/metadata',
    sValidator('param', type({ index: TypesIndexNameSchema })),
    sValidator(
      'query',
      type({
        'metric?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'limit_per_metric?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_prometheus/api/v1/query',
    sValidator(
      'query',
      type({
        query: 'string',
        'time?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'timeout?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_prometheus/api/v1/query',
    sValidator(
      'query',
      type({
        query: 'string',
        'time?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'timeout?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_prometheus/:index/api/v1/query',
    sValidator('param', type({ index: TypesIndexNameSchema })),
    sValidator(
      'query',
      type({
        query: 'string',
        'time?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'timeout?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_prometheus/:index/api/v1/query',
    sValidator('param', type({ index: TypesIndexNameSchema })),
    sValidator(
      'query',
      type({
        query: 'string',
        'time?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'timeout?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_prometheus/api/v1/query_exemplars',
    sValidator(
      'query',
      type({ query: 'string', start: 'string', end: 'string', 'timeout?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_prometheus/api/v1/query_exemplars',
    sValidator(
      'query',
      type({ query: 'string', start: 'string', end: 'string', 'timeout?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_prometheus/:index/api/v1/query_exemplars',
    sValidator('param', type({ index: TypesIndexNameSchema })),
    sValidator(
      'query',
      type({ query: 'string', start: 'string', end: 'string', 'timeout?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_prometheus/:index/api/v1/query_exemplars',
    sValidator('param', type({ index: TypesIndexNameSchema })),
    sValidator(
      'query',
      type({ query: 'string', start: 'string', end: 'string', 'timeout?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_prometheus/api/v1/query_range',
    sValidator(
      'query',
      type({
        query: 'string',
        start: 'string',
        end: 'string',
        step: 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'timeout?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_prometheus/api/v1/query_range',
    sValidator(
      'query',
      type({
        query: 'string',
        start: 'string',
        end: 'string',
        step: 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'timeout?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_prometheus/:index/api/v1/query_range',
    sValidator('param', type({ index: TypesIndexNameSchema })),
    sValidator(
      'query',
      type({
        query: 'string',
        start: 'string',
        end: 'string',
        step: 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'timeout?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_prometheus/:index/api/v1/query_range',
    sValidator('param', type({ index: TypesIndexNameSchema })),
    sValidator(
      'query',
      type({
        query: 'string',
        start: 'string',
        end: 'string',
        step: 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'timeout?': 'string',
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
    sValidator('param', type({ dataset: 'string' })),
    sValidator('json', PrometheusRemoteWritePrometheusWriteMessageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_prometheus/metrics/:dataset/:namespace/api/v1/write',
    sValidator('param', type({ dataset: 'string', namespace: 'string' })),
    sValidator('json', PrometheusRemoteWritePrometheusWriteMessageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_prometheus/api/v1/series',
    sValidator(
      'query',
      type({
        'match[]': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'start?': 'string',
        'end?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_prometheus/api/v1/series',
    sValidator(
      'query',
      type({
        'match[]': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'start?': 'string',
        'end?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_prometheus/:index/api/v1/series',
    sValidator('param', type({ index: TypesIndexNameSchema })),
    sValidator(
      'query',
      type({
        'match[]': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'start?': 'string',
        'end?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_prometheus/:index/api/v1/series',
    sValidator('param', type({ index: TypesIndexNameSchema })),
    sValidator(
      'query',
      type({
        'match[]': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'start?': 'string',
        'end?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/_prometheus/api/v1/status/buildinfo', (c) => { throw new Error('Not implemented') })
  .get(
    '/_prometheus/:index/api/v1/status/buildinfo',
    sValidator('param', type({ index: TypesIndexNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  TypesIndexNameSchema,
  PrometheusRemoteWritePrometheusWriteMessageSchema,
} from '../components'

export const prometheusHandler = new Hono()
  .get(
    '/_prometheus/api/v1/label/:name/values',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'match[]': Type.Optional(Type.Array(Type.String())),
        start: Type.Optional(Type.String()),
        end: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '0',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_prometheus/:index/api/v1/label/:name/values',
    tbValidator('param', Type.Object({ index: TypesIndexNameSchema, name: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'match[]': Type.Optional(Type.Array(Type.String())),
        start: Type.Optional(Type.String()),
        end: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '0',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_prometheus/api/v1/labels',
    tbValidator(
      'query',
      Type.Object({
        'match[]': Type.Optional(Type.Array(Type.String())),
        start: Type.Optional(Type.String()),
        end: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '0',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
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
    '/_prometheus/api/v1/labels',
    tbValidator(
      'query',
      Type.Object({
        'match[]': Type.Optional(Type.Array(Type.String())),
        start: Type.Optional(Type.String()),
        end: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '0',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_prometheus/:index/api/v1/labels',
    tbValidator('param', Type.Object({ index: TypesIndexNameSchema })),
    tbValidator(
      'query',
      Type.Object({
        'match[]': Type.Optional(Type.Array(Type.String())),
        start: Type.Optional(Type.String()),
        end: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '0',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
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
    '/_prometheus/:index/api/v1/labels',
    tbValidator('param', Type.Object({ index: TypesIndexNameSchema })),
    tbValidator(
      'query',
      Type.Object({
        'match[]': Type.Optional(Type.Array(Type.String())),
        start: Type.Optional(Type.String()),
        end: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '0',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_prometheus/api/v1/metadata',
    tbValidator(
      'query',
      Type.Object({
        metric: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '0',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit_per_metric: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '0',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_prometheus/:index/api/v1/metadata',
    tbValidator('param', Type.Object({ index: TypesIndexNameSchema })),
    tbValidator(
      'query',
      Type.Object({
        metric: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '0',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit_per_metric: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '0',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_prometheus/api/v1/query',
    tbValidator(
      'query',
      Type.Object({
        query: Type.String(),
        time: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '0',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        timeout: Type.Optional(Type.String({ default: '2m' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_prometheus/api/v1/query',
    tbValidator(
      'query',
      Type.Object({
        query: Type.String(),
        time: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '0',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        timeout: Type.Optional(Type.String({ default: '2m' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_prometheus/:index/api/v1/query',
    tbValidator('param', Type.Object({ index: TypesIndexNameSchema })),
    tbValidator(
      'query',
      Type.Object({
        query: Type.String(),
        time: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '0',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        timeout: Type.Optional(Type.String({ default: '2m' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_prometheus/:index/api/v1/query',
    tbValidator('param', Type.Object({ index: TypesIndexNameSchema })),
    tbValidator(
      'query',
      Type.Object({
        query: Type.String(),
        time: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '0',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        timeout: Type.Optional(Type.String({ default: '2m' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_prometheus/api/v1/query_exemplars',
    tbValidator(
      'query',
      Type.Object({
        query: Type.String(),
        start: Type.String(),
        end: Type.String(),
        timeout: Type.Optional(Type.String({ default: '2m' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_prometheus/api/v1/query_exemplars',
    tbValidator(
      'query',
      Type.Object({
        query: Type.String(),
        start: Type.String(),
        end: Type.String(),
        timeout: Type.Optional(Type.String({ default: '2m' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_prometheus/:index/api/v1/query_exemplars',
    tbValidator('param', Type.Object({ index: TypesIndexNameSchema })),
    tbValidator(
      'query',
      Type.Object({
        query: Type.String(),
        start: Type.String(),
        end: Type.String(),
        timeout: Type.Optional(Type.String({ default: '2m' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_prometheus/:index/api/v1/query_exemplars',
    tbValidator('param', Type.Object({ index: TypesIndexNameSchema })),
    tbValidator(
      'query',
      Type.Object({
        query: Type.String(),
        start: Type.String(),
        end: Type.String(),
        timeout: Type.Optional(Type.String({ default: '2m' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_prometheus/api/v1/query_range',
    tbValidator(
      'query',
      Type.Object({
        query: Type.String(),
        start: Type.String(),
        end: Type.String(),
        step: Type.String(),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '0',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        timeout: Type.Optional(Type.String({ default: '2m' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_prometheus/api/v1/query_range',
    tbValidator(
      'query',
      Type.Object({
        query: Type.String(),
        start: Type.String(),
        end: Type.String(),
        step: Type.String(),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '0',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        timeout: Type.Optional(Type.String({ default: '2m' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_prometheus/:index/api/v1/query_range',
    tbValidator('param', Type.Object({ index: TypesIndexNameSchema })),
    tbValidator(
      'query',
      Type.Object({
        query: Type.String(),
        start: Type.String(),
        end: Type.String(),
        step: Type.String(),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '0',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        timeout: Type.Optional(Type.String({ default: '2m' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_prometheus/:index/api/v1/query_range',
    tbValidator('param', Type.Object({ index: TypesIndexNameSchema })),
    tbValidator(
      'query',
      Type.Object({
        query: Type.String(),
        start: Type.String(),
        end: Type.String(),
        step: Type.String(),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '0',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        timeout: Type.Optional(Type.String({ default: '2m' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_prometheus/api/v1/write',
    tbValidator('json', PrometheusRemoteWritePrometheusWriteMessageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_prometheus/metrics/:dataset/api/v1/write',
    tbValidator(
      'param',
      Type.Object({ dataset: Type.Optional(Type.String({ default: 'generic' })) }),
    ),
    tbValidator('json', PrometheusRemoteWritePrometheusWriteMessageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_prometheus/metrics/:dataset/:namespace/api/v1/write',
    tbValidator(
      'param',
      Type.Object({
        dataset: Type.Optional(Type.String({ default: 'generic' })),
        namespace: Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    tbValidator('json', PrometheusRemoteWritePrometheusWriteMessageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_prometheus/api/v1/series',
    tbValidator(
      'query',
      Type.Object({
        'match[]': Type.Array(Type.String()),
        start: Type.Optional(Type.String()),
        end: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '0',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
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
    '/_prometheus/api/v1/series',
    tbValidator(
      'query',
      Type.Object({
        'match[]': Type.Array(Type.String()),
        start: Type.Optional(Type.String()),
        end: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '0',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_prometheus/:index/api/v1/series',
    tbValidator('param', Type.Object({ index: TypesIndexNameSchema })),
    tbValidator(
      'query',
      Type.Object({
        'match[]': Type.Array(Type.String()),
        start: Type.Optional(Type.String()),
        end: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '0',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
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
    '/_prometheus/:index/api/v1/series',
    tbValidator('param', Type.Object({ index: TypesIndexNameSchema })),
    tbValidator(
      'query',
      Type.Object({
        'match[]': Type.Array(Type.String()),
        start: Type.Optional(Type.String()),
        end: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '0',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/_prometheus/api/v1/status/buildinfo', (c) => { throw new Error('Not implemented') })
  .get(
    '/_prometheus/:index/api/v1/status/buildinfo',
    tbValidator('param', Type.Object({ index: TypesIndexNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )

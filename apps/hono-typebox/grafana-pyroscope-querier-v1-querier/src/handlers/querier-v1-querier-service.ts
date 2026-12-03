import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  ConnectProtocolVersionSchema,
  QuerierV1AnalyzeQueryRequestSchema,
  QuerierV1DiffRequestSchema,
  QuerierV1ProfileTypesRequestSchema,
  QuerierV1QueryAnomaliesRequestSchema,
  QuerierV1SelectHeatmapRequestSchema,
  QuerierV1SelectMergeProfileRequestSchema,
  QuerierV1SelectMergeSpanProfileRequestSchema,
  QuerierV1SelectMergeStacktracesRequestSchema,
  QuerierV1SelectSeriesRequestSchema,
  QuerierV1SeriesRequestSchema,
  TypesV1GetProfileStatsRequestSchema,
  TypesV1LabelNamesRequestSchema,
  TypesV1LabelValuesRequestSchema,
} from '../components'

export const querierV1QuerierServiceHandler = new Hono()
  .post(
    '/querier.v1.QuerierService/AnalyzeQuery',
    tbValidator(
      'header',
      Type.Object({
        'connect-protocol-version': ConnectProtocolVersionSchema,
        'connect-timeout-ms': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator('json', QuerierV1AnalyzeQueryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/querier.v1.QuerierService/Diff',
    tbValidator(
      'header',
      Type.Object({
        'connect-protocol-version': ConnectProtocolVersionSchema,
        'connect-timeout-ms': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator('json', QuerierV1DiffRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/querier.v1.QuerierService/GetProfileStats',
    tbValidator(
      'header',
      Type.Object({
        'connect-protocol-version': ConnectProtocolVersionSchema,
        'connect-timeout-ms': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator('json', TypesV1GetProfileStatsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/querier.v1.QuerierService/LabelNames',
    tbValidator(
      'header',
      Type.Object({
        'connect-protocol-version': ConnectProtocolVersionSchema,
        'connect-timeout-ms': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator('json', TypesV1LabelNamesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/querier.v1.QuerierService/LabelValues',
    tbValidator(
      'header',
      Type.Object({
        'connect-protocol-version': ConnectProtocolVersionSchema,
        'connect-timeout-ms': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator('json', TypesV1LabelValuesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/querier.v1.QuerierService/ProfileTypes',
    tbValidator(
      'header',
      Type.Object({
        'connect-protocol-version': ConnectProtocolVersionSchema,
        'connect-timeout-ms': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator('json', QuerierV1ProfileTypesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/querier.v1.QuerierService/QueryAnomalies',
    tbValidator(
      'header',
      Type.Object({
        'connect-protocol-version': ConnectProtocolVersionSchema,
        'connect-timeout-ms': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator('json', QuerierV1QueryAnomaliesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/querier.v1.QuerierService/SelectHeatmap',
    tbValidator(
      'header',
      Type.Object({
        'connect-protocol-version': ConnectProtocolVersionSchema,
        'connect-timeout-ms': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator('json', QuerierV1SelectHeatmapRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/querier.v1.QuerierService/SelectMergeProfile',
    tbValidator(
      'header',
      Type.Object({
        'connect-protocol-version': ConnectProtocolVersionSchema,
        'connect-timeout-ms': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator('json', QuerierV1SelectMergeProfileRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/querier.v1.QuerierService/SelectMergeSpanProfile',
    tbValidator(
      'header',
      Type.Object({
        'connect-protocol-version': ConnectProtocolVersionSchema,
        'connect-timeout-ms': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator('json', QuerierV1SelectMergeSpanProfileRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/querier.v1.QuerierService/SelectMergeStacktraces',
    tbValidator(
      'header',
      Type.Object({
        'connect-protocol-version': ConnectProtocolVersionSchema,
        'connect-timeout-ms': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator('json', QuerierV1SelectMergeStacktracesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/querier.v1.QuerierService/SelectSeries',
    tbValidator(
      'header',
      Type.Object({
        'connect-protocol-version': ConnectProtocolVersionSchema,
        'connect-timeout-ms': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator('json', QuerierV1SelectSeriesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/querier.v1.QuerierService/Series',
    tbValidator(
      'header',
      Type.Object({
        'connect-protocol-version': ConnectProtocolVersionSchema,
        'connect-timeout-ms': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator('json', QuerierV1SeriesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )

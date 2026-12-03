import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  TypesIdSchema,
  TypesDurationSchema,
  TypesIndexNameSchema,
  TypesHttpHeadersSchema,
  RollupTypesGroupingsSchema,
  RollupTypesFieldMetricSchema,
} from '../components'

export const rollupHandler = new Hono()
  .get('/_rollup/job/:id', tbValidator('param', Type.Object({ id: TypesIdSchema })), (c) => { throw new Error('Not implemented') })
  .put(
    '/_rollup/job/:id',
    tbValidator('param', Type.Object({ id: TypesIdSchema })),
    tbValidator(
      'json',
      Type.Object({
        cron: Type.String({
          description:
            'A cron string which defines the intervals when the rollup job should be executed. When the interval\ntriggers, the indexer attempts to rollup the data in the index pattern. The cron pattern is unrelated\nto the time interval of the data being rolled up. For example, you may wish to create hourly rollups\nof your document but to only run the indexer on a daily basis at midnight, as defined by the cron. The\ncron pattern is defined just like a Watcher cron schedule.',
        }),
        groups: RollupTypesGroupingsSchema,
        index_pattern: Type.String({
          description:
            'The index or index pattern to roll up. Supports wildcard-style patterns (`logstash-*`). The job attempts to\nrollup the entire index or index-pattern.',
        }),
        metrics: Type.Optional(
          Type.Array(RollupTypesFieldMetricSchema, {
            description:
              'Defines the metrics to collect for each grouping tuple. By default, only the doc_counts are collected for each\ngroup. To make rollup useful, you will often add metrics like averages, mins, maxes, etc. Metrics are defined\non a per-field basis and for each field you configure which metric should be collected.',
          }),
        ),
        page_size: Type.Number({
          description:
            'The number of bucket results that are processed on each iteration of the rollup indexer. A larger value tends\nto execute faster, but requires more memory during processing. This value has no effect on how the data is\nrolled up; it is merely used for tweaking the speed or memory cost of the indexer.',
        }),
        rollup_index: TypesIndexNameSchema,
        timeout: Type.Optional(
          Type.Intersect([TypesDurationSchema], {
            default: '20s',
            description: 'Time to wait for the request to complete.',
          }),
        ),
        headers: Type.Optional(TypesHttpHeadersSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/_rollup/job/:id', tbValidator('param', Type.Object({ id: TypesIdSchema })), (c) => { throw new Error('Not implemented') })
  .get('/_rollup/job', (c) => { throw new Error('Not implemented') })
  .get('/_rollup/data/:id', tbValidator('param', Type.Object({ id: TypesIdSchema })), (c) => { throw new Error('Not implemented') })
  .get('/_rollup/data', (c) => { throw new Error('Not implemented') })
  .post(
    '/_rollup/job/:id/_start',
    tbValidator('param', Type.Object({ id: TypesIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_rollup/job/:id/_stop',
    tbValidator('param', Type.Object({ id: TypesIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
        wait_for_completion: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

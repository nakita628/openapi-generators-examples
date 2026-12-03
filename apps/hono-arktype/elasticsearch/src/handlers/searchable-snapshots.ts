import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  TypesNodeIdSchema,
  TypesExpandWildcardSchema,
  SearchableSnapshotsTypesStatsLevelSchema,
} from '../components'

export const searchableSnapshotsHandler = new Hono()
  .get('/_searchable_snapshots/cache/stats', (c) => { throw new Error('Not implemented') })
  .get(
    '/_searchable_snapshots/:node_id/cache/stats',
    sValidator(
      'param',
      type({
        node_id: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesNodeIdSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesNodeIdSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_searchable_snapshots/cache/clear',
    sValidator(
      'query',
      type({
        'expand_wildcards?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesExpandWildcardSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesExpandWildcardSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'allow_no_indices?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'ignore_unavailable?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_searchable_snapshots/stats',
    sValidator('query', type({ 'level?': SearchableSnapshotsTypesStatsLevelSchema })),
    (c) => { throw new Error('Not implemented') },
  )

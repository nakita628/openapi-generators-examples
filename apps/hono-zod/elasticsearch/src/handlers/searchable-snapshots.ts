import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        node_id: z.union([
          TypesNodeIdSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesNodeIdSchema),
          ),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_searchable_snapshots/cache/clear',
    sValidator(
      'query',
      z.object({
        expand_wildcards: z
          .union([
            TypesExpandWildcardSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesExpandWildcardSchema),
            ),
          ])
          .default('open')
          .exactOptional(),
        allow_no_indices: z.stringbool().exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_searchable_snapshots/stats',
    sValidator(
      'query',
      z.object({
        level: SearchableSnapshotsTypesStatsLevelSchema.default('indices').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

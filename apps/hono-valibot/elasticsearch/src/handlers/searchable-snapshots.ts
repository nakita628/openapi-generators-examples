import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        node_id: v.union([
          TypesNodeIdSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesNodeIdSchema),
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
      v.object({
        expand_wildcards: v.optional(
          v.union([
            TypesExpandWildcardSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesExpandWildcardSchema),
            ),
          ]),
          'open',
        ),
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_searchable_snapshots/stats',
    sValidator(
      'query',
      v.object({ level: v.optional(SearchableSnapshotsTypesStatsLevelSchema, 'indices') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

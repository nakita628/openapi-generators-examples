import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const indexerRouter = t.router({
  deleteIndexerDeleteIdxName: t.procedure
    .input(type({ idx_name: "'JobIndex' | 'ServiceLogIndex'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexerStorage: t.procedure
    .output(
      type({
        'job_index?': type({
          'disk_size_bytes?': 'number.integer | null',
          's3_size_bytes?': 'number.integer | null',
        }),
        'service_log_index?': type({
          'disk_size_bytes?': 'number.integer | null',
          's3_size_bytes?': 'number.integer | null',
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexerStatus: t.procedure
    .output(
      type({
        'job_indexer?': type({
          'is_alive?': 'boolean',
          'state?': "'running' | 'stale' | 'never_started'",
          'last_locked_at?': type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).or('null'),
          'owner?': 'string | null',
          'storage?': type({
            'disk_size_bytes?': 'number.integer | null',
            's3_size_bytes?': 'number.integer | null',
          }),
        }),
        'log_indexer?': type({
          'is_alive?': 'boolean',
          'state?': "'running' | 'stale' | 'never_started'",
          'last_locked_at?': type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).or('null'),
          'owner?': 'string | null',
          'storage?': type({
            'disk_size_bytes?': 'number.integer | null',
            's3_size_bytes?': 'number.integer | null',
          }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

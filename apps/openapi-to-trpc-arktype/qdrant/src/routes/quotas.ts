import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { QuotaStatusSchema, UsageSchema } from '../components'

const t = initTRPC.create()

export const quotasRouter = t.router({
  getQuotas: t.procedure
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': QuotaStatusSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putQuotas: t.procedure
    .input(
      type({
        'wait?': 'boolean',
        'enabled?': type('boolean').describe('Whether the limits below are enforced.'),
        'max_resident_memory_percent?': type(
          'number.integer >= 1 & number.integer <= 100 | null',
        ).describe(
          'Reject memory-consuming updates once process resident memory reaches this percentage of total system memory (or of the cgroup limit, if one applies).',
        ),
        'max_disk_usage_percent?': type(
          'number.integer >= 1 & number.integer <= 100 | null',
        ).describe(
          'Reject disk-consuming updates once the filesystem hosting the storage directory is filled to this percentage of its capacity.',
        ),
        'release_margin_percent?': type(
          'number.integer >= 0 & number.integer <= 100 | null',
        ).describe(
          'How many percentage points below its limit a resource has to fall before this node starts accepting work again.\n\nWithout a margin, a resource resting on its limit crosses it in both directions on the noise between two readings, putting the node in and out of service each time — and restarting a shard recovery with it. Raise it where usage is volatile; `0` disables the margin and releases as soon as usage is back under the limit.\n\nUnset leaves the built-in default in force, so a config written today does not pin a number that a later release may want to revise.',
        ),
      }),
    )
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

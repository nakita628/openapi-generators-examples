import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const tagsJsonRouter = t.router({
  getTagsJson: t.procedure
    .output(
      type({
        'extras?': type({ 'categories?': 'unknown[]' }),
        'tags?': type(
          type({
            'count?': 'number.integer',
            'id?': 'string',
            'pm_count?': 'number.integer',
            'target_tag?': 'string | null',
            'text?': 'string',
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

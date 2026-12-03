import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const tagsJsonRouter = t.router({
  getTagsJson: t.procedure
    .output(
      type({
        'tags?': type(
          type({
            'id?': 'number.integer',
            'text?': 'string',
            'name?': 'string',
            'count?': 'number.integer',
            'pm_count?': 'number.integer',
            'target_tag?': 'string | null',
          }),
        ).array(),
        'extras?': type({ 'categories?': 'unknown[]' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

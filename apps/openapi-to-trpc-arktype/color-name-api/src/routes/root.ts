import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const rootRouter = t.router({
  get: t.procedure
    .output(
      type({
        'name?': 'string',
        'version?': 'string',
        'description?': 'string',
        'endpoints?': type({
          'colors?': 'string',
          'colorsByPath?': 'string',
          'names?': 'string',
          'lists?': 'string',
          'swatch?': 'string',
          'docs?': 'string',
          'health?': 'string',
        }),
        'documentation?': 'string',
        'source?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

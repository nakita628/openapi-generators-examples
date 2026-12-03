import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PositionSchema } from '../components'

const t = initTRPC.create()

export const creatorRolesRouter = t.router({
  getCreatorRoles: t.procedure
    .input(type({ 'page?': 'number.integer', 'page_size?': 'number.integer' }))
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(PositionSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

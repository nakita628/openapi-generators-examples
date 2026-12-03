import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AddonSchema, PaginatedAddonListSchema } from '../components'

const t = initTRPC.create()

export const addonsRouter = t.router({
  getAddons: t.procedure
    .input(
      type({
        'cursor?': 'number.integer',
        'format?': "'json' | 'xlsx'",
        'page_size?': 'number.integer',
      }),
    )
    .output(PaginatedAddonListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAddonsId: t.procedure
    .input(type({ 'format?': "'json' | 'xlsx'", id: 'string.uuid' }))
    .output(AddonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

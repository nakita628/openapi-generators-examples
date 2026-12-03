import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PaginatedConfigurationSerializerV2ListSchema } from '../components'

const t = initTRPC.create()

export const configurationsRouter = t.router({
  getConfigurations: t.procedure
    .input(
      type({
        'cursor?': 'number.integer',
        'format?': "'json' | 'xlsx'",
        'page_size?': 'number.integer',
      }),
    )
    .output(PaginatedConfigurationSerializerV2ListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

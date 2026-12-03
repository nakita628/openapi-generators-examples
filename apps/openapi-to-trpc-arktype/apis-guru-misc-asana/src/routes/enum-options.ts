import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { EnumOptionRequestSchema, EnumOptionSchema } from '../components'

const t = initTRPC.create()

export const enumOptionsRouter = t.router({
  putEnumOptionsEnumOptionGid: t.procedure
    .input(
      type({
        enum_option_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': 'string[]',
        'data?': EnumOptionRequestSchema,
      }),
    )
    .output(type({ 'data?': EnumOptionSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

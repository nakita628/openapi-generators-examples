import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { EnumOptionSchema } from '../components'

const t = initTRPC.create()

export const enumOptionsRouter = t.router({
  putEnumOptionsEnumOptionGid: t.procedure
    .input(
      type({
        enum_option_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': type("'color' | 'enabled' | 'name'").array(),
        'data?': EnumOptionSchema,
      }),
    )
    .output(type({ 'data?': EnumOptionSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

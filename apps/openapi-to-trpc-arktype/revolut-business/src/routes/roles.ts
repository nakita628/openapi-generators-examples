import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { RoleSchema } from '../components'

const t = initTRPC.create()

export const rolesRouter = t.router({
  getRoles: t.procedure
    .input(
      type({
        'created_before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'limit?': 'number >= 1 & number <= 1000',
      }),
    )
    .output(type(RoleSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

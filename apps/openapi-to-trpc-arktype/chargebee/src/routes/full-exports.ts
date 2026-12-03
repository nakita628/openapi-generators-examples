import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FullExportSchema } from '../components'

const t = initTRPC.create()

export const fullExportsRouter = t.router({
  getFullExportsStatus: t.procedure
    .input(
      type({
        table: type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .output(
      type({
        full_export: FullExportSchema.describe('Resource object representing full_export\n'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetExportResponseSchema } from '../components'

const t = initTRPC.create()

export const exportsRouter = t.router({
  getExportsNameVersionResourceTypeExportType: t.procedure
    .input(
      type({
        name: type('string')
          .and(/[a-zA-Z_]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        version: type('string')
          .and(/[0-9]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        resourceType: "'BOT' | 'INTENT' | 'SLOT_TYPE'",
        exportType: "'ALEXA_SKILLS_KIT' | 'LEX'",
      }),
    )
    .output(GetExportResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

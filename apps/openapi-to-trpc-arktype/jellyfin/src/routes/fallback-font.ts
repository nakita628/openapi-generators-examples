import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FontFileSchema } from '../components'

const t = initTRPC.create()

export const FallbackFontRouter = t.router({
  getFallbackFontFonts: t.procedure.output(type(FontFileSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getFallbackFontFontsName: t.procedure.input(type({ name: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})

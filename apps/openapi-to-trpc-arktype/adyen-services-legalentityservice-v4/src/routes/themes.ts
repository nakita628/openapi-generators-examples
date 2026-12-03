import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { OnboardingThemeSchema, OnboardingThemesSchema } from '../components'

const t = initTRPC.create()

export const themesRouter = t.router({
  getThemes: t.procedure.output(OnboardingThemesSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getThemesId: t.procedure
    .input(type({ id: 'string' }))
    .output(OnboardingThemeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

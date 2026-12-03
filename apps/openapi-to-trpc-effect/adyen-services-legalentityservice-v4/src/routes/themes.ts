import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { OnboardingThemeSchema, OnboardingThemesSchema } from '../components'

const t = initTRPC.create()

export const themesRouter = t.router({
  getThemes: t.procedure.output(Schema.toStandardSchemaV1(OnboardingThemesSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getThemesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(OnboardingThemeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

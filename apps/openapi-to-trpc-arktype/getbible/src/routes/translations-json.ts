import { initTRPC, TRPCError } from '@trpc/server'
import { TranslationIndexSchema } from '../components'

const t = initTRPC.create()

export const translationsJsonRouter = t.router({
  getTranslationsJson: t.procedure.output(TranslationIndexSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})

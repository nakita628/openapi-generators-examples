import { initTRPC, TRPCError } from '@trpc/server'
import { Url2pdfrequestSchema, Url2screenshotrequestSchema } from '../components'

const t = initTRPC.create()

export const convertRouter = t.router({
  postConvertUrlPdf: t.procedure.input(Url2pdfrequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postConvertUrlScreenshot: t.procedure.input(Url2screenshotrequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})

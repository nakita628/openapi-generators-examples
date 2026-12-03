import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ApiResponseSuccessSchema,
  ChromeHtmlToPdfRequestSchema,
  ChromeUrlToPdfRequestSchema,
} from '../components'

const t = initTRPC.create()

export const chromeRouter = t.router({
  postChromeHtml: t.procedure
    .input(ChromeHtmlToPdfRequestSchema)
    .output(ApiResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChromeUrl: t.procedure
    .input(type({ url: 'string', 'output?': 'string' }))
    .output(ApiResponseSuccessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChromeUrl: t.procedure
    .input(ChromeUrlToPdfRequestSchema)
    .output(ApiResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

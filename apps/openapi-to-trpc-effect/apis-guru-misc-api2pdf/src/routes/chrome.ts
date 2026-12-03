import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ApiResponseSuccessSchema,
  ChromeHtmlToPdfRequestSchema,
  ChromeUrlToPdfRequestSchema,
} from '../components'

const t = initTRPC.create()

export const chromeRouter = t.router({
  postChromeHtml: t.procedure
    .input(Schema.toStandardSchemaV1(ChromeHtmlToPdfRequestSchema))
    .output(Schema.toStandardSchemaV1(ApiResponseSuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChromeUrl: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ url: Schema.String, output: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiResponseSuccessSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChromeUrl: t.procedure
    .input(Schema.toStandardSchemaV1(ChromeUrlToPdfRequestSchema))
    .output(Schema.toStandardSchemaV1(ApiResponseSuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

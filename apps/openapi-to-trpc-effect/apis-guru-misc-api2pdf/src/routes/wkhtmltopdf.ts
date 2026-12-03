import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ApiResponseSuccessSchema,
  WkHtmlToPdfHtmlToPdfRequestSchema,
  WkHtmlToPdfUrlToPdfRequestSchema,
} from '../components'

const t = initTRPC.create()

export const wkhtmltopdfRouter = t.router({
  postWkhtmltopdfHtml: t.procedure
    .input(Schema.toStandardSchemaV1(WkHtmlToPdfHtmlToPdfRequestSchema))
    .output(Schema.toStandardSchemaV1(ApiResponseSuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWkhtmltopdfUrl: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ url: Schema.String, output: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiResponseSuccessSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWkhtmltopdfUrl: t.procedure
    .input(Schema.toStandardSchemaV1(WkHtmlToPdfUrlToPdfRequestSchema))
    .output(Schema.toStandardSchemaV1(ApiResponseSuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

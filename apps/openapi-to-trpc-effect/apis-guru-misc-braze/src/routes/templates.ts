import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const templatesRouter = t.router({
  getTemplatesEmailInfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email_template_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{email_template_id}}'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesEmailList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          modified_after: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2020-01-01T01:01:01.000000'] }),
          ),
          modified_before: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2020-02-01T01:01:01.000000'] }),
          ),
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
          offset: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['0'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

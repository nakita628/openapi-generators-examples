import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  BusinessLineInfoSchema,
  BusinessLineSchema,
  SourceOfFundsSchema,
  WebDataExemptionSchema,
  WebDataSchema,
} from '../components'

const t = initTRPC.create()

export const businessLinesRouter = t.router({
  postBusinessLines: t.procedure
    .input(Schema.toStandardSchemaV1(BusinessLineInfoSchema))
    .output(Schema.toStandardSchemaV1(BusinessLineSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessLinesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(BusinessLineSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBusinessLinesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBusinessLinesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          industryCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A code that represents the industry of your legal entity. For example, **4431A** for computer software stores.',
            }),
          ),
          industryCodeDescription: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The description of the industry code.',
              readOnly: true,
            }),
          ),
          salesChannels: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'A list of channels where goods or services are sold.\n\nPossible values: **pos**, **posMoto**, **eCommerce**, **ecomMoto**, **payByLink**.\n\nRequired only in combination with the `service` **paymentProcessing**.',
            }),
          ),
          sourceOfFunds: Schema.optionalKey(
            SourceOfFundsSchema.annotate({
              description:
                "Contains information about the source of your user's funds. Required only if the `service` is **banking** or **issuing**.",
            }),
          ),
          webData: Schema.optionalKey(
            Schema.Array(WebDataSchema).annotate({
              description:
                "List of website URLs where your user's goods or services are sold. When this is required for a service but your user does not have an online presence, provide the reason in the `webDataExemption` object.",
            }),
          ),
          webDataExemption: Schema.optionalKey(
            WebDataExemptionSchema.annotate({
              description: 'The reason why the web data is not provided.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BusinessLineSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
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
    .input(BusinessLineInfoSchema)
    .output(BusinessLineSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessLinesId: t.procedure
    .input(type({ id: 'string' }))
    .output(BusinessLineSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBusinessLinesId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchBusinessLinesId: t.procedure
    .input(
      type({
        id: 'string',
        'industryCode?': type('string').describe(
          'A code that represents the industry of your legal entity. For example, **4431A** for computer software stores.',
        ),
        'industryCodeDescription?': type('string').describe(
          'The description of the industry code.',
        ),
        'salesChannels?': type('string[]').describe(
          'A list of channels where goods or services are sold.\n\nPossible values: **pos**, **posMoto**, **eCommerce**, **ecomMoto**, **payByLink**.\n\nRequired only in combination with the `service` **paymentProcessing**.',
        ),
        'sourceOfFunds?': SourceOfFundsSchema.describe(
          "Contains information about the source of your user's funds. Required only if the `service` is **banking** or **issuing**.",
        ),
        'webData?': type(WebDataSchema)
          .array()
          .describe(
            "List of website URLs where your user's goods or services are sold. When this is required for a service but your user does not have an online presence, provide the reason in the `webDataExemption` object.",
          ),
        'webDataExemption?': WebDataExemptionSchema.describe(
          'The reason why the web data is not provided.',
        ),
      }),
    )
    .output(BusinessLineSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

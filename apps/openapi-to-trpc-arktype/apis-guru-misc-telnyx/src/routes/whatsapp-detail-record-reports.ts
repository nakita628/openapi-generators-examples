import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  WhatsAppDetailReportResponseSchema,
  WhatsAppGetAllDetailReportResponseSchema,
  WhatsAppReportsReqSchema,
} from '../components'

const t = initTRPC.create()

export const whatsappDetailRecordReportsRouter = t.router({
  getWhatsappDetailRecordReports: t.procedure
    .input(
      type({
        'page[number]?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'page[size]?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(WhatsAppGetAllDetailReportResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWhatsappDetailRecordReports: t.procedure
    .input(WhatsAppReportsReqSchema)
    .output(WhatsAppDetailReportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWhatsappDetailRecordReportsId: t.procedure
    .output(WhatsAppDetailReportResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWhatsappDetailRecordReportsId: t.procedure
    .output(WhatsAppDetailReportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

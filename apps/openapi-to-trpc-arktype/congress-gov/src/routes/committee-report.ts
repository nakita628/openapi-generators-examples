import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CommitteeReportsNumberSchema,
  CommitteeReportsSchema,
  CommitteeReportsTextSchema,
} from '../components'

const t = initTRPC.create()

export const committeeReportRouter = t.router({
  getCommitteeReport: t.procedure
    .input(
      type({
        'format?': "'xml' | 'json'",
        'conference?': 'boolean',
        'offset?': 'number.integer',
        'limit?': 'number.integer',
        'fromDateTime?': 'string',
        'toDateTime?': 'string',
      }),
    )
    .output(CommitteeReportsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteeReportCongress: t.procedure
    .input(
      type({
        congress:
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        'format?': "'xml' | 'json'",
        'conference?': 'boolean',
        'offset?': 'number.integer',
        'limit?': 'number.integer',
        'fromDateTime?': 'string',
        'toDateTime?': 'string',
      }),
    )
    .output(CommitteeReportsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteeReportCongressReportType: t.procedure
    .input(
      type({
        congress:
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        reportType: "'hrpt' | 'srpt' | 'erpt'",
        'format?': "'xml' | 'json'",
        'conference?': 'boolean',
        'offset?': 'number.integer',
        'limit?': 'number.integer',
        'fromDateTime?': 'string',
        'toDateTime?': 'string',
      }),
    )
    .output(CommitteeReportsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteeReportCongressReportTypeReportNumber: t.procedure
    .input(
      type({
        congress:
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        reportType: "'hrpt' | 'srpt' | 'erpt'",
        reportNumber: 'number.integer',
        'format?': "'xml' | 'json'",
      }),
    )
    .output(CommitteeReportsNumberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteeReportCongressReportTypeReportNumberText: t.procedure
    .input(
      type({
        congress:
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        reportType: "'hrpt' | 'srpt' | 'erpt'",
        reportNumber: 'number.integer',
        'format?': "'xml' | 'json'",
        'offset?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .output(CommitteeReportsTextSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

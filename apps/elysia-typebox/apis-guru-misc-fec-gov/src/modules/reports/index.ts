import { Elysia } from 'elysia'
import {
  CommitteeReportsSchema,
  CommitteeReportsPageSchema,
  OffsetInfoSchema,
} from '../../components/schemas'
import { ReportsModel } from './model'

export const reports = new Elysia()
  .model({
    CommitteeReports: CommitteeReportsSchema,
    CommitteeReportsPage: CommitteeReportsPageSchema,
    OffsetInfo: OffsetInfoSchema,
  })
  .get('/reports/:entity_type', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReportsModel.getReportsByEntity_typeParams,
    query: ReportsModel.getReportsByEntity_typeQuery,
    response: { default: 'CommitteeReportsPage' },
    detail: {
      tags: ['financial'],
      description:
        "\nEach report represents the summary information from Form 3, Form 3X and Form 3P.\nThese reports have key statistics that illuminate the financial status of a given committee.\nThings like cash on hand, debts owed by committee, total receipts, and total disbursements\nare especially helpful for understanding a committee's financial dealings.\n\nBy default, this endpoint includes both amended and final versions of each report. To restrict\nto only the final versions of each report, use `is_amended=false`; to retrieve only reports that\nhave been amended, use `is_amended=true`.\n\nSeveral different reporting structures exist, depending on the type of organization that\nsubmits financial information. To see an example of these reporting requirements,\nlook at the summary and detailed summary pages of Form 3, Form 3X, and Form 3P.\n\nDISCLAIMER: The field labels contained within this resource are subject to change.  We are attempting to succinctly\nlabel these fields while conveying clear meaning to ensure accessibility for all users.\n",
      operationId: 'getReportsByEntity_type',
    },
  })

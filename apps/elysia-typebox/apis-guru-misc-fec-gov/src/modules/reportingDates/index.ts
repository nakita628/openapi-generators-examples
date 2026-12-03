import { Elysia } from 'elysia'
import { OffsetInfoSchema, ReportDateSchema } from '../../components/schemas'
import { ReportingDatesModel } from './model'

export const reportingDates = new Elysia()
  .model({ OffsetInfo: OffsetInfoSchema, ReportDate: ReportDateSchema })
  .get('/reporting-dates', ({ query }) => { throw new Error('Not implemented') }, {
    query: ReportingDatesModel.getReportingDatesQuery,
    response: { default: ReportingDatesModel.getReportingDatesResponsedefault },
    detail: {
      tags: ['dates'],
      description: '\nFEC election dates since 1995.\n',
      operationId: 'getReportingDates',
    },
  })

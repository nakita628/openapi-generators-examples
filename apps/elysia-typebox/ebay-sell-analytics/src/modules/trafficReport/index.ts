import { Elysia, t } from 'elysia'
import {
  DefinitionSchema,
  ErrorSchema,
  ErrorParameterSchema,
  HeaderSchema,
  MetadataSchema,
  MetadataHeaderSchema,
  MetadataRecordSchema,
  RecordSchema,
  ReportSchema,
  ValueSchema,
} from '../../components/schemas'
import { TrafficReportModel } from './model'

export const trafficReport = new Elysia()
  .model({
    Definition: DefinitionSchema,
    Error: ErrorSchema,
    ErrorParameter: ErrorParameterSchema,
    Header: HeaderSchema,
    Metadata: MetadataSchema,
    MetadataHeader: MetadataHeaderSchema,
    MetadataRecord: MetadataRecordSchema,
    Record: RecordSchema,
    Report: ReportSchema,
    Value: ValueSchema,
  })
  .get('/traffic_report', ({ query }) => { throw new Error('Not implemented') }, {
    query: TrafficReportModel.getTrafficReportQuery,
    response: { 200: 'Report', 400: t.Void(), 500: t.Void() },
    detail: {
      tags: ['traffic_report'],
      description:
        "This method returns a report that details the user traffic received by a seller's listings. A traffic report gives sellers the ability to review how often their listings appeared on eBay, how many times their listings are viewed, and how many purchases were made. The report also returns the report's start and end dates, and the date the information was last updated. When using this call: Be sure to URL-encode the values you pass in query parameters, as described in URI parameters. See the request samples below for details. You can only specify a single metric in the sort parameter and the specified metric must be listed in the metric parameter of your request. Parameter names are case sensitive, but metric names are not. For example, the following are correct: sort=LISTING_IMPRESSION_TOTAL sort=lisitng_impression_total metric=lisitng_impression_total However, these are incorrect: SORT=LISTING_IMPRESSION_TOTAL SORT=lisitng_impression_total Metric=lisitng_impression_total For more information, see Traffic report details.",
      operationId: 'getTrafficReport',
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.analytics.readonly'] }],
    },
  })

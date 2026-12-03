import { Elysia, t } from 'elysia'
import {
  DimensionKeyAnnotationSchema,
  DimensionMetadataSchema,
  MetricMetadataSchema,
  ReportMetadataSchema,
  ReportMetadatasSchema,
} from '../../components/schemas'
import { AdReportMetadataModel } from './model'

export const adReportMetadata = new Elysia()
  .model({
    DimensionKeyAnnotation: DimensionKeyAnnotationSchema,
    DimensionMetadata: DimensionMetadataSchema,
    MetricMetadata: MetricMetadataSchema,
    ReportMetadata: ReportMetadataSchema,
    ReportMetadatas: ReportMetadatasSchema,
  })
  .get('/ad_report_metadata', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ReportMetadatas', 500: t.Void() },
    detail: {
      tags: ['ad_report_metadata'],
      description:
        'This call retrieves information that details the fields used in each of the Promoted Listings reports. Use the returned information to configure the different types of Promoted Listings reports.</br></br>The request for this method does not use a payload or any URI parameters.<br/><br/><span class="tablenote"><b>Note:</b> The reporting of some data related to sales and ad-fees may require a 72-hour (<b>maximum</b>) adjustment period which is often referred to as the <i>Reconciliation Period</i>. Such adjustment periods should, on average, be minimal. However, at any given time, the <b>payments</b> tab may be used to view those amounts that have actually been charged.</span>',
      operationId: 'getReportMetadata',
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope'] }],
    },
  })
  .get('/ad_report_metadata/:report_type', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdReportMetadataModel.getReportMetadataForReportTypeParams,
    response: { 200: 'ReportMetadata', 400: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['ad_report_metadata'],
      description:
        'This call retrieves metadata that details the fields used by a specific Promoted Listings report type. Use the <b>report_type</b> path parameter to indicate metadata to retrieve.<br/><br/>This method does not use a request payload.<br/><br/><span class="tablenote"><b>Note:</b> The reporting of some data related to sales and ad-fees may require a 72-hour (<b>maximum</b>) adjustment period which is often referred to as the <i>Reconciliation Period</i>. Such adjustment periods should, on average, be minimal. However, at any given time, the <b>payments</b> tab may be used to view those amounts that have actually been charged.</span>',
      operationId: 'getReportMetadataForReportType',
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope'] }],
    },
  })

import { Elysia } from 'elysia'
import {
  BillingRecordSchema,
  BillingRecordsSchema,
  DomainNameSchema,
  InvalidInputSchema,
  InvoiceIdSchema,
  OperationTypeSchema,
  PageMarkerSchema,
  PageMaxItemsSchema,
  PriceSchema,
  TimestampSchema,
  ViewBillingRequestSchema,
  ViewBillingResponseSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53domainsV20140515ViewbillingModel } from './model'

export const xAmzTargetRoute53domainsV20140515Viewbilling = new Elysia()
  .model({
    BillingRecord: BillingRecordSchema,
    BillingRecords: BillingRecordsSchema,
    DomainName: DomainNameSchema,
    InvalidInput: InvalidInputSchema,
    InvoiceId: InvoiceIdSchema,
    OperationType: OperationTypeSchema,
    PageMarker: PageMarkerSchema,
    PageMaxItems: PageMaxItemsSchema,
    Price: PriceSchema,
    Timestamp: TimestampSchema,
    ViewBillingRequest: ViewBillingRequestSchema,
    ViewBillingResponse: ViewBillingResponseSchema,
  })
  .post('/#X-Amz-Target=Route53Domains_v20140515.ViewBilling', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetRoute53domainsV20140515ViewbillingModel.ViewBillingQuery,
    headers: XAmzTargetRoute53domainsV20140515ViewbillingModel.ViewBillingHeaders,
    body: 'ViewBillingRequest',
    response: { 200: 'ViewBillingResponse', 480: 'InvalidInput' },
    detail: {
      tags: [],
      description:
        'Returns all the domain-related billing records for the current Amazon Web Services account for a specified period',
      operationId: 'ViewBilling',
    },
  })

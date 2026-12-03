import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  FileFormatSchema,
  GetPriceListFileUrlRequestSchema,
  GetPriceListFileUrlResponseSchema,
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  NotFoundExceptionSchema,
  PriceListArnSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetAwspricelistserviceGetpricelistfileurlModel } from './model'

export const xAmzTargetAwspricelistserviceGetpricelistfileurl = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    FileFormat: FileFormatSchema,
    GetPriceListFileUrlRequest: GetPriceListFileUrlRequestSchema,
    GetPriceListFileUrlResponse: GetPriceListFileUrlResponseSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    PriceListArn: PriceListArnSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=AWSPriceListService.GetPriceListFileUrl', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwspricelistserviceGetpricelistfileurlModel.GetPriceListFileUrlHeaders,
    body: 'GetPriceListFileUrlRequest',
    response: {
      200: 'GetPriceListFileUrlResponse',
      480: 'InternalErrorException',
      481: 'InvalidParameterException',
      482: 'NotFoundException',
      483: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        '<p> <i> <b>This feature is in preview release and is subject to change. Your use of Amazon Web Services Price List API is subject to the Beta Service Participation terms of the <a href="https://aws.amazon.com/service-terms/">Amazon Web Services Service Terms</a> (Section 1.10).</b> </i> </p> <p>This returns the URL that you can retrieve your Price List file from. This URL is based on the <code>PriceListArn</code> and <code>FileFormat</code> that you retrieve from the <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_pricing_ListPriceLists.html"> <code>ListPriceLists</code> </a> response. </p>',
      operationId: 'GetPriceListFileUrl',
    },
  })

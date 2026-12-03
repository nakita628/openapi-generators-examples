import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  CurrencyCodeSchema,
  EffectiveDateSchema,
  ExpiredNextTokenExceptionSchema,
  FileFormatSchema,
  FileFormatsSchema,
  InternalErrorExceptionSchema,
  InvalidNextTokenExceptionSchema,
  InvalidParameterExceptionSchema,
  ListPriceListsRequestSchema,
  ListPriceListsResponseSchema,
  MaxResultsSchema,
  NotFoundExceptionSchema,
  PriceListSchema,
  PriceListArnSchema,
  PriceListsSchema,
  RegionCodeSchema,
  ServiceCodeSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetAwspricelistserviceListpricelistsModel } from './model'

export const xAmzTargetAwspricelistserviceListpricelists = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    CurrencyCode: CurrencyCodeSchema,
    EffectiveDate: EffectiveDateSchema,
    ExpiredNextTokenException: ExpiredNextTokenExceptionSchema,
    FileFormat: FileFormatSchema,
    FileFormats: FileFormatsSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ListPriceListsRequest: ListPriceListsRequestSchema,
    ListPriceListsResponse: ListPriceListsResponseSchema,
    MaxResults: MaxResultsSchema,
    NotFoundException: NotFoundExceptionSchema,
    PriceList: PriceListSchema,
    PriceListArn: PriceListArnSchema,
    PriceLists: PriceListsSchema,
    RegionCode: RegionCodeSchema,
    ServiceCode: ServiceCodeSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=AWSPriceListService.ListPriceLists', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAwspricelistserviceListpricelistsModel.ListPriceListsQuery,
    headers: XAmzTargetAwspricelistserviceListpricelistsModel.ListPriceListsHeaders,
    body: 'ListPriceListsRequest',
    response: {
      200: 'ListPriceListsResponse',
      480: 'InternalErrorException',
      481: 'InvalidParameterException',
      482: 'NotFoundException',
      483: 'InvalidNextTokenException',
      484: 'ExpiredNextTokenException',
      485: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        '<p> <i> <b>This feature is in preview release and is subject to change. Your use of Amazon Web Services Price List API is subject to the Beta Service Participation terms of the <a href="https://aws.amazon.com/service-terms/">Amazon Web Services Service Terms</a> (Section 1.10).</b> </i> </p> <p>This returns a list of Price List references that the requester if authorized to view, given a <code>ServiceCode</code>, <code>CurrencyCode</code>, and an <code>EffectiveDate</code>. Use without a <code>RegionCode</code> filter to list Price List references from all available Amazon Web Services Regions. Use with a <code>RegionCode</code> filter to get the Price List reference that\'s specific to a specific Amazon Web Services Region. You can use the <code>PriceListArn</code> from the response to get your preferred Price List files through the <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_pricing_GetPriceListFileUrl.html"> <code>GetPriceListFileUrl</code> </a> API.</p>',
      operationId: 'ListPriceLists',
    },
  })

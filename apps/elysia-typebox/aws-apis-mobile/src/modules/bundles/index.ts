import { Elysia } from 'elysia'
import {
  BadRequestExceptionSchema,
  BundleDescriptionSchema,
  BundleDetailsSchema,
  BundleIdSchema,
  BundleListSchema,
  BundleTitleSchema,
  BundleVersionSchema,
  DescribeBundleResultSchema,
  DownloadUrlSchema,
  ErrorMessageSchema,
  ExportBundleResultSchema,
  IconUrlSchema,
  InternalFailureExceptionSchema,
  ListBundlesResultSchema,
  NextTokenSchema,
  NotFoundExceptionSchema,
  PlatformSchema,
  PlatformsSchema,
  ServiceUnavailableExceptionSchema,
  TooManyRequestsExceptionSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { BundlesModel } from './model'

export const bundles = new Elysia()
  .model({
    BadRequestException: BadRequestExceptionSchema,
    BundleDescription: BundleDescriptionSchema,
    BundleDetails: BundleDetailsSchema,
    BundleId: BundleIdSchema,
    BundleList: BundleListSchema,
    BundleTitle: BundleTitleSchema,
    BundleVersion: BundleVersionSchema,
    DescribeBundleResult: DescribeBundleResultSchema,
    DownloadUrl: DownloadUrlSchema,
    ErrorMessage: ErrorMessageSchema,
    ExportBundleResult: ExportBundleResultSchema,
    IconUrl: IconUrlSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    ListBundlesResult: ListBundlesResultSchema,
    NextToken: NextTokenSchema,
    NotFoundException: NotFoundExceptionSchema,
    Platform: PlatformSchema,
    Platforms: PlatformsSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .get('/bundles/:bundleId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: BundlesModel.DescribeBundleParams,
    headers: BundlesModel.DescribeBundleHeaders,
    response: {
      200: 'DescribeBundleResult',
      480: 'InternalFailureException',
      481: 'ServiceUnavailableException',
      482: 'UnauthorizedException',
      483: 'TooManyRequestsException',
      484: 'BadRequestException',
      485: 'NotFoundException',
    },
    detail: {
      tags: [],
      description: ' Get the bundle details for the requested bundle id. ',
      operationId: 'DescribeBundle',
    },
  })
  .post('/bundles/:bundleId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: BundlesModel.ExportBundleParams,
    query: BundlesModel.ExportBundleQuery,
    headers: BundlesModel.ExportBundleHeaders,
    response: {
      200: 'ExportBundleResult',
      480: 'InternalFailureException',
      481: 'ServiceUnavailableException',
      482: 'UnauthorizedException',
      483: 'TooManyRequestsException',
      484: 'BadRequestException',
      485: 'NotFoundException',
    },
    detail: {
      tags: [],
      description:
        ' Generates customized software development kit (SDK) and or tool packages used to integrate mobile web or mobile app clients with backend AWS resources. ',
      operationId: 'ExportBundle',
    },
  })
  .get('/bundles', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: BundlesModel.ListBundlesQuery,
    headers: BundlesModel.ListBundlesHeaders,
    response: {
      200: 'ListBundlesResult',
      480: 'InternalFailureException',
      481: 'ServiceUnavailableException',
      482: 'UnauthorizedException',
      483: 'TooManyRequestsException',
      484: 'BadRequestException',
    },
    detail: { tags: [], description: ' List all available bundles. ', operationId: 'ListBundles' },
  })

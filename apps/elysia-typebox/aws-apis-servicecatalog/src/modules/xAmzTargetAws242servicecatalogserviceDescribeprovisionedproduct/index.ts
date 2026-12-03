import { Elysia } from 'elysia'
import {
  AcceptLanguageSchema,
  CloudWatchDashboardSchema,
  CloudWatchDashboardNameSchema,
  CloudWatchDashboardsSchema,
  CreatedTimeSchema,
  DescribeProvisionedProductInputSchema,
  DescribeProvisionedProductOutputSchema,
  IdSchema,
  IdempotencyTokenSchema,
  InvalidParametersExceptionSchema,
  LastRequestIdSchema,
  ProvisionedProductDetailSchema,
  ProvisionedProductIdSchema,
  ProvisionedProductNameSchema,
  ProvisionedProductNameOrArnSchema,
  ProvisionedProductStatusSchema,
  ProvisionedProductStatusMessageSchema,
  ProvisionedProductTypeSchema,
  ResourceNotFoundExceptionSchema,
  RoleArnSchema,
} from '../../components/schemas'
import { XAmzTargetAws242servicecatalogserviceDescribeprovisionedproductModel } from './model'

export const xAmzTargetAws242servicecatalogserviceDescribeprovisionedproduct = new Elysia()
  .model({
    AcceptLanguage: AcceptLanguageSchema,
    CloudWatchDashboard: CloudWatchDashboardSchema,
    CloudWatchDashboardName: CloudWatchDashboardNameSchema,
    CloudWatchDashboards: CloudWatchDashboardsSchema,
    CreatedTime: CreatedTimeSchema,
    DescribeProvisionedProductInput: DescribeProvisionedProductInputSchema,
    DescribeProvisionedProductOutput: DescribeProvisionedProductOutputSchema,
    Id: IdSchema,
    IdempotencyToken: IdempotencyTokenSchema,
    InvalidParametersException: InvalidParametersExceptionSchema,
    LastRequestId: LastRequestIdSchema,
    ProvisionedProductDetail: ProvisionedProductDetailSchema,
    ProvisionedProductId: ProvisionedProductIdSchema,
    ProvisionedProductName: ProvisionedProductNameSchema,
    ProvisionedProductNameOrArn: ProvisionedProductNameOrArnSchema,
    ProvisionedProductStatus: ProvisionedProductStatusSchema,
    ProvisionedProductStatusMessage: ProvisionedProductStatusMessageSchema,
    ProvisionedProductType: ProvisionedProductTypeSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    RoleArn: RoleArnSchema,
  })
  .post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisionedProduct',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAws242servicecatalogserviceDescribeprovisionedproductModel.DescribeProvisionedProductHeaders,
      body: 'DescribeProvisionedProductInput',
      response: {
        200: 'DescribeProvisionedProductOutput',
        480: 'ResourceNotFoundException',
        481: 'InvalidParametersException',
      },
      detail: {
        tags: [],
        description: 'Gets information about the specified provisioned product.',
        operationId: 'DescribeProvisionedProduct',
      },
    },
  )

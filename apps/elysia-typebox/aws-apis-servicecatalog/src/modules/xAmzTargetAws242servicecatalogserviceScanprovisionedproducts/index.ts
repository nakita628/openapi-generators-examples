import { Elysia } from 'elysia'
import {
  AcceptLanguageSchema,
  AccessLevelFilterSchema,
  AccessLevelFilterKeySchema,
  AccessLevelFilterValueSchema,
  CreatedTimeSchema,
  IdSchema,
  IdempotencyTokenSchema,
  InvalidParametersExceptionSchema,
  LastRequestIdSchema,
  PageSizeSchema,
  PageTokenSchema,
  ProvisionedProductDetailSchema,
  ProvisionedProductDetailsSchema,
  ProvisionedProductIdSchema,
  ProvisionedProductNameOrArnSchema,
  ProvisionedProductStatusSchema,
  ProvisionedProductStatusMessageSchema,
  ProvisionedProductTypeSchema,
  RoleArnSchema,
  ScanProvisionedProductsInputSchema,
  ScanProvisionedProductsOutputSchema,
} from '../../components/schemas'
import { XAmzTargetAws242servicecatalogserviceScanprovisionedproductsModel } from './model'

export const xAmzTargetAws242servicecatalogserviceScanprovisionedproducts = new Elysia()
  .model({
    AcceptLanguage: AcceptLanguageSchema,
    AccessLevelFilter: AccessLevelFilterSchema,
    AccessLevelFilterKey: AccessLevelFilterKeySchema,
    AccessLevelFilterValue: AccessLevelFilterValueSchema,
    CreatedTime: CreatedTimeSchema,
    Id: IdSchema,
    IdempotencyToken: IdempotencyTokenSchema,
    InvalidParametersException: InvalidParametersExceptionSchema,
    LastRequestId: LastRequestIdSchema,
    PageSize: PageSizeSchema,
    PageToken: PageTokenSchema,
    ProvisionedProductDetail: ProvisionedProductDetailSchema,
    ProvisionedProductDetails: ProvisionedProductDetailsSchema,
    ProvisionedProductId: ProvisionedProductIdSchema,
    ProvisionedProductNameOrArn: ProvisionedProductNameOrArnSchema,
    ProvisionedProductStatus: ProvisionedProductStatusSchema,
    ProvisionedProductStatusMessage: ProvisionedProductStatusMessageSchema,
    ProvisionedProductType: ProvisionedProductTypeSchema,
    RoleArn: RoleArnSchema,
    ScanProvisionedProductsInput: ScanProvisionedProductsInputSchema,
    ScanProvisionedProductsOutput: ScanProvisionedProductsOutputSchema,
  })
  .post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.ScanProvisionedProducts',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAws242servicecatalogserviceScanprovisionedproductsModel.ScanProvisionedProductsHeaders,
      body: 'ScanProvisionedProductsInput',
      response: { 200: 'ScanProvisionedProductsOutput', 480: 'InvalidParametersException' },
      detail: {
        tags: [],
        description:
          '<p>Lists the provisioned products that are available (not terminated).</p> <p>To use additional filtering, see <a>SearchProvisionedProducts</a>.</p>',
        operationId: 'ScanProvisionedProducts',
      },
    },
  )

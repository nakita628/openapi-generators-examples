import { Elysia } from 'elysia'
import {
  AcceptLanguageSchema,
  CreatedTimeSchema,
  ErrorCodeSchema,
  ErrorDescriptionSchema,
  ExecuteProvisionedProductPlanInputSchema,
  ExecuteProvisionedProductPlanOutputSchema,
  IdSchema,
  IdempotencyTokenSchema,
  InvalidParametersExceptionSchema,
  InvalidStateExceptionSchema,
  ProvisionedProductNameSchema,
  ProvisionedProductTypeSchema,
  RecordDetailSchema,
  RecordErrorSchema,
  RecordErrorsSchema,
  RecordStatusSchema,
  RecordTagSchema,
  RecordTagKeySchema,
  RecordTagValueSchema,
  RecordTagsSchema,
  RecordTypeSchema,
  ResourceNotFoundExceptionSchema,
  RoleArnSchema,
  UpdatedTimeSchema,
} from '../../components/schemas'
import { XAmzTargetAws242servicecatalogserviceExecuteprovisionedproductplanModel } from './model'

export const xAmzTargetAws242servicecatalogserviceExecuteprovisionedproductplan = new Elysia()
  .model({
    AcceptLanguage: AcceptLanguageSchema,
    CreatedTime: CreatedTimeSchema,
    ErrorCode: ErrorCodeSchema,
    ErrorDescription: ErrorDescriptionSchema,
    ExecuteProvisionedProductPlanInput: ExecuteProvisionedProductPlanInputSchema,
    ExecuteProvisionedProductPlanOutput: ExecuteProvisionedProductPlanOutputSchema,
    Id: IdSchema,
    IdempotencyToken: IdempotencyTokenSchema,
    InvalidParametersException: InvalidParametersExceptionSchema,
    InvalidStateException: InvalidStateExceptionSchema,
    ProvisionedProductName: ProvisionedProductNameSchema,
    ProvisionedProductType: ProvisionedProductTypeSchema,
    RecordDetail: RecordDetailSchema,
    RecordError: RecordErrorSchema,
    RecordErrors: RecordErrorsSchema,
    RecordStatus: RecordStatusSchema,
    RecordTag: RecordTagSchema,
    RecordTagKey: RecordTagKeySchema,
    RecordTagValue: RecordTagValueSchema,
    RecordTags: RecordTagsSchema,
    RecordType: RecordTypeSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    RoleArn: RoleArnSchema,
    UpdatedTime: UpdatedTimeSchema,
  })
  .post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.ExecuteProvisionedProductPlan',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAws242servicecatalogserviceExecuteprovisionedproductplanModel.ExecuteProvisionedProductPlanHeaders,
      body: 'ExecuteProvisionedProductPlanInput',
      response: {
        200: 'ExecuteProvisionedProductPlanOutput',
        480: 'InvalidParametersException',
        481: 'ResourceNotFoundException',
        482: 'InvalidStateException',
      },
      detail: {
        tags: [],
        description:
          'Provisions or modifies a product based on the resource changes for the specified plan.',
        operationId: 'ExecuteProvisionedProductPlan',
      },
    },
  )

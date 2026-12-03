import { Elysia } from 'elysia'
import {
  AcceptLanguageSchema,
  CreatedTimeSchema,
  ErrorCodeSchema,
  ErrorDescriptionSchema,
  IdSchema,
  IdempotencyTokenSchema,
  IgnoreErrorsSchema,
  ProvisionedProductNameSchema,
  ProvisionedProductNameOrArnSchema,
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
  RetainPhysicalResourcesSchema,
  RoleArnSchema,
  TerminateProvisionedProductInputSchema,
  TerminateProvisionedProductOutputSchema,
  UpdatedTimeSchema,
} from '../../components/schemas'
import { XAmzTargetAws242servicecatalogserviceTerminateprovisionedproductModel } from './model'

export const xAmzTargetAws242servicecatalogserviceTerminateprovisionedproduct = new Elysia()
  .model({
    AcceptLanguage: AcceptLanguageSchema,
    CreatedTime: CreatedTimeSchema,
    ErrorCode: ErrorCodeSchema,
    ErrorDescription: ErrorDescriptionSchema,
    Id: IdSchema,
    IdempotencyToken: IdempotencyTokenSchema,
    IgnoreErrors: IgnoreErrorsSchema,
    ProvisionedProductName: ProvisionedProductNameSchema,
    ProvisionedProductNameOrArn: ProvisionedProductNameOrArnSchema,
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
    RetainPhysicalResources: RetainPhysicalResourcesSchema,
    RoleArn: RoleArnSchema,
    TerminateProvisionedProductInput: TerminateProvisionedProductInputSchema,
    TerminateProvisionedProductOutput: TerminateProvisionedProductOutputSchema,
    UpdatedTime: UpdatedTimeSchema,
  })
  .post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.TerminateProvisionedProduct',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAws242servicecatalogserviceTerminateprovisionedproductModel.TerminateProvisionedProductHeaders,
      body: 'TerminateProvisionedProductInput',
      response: { 200: 'TerminateProvisionedProductOutput', 480: 'ResourceNotFoundException' },
      detail: {
        tags: [],
        description:
          '<p>Terminates the specified provisioned product.</p> <p>This operation does not delete any records associated with the provisioned product.</p> <p>You can check the status of this request using <a>DescribeRecord</a>.</p>',
        operationId: 'TerminateProvisionedProduct',
      },
    },
  )

import { Elysia } from 'elysia'
import {
  AcceptLanguageSchema,
  CreatedTimeSchema,
  ErrorCodeSchema,
  ErrorDescriptionSchema,
  ExecuteProvisionedProductServiceActionInputSchema,
  ExecuteProvisionedProductServiceActionOutputSchema,
  ExecutionParameterMapSchema,
  ExecutionParameterValueSchema,
  ExecutionParameterValueListSchema,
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
import { XAmzTargetAws242servicecatalogserviceExecuteprovisionedproductserviceactionModel } from './model'

export const xAmzTargetAws242servicecatalogserviceExecuteprovisionedproductserviceaction =
  new Elysia()
    .model({
      AcceptLanguage: AcceptLanguageSchema,
      CreatedTime: CreatedTimeSchema,
      ErrorCode: ErrorCodeSchema,
      ErrorDescription: ErrorDescriptionSchema,
      ExecuteProvisionedProductServiceActionInput:
        ExecuteProvisionedProductServiceActionInputSchema,
      ExecuteProvisionedProductServiceActionOutput:
        ExecuteProvisionedProductServiceActionOutputSchema,
      ExecutionParameterMap: ExecutionParameterMapSchema,
      ExecutionParameterValue: ExecutionParameterValueSchema,
      ExecutionParameterValueList: ExecutionParameterValueListSchema,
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
      '/#X-Amz-Target=AWS242ServiceCatalogService.ExecuteProvisionedProductServiceAction',
      ({ headers, body }) => { throw new Error('Not implemented') },
      {
        headers:
          XAmzTargetAws242servicecatalogserviceExecuteprovisionedproductserviceactionModel.ExecuteProvisionedProductServiceActionHeaders,
        body: 'ExecuteProvisionedProductServiceActionInput',
        response: {
          200: 'ExecuteProvisionedProductServiceActionOutput',
          480: 'InvalidParametersException',
          481: 'ResourceNotFoundException',
          482: 'InvalidStateException',
        },
        detail: {
          tags: [],
          description: 'Executes a self-service action against a provisioned product.',
          operationId: 'ExecuteProvisionedProductServiceAction',
        },
      },
    )

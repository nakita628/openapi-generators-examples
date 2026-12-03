import { Elysia } from 'elysia'
import {
  AcceptLanguageSchema,
  IdSchema,
  IdempotencyTokenSchema,
  InvalidParametersExceptionSchema,
  InvalidStateExceptionSchema,
  PropertyValueSchema,
  ProvisionedProductPropertiesSchema,
  RecordStatusSchema,
  ResourceNotFoundExceptionSchema,
  UpdateProvisionedProductPropertiesInputSchema,
  UpdateProvisionedProductPropertiesOutputSchema,
} from '../../components/schemas'
import { XAmzTargetAws242servicecatalogserviceUpdateprovisionedproductpropertiesModel } from './model'

export const xAmzTargetAws242servicecatalogserviceUpdateprovisionedproductproperties = new Elysia()
  .model({
    AcceptLanguage: AcceptLanguageSchema,
    Id: IdSchema,
    IdempotencyToken: IdempotencyTokenSchema,
    InvalidParametersException: InvalidParametersExceptionSchema,
    InvalidStateException: InvalidStateExceptionSchema,
    PropertyValue: PropertyValueSchema,
    ProvisionedProductProperties: ProvisionedProductPropertiesSchema,
    RecordStatus: RecordStatusSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    UpdateProvisionedProductPropertiesInput: UpdateProvisionedProductPropertiesInputSchema,
    UpdateProvisionedProductPropertiesOutput: UpdateProvisionedProductPropertiesOutputSchema,
  })
  .post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisionedProductProperties',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAws242servicecatalogserviceUpdateprovisionedproductpropertiesModel.UpdateProvisionedProductPropertiesHeaders,
      body: 'UpdateProvisionedProductPropertiesInput',
      response: {
        200: 'UpdateProvisionedProductPropertiesOutput',
        480: 'InvalidParametersException',
        481: 'ResourceNotFoundException',
        482: 'InvalidStateException',
      },
      detail: {
        tags: [],
        description: 'Requests updates to the properties of the specified provisioned product.',
        operationId: 'UpdateProvisionedProductProperties',
      },
    },
  )

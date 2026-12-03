import { Elysia } from 'elysia'
import {
  InvalidParameterValueExceptionSchema,
  LimitExceededExceptionSchema,
  ListProvisionedCapacityOutputSchema,
  MissingParameterValueExceptionSchema,
  ProvisionedCapacityDescriptionSchema,
  ProvisionedCapacityListSchema,
  PurchaseProvisionedCapacityOutputSchema,
  ServiceUnavailableExceptionSchema,
  StringSchema,
} from '../../components/schemas'
import { ProvisionedCapacityModel } from './model'

export const provisionedCapacity = new Elysia()
  .model({
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ListProvisionedCapacityOutput: ListProvisionedCapacityOutputSchema,
    MissingParameterValueException: MissingParameterValueExceptionSchema,
    ProvisionedCapacityDescription: ProvisionedCapacityDescriptionSchema,
    ProvisionedCapacityList: ProvisionedCapacityListSchema,
    PurchaseProvisionedCapacityOutput: PurchaseProvisionedCapacityOutputSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    String: StringSchema,
  })
  .get('/:accountId/provisioned-capacity', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvisionedCapacityModel.ListProvisionedCapacityParams,
    headers: ProvisionedCapacityModel.ListProvisionedCapacityHeaders,
    response: {
      200: 'ListProvisionedCapacityOutput',
      480: 'InvalidParameterValueException',
      481: 'MissingParameterValueException',
      482: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description:
        'This operation lists the provisioned capacity units for the specified AWS account.',
      operationId: 'ListProvisionedCapacity',
    },
  })
  .post('/:accountId/provisioned-capacity', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvisionedCapacityModel.PurchaseProvisionedCapacityParams,
    headers: ProvisionedCapacityModel.PurchaseProvisionedCapacityHeaders,
    response: {
      201: 'PurchaseProvisionedCapacityOutput',
      480: 'InvalidParameterValueException',
      481: 'MissingParameterValueException',
      482: 'LimitExceededException',
      483: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description: 'This operation purchases a provisioned capacity unit for an AWS account. ',
      operationId: 'PurchaseProvisionedCapacity',
    },
  })

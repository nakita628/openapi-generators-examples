import { Elysia } from 'elysia'
import {
  GetTargetResourceTypeResponseSchema,
  ListTargetResourceTypesResponseSchema,
  NextTokenSchema,
  ResourceNotFoundExceptionSchema,
  TargetResourceTypeSchema,
  TargetResourceTypeDescriptionSchema,
  TargetResourceTypeIdSchema,
  TargetResourceTypeParameterSchema,
  TargetResourceTypeParameterDescriptionSchema,
  TargetResourceTypeParameterMapSchema,
  TargetResourceTypeParameterRequiredSchema,
  TargetResourceTypeSummarySchema,
  TargetResourceTypeSummaryListSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { TargetresourcetypesModel } from './model'

export const targetresourcetypes = new Elysia()
  .model({
    GetTargetResourceTypeResponse: GetTargetResourceTypeResponseSchema,
    ListTargetResourceTypesResponse: ListTargetResourceTypesResponseSchema,
    NextToken: NextTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TargetResourceType: TargetResourceTypeSchema,
    TargetResourceTypeDescription: TargetResourceTypeDescriptionSchema,
    TargetResourceTypeId: TargetResourceTypeIdSchema,
    TargetResourceTypeParameter: TargetResourceTypeParameterSchema,
    TargetResourceTypeParameterDescription: TargetResourceTypeParameterDescriptionSchema,
    TargetResourceTypeParameterMap: TargetResourceTypeParameterMapSchema,
    TargetResourceTypeParameterRequired: TargetResourceTypeParameterRequiredSchema,
    TargetResourceTypeSummary: TargetResourceTypeSummarySchema,
    TargetResourceTypeSummaryList: TargetResourceTypeSummaryListSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .get('/targetResourceTypes/:resourceType', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TargetresourcetypesModel.GetTargetResourceTypeParams,
    headers: TargetresourcetypesModel.GetTargetResourceTypeHeaders,
    response: {
      200: 'GetTargetResourceTypeResponse',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description: 'Gets information about the specified resource type.',
      operationId: 'GetTargetResourceType',
    },
  })
  .get('/targetResourceTypes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: TargetresourcetypesModel.ListTargetResourceTypesQuery,
    headers: TargetresourcetypesModel.ListTargetResourceTypesHeaders,
    response: { 200: 'ListTargetResourceTypesResponse', 480: 'ValidationException' },
    detail: {
      tags: [],
      description: 'Lists the target resource types.',
      operationId: 'ListTargetResourceTypes',
    },
  })

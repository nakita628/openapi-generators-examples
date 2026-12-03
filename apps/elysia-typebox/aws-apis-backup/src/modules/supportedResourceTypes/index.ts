import { Elysia } from 'elysia'
import {
  GetSupportedResourceTypesOutputSchema,
  ResourceTypeSchema,
  ResourceTypesSchema,
  ServiceUnavailableExceptionSchema,
} from '../../components/schemas'
import { SupportedResourceTypesModel } from './model'

export const supportedResourceTypes = new Elysia()
  .model({
    GetSupportedResourceTypesOutput: GetSupportedResourceTypesOutputSchema,
    ResourceType: ResourceTypeSchema,
    ResourceTypes: ResourceTypesSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
  })
  .get('/supported-resource-types', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: SupportedResourceTypesModel.GetSupportedResourceTypesHeaders,
    response: { 200: 'GetSupportedResourceTypesOutput', 480: 'ServiceUnavailableException' },
    detail: {
      tags: [],
      description: 'Returns the Amazon Web Services resource types supported by Backup.',
      operationId: 'GetSupportedResourceTypes',
    },
  })

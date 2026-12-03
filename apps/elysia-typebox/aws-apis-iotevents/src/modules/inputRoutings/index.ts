import { Elysia } from 'elysia'
import {
  AmazonResourceNameSchema,
  AssetModelIdSchema,
  AssetPropertyIdSchema,
  InputNameSchema,
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  IotEventsInputIdentifierSchema,
  IotSiteWiseAssetModelPropertyIdentifierSchema,
  IotSiteWiseInputIdentifierSchema,
  ListInputRoutingsResponseSchema,
  NextTokenSchema,
  ResourceNameSchema,
  ResourceNotFoundExceptionSchema,
  RoutedResourceSchema,
  RoutedResourcesSchema,
  ServiceUnavailableExceptionSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { InputRoutingsModel } from './model'

export const inputRoutings = new Elysia()
  .model({
    AmazonResourceName: AmazonResourceNameSchema,
    AssetModelId: AssetModelIdSchema,
    AssetPropertyId: AssetPropertyIdSchema,
    InputName: InputNameSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    IotEventsInputIdentifier: IotEventsInputIdentifierSchema,
    IotSiteWiseAssetModelPropertyIdentifier: IotSiteWiseAssetModelPropertyIdentifierSchema,
    IotSiteWiseInputIdentifier: IotSiteWiseInputIdentifierSchema,
    ListInputRoutingsResponse: ListInputRoutingsResponseSchema,
    NextToken: NextTokenSchema,
    ResourceName: ResourceNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    RoutedResource: RoutedResourceSchema,
    RoutedResources: RoutedResourcesSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post('/input-routings', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: InputRoutingsModel.ListInputRoutingsHeaders,
    body: InputRoutingsModel.ListInputRoutingsBody,
    response: {
      200: 'ListInputRoutingsResponse',
      480: 'InvalidRequestException',
      481: 'ThrottlingException',
      482: 'InternalFailureException',
      483: 'ServiceUnavailableException',
      484: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description: ' Lists one or more input routings. ',
      operationId: 'ListInputRoutings',
    },
  })

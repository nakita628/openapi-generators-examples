import { Elysia } from 'elysia'
import {
  ArnSchema,
  DefinitionDocumentSchema,
  DefinitionLanguageSchema,
  DefinitionTextSchema,
  EntityDescriptionSchema,
  EntityDescriptionsSchema,
  EntityTypeSchema,
  GetEntitiesRequestSchema,
  GetEntitiesResponseSchema,
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  UrnSchema,
  UrnsSchema,
  VersionSchema,
} from '../../components/schemas'
import { XAmzTargetIotthingsgraphfrontendserviceGetentitiesModel } from './model'

export const xAmzTargetIotthingsgraphfrontendserviceGetentities = new Elysia()
  .model({
    Arn: ArnSchema,
    DefinitionDocument: DefinitionDocumentSchema,
    DefinitionLanguage: DefinitionLanguageSchema,
    DefinitionText: DefinitionTextSchema,
    EntityDescription: EntityDescriptionSchema,
    EntityDescriptions: EntityDescriptionsSchema,
    EntityType: EntityTypeSchema,
    GetEntitiesRequest: GetEntitiesRequestSchema,
    GetEntitiesResponse: GetEntitiesResponseSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    Urn: UrnSchema,
    Urns: UrnsSchema,
    Version: VersionSchema,
  })
  .post('/#X-Amz-Target=IotThingsGraphFrontEndService.GetEntities', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetIotthingsgraphfrontendserviceGetentitiesModel.GetEntitiesHeaders,
    body: 'GetEntitiesRequest',
    response: {
      200: 'GetEntitiesResponse',
      480: 'InvalidRequestException',
      481: 'ResourceNotFoundException',
      482: 'ThrottlingException',
      483: 'InternalFailureException',
    },
    detail: {
      tags: [],
      description:
        "<p>Gets definitions of the specified entities. Uses the latest version of the user's namespace by default. This API returns the following TDM entities.</p> <ul> <li> <p>Properties</p> </li> <li> <p>States</p> </li> <li> <p>Events</p> </li> <li> <p>Actions</p> </li> <li> <p>Capabilities</p> </li> <li> <p>Mappings</p> </li> <li> <p>Devices</p> </li> <li> <p>Device Models</p> </li> <li> <p>Services</p> </li> </ul> <p>This action doesn't return definitions for systems, flows, and deployments.</p>",
      operationId: 'GetEntities',
    },
  })

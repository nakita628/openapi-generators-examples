import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ArnSchema,
  ClientIdSchema,
  CreateDataIntegrationResponseSchema,
  DataIntegrationAssociationSummarySchema,
  DataIntegrationAssociationsListSchema,
  DataIntegrationSummarySchema,
  DataIntegrationsListSchema,
  DeleteDataIntegrationResponseSchema,
  DescriptionSchema,
  DuplicateResourceExceptionSchema,
  FieldsSchema,
  FieldsListSchema,
  FieldsMapSchema,
  FileConfigurationSchema,
  FolderListSchema,
  GetDataIntegrationResponseSchema,
  IdempotencyTokenSchema,
  InternalServiceErrorSchema,
  InvalidRequestExceptionSchema,
  ListDataIntegrationAssociationsResponseSchema,
  ListDataIntegrationsResponseSchema,
  NameSchema,
  NextTokenSchema,
  NonBlankLongStringSchema,
  NonBlankStringSchema,
  ObjectSchema,
  ObjectConfigurationSchema,
  ResourceNotFoundExceptionSchema,
  ResourceQuotaExceededExceptionSchema,
  ScheduleConfigurationSchema,
  SourceURISchema,
  TagMapSchema,
  TagValueSchema,
  ThrottlingExceptionSchema,
  UUIDSchema,
  UpdateDataIntegrationResponseSchema,
} from '../../components/schemas'
import { DataintegrationsModel } from './model'

export const dataintegrations = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Arn: ArnSchema,
    ClientId: ClientIdSchema,
    CreateDataIntegrationResponse: CreateDataIntegrationResponseSchema,
    DataIntegrationAssociationSummary: DataIntegrationAssociationSummarySchema,
    DataIntegrationAssociationsList: DataIntegrationAssociationsListSchema,
    DataIntegrationSummary: DataIntegrationSummarySchema,
    DataIntegrationsList: DataIntegrationsListSchema,
    DeleteDataIntegrationResponse: DeleteDataIntegrationResponseSchema,
    Description: DescriptionSchema,
    DuplicateResourceException: DuplicateResourceExceptionSchema,
    Fields: FieldsSchema,
    FieldsList: FieldsListSchema,
    FieldsMap: FieldsMapSchema,
    FileConfiguration: FileConfigurationSchema,
    FolderList: FolderListSchema,
    GetDataIntegrationResponse: GetDataIntegrationResponseSchema,
    IdempotencyToken: IdempotencyTokenSchema,
    InternalServiceError: InternalServiceErrorSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListDataIntegrationAssociationsResponse: ListDataIntegrationAssociationsResponseSchema,
    ListDataIntegrationsResponse: ListDataIntegrationsResponseSchema,
    Name: NameSchema,
    NextToken: NextTokenSchema,
    NonBlankLongString: NonBlankLongStringSchema,
    NonBlankString: NonBlankStringSchema,
    Object: ObjectSchema,
    ObjectConfiguration: ObjectConfigurationSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ResourceQuotaExceededException: ResourceQuotaExceededExceptionSchema,
    ScheduleConfiguration: ScheduleConfigurationSchema,
    SourceURI: SourceURISchema,
    TagMap: TagMapSchema,
    TagValue: TagValueSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UUID: UUIDSchema,
    UpdateDataIntegrationResponse: UpdateDataIntegrationResponseSchema,
  })
  .get('/dataIntegrations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: DataintegrationsModel.ListDataIntegrationsQuery,
    headers: DataintegrationsModel.ListDataIntegrationsHeaders,
    response: {
      200: 'ListDataIntegrationsResponse',
      480: 'InternalServiceError',
      481: 'ThrottlingException',
      482: 'InvalidRequestException',
      483: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Returns a paginated list of DataIntegrations in the account.</p> <note> <p>You cannot create a DataIntegration association for a DataIntegration that has been previously associated. Use a different DataIntegration, or recreate the DataIntegration using the <a href="https://docs.aws.amazon.com/appintegrations/latest/APIReference/API_CreateDataIntegration.html">CreateDataIntegration</a> API.</p> </note>',
      operationId: 'ListDataIntegrations',
    },
  })
  .post('/dataIntegrations', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DataintegrationsModel.CreateDataIntegrationHeaders,
    body: DataintegrationsModel.CreateDataIntegrationBody,
    response: {
      200: 'CreateDataIntegrationResponse',
      480: 'InternalServiceError',
      481: 'ResourceQuotaExceededException',
      482: 'DuplicateResourceException',
      483: 'ThrottlingException',
      484: 'InvalidRequestException',
      485: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates and persists a DataIntegration resource.</p> <note> <p>You cannot create a DataIntegration association for a DataIntegration that has been previously associated. Use a different DataIntegration, or recreate the DataIntegration using the <code>CreateDataIntegration</code> API.</p> </note>',
      operationId: 'CreateDataIntegration',
    },
  })
  .get('/dataIntegrations/:Identifier', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: DataintegrationsModel.GetDataIntegrationParams,
    headers: DataintegrationsModel.GetDataIntegrationHeaders,
    response: {
      200: 'GetDataIntegrationResponse',
      480: 'InternalServiceError',
      481: 'ThrottlingException',
      482: 'ResourceNotFoundException',
      483: 'InvalidRequestException',
      484: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Returns information about the DataIntegration.</p> <note> <p>You cannot create a DataIntegration association for a DataIntegration that has been previously associated. Use a different DataIntegration, or recreate the DataIntegration using the <a href="https://docs.aws.amazon.com/appintegrations/latest/APIReference/API_CreateDataIntegration.html">CreateDataIntegration</a> API.</p> </note>',
      operationId: 'GetDataIntegration',
    },
  })
  .delete('/dataIntegrations/:Identifier', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: DataintegrationsModel.DeleteDataIntegrationParams,
    headers: DataintegrationsModel.DeleteDataIntegrationHeaders,
    response: {
      200: 'DeleteDataIntegrationResponse',
      480: 'InternalServiceError',
      481: 'ThrottlingException',
      482: 'ResourceNotFoundException',
      483: 'InvalidRequestException',
      484: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes the DataIntegration. Only DataIntegrations that don\'t have any DataIntegrationAssociations can be deleted. Deleting a DataIntegration also deletes the underlying Amazon AppFlow flow and service linked role. </p> <note> <p>You cannot create a DataIntegration association for a DataIntegration that has been previously associated. Use a different DataIntegration, or recreate the DataIntegration using the <a href="https://docs.aws.amazon.com/appintegrations/latest/APIReference/API_CreateDataIntegration.html">CreateDataIntegration</a> API.</p> </note>',
      operationId: 'DeleteDataIntegration',
    },
  })
  .patch('/dataIntegrations/:Identifier', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: DataintegrationsModel.UpdateDataIntegrationParams,
    headers: DataintegrationsModel.UpdateDataIntegrationHeaders,
    body: DataintegrationsModel.UpdateDataIntegrationBody,
    response: {
      200: 'UpdateDataIntegrationResponse',
      480: 'InternalServiceError',
      481: 'ThrottlingException',
      482: 'ResourceNotFoundException',
      483: 'InvalidRequestException',
      484: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Updates the description of a DataIntegration.</p> <note> <p>You cannot create a DataIntegration association for a DataIntegration that has been previously associated. Use a different DataIntegration, or recreate the DataIntegration using the <a href="https://docs.aws.amazon.com/appintegrations/latest/APIReference/API_CreateDataIntegration.html">CreateDataIntegration</a> API.</p> </note>',
      operationId: 'UpdateDataIntegration',
    },
  })
  .get('/dataIntegrations/:Identifier/associations', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: DataintegrationsModel.ListDataIntegrationAssociationsParams,
    query: DataintegrationsModel.ListDataIntegrationAssociationsQuery,
    headers: DataintegrationsModel.ListDataIntegrationAssociationsHeaders,
    response: {
      200: 'ListDataIntegrationAssociationsResponse',
      480: 'InternalServiceError',
      481: 'ThrottlingException',
      482: 'ResourceNotFoundException',
      483: 'InvalidRequestException',
      484: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Returns a paginated list of DataIntegration associations in the account.</p> <note> <p>You cannot create a DataIntegration association for a DataIntegration that has been previously associated. Use a different DataIntegration, or recreate the DataIntegration using the <a href="https://docs.aws.amazon.com/appintegrations/latest/APIReference/API_CreateDataIntegration.html">CreateDataIntegration</a> API.</p> </note>',
      operationId: 'ListDataIntegrationAssociations',
    },
  })

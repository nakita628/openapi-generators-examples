import { Elysia } from 'elysia'
import {
  ClientExceptionSchema,
  CreateSnapshotBeforeSchemaExtensionSchema,
  DescriptionSchema,
  DirectoryIdSchema,
  DirectoryUnavailableExceptionSchema,
  EntityDoesNotExistExceptionSchema,
  InvalidParameterExceptionSchema,
  LdifContentSchema,
  SchemaExtensionIdSchema,
  ServiceExceptionSchema,
  SnapshotLimitExceededExceptionSchema,
  StartSchemaExtensionRequestSchema,
  StartSchemaExtensionResultSchema,
} from '../../components/schemas'
import { XAmzTargetDirectoryservice20150416StartschemaextensionModel } from './model'

export const xAmzTargetDirectoryservice20150416Startschemaextension = new Elysia()
  .model({
    ClientException: ClientExceptionSchema,
    CreateSnapshotBeforeSchemaExtension: CreateSnapshotBeforeSchemaExtensionSchema,
    Description: DescriptionSchema,
    DirectoryId: DirectoryIdSchema,
    DirectoryUnavailableException: DirectoryUnavailableExceptionSchema,
    EntityDoesNotExistException: EntityDoesNotExistExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LdifContent: LdifContentSchema,
    SchemaExtensionId: SchemaExtensionIdSchema,
    ServiceException: ServiceExceptionSchema,
    SnapshotLimitExceededException: SnapshotLimitExceededExceptionSchema,
    StartSchemaExtensionRequest: StartSchemaExtensionRequestSchema,
    StartSchemaExtensionResult: StartSchemaExtensionResultSchema,
  })
  .post(
    '/#X-Amz-Target=DirectoryService_20150416.StartSchemaExtension',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetDirectoryservice20150416StartschemaextensionModel.StartSchemaExtensionHeaders,
      body: 'StartSchemaExtensionRequest',
      response: {
        200: 'StartSchemaExtensionResult',
        480: 'DirectoryUnavailableException',
        481: 'EntityDoesNotExistException',
        482: 'InvalidParameterException',
        483: 'SnapshotLimitExceededException',
        484: 'ClientException',
        485: 'ServiceException',
      },
      detail: {
        tags: [],
        description: 'Applies a schema extension to a Microsoft AD directory.',
        operationId: 'StartSchemaExtension',
      },
    },
  )

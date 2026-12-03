import { Elysia } from 'elysia'
import {
  CancelSchemaExtensionRequestSchema,
  CancelSchemaExtensionResultSchema,
  ClientExceptionSchema,
  DirectoryIdSchema,
  EntityDoesNotExistExceptionSchema,
  SchemaExtensionIdSchema,
  ServiceExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetDirectoryservice20150416CancelschemaextensionModel } from './model'

export const xAmzTargetDirectoryservice20150416Cancelschemaextension = new Elysia()
  .model({
    CancelSchemaExtensionRequest: CancelSchemaExtensionRequestSchema,
    CancelSchemaExtensionResult: CancelSchemaExtensionResultSchema,
    ClientException: ClientExceptionSchema,
    DirectoryId: DirectoryIdSchema,
    EntityDoesNotExistException: EntityDoesNotExistExceptionSchema,
    SchemaExtensionId: SchemaExtensionIdSchema,
    ServiceException: ServiceExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=DirectoryService_20150416.CancelSchemaExtension',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetDirectoryservice20150416CancelschemaextensionModel.CancelSchemaExtensionHeaders,
      body: 'CancelSchemaExtensionRequest',
      response: {
        200: 'CancelSchemaExtensionResult',
        480: 'EntityDoesNotExistException',
        481: 'ClientException',
        482: 'ServiceException',
      },
      detail: {
        tags: [],
        description:
          'Cancels an in-progress schema extension to a Microsoft AD directory. Once a schema extension has started replicating to all domain controllers, the task can no longer be canceled. A schema extension can be canceled during any of the following states; <code>Initializing</code>, <code>CreatingSnapshot</code>, and <code>UpdatingSchema</code>.',
        operationId: 'CancelSchemaExtension',
      },
    },
  )

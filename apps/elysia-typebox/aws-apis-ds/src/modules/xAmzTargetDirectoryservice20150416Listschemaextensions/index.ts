import { Elysia } from 'elysia'
import {
  ClientExceptionSchema,
  DescriptionSchema,
  DirectoryIdSchema,
  EndDateTimeSchema,
  EntityDoesNotExistExceptionSchema,
  InvalidNextTokenExceptionSchema,
  LimitSchema,
  ListSchemaExtensionsRequestSchema,
  ListSchemaExtensionsResultSchema,
  NextTokenSchema,
  SchemaExtensionIdSchema,
  SchemaExtensionInfoSchema,
  SchemaExtensionStatusSchema,
  SchemaExtensionStatusReasonSchema,
  SchemaExtensionsInfoSchema,
  ServiceExceptionSchema,
  StartDateTimeSchema,
} from '../../components/schemas'
import { XAmzTargetDirectoryservice20150416ListschemaextensionsModel } from './model'

export const xAmzTargetDirectoryservice20150416Listschemaextensions = new Elysia()
  .model({
    ClientException: ClientExceptionSchema,
    Description: DescriptionSchema,
    DirectoryId: DirectoryIdSchema,
    EndDateTime: EndDateTimeSchema,
    EntityDoesNotExistException: EntityDoesNotExistExceptionSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    Limit: LimitSchema,
    ListSchemaExtensionsRequest: ListSchemaExtensionsRequestSchema,
    ListSchemaExtensionsResult: ListSchemaExtensionsResultSchema,
    NextToken: NextTokenSchema,
    SchemaExtensionId: SchemaExtensionIdSchema,
    SchemaExtensionInfo: SchemaExtensionInfoSchema,
    SchemaExtensionStatus: SchemaExtensionStatusSchema,
    SchemaExtensionStatusReason: SchemaExtensionStatusReasonSchema,
    SchemaExtensionsInfo: SchemaExtensionsInfoSchema,
    ServiceException: ServiceExceptionSchema,
    StartDateTime: StartDateTimeSchema,
  })
  .post(
    '/#X-Amz-Target=DirectoryService_20150416.ListSchemaExtensions',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetDirectoryservice20150416ListschemaextensionsModel.ListSchemaExtensionsQuery,
      headers:
        XAmzTargetDirectoryservice20150416ListschemaextensionsModel.ListSchemaExtensionsHeaders,
      body: 'ListSchemaExtensionsRequest',
      response: {
        200: 'ListSchemaExtensionsResult',
        480: 'InvalidNextTokenException',
        481: 'EntityDoesNotExistException',
        482: 'ClientException',
        483: 'ServiceException',
      },
      detail: {
        tags: [],
        description: 'Lists all schema extensions applied to a Microsoft AD Directory.',
        operationId: 'ListSchemaExtensions',
      },
    },
  )

import { Elysia, t } from 'elysia'
import {
  ActionSchema,
  ActionListSchema,
  ActionsMapSchema,
  ArnSchema,
  BadRequestExceptionSchema,
  BooleanSchema,
  ConflictExceptionSchema,
  DescriptionSchema,
  ExtensionSchema,
  ExtensionSummariesSchema,
  ExtensionSummarySchema,
  ExtensionsSchema,
  IdSchema,
  IntegerSchema,
  InternalServerExceptionSchema,
  NameSchema,
  NextTokenSchema,
  ParameterSchema,
  ParameterMapSchema,
  ResourceNotFoundExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  TagValueSchema,
  UriSchema,
} from '../../components/schemas'
import { ExtensionsModel } from './model'

export const extensions = new Elysia()
  .model({
    Action: ActionSchema,
    ActionList: ActionListSchema,
    ActionsMap: ActionsMapSchema,
    Arn: ArnSchema,
    BadRequestException: BadRequestExceptionSchema,
    Boolean: BooleanSchema,
    ConflictException: ConflictExceptionSchema,
    Description: DescriptionSchema,
    Extension: ExtensionSchema,
    ExtensionSummaries: ExtensionSummariesSchema,
    ExtensionSummary: ExtensionSummarySchema,
    Extensions: ExtensionsSchema,
    Id: IdSchema,
    Integer: IntegerSchema,
    InternalServerException: InternalServerExceptionSchema,
    Name: NameSchema,
    NextToken: NextTokenSchema,
    Parameter: ParameterSchema,
    ParameterMap: ParameterMapSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    TagValue: TagValueSchema,
    Uri: UriSchema,
  })
  .get('/extensions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ExtensionsModel.ListExtensionsQuery,
    headers: ExtensionsModel.ListExtensionsHeaders,
    response: { 200: 'Extensions', 480: 'InternalServerException', 481: 'BadRequestException' },
    detail: {
      tags: [],
      description:
        'Lists all custom and Amazon Web Services authored AppConfig extensions in the account. For more information about extensions, see <a href="https://docs.aws.amazon.com/appconfig/latest/userguide/working-with-appconfig-extensions.html">Working with AppConfig extensions</a> in the <i>AppConfig User Guide</i>.',
      operationId: 'ListExtensions',
    },
  })
  .post('/extensions', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ExtensionsModel.CreateExtensionHeaders,
    body: ExtensionsModel.CreateExtensionBody,
    response: {
      201: 'Extension',
      480: 'BadRequestException',
      481: 'ConflictException',
      482: 'ServiceQuotaExceededException',
      483: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates an AppConfig extension. An extension augments your ability to inject logic or behavior at different points during the AppConfig workflow of creating or deploying a configuration.</p> <p>You can create your own extensions or use the Amazon Web Services authored extensions provided by AppConfig. For most use cases, to create your own extension, you must create an Lambda function to perform any computation and processing defined in the extension. For more information about extensions, see <a href="https://docs.aws.amazon.com/appconfig/latest/userguide/working-with-appconfig-extensions.html">Working with AppConfig extensions</a> in the <i>AppConfig User Guide</i>.</p>',
      operationId: 'CreateExtension',
    },
  })
  .get('/extensions/:ExtensionIdentifier', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ExtensionsModel.GetExtensionParams,
    query: ExtensionsModel.GetExtensionQuery,
    headers: ExtensionsModel.GetExtensionHeaders,
    response: {
      200: 'Extension',
      480: 'ResourceNotFoundException',
      481: 'InternalServerException',
      482: 'BadRequestException',
    },
    detail: {
      tags: [],
      description: 'Returns information about an AppConfig extension.',
      operationId: 'GetExtension',
    },
  })
  .delete('/extensions/:ExtensionIdentifier', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ExtensionsModel.DeleteExtensionParams,
    query: ExtensionsModel.DeleteExtensionQuery,
    headers: ExtensionsModel.DeleteExtensionHeaders,
    response: {
      204: t.Void(),
      480: 'ResourceNotFoundException',
      481: 'InternalServerException',
      482: 'BadRequestException',
    },
    detail: {
      tags: [],
      description:
        'Deletes an AppConfig extension. You must delete all associations to an extension before you delete the extension.',
      operationId: 'DeleteExtension',
    },
  })
  .patch('/extensions/:ExtensionIdentifier', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ExtensionsModel.UpdateExtensionParams,
    headers: ExtensionsModel.UpdateExtensionHeaders,
    body: ExtensionsModel.UpdateExtensionBody,
    response: {
      200: 'Extension',
      480: 'BadRequestException',
      481: 'ResourceNotFoundException',
      482: 'ConflictException',
      483: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'Updates an AppConfig extension. For more information about extensions, see <a href="https://docs.aws.amazon.com/appconfig/latest/userguide/working-with-appconfig-extensions.html">Working with AppConfig extensions</a> in the <i>AppConfig User Guide</i>.',
      operationId: 'UpdateExtension',
    },
  })

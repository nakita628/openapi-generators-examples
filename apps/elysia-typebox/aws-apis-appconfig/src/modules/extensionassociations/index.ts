import { Elysia, t } from 'elysia'
import {
  ArnSchema,
  BadRequestExceptionSchema,
  ExtensionAssociationSchema,
  ExtensionAssociationSummariesSchema,
  ExtensionAssociationSummarySchema,
  ExtensionAssociationsSchema,
  IdentifierSchema,
  IntegerSchema,
  InternalServerExceptionSchema,
  NextTokenSchema,
  ParameterValueMapSchema,
  ResourceNotFoundExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  StringWithLengthBetween1And2048Schema,
  TagValueSchema,
} from '../../components/schemas'
import { ExtensionassociationsModel } from './model'

export const extensionassociations = new Elysia()
  .model({
    Arn: ArnSchema,
    BadRequestException: BadRequestExceptionSchema,
    ExtensionAssociation: ExtensionAssociationSchema,
    ExtensionAssociationSummaries: ExtensionAssociationSummariesSchema,
    ExtensionAssociationSummary: ExtensionAssociationSummarySchema,
    ExtensionAssociations: ExtensionAssociationsSchema,
    Identifier: IdentifierSchema,
    Integer: IntegerSchema,
    InternalServerException: InternalServerExceptionSchema,
    NextToken: NextTokenSchema,
    ParameterValueMap: ParameterValueMapSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    StringWithLengthBetween1And2048: StringWithLengthBetween1And2048Schema,
    TagValue: TagValueSchema,
  })
  .get('/extensionassociations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ExtensionassociationsModel.ListExtensionAssociationsQuery,
    headers: ExtensionassociationsModel.ListExtensionAssociationsHeaders,
    response: {
      200: 'ExtensionAssociations',
      480: 'InternalServerException',
      481: 'BadRequestException',
    },
    detail: {
      tags: [],
      description:
        'Lists all AppConfig extension associations in the account. For more information about extensions and associations, see <a href="https://docs.aws.amazon.com/appconfig/latest/userguide/working-with-appconfig-extensions.html">Working with AppConfig extensions</a> in the <i>AppConfig User Guide</i>.',
      operationId: 'ListExtensionAssociations',
    },
  })
  .post('/extensionassociations', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ExtensionassociationsModel.CreateExtensionAssociationHeaders,
    body: ExtensionassociationsModel.CreateExtensionAssociationBody,
    response: {
      201: 'ExtensionAssociation',
      480: 'BadRequestException',
      481: 'ResourceNotFoundException',
      482: 'InternalServerException',
      483: 'ServiceQuotaExceededException',
    },
    detail: {
      tags: [],
      description:
        'When you create an extension or configure an Amazon Web Services authored extension, you associate the extension with an AppConfig application, environment, or configuration profile. For example, you can choose to run the <code>AppConfig deployment events to Amazon SNS</code> Amazon Web Services authored extension and receive notifications on an Amazon SNS topic anytime a configuration deployment is started for a specific application. Defining which extension to associate with an AppConfig resource is called an <i>extension association</i>. An extension association is a specified relationship between an extension and an AppConfig resource, such as an application or a configuration profile. For more information about extensions and associations, see <a href="https://docs.aws.amazon.com/appconfig/latest/userguide/working-with-appconfig-extensions.html">Working with AppConfig extensions</a> in the <i>AppConfig User Guide</i>.',
      operationId: 'CreateExtensionAssociation',
    },
  })
  .get('/extensionassociations/:ExtensionAssociationId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ExtensionassociationsModel.GetExtensionAssociationParams,
    headers: ExtensionassociationsModel.GetExtensionAssociationHeaders,
    response: {
      200: 'ExtensionAssociation',
      480: 'BadRequestException',
      481: 'ResourceNotFoundException',
      482: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'Returns information about an AppConfig extension association. For more information about extensions and associations, see <a href="https://docs.aws.amazon.com/appconfig/latest/userguide/working-with-appconfig-extensions.html">Working with AppConfig extensions</a> in the <i>AppConfig User Guide</i>.',
      operationId: 'GetExtensionAssociation',
    },
  })
  .delete('/extensionassociations/:ExtensionAssociationId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ExtensionassociationsModel.DeleteExtensionAssociationParams,
    headers: ExtensionassociationsModel.DeleteExtensionAssociationHeaders,
    response: {
      204: t.Void(),
      480: 'BadRequestException',
      481: 'ResourceNotFoundException',
      482: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        "Deletes an extension association. This action doesn't delete extensions defined in the association.",
      operationId: 'DeleteExtensionAssociation',
    },
  })
  .patch('/extensionassociations/:ExtensionAssociationId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ExtensionassociationsModel.UpdateExtensionAssociationParams,
    headers: ExtensionassociationsModel.UpdateExtensionAssociationHeaders,
    body: ExtensionassociationsModel.UpdateExtensionAssociationBody,
    response: {
      200: 'ExtensionAssociation',
      480: 'BadRequestException',
      481: 'ResourceNotFoundException',
      482: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'Updates an association. For more information about extensions and associations, see <a href="https://docs.aws.amazon.com/appconfig/latest/userguide/working-with-appconfig-extensions.html">Working with AppConfig extensions</a> in the <i>AppConfig User Guide</i>.',
      operationId: 'UpdateExtensionAssociation',
    },
  })

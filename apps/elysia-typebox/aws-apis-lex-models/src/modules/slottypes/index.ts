import { Elysia, t } from 'elysia'
import {
  BadRequestExceptionSchema,
  BooleanSchema,
  ConflictExceptionSchema,
  CreateSlotTypeVersionResponseSchema,
  CustomOrBuiltinSlotTypeNameSchema,
  DescriptionSchema,
  EnumerationValueSchema,
  EnumerationValuesSchema,
  GetSlotTypeResponseSchema,
  GetSlotTypeVersionsResponseSchema,
  GetSlotTypesResponseSchema,
  InternalFailureExceptionSchema,
  LimitExceededExceptionSchema,
  NextTokenSchema,
  NotFoundExceptionSchema,
  PreconditionFailedExceptionSchema,
  PutSlotTypeResponseSchema,
  RegexPatternSchema,
  ResourceInUseExceptionSchema,
  SlotTypeConfigurationSchema,
  SlotTypeConfigurationsSchema,
  SlotTypeMetadataSchema,
  SlotTypeMetadataListSchema,
  SlotTypeNameSchema,
  SlotTypeRegexConfigurationSchema,
  SlotValueSelectionStrategySchema,
  StringSchema,
  SynonymListSchema,
  TimestampSchema,
  ValueSchema,
  VersionSchema,
} from '../../components/schemas'
import { SlottypesModel } from './model'

export const slottypes = new Elysia()
  .model({
    BadRequestException: BadRequestExceptionSchema,
    Boolean: BooleanSchema,
    ConflictException: ConflictExceptionSchema,
    CreateSlotTypeVersionResponse: CreateSlotTypeVersionResponseSchema,
    CustomOrBuiltinSlotTypeName: CustomOrBuiltinSlotTypeNameSchema,
    Description: DescriptionSchema,
    EnumerationValue: EnumerationValueSchema,
    EnumerationValues: EnumerationValuesSchema,
    GetSlotTypeResponse: GetSlotTypeResponseSchema,
    GetSlotTypeVersionsResponse: GetSlotTypeVersionsResponseSchema,
    GetSlotTypesResponse: GetSlotTypesResponseSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    NextToken: NextTokenSchema,
    NotFoundException: NotFoundExceptionSchema,
    PreconditionFailedException: PreconditionFailedExceptionSchema,
    PutSlotTypeResponse: PutSlotTypeResponseSchema,
    RegexPattern: RegexPatternSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    SlotTypeConfiguration: SlotTypeConfigurationSchema,
    SlotTypeConfigurations: SlotTypeConfigurationsSchema,
    SlotTypeMetadata: SlotTypeMetadataSchema,
    SlotTypeMetadataList: SlotTypeMetadataListSchema,
    SlotTypeName: SlotTypeNameSchema,
    SlotTypeRegexConfiguration: SlotTypeRegexConfigurationSchema,
    SlotValueSelectionStrategy: SlotValueSelectionStrategySchema,
    String: StringSchema,
    SynonymList: SynonymListSchema,
    Timestamp: TimestampSchema,
    Value: ValueSchema,
    Version: VersionSchema,
  })
  .post('/slottypes/:name/versions', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: SlottypesModel.CreateSlotTypeVersionParams,
    headers: SlottypesModel.CreateSlotTypeVersionHeaders,
    body: SlottypesModel.CreateSlotTypeVersionBody,
    response: {
      201: 'CreateSlotTypeVersionResponse',
      480: 'NotFoundException',
      481: 'ConflictException',
      482: 'LimitExceededException',
      483: 'InternalFailureException',
      484: 'BadRequestException',
      485: 'PreconditionFailedException',
    },
    detail: {
      tags: [],
      description:
        "<p>Creates a new version of a slot type based on the <code>$LATEST</code> version of the specified slot type. If the <code>$LATEST</code> version of this resource has not changed since the last version that you created, Amazon Lex doesn't create a new version. It returns the last version that you created. </p> <note> <p>You can update only the <code>$LATEST</code> version of a slot type. You can't update the numbered versions that you create with the <code>CreateSlotTypeVersion</code> operation.</p> </note> <p>When you create a version of a slot type, Amazon Lex sets the version to 1. Subsequent versions increment by 1. For more information, see <a>versioning-intro</a>. </p> <p>This operation requires permissions for the <code>lex:CreateSlotTypeVersion</code> action.</p>",
      operationId: 'CreateSlotTypeVersion',
    },
  })
  .delete('/slottypes/:name', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SlottypesModel.DeleteSlotTypeParams,
    headers: SlottypesModel.DeleteSlotTypeHeaders,
    response: {
      204: t.Void(),
      480: 'NotFoundException',
      481: 'ConflictException',
      482: 'LimitExceededException',
      483: 'InternalFailureException',
      484: 'BadRequestException',
      485: 'ResourceInUseException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes all versions of the slot type, including the <code>$LATEST</code> version. To delete a specific version of the slot type, use the <a>DeleteSlotTypeVersion</a> operation.</p> <p> You can delete a version of a slot type only if it is not referenced. To delete a slot type that is referred to in one or more intents, you must remove those references first. </p> <note> <p> If you get the <code>ResourceInUseException</code> exception, the exception provides an example reference that shows the intent where the slot type is referenced. To remove the reference to the slot type, either update the intent or delete it. If you get the same exception when you attempt to delete the slot type again, repeat until the slot type has no references and the <code>DeleteSlotType</code> call is successful. </p> </note> <p>This operation requires permission for the <code>lex:DeleteSlotType</code> action.</p>',
      operationId: 'DeleteSlotType',
    },
  })
  .delete('/slottypes/:name/version/:version', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SlottypesModel.DeleteSlotTypeVersionParams,
    headers: SlottypesModel.DeleteSlotTypeVersionHeaders,
    response: {
      204: t.Void(),
      480: 'NotFoundException',
      481: 'ConflictException',
      482: 'LimitExceededException',
      483: 'InternalFailureException',
      484: 'BadRequestException',
      485: 'ResourceInUseException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes a specific version of a slot type. To delete all versions of a slot type, use the <a>DeleteSlotType</a> operation. </p> <p>This operation requires permissions for the <code>lex:DeleteSlotTypeVersion</code> action.</p>',
      operationId: 'DeleteSlotTypeVersion',
    },
  })
  .get('/slottypes/:name/versions/:version', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SlottypesModel.GetSlotTypeParams,
    headers: SlottypesModel.GetSlotTypeHeaders,
    response: {
      200: 'GetSlotTypeResponse',
      480: 'NotFoundException',
      481: 'LimitExceededException',
      482: 'InternalFailureException',
      483: 'BadRequestException',
    },
    detail: {
      tags: [],
      description:
        '<p>Returns information about a specific version of a slot type. In addition to specifying the slot type name, you must specify the slot type version.</p> <p>This operation requires permissions for the <code>lex:GetSlotType</code> action.</p>',
      operationId: 'GetSlotType',
    },
  })
  .get('/slottypes/:name/versions', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: SlottypesModel.GetSlotTypeVersionsParams,
    query: SlottypesModel.GetSlotTypeVersionsQuery,
    headers: SlottypesModel.GetSlotTypeVersionsHeaders,
    response: {
      200: 'GetSlotTypeVersionsResponse',
      480: 'NotFoundException',
      481: 'LimitExceededException',
      482: 'InternalFailureException',
      483: 'BadRequestException',
    },
    detail: {
      tags: [],
      description:
        '<p>Gets information about all versions of a slot type.</p> <p>The <code>GetSlotTypeVersions</code> operation returns a <code>SlotTypeMetadata</code> object for each version of a slot type. For example, if a slot type has three numbered versions, the <code>GetSlotTypeVersions</code> operation returns four <code>SlotTypeMetadata</code> objects in the response, one for each numbered version and one for the <code>$LATEST</code> version. </p> <p>The <code>GetSlotTypeVersions</code> operation always returns at least one version, the <code>$LATEST</code> version.</p> <p>This operation requires permissions for the <code>lex:GetSlotTypeVersions</code> action.</p>',
      operationId: 'GetSlotTypeVersions',
    },
  })
  .get('/slottypes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: SlottypesModel.GetSlotTypesQuery,
    headers: SlottypesModel.GetSlotTypesHeaders,
    response: {
      200: 'GetSlotTypesResponse',
      480: 'NotFoundException',
      481: 'LimitExceededException',
      482: 'InternalFailureException',
      483: 'BadRequestException',
    },
    detail: {
      tags: [],
      description:
        "<p>Returns slot type information as follows: </p> <ul> <li> <p>If you specify the <code>nameContains</code> field, returns the <code>$LATEST</code> version of all slot types that contain the specified string.</p> </li> <li> <p> If you don't specify the <code>nameContains</code> field, returns information about the <code>$LATEST</code> version of all slot types. </p> </li> </ul> <p> The operation requires permission for the <code>lex:GetSlotTypes</code> action. </p>",
      operationId: 'GetSlotTypes',
    },
  })
  .put('/slottypes/:name/versions/$LATEST', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: SlottypesModel.PutSlotTypeParams,
    headers: SlottypesModel.PutSlotTypeHeaders,
    body: SlottypesModel.PutSlotTypeBody,
    response: {
      200: 'PutSlotTypeResponse',
      480: 'ConflictException',
      481: 'LimitExceededException',
      482: 'InternalFailureException',
      483: 'BadRequestException',
      484: 'PreconditionFailedException',
    },
    detail: {
      tags: [],
      description:
        "<p>Creates a custom slot type or replaces an existing custom slot type.</p> <p>To create a custom slot type, specify a name for the slot type and a set of enumeration values, which are the values that a slot of this type can assume. For more information, see <a>how-it-works</a>.</p> <p>If you specify the name of an existing slot type, the fields in the request replace the existing values in the <code>$LATEST</code> version of the slot type. Amazon Lex removes the fields that you don't provide in the request. If you don't specify required fields, Amazon Lex throws an exception. When you update the <code>$LATEST</code> version of a slot type, if a bot uses the <code>$LATEST</code> version of an intent that contains the slot type, the bot's <code>status</code> field is set to <code>NOT_BUILT</code>.</p> <p>This operation requires permissions for the <code>lex:PutSlotType</code> action.</p>",
      operationId: 'PutSlotType',
    },
  })

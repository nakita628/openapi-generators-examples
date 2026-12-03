import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  BadRequestExceptionSchema,
  FieldContentTypeSchema,
  FieldMapSchema,
  FieldNameListSchema,
  GetProfileObjectTypeTemplateResponseSchema,
  InternalServerExceptionSchema,
  KeyMapSchema,
  ListProfileObjectTypeTemplateItemSchema,
  ListProfileObjectTypeTemplatesResponseSchema,
  ObjectTypeFieldSchema,
  ObjectTypeKeySchema,
  ObjectTypeKeyListSchema,
  ProfileObjectTypeTemplateListSchema,
  ResourceNotFoundExceptionSchema,
  StandardIdentifierSchema,
  StandardIdentifierListSchema,
  ThrottlingExceptionSchema,
  BooleanSchema,
  NameSchema,
  String1To255Schema,
  TextSchema,
  TokenSchema,
} from '../../components/schemas'
import { TemplatesModel } from './model'

export const templates = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    BadRequestException: BadRequestExceptionSchema,
    FieldContentType: FieldContentTypeSchema,
    FieldMap: FieldMapSchema,
    FieldNameList: FieldNameListSchema,
    GetProfileObjectTypeTemplateResponse: GetProfileObjectTypeTemplateResponseSchema,
    InternalServerException: InternalServerExceptionSchema,
    KeyMap: KeyMapSchema,
    ListProfileObjectTypeTemplateItem: ListProfileObjectTypeTemplateItemSchema,
    ListProfileObjectTypeTemplatesResponse: ListProfileObjectTypeTemplatesResponseSchema,
    ObjectTypeField: ObjectTypeFieldSchema,
    ObjectTypeKey: ObjectTypeKeySchema,
    ObjectTypeKeyList: ObjectTypeKeyListSchema,
    ProfileObjectTypeTemplateList: ProfileObjectTypeTemplateListSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StandardIdentifier: StandardIdentifierSchema,
    StandardIdentifierList: StandardIdentifierListSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Boolean: BooleanSchema,
    Name: NameSchema,
    String1To255: String1To255Schema,
    Text: TextSchema,
    Token: TokenSchema,
  })
  .get('/templates/:TemplateId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TemplatesModel.GetProfileObjectTypeTemplateParams,
    headers: TemplatesModel.GetProfileObjectTypeTemplateHeaders,
    response: {
      200: 'GetProfileObjectTypeTemplateResponse',
      480: 'BadRequestException',
      481: 'ResourceNotFoundException',
      482: 'AccessDeniedException',
      483: 'ThrottlingException',
      484: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        '<p>Returns the template information for a specific object type.</p> <p>A template is a predefined ProfileObjectType, such as “Salesforce-Account” or “Salesforce-Contact.” When a user sends a ProfileObject, using the PutProfileObject API, with an ObjectTypeName that matches one of the TemplateIds, it uses the mappings from the template.</p>',
      operationId: 'GetProfileObjectTypeTemplate',
    },
  })
  .get('/templates', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: TemplatesModel.ListProfileObjectTypeTemplatesQuery,
    headers: TemplatesModel.ListProfileObjectTypeTemplatesHeaders,
    response: {
      200: 'ListProfileObjectTypeTemplatesResponse',
      480: 'BadRequestException',
      481: 'ResourceNotFoundException',
      482: 'AccessDeniedException',
      483: 'ThrottlingException',
      484: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'Lists all of the template information for object types.',
      operationId: 'ListProfileObjectTypeTemplates',
    },
  })

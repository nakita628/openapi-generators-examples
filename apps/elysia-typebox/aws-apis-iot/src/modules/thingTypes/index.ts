import { Elysia } from 'elysia'
import {
  AttributeNameSchema,
  BooleanSchema,
  CreateThingTypeResponseSchema,
  CreationDateSchema,
  DeleteThingTypeResponseSchema,
  DeprecateThingTypeResponseSchema,
  DeprecationDateSchema,
  DescribeThingTypeResponseSchema,
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  ListThingTypesResponseSchema,
  NextTokenSchema,
  ResourceAlreadyExistsExceptionSchema,
  ResourceNotFoundExceptionSchema,
  SearchableAttributesSchema,
  ServiceUnavailableExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagValueSchema,
  ThingTypeArnSchema,
  ThingTypeDefinitionSchema,
  ThingTypeDescriptionSchema,
  ThingTypeIdSchema,
  ThingTypeListSchema,
  ThingTypeMetadataSchema,
  ThingTypeNameSchema,
  ThingTypePropertiesSchema,
  ThrottlingExceptionSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { ThingTypesModel } from './model'

export const thingTypes = new Elysia()
  .model({
    AttributeName: AttributeNameSchema,
    Boolean: BooleanSchema,
    CreateThingTypeResponse: CreateThingTypeResponseSchema,
    CreationDate: CreationDateSchema,
    DeleteThingTypeResponse: DeleteThingTypeResponseSchema,
    DeprecateThingTypeResponse: DeprecateThingTypeResponseSchema,
    DeprecationDate: DeprecationDateSchema,
    DescribeThingTypeResponse: DescribeThingTypeResponseSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListThingTypesResponse: ListThingTypesResponseSchema,
    NextToken: NextTokenSchema,
    ResourceAlreadyExistsException: ResourceAlreadyExistsExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SearchableAttributes: SearchableAttributesSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagValue: TagValueSchema,
    ThingTypeArn: ThingTypeArnSchema,
    ThingTypeDefinition: ThingTypeDefinitionSchema,
    ThingTypeDescription: ThingTypeDescriptionSchema,
    ThingTypeId: ThingTypeIdSchema,
    ThingTypeList: ThingTypeListSchema,
    ThingTypeMetadata: ThingTypeMetadataSchema,
    ThingTypeName: ThingTypeNameSchema,
    ThingTypeProperties: ThingTypePropertiesSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .get('/thing-types/:thingTypeName', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ThingTypesModel.DescribeThingTypeParams,
    headers: ThingTypesModel.DescribeThingTypeHeaders,
    response: {
      200: 'DescribeThingTypeResponse',
      480: 'ResourceNotFoundException',
      481: 'InvalidRequestException',
      482: 'ThrottlingException',
      483: 'UnauthorizedException',
      484: 'ServiceUnavailableException',
      485: 'InternalFailureException',
    },
    detail: {
      tags: [],
      description:
        '<p>Gets information about the specified thing type.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DescribeThingType</a> action.</p>',
      operationId: 'DescribeThingType',
    },
  })
  .post('/thing-types/:thingTypeName', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ThingTypesModel.CreateThingTypeParams,
    headers: ThingTypesModel.CreateThingTypeHeaders,
    body: ThingTypesModel.CreateThingTypeBody,
    response: {
      200: 'CreateThingTypeResponse',
      480: 'InvalidRequestException',
      481: 'ThrottlingException',
      482: 'UnauthorizedException',
      483: 'ServiceUnavailableException',
      484: 'InternalFailureException',
      485: 'ResourceAlreadyExistsException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a new thing type.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CreateThingType</a> action.</p>',
      operationId: 'CreateThingType',
    },
  })
  .delete('/thing-types/:thingTypeName', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ThingTypesModel.DeleteThingTypeParams,
    headers: ThingTypesModel.DeleteThingTypeHeaders,
    response: {
      200: 'DeleteThingTypeResponse',
      480: 'ResourceNotFoundException',
      481: 'InvalidRequestException',
      482: 'ThrottlingException',
      483: 'UnauthorizedException',
      484: 'ServiceUnavailableException',
      485: 'InternalFailureException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes the specified thing type. You cannot delete a thing type if it has things associated with it. To delete a thing type, first mark it as deprecated by calling <a>DeprecateThingType</a>, then remove any associated things by calling <a>UpdateThing</a> to change the thing type on any associated thing, and finally use <a>DeleteThingType</a> to delete the thing type.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeleteThingType</a> action.</p>',
      operationId: 'DeleteThingType',
    },
  })
  .post('/thing-types/:thingTypeName/deprecate', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ThingTypesModel.DeprecateThingTypeParams,
    headers: ThingTypesModel.DeprecateThingTypeHeaders,
    body: ThingTypesModel.DeprecateThingTypeBody,
    response: {
      200: 'DeprecateThingTypeResponse',
      480: 'ResourceNotFoundException',
      481: 'InvalidRequestException',
      482: 'ThrottlingException',
      483: 'UnauthorizedException',
      484: 'ServiceUnavailableException',
      485: 'InternalFailureException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deprecates a thing type. You can not associate new things with deprecated thing type.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeprecateThingType</a> action.</p>',
      operationId: 'DeprecateThingType',
    },
  })
  .get('/thing-types', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ThingTypesModel.ListThingTypesQuery,
    headers: ThingTypesModel.ListThingTypesHeaders,
    response: {
      200: 'ListThingTypesResponse',
      480: 'InvalidRequestException',
      481: 'ThrottlingException',
      482: 'UnauthorizedException',
      483: 'ServiceUnavailableException',
      484: 'InternalFailureException',
    },
    detail: {
      tags: [],
      description:
        '<p>Lists the existing thing types.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListThingTypes</a> action.</p>',
      operationId: 'ListThingTypes',
    },
  })

import { Elysia } from 'elysia'
import {
  AttributePayloadSchema,
  AttributeValueSchema,
  AttributesSchema,
  CreateDynamicThingGroupResponseSchema,
  DeleteDynamicThingGroupResponseSchema,
  FlagSchema,
  IndexNameSchema,
  InternalFailureExceptionSchema,
  InvalidQueryExceptionSchema,
  InvalidRequestExceptionSchema,
  LimitExceededExceptionSchema,
  QueryStringSchema,
  QueryVersionSchema,
  ResourceAlreadyExistsExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagValueSchema,
  ThingGroupArnSchema,
  ThingGroupDescriptionSchema,
  ThingGroupIdSchema,
  ThingGroupNameSchema,
  ThrottlingExceptionSchema,
  UpdateDynamicThingGroupResponseSchema,
  VersionSchema,
  VersionConflictExceptionSchema,
} from '../../components/schemas'
import { DynamicThingGroupsModel } from './model'

export const dynamicThingGroups = new Elysia()
  .model({
    AttributePayload: AttributePayloadSchema,
    AttributeValue: AttributeValueSchema,
    Attributes: AttributesSchema,
    CreateDynamicThingGroupResponse: CreateDynamicThingGroupResponseSchema,
    DeleteDynamicThingGroupResponse: DeleteDynamicThingGroupResponseSchema,
    Flag: FlagSchema,
    IndexName: IndexNameSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidQueryException: InvalidQueryExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    QueryString: QueryStringSchema,
    QueryVersion: QueryVersionSchema,
    ResourceAlreadyExistsException: ResourceAlreadyExistsExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagValue: TagValueSchema,
    ThingGroupArn: ThingGroupArnSchema,
    ThingGroupDescription: ThingGroupDescriptionSchema,
    ThingGroupId: ThingGroupIdSchema,
    ThingGroupName: ThingGroupNameSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UpdateDynamicThingGroupResponse: UpdateDynamicThingGroupResponseSchema,
    Version: VersionSchema,
    VersionConflictException: VersionConflictExceptionSchema,
  })
  .post('/dynamic-thing-groups/:thingGroupName', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: DynamicThingGroupsModel.CreateDynamicThingGroupParams,
    headers: DynamicThingGroupsModel.CreateDynamicThingGroupHeaders,
    body: DynamicThingGroupsModel.CreateDynamicThingGroupBody,
    response: {
      200: 'CreateDynamicThingGroupResponse',
      480: 'InvalidRequestException',
      481: 'ResourceAlreadyExistsException',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
      484: 'InternalFailureException',
      485: 'InvalidQueryException',
      486: 'LimitExceededException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a dynamic thing group.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CreateDynamicThingGroup</a> action.</p>',
      operationId: 'CreateDynamicThingGroup',
    },
  })
  .delete('/dynamic-thing-groups/:thingGroupName', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: DynamicThingGroupsModel.DeleteDynamicThingGroupParams,
    query: DynamicThingGroupsModel.DeleteDynamicThingGroupQuery,
    headers: DynamicThingGroupsModel.DeleteDynamicThingGroupHeaders,
    response: {
      200: 'DeleteDynamicThingGroupResponse',
      480: 'InvalidRequestException',
      481: 'VersionConflictException',
      482: 'ThrottlingException',
      483: 'InternalFailureException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes a dynamic thing group.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeleteDynamicThingGroup</a> action.</p>',
      operationId: 'DeleteDynamicThingGroup',
    },
  })
  .patch('/dynamic-thing-groups/:thingGroupName', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: DynamicThingGroupsModel.UpdateDynamicThingGroupParams,
    headers: DynamicThingGroupsModel.UpdateDynamicThingGroupHeaders,
    body: DynamicThingGroupsModel.UpdateDynamicThingGroupBody,
    response: {
      200: 'UpdateDynamicThingGroupResponse',
      480: 'InvalidRequestException',
      481: 'VersionConflictException',
      482: 'ThrottlingException',
      483: 'InternalFailureException',
      484: 'ResourceNotFoundException',
      485: 'InvalidQueryException',
    },
    detail: {
      tags: [],
      description:
        '<p>Updates a dynamic thing group.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">UpdateDynamicThingGroup</a> action.</p>',
      operationId: 'UpdateDynamicThingGroup',
    },
  })

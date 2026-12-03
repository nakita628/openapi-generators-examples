import { Elysia } from 'elysia'
import {
  AddThingToThingGroupResponseSchema,
  AttributePayloadSchema,
  AttributeValueSchema,
  AttributesSchema,
  CreateThingGroupResponseSchema,
  CreationDateSchema,
  DeleteThingGroupResponseSchema,
  DescribeThingGroupResponseSchema,
  DynamicGroupStatusSchema,
  FlagSchema,
  GroupNameAndArnSchema,
  IndexNameSchema,
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  ListThingGroupsResponseSchema,
  ListThingsInThingGroupResponseSchema,
  NextTokenSchema,
  QueryStringSchema,
  QueryVersionSchema,
  RemoveThingFromThingGroupResponseSchema,
  ResourceAlreadyExistsExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagValueSchema,
  ThingGroupArnSchema,
  ThingGroupDescriptionSchema,
  ThingGroupIdSchema,
  ThingGroupMetadataSchema,
  ThingGroupNameSchema,
  ThingGroupNameAndArnListSchema,
  ThingGroupPropertiesSchema,
  ThingNameSchema,
  ThingNameListSchema,
  ThrottlingExceptionSchema,
  UpdateThingGroupResponseSchema,
  UpdateThingGroupsForThingResponseSchema,
  VersionSchema,
  VersionConflictExceptionSchema,
} from '../../components/schemas'
import { ThingGroupsModel } from './model'

export const thingGroups = new Elysia()
  .model({
    AddThingToThingGroupResponse: AddThingToThingGroupResponseSchema,
    AttributePayload: AttributePayloadSchema,
    AttributeValue: AttributeValueSchema,
    Attributes: AttributesSchema,
    CreateThingGroupResponse: CreateThingGroupResponseSchema,
    CreationDate: CreationDateSchema,
    DeleteThingGroupResponse: DeleteThingGroupResponseSchema,
    DescribeThingGroupResponse: DescribeThingGroupResponseSchema,
    DynamicGroupStatus: DynamicGroupStatusSchema,
    Flag: FlagSchema,
    GroupNameAndArn: GroupNameAndArnSchema,
    IndexName: IndexNameSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListThingGroupsResponse: ListThingGroupsResponseSchema,
    ListThingsInThingGroupResponse: ListThingsInThingGroupResponseSchema,
    NextToken: NextTokenSchema,
    QueryString: QueryStringSchema,
    QueryVersion: QueryVersionSchema,
    RemoveThingFromThingGroupResponse: RemoveThingFromThingGroupResponseSchema,
    ResourceAlreadyExistsException: ResourceAlreadyExistsExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagValue: TagValueSchema,
    ThingGroupArn: ThingGroupArnSchema,
    ThingGroupDescription: ThingGroupDescriptionSchema,
    ThingGroupId: ThingGroupIdSchema,
    ThingGroupMetadata: ThingGroupMetadataSchema,
    ThingGroupName: ThingGroupNameSchema,
    ThingGroupNameAndArnList: ThingGroupNameAndArnListSchema,
    ThingGroupProperties: ThingGroupPropertiesSchema,
    ThingName: ThingNameSchema,
    ThingNameList: ThingNameListSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UpdateThingGroupResponse: UpdateThingGroupResponseSchema,
    UpdateThingGroupsForThingResponse: UpdateThingGroupsForThingResponseSchema,
    Version: VersionSchema,
    VersionConflictException: VersionConflictExceptionSchema,
  })
  .put('/thing-groups/addThingToThingGroup', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ThingGroupsModel.AddThingToThingGroupHeaders,
    body: ThingGroupsModel.AddThingToThingGroupBody,
    response: {
      200: 'AddThingToThingGroupResponse',
      480: 'InvalidRequestException',
      481: 'ThrottlingException',
      482: 'InternalFailureException',
      483: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Adds a thing to a thing group.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">AddThingToThingGroup</a> action.</p>',
      operationId: 'AddThingToThingGroup',
    },
  })
  .get('/thing-groups/:thingGroupName', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ThingGroupsModel.DescribeThingGroupParams,
    headers: ThingGroupsModel.DescribeThingGroupHeaders,
    response: {
      200: 'DescribeThingGroupResponse',
      480: 'InvalidRequestException',
      481: 'ThrottlingException',
      482: 'InternalFailureException',
      483: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Describe a thing group.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DescribeThingGroup</a> action.</p>',
      operationId: 'DescribeThingGroup',
    },
  })
  .post('/thing-groups/:thingGroupName', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ThingGroupsModel.CreateThingGroupParams,
    headers: ThingGroupsModel.CreateThingGroupHeaders,
    body: ThingGroupsModel.CreateThingGroupBody,
    response: {
      200: 'CreateThingGroupResponse',
      480: 'InvalidRequestException',
      481: 'ResourceAlreadyExistsException',
      482: 'ThrottlingException',
      483: 'InternalFailureException',
    },
    detail: {
      tags: [],
      description:
        '<p>Create a thing group.</p> <note> <p>This is a control plane operation. See <a href="https://docs.aws.amazon.com/iot/latest/developerguide/iot-authorization.html">Authorization</a> for information about authorizing control plane actions.</p> </note> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CreateThingGroup</a> action.</p>',
      operationId: 'CreateThingGroup',
    },
  })
  .delete('/thing-groups/:thingGroupName', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ThingGroupsModel.DeleteThingGroupParams,
    query: ThingGroupsModel.DeleteThingGroupQuery,
    headers: ThingGroupsModel.DeleteThingGroupHeaders,
    response: {
      200: 'DeleteThingGroupResponse',
      480: 'InvalidRequestException',
      481: 'VersionConflictException',
      482: 'ThrottlingException',
      483: 'InternalFailureException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes a thing group.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeleteThingGroup</a> action.</p>',
      operationId: 'DeleteThingGroup',
    },
  })
  .patch('/thing-groups/:thingGroupName', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ThingGroupsModel.UpdateThingGroupParams,
    headers: ThingGroupsModel.UpdateThingGroupHeaders,
    body: ThingGroupsModel.UpdateThingGroupBody,
    response: {
      200: 'UpdateThingGroupResponse',
      480: 'InvalidRequestException',
      481: 'VersionConflictException',
      482: 'ThrottlingException',
      483: 'InternalFailureException',
      484: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Update a thing group.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">UpdateThingGroup</a> action.</p>',
      operationId: 'UpdateThingGroup',
    },
  })
  .get('/thing-groups', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ThingGroupsModel.ListThingGroupsQuery,
    headers: ThingGroupsModel.ListThingGroupsHeaders,
    response: {
      200: 'ListThingGroupsResponse',
      480: 'InvalidRequestException',
      481: 'InternalFailureException',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        '<p>List the thing groups in your account.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListThingGroups</a> action.</p>',
      operationId: 'ListThingGroups',
    },
  })
  .get('/thing-groups/:thingGroupName/things', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ThingGroupsModel.ListThingsInThingGroupParams,
    query: ThingGroupsModel.ListThingsInThingGroupQuery,
    headers: ThingGroupsModel.ListThingsInThingGroupHeaders,
    response: {
      200: 'ListThingsInThingGroupResponse',
      480: 'InvalidRequestException',
      481: 'InternalFailureException',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        '<p>Lists the things in the specified group.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListThingsInThingGroup</a> action.</p>',
      operationId: 'ListThingsInThingGroup',
    },
  })
  .put('/thing-groups/removeThingFromThingGroup', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ThingGroupsModel.RemoveThingFromThingGroupHeaders,
    body: ThingGroupsModel.RemoveThingFromThingGroupBody,
    response: {
      200: 'RemoveThingFromThingGroupResponse',
      480: 'InvalidRequestException',
      481: 'ThrottlingException',
      482: 'InternalFailureException',
      483: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Remove the specified thing from the specified group.</p> <p>You must specify either a <code>thingGroupArn</code> or a <code>thingGroupName</code> to identify the thing group and either a <code>thingArn</code> or a <code>thingName</code> to identify the thing to remove from the thing group. </p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">RemoveThingFromThingGroup</a> action.</p>',
      operationId: 'RemoveThingFromThingGroup',
    },
  })
  .put('/thing-groups/updateThingGroupsForThing', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ThingGroupsModel.UpdateThingGroupsForThingHeaders,
    body: ThingGroupsModel.UpdateThingGroupsForThingBody,
    response: {
      200: 'UpdateThingGroupsForThingResponse',
      480: 'InvalidRequestException',
      481: 'ThrottlingException',
      482: 'InternalFailureException',
      483: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Updates the groups to which the thing belongs.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">UpdateThingGroupsForThing</a> action.</p>',
      operationId: 'UpdateThingGroupsForThing',
    },
  })

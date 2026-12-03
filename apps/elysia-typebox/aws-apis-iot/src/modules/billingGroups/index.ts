import { Elysia } from 'elysia'
import {
  AddThingToBillingGroupResponseSchema,
  BillingGroupArnSchema,
  BillingGroupDescriptionSchema,
  BillingGroupIdSchema,
  BillingGroupMetadataSchema,
  BillingGroupNameSchema,
  BillingGroupNameAndArnListSchema,
  BillingGroupPropertiesSchema,
  CreateBillingGroupResponseSchema,
  CreationDateSchema,
  DeleteBillingGroupResponseSchema,
  DescribeBillingGroupResponseSchema,
  GroupNameAndArnSchema,
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  ListBillingGroupsResponseSchema,
  ListThingsInBillingGroupResponseSchema,
  NextTokenSchema,
  RemoveThingFromBillingGroupResponseSchema,
  ResourceAlreadyExistsExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagValueSchema,
  ThingGroupArnSchema,
  ThingGroupNameSchema,
  ThingNameSchema,
  ThingNameListSchema,
  ThrottlingExceptionSchema,
  UpdateBillingGroupResponseSchema,
  VersionSchema,
  VersionConflictExceptionSchema,
} from '../../components/schemas'
import { BillingGroupsModel } from './model'

export const billingGroups = new Elysia()
  .model({
    AddThingToBillingGroupResponse: AddThingToBillingGroupResponseSchema,
    BillingGroupArn: BillingGroupArnSchema,
    BillingGroupDescription: BillingGroupDescriptionSchema,
    BillingGroupId: BillingGroupIdSchema,
    BillingGroupMetadata: BillingGroupMetadataSchema,
    BillingGroupName: BillingGroupNameSchema,
    BillingGroupNameAndArnList: BillingGroupNameAndArnListSchema,
    BillingGroupProperties: BillingGroupPropertiesSchema,
    CreateBillingGroupResponse: CreateBillingGroupResponseSchema,
    CreationDate: CreationDateSchema,
    DeleteBillingGroupResponse: DeleteBillingGroupResponseSchema,
    DescribeBillingGroupResponse: DescribeBillingGroupResponseSchema,
    GroupNameAndArn: GroupNameAndArnSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListBillingGroupsResponse: ListBillingGroupsResponseSchema,
    ListThingsInBillingGroupResponse: ListThingsInBillingGroupResponseSchema,
    NextToken: NextTokenSchema,
    RemoveThingFromBillingGroupResponse: RemoveThingFromBillingGroupResponseSchema,
    ResourceAlreadyExistsException: ResourceAlreadyExistsExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagValue: TagValueSchema,
    ThingGroupArn: ThingGroupArnSchema,
    ThingGroupName: ThingGroupNameSchema,
    ThingName: ThingNameSchema,
    ThingNameList: ThingNameListSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UpdateBillingGroupResponse: UpdateBillingGroupResponseSchema,
    Version: VersionSchema,
    VersionConflictException: VersionConflictExceptionSchema,
  })
  .put('/billing-groups/addThingToBillingGroup', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: BillingGroupsModel.AddThingToBillingGroupHeaders,
    body: BillingGroupsModel.AddThingToBillingGroupBody,
    response: {
      200: 'AddThingToBillingGroupResponse',
      480: 'InvalidRequestException',
      481: 'ThrottlingException',
      482: 'InternalFailureException',
      483: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Adds a thing to a billing group.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">AddThingToBillingGroup</a> action.</p>',
      operationId: 'AddThingToBillingGroup',
    },
  })
  .get('/billing-groups/:billingGroupName', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: BillingGroupsModel.DescribeBillingGroupParams,
    headers: BillingGroupsModel.DescribeBillingGroupHeaders,
    response: {
      200: 'DescribeBillingGroupResponse',
      480: 'InvalidRequestException',
      481: 'ThrottlingException',
      482: 'InternalFailureException',
      483: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Returns information about a billing group.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DescribeBillingGroup</a> action.</p>',
      operationId: 'DescribeBillingGroup',
    },
  })
  .post('/billing-groups/:billingGroupName', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: BillingGroupsModel.CreateBillingGroupParams,
    headers: BillingGroupsModel.CreateBillingGroupHeaders,
    body: BillingGroupsModel.CreateBillingGroupBody,
    response: {
      200: 'CreateBillingGroupResponse',
      480: 'InvalidRequestException',
      481: 'ResourceAlreadyExistsException',
      482: 'ThrottlingException',
      483: 'InternalFailureException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a billing group.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CreateBillingGroup</a> action.</p>',
      operationId: 'CreateBillingGroup',
    },
  })
  .delete('/billing-groups/:billingGroupName', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: BillingGroupsModel.DeleteBillingGroupParams,
    query: BillingGroupsModel.DeleteBillingGroupQuery,
    headers: BillingGroupsModel.DeleteBillingGroupHeaders,
    response: {
      200: 'DeleteBillingGroupResponse',
      480: 'InvalidRequestException',
      481: 'VersionConflictException',
      482: 'ThrottlingException',
      483: 'InternalFailureException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes the billing group.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeleteBillingGroup</a> action.</p>',
      operationId: 'DeleteBillingGroup',
    },
  })
  .patch('/billing-groups/:billingGroupName', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: BillingGroupsModel.UpdateBillingGroupParams,
    headers: BillingGroupsModel.UpdateBillingGroupHeaders,
    body: BillingGroupsModel.UpdateBillingGroupBody,
    response: {
      200: 'UpdateBillingGroupResponse',
      480: 'InvalidRequestException',
      481: 'VersionConflictException',
      482: 'ThrottlingException',
      483: 'InternalFailureException',
      484: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Updates information about the billing group.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">UpdateBillingGroup</a> action.</p>',
      operationId: 'UpdateBillingGroup',
    },
  })
  .get('/billing-groups', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: BillingGroupsModel.ListBillingGroupsQuery,
    headers: BillingGroupsModel.ListBillingGroupsHeaders,
    response: {
      200: 'ListBillingGroupsResponse',
      480: 'InvalidRequestException',
      481: 'InternalFailureException',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        '<p>Lists the billing groups you have created.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListBillingGroups</a> action.</p>',
      operationId: 'ListBillingGroups',
    },
  })
  .get('/billing-groups/:billingGroupName/things', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: BillingGroupsModel.ListThingsInBillingGroupParams,
    query: BillingGroupsModel.ListThingsInBillingGroupQuery,
    headers: BillingGroupsModel.ListThingsInBillingGroupHeaders,
    response: {
      200: 'ListThingsInBillingGroupResponse',
      480: 'InvalidRequestException',
      481: 'InternalFailureException',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        '<p>Lists the things you have added to the given billing group.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListThingsInBillingGroup</a> action.</p>',
      operationId: 'ListThingsInBillingGroup',
    },
  })
  .put('/billing-groups/removeThingFromBillingGroup', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: BillingGroupsModel.RemoveThingFromBillingGroupHeaders,
    body: BillingGroupsModel.RemoveThingFromBillingGroupBody,
    response: {
      200: 'RemoveThingFromBillingGroupResponse',
      480: 'InvalidRequestException',
      481: 'ThrottlingException',
      482: 'InternalFailureException',
      483: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Removes the given thing from the billing group.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">RemoveThingFromBillingGroup</a> action.</p> <note> <p>This call is asynchronous. It might take several seconds for the detachment to propagate.</p> </note>',
      operationId: 'RemoveThingFromBillingGroup',
    },
  })

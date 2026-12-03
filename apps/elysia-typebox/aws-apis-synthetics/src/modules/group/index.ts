import { Elysia } from 'elysia'
import {
  AssociateResourceResponseSchema,
  ConflictExceptionSchema,
  CreateGroupResponseSchema,
  DeleteGroupResponseSchema,
  DisassociateResourceResponseSchema,
  GetGroupResponseSchema,
  GroupSchema,
  GroupArnSchema,
  GroupNameSchema,
  InternalServerExceptionSchema,
  ListGroupResourcesResponseSchema,
  PaginationTokenSchema,
  ResourceNotFoundExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  StringSchema,
  StringListSchema,
  TagMapSchema,
  TagValueSchema,
  TimestampSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { GroupModel } from './model'

export const group = new Elysia()
  .model({
    AssociateResourceResponse: AssociateResourceResponseSchema,
    ConflictException: ConflictExceptionSchema,
    CreateGroupResponse: CreateGroupResponseSchema,
    DeleteGroupResponse: DeleteGroupResponseSchema,
    DisassociateResourceResponse: DisassociateResourceResponseSchema,
    GetGroupResponse: GetGroupResponseSchema,
    Group: GroupSchema,
    GroupArn: GroupArnSchema,
    GroupName: GroupNameSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListGroupResourcesResponse: ListGroupResourcesResponseSchema,
    PaginationToken: PaginationTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    String: StringSchema,
    StringList: StringListSchema,
    TagMap: TagMapSchema,
    TagValue: TagValueSchema,
    Timestamp: TimestampSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .patch('/group/:groupIdentifier/associate', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: GroupModel.AssociateResourceParams,
    headers: GroupModel.AssociateResourceHeaders,
    body: GroupModel.AssociateResourceBody,
    response: {
      200: 'AssociateResourceResponse',
      480: 'InternalServerException',
      481: 'ValidationException',
      482: 'ResourceNotFoundException',
      483: 'ConflictException',
      484: 'ServiceQuotaExceededException',
    },
    detail: {
      tags: [],
      description:
        '<p>Associates a canary with a group. Using groups can help you with managing and automating your canaries, and you can also view aggregated run results and statistics for all canaries in a group. </p> <p>You must run this operation in the Region where the canary exists.</p>',
      operationId: 'AssociateResource',
    },
  })
  .post('/group', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: GroupModel.CreateGroupHeaders,
    body: GroupModel.CreateGroupBody,
    response: {
      200: 'CreateGroupResponse',
      480: 'InternalServerException',
      481: 'ValidationException',
      482: 'ConflictException',
      483: 'ServiceQuotaExceededException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a group which you can use to associate canaries with each other, including cross-Region canaries. Using groups can help you with managing and automating your canaries, and you can also view aggregated run results and statistics for all canaries in a group. </p> <p>Groups are global resources. When you create a group, it is replicated across Amazon Web Services Regions, and you can view it and add canaries to it from any Region. Although the group ARN format reflects the Region name where it was created, a group is not constrained to any Region. This means that you can put canaries from multiple Regions into the same group, and then use that group to view and manage all of those canaries in a single view.</p> <p>Groups are supported in all Regions except the Regions that are disabled by default. For more information about these Regions, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande-manage.html#rande-manage-enable">Enabling a Region</a>.</p> <p>Each group can contain as many as 10 canaries. You can have as many as 20 groups in your account. Any single canary can be a member of up to 10 groups.</p>',
      operationId: 'CreateGroup',
    },
  })
  .get('/group/:groupIdentifier', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: GroupModel.GetGroupParams,
    headers: GroupModel.GetGroupHeaders,
    response: {
      200: 'GetGroupResponse',
      480: 'InternalServerException',
      481: 'ValidationException',
      482: 'ResourceNotFoundException',
      483: 'ConflictException',
    },
    detail: {
      tags: [],
      description:
        'Returns information about one group. Groups are a global resource, so you can use this operation from any Region.',
      operationId: 'GetGroup',
    },
  })
  .delete('/group/:groupIdentifier', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: GroupModel.DeleteGroupParams,
    headers: GroupModel.DeleteGroupHeaders,
    response: {
      200: 'DeleteGroupResponse',
      480: 'InternalServerException',
      481: 'ValidationException',
      482: 'ResourceNotFoundException',
      483: 'ConflictException',
    },
    detail: {
      tags: [],
      description:
        "<p>Deletes a group. The group doesn't need to be empty to be deleted. If there are canaries in the group, they are not deleted when you delete the group. </p> <p>Groups are a global resource that appear in all Regions, but the request to delete a group must be made from its home Region. You can find the home Region of a group within its ARN.</p>",
      operationId: 'DeleteGroup',
    },
  })
  .patch('/group/:groupIdentifier/disassociate', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: GroupModel.DisassociateResourceParams,
    headers: GroupModel.DisassociateResourceHeaders,
    body: GroupModel.DisassociateResourceBody,
    response: {
      200: 'DisassociateResourceResponse',
      480: 'InternalServerException',
      481: 'ValidationException',
      482: 'ResourceNotFoundException',
      483: 'ConflictException',
    },
    detail: {
      tags: [],
      description:
        'Removes a canary from a group. You must run this operation in the Region where the canary exists.',
      operationId: 'DisassociateResource',
    },
  })
  .post('/group/:groupIdentifier/resources', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: GroupModel.ListGroupResourcesParams,
    query: GroupModel.ListGroupResourcesQuery,
    headers: GroupModel.ListGroupResourcesHeaders,
    body: GroupModel.ListGroupResourcesBody,
    response: {
      200: 'ListGroupResourcesResponse',
      480: 'InternalServerException',
      481: 'ValidationException',
      482: 'ResourceNotFoundException',
      483: 'ConflictException',
    },
    detail: {
      tags: [],
      description:
        'This operation returns a list of the ARNs of the canaries that are associated with the specified group.',
      operationId: 'ListGroupResources',
    },
  })

import { Elysia } from 'elysia'
import {
  BadRequestExceptionSchema,
  ForbiddenExceptionSchema,
  GetTagsOutputSchema,
  GroupArnSchema,
  InternalServerErrorExceptionSchema,
  MethodNotAllowedExceptionSchema,
  NextTokenSchema,
  NotFoundExceptionSchema,
  QuerySchema,
  QueryErrorSchema,
  QueryErrorCodeSchema,
  QueryErrorListSchema,
  QueryErrorMessageSchema,
  QueryTypeSchema,
  ResourceArnSchema,
  ResourceIdentifierSchema,
  ResourceIdentifierListSchema,
  ResourceTypeSchema,
  SearchResourcesOutputSchema,
  TagKeySchema,
  TagKeyListSchema,
  TagOutputSchema,
  TagValueSchema,
  TagsSchema,
  TooManyRequestsExceptionSchema,
  UnauthorizedExceptionSchema,
  UntagOutputSchema,
} from '../../components/schemas'
import { ResourcesModel } from './model'

export const resources = new Elysia()
  .model({
    BadRequestException: BadRequestExceptionSchema,
    ForbiddenException: ForbiddenExceptionSchema,
    GetTagsOutput: GetTagsOutputSchema,
    GroupArn: GroupArnSchema,
    InternalServerErrorException: InternalServerErrorExceptionSchema,
    MethodNotAllowedException: MethodNotAllowedExceptionSchema,
    NextToken: NextTokenSchema,
    NotFoundException: NotFoundExceptionSchema,
    Query: QuerySchema,
    QueryError: QueryErrorSchema,
    QueryErrorCode: QueryErrorCodeSchema,
    QueryErrorList: QueryErrorListSchema,
    QueryErrorMessage: QueryErrorMessageSchema,
    QueryType: QueryTypeSchema,
    ResourceArn: ResourceArnSchema,
    ResourceIdentifier: ResourceIdentifierSchema,
    ResourceIdentifierList: ResourceIdentifierListSchema,
    ResourceType: ResourceTypeSchema,
    SearchResourcesOutput: SearchResourcesOutputSchema,
    TagKey: TagKeySchema,
    TagKeyList: TagKeyListSchema,
    TagOutput: TagOutputSchema,
    TagValue: TagValueSchema,
    Tags: TagsSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
    UntagOutput: UntagOutputSchema,
  })
  .get('/resources/:Arn/tags', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ResourcesModel.GetTagsParams,
    headers: ResourcesModel.GetTagsHeaders,
    response: {
      200: 'GetTagsOutput',
      480: 'BadRequestException',
      481: 'ForbiddenException',
      482: 'NotFoundException',
      483: 'MethodNotAllowedException',
      484: 'TooManyRequestsException',
      485: 'InternalServerErrorException',
    },
    detail: {
      tags: [],
      description:
        '<p>Returns a list of tags that are associated with a resource group, specified by an ARN.</p> <p> <b>Minimum permissions</b> </p> <p>To run this command, you must have the following permissions:</p> <ul> <li> <p> <code>resource-groups:GetTags</code> </p> </li> </ul>',
      operationId: 'GetTags',
    },
  })
  .put('/resources/:Arn/tags', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ResourcesModel.TagParams,
    headers: ResourcesModel.TagHeaders,
    body: ResourcesModel.TagBody,
    response: {
      200: 'TagOutput',
      480: 'BadRequestException',
      481: 'ForbiddenException',
      482: 'NotFoundException',
      483: 'MethodNotAllowedException',
      484: 'TooManyRequestsException',
      485: 'InternalServerErrorException',
    },
    detail: {
      tags: [],
      description:
        '<p>Adds tags to a resource group with the specified ARN. Existing tags on a resource group are not changed if they are not specified in the request parameters.</p> <important> <p>Do not store personally identifiable information (PII) or other confidential or sensitive information in tags. We use tags to provide you with billing and administration services. Tags are not intended to be used for private or sensitive data.</p> </important> <p> <b>Minimum permissions</b> </p> <p>To run this command, you must have the following permissions:</p> <ul> <li> <p> <code>resource-groups:Tag</code> </p> </li> </ul>',
      operationId: 'Tag',
    },
  })
  .patch('/resources/:Arn/tags', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ResourcesModel.UntagParams,
    headers: ResourcesModel.UntagHeaders,
    body: ResourcesModel.UntagBody,
    response: {
      200: 'UntagOutput',
      480: 'BadRequestException',
      481: 'ForbiddenException',
      482: 'NotFoundException',
      483: 'MethodNotAllowedException',
      484: 'TooManyRequestsException',
      485: 'InternalServerErrorException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes tags from a specified resource group.</p> <p> <b>Minimum permissions</b> </p> <p>To run this command, you must have the following permissions:</p> <ul> <li> <p> <code>resource-groups:Untag</code> </p> </li> </ul>',
      operationId: 'Untag',
    },
  })
  .post('/resources/search', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ResourcesModel.SearchResourcesQuery,
    headers: ResourcesModel.SearchResourcesHeaders,
    body: ResourcesModel.SearchResourcesBody,
    response: {
      200: 'SearchResourcesOutput',
      480: 'UnauthorizedException',
      481: 'BadRequestException',
      482: 'ForbiddenException',
      483: 'MethodNotAllowedException',
      484: 'TooManyRequestsException',
      485: 'InternalServerErrorException',
    },
    detail: {
      tags: [],
      description:
        '<p>Returns a list of Amazon Web Services resource identifiers that matches the specified query. The query uses the same format as a resource query in a <a>CreateGroup</a> or <a>UpdateGroupQuery</a> operation.</p> <p> <b>Minimum permissions</b> </p> <p>To run this command, you must have the following permissions:</p> <ul> <li> <p> <code>resource-groups:SearchResources</code> </p> </li> <li> <p> <code>cloudformation:DescribeStacks</code> </p> </li> <li> <p> <code>cloudformation:ListStackResources</code> </p> </li> <li> <p> <code>tag:GetResources</code> </p> </li> </ul>',
      operationId: 'SearchResources',
    },
  })

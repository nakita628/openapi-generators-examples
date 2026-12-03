import { Elysia } from 'elysia'
import {
  AttributeGroupSchema,
  AttributeGroupArnSchema,
  AttributeGroupIdSchema,
  AttributeGroupSummariesSchema,
  AttributeGroupSummarySchema,
  AttributesSchema,
  ConflictExceptionSchema,
  CreateAttributeGroupResponseSchema,
  CreatedBySchema,
  DeleteAttributeGroupResponseSchema,
  DescriptionSchema,
  GetAttributeGroupResponseSchema,
  InternalServerExceptionSchema,
  ListAttributeGroupsResponseSchema,
  NameSchema,
  NextTokenSchema,
  ResourceNotFoundExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  TagValueSchema,
  TagsSchema,
  TimestampSchema,
  UpdateAttributeGroupResponseSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { AttributeGroupsModel } from './model'

export const attributeGroups = new Elysia()
  .model({
    AttributeGroup: AttributeGroupSchema,
    AttributeGroupArn: AttributeGroupArnSchema,
    AttributeGroupId: AttributeGroupIdSchema,
    AttributeGroupSummaries: AttributeGroupSummariesSchema,
    AttributeGroupSummary: AttributeGroupSummarySchema,
    Attributes: AttributesSchema,
    ConflictException: ConflictExceptionSchema,
    CreateAttributeGroupResponse: CreateAttributeGroupResponseSchema,
    CreatedBy: CreatedBySchema,
    DeleteAttributeGroupResponse: DeleteAttributeGroupResponseSchema,
    Description: DescriptionSchema,
    GetAttributeGroupResponse: GetAttributeGroupResponseSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListAttributeGroupsResponse: ListAttributeGroupsResponseSchema,
    Name: NameSchema,
    NextToken: NextTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    TagValue: TagValueSchema,
    Tags: TagsSchema,
    Timestamp: TimestampSchema,
    UpdateAttributeGroupResponse: UpdateAttributeGroupResponseSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .get('/attribute-groups', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AttributeGroupsModel.ListAttributeGroupsQuery,
    headers: AttributeGroupsModel.ListAttributeGroupsHeaders,
    response: {
      200: 'ListAttributeGroupsResponse',
      480: 'ValidationException',
      481: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'Lists all attribute groups which you have access to. Results are paginated.',
      operationId: 'ListAttributeGroups',
    },
  })
  .post('/attribute-groups', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AttributeGroupsModel.CreateAttributeGroupHeaders,
    body: AttributeGroupsModel.CreateAttributeGroupBody,
    response: {
      201: 'CreateAttributeGroupResponse',
      480: 'ServiceQuotaExceededException',
      481: 'ConflictException',
      482: 'ValidationException',
      483: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        "Creates a new attribute group as a container for user-defined attributes. This feature enables users to have full control over their cloud application's metadata in a rich machine-readable format to facilitate integration with automated workflows and third-party tools.",
      operationId: 'CreateAttributeGroup',
    },
  })
  .get('/attribute-groups/:attributeGroup', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AttributeGroupsModel.GetAttributeGroupParams,
    headers: AttributeGroupsModel.GetAttributeGroupHeaders,
    response: {
      200: 'GetAttributeGroupResponse',
      480: 'ResourceNotFoundException',
      481: 'ValidationException',
      482: 'InternalServerException',
      483: 'ConflictException',
    },
    detail: {
      tags: [],
      description:
        ' Retrieves an attribute group by its ARN, ID, or name. The attribute group can be specified by its ARN, ID, or name. ',
      operationId: 'GetAttributeGroup',
    },
  })
  .delete('/attribute-groups/:attributeGroup', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AttributeGroupsModel.DeleteAttributeGroupParams,
    headers: AttributeGroupsModel.DeleteAttributeGroupHeaders,
    response: {
      200: 'DeleteAttributeGroupResponse',
      480: 'ResourceNotFoundException',
      481: 'ValidationException',
      482: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'Deletes an attribute group, specified either by its attribute group ID, name, or ARN.',
      operationId: 'DeleteAttributeGroup',
    },
  })
  .patch('/attribute-groups/:attributeGroup', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: AttributeGroupsModel.UpdateAttributeGroupParams,
    headers: AttributeGroupsModel.UpdateAttributeGroupHeaders,
    body: AttributeGroupsModel.UpdateAttributeGroupBody,
    response: {
      200: 'UpdateAttributeGroupResponse',
      480: 'ResourceNotFoundException',
      481: 'ValidationException',
      482: 'ConflictException',
      483: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'Updates an existing attribute group with new details. ',
      operationId: 'UpdateAttributeGroup',
    },
  })

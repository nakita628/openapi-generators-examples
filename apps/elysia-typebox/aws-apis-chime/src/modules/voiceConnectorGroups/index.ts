import { Elysia, t } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  BadRequestExceptionSchema,
  ConflictExceptionSchema,
  CreateVoiceConnectorGroupResponseSchema,
  ForbiddenExceptionSchema,
  GetVoiceConnectorGroupResponseSchema,
  Iso8601TimestampSchema,
  ListVoiceConnectorGroupsResponseSchema,
  NonEmptyStringSchema,
  NotFoundExceptionSchema,
  ResourceLimitExceededExceptionSchema,
  ServiceFailureExceptionSchema,
  ServiceUnavailableExceptionSchema,
  StringSchema,
  ThrottledClientExceptionSchema,
  UnauthorizedClientExceptionSchema,
  UpdateVoiceConnectorGroupResponseSchema,
  VoiceConnectorGroupSchema,
  VoiceConnectorGroupListSchema,
  VoiceConnectorGroupNameSchema,
  VoiceConnectorItemSchema,
  VoiceConnectorItemListSchema,
  VoiceConnectorItemPrioritySchema,
} from '../../components/schemas'
import { VoiceConnectorGroupsModel } from './model'

export const voiceConnectorGroups = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    BadRequestException: BadRequestExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    CreateVoiceConnectorGroupResponse: CreateVoiceConnectorGroupResponseSchema,
    ForbiddenException: ForbiddenExceptionSchema,
    GetVoiceConnectorGroupResponse: GetVoiceConnectorGroupResponseSchema,
    Iso8601Timestamp: Iso8601TimestampSchema,
    ListVoiceConnectorGroupsResponse: ListVoiceConnectorGroupsResponseSchema,
    NonEmptyString: NonEmptyStringSchema,
    NotFoundException: NotFoundExceptionSchema,
    ResourceLimitExceededException: ResourceLimitExceededExceptionSchema,
    ServiceFailureException: ServiceFailureExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    String: StringSchema,
    ThrottledClientException: ThrottledClientExceptionSchema,
    UnauthorizedClientException: UnauthorizedClientExceptionSchema,
    UpdateVoiceConnectorGroupResponse: UpdateVoiceConnectorGroupResponseSchema,
    VoiceConnectorGroup: VoiceConnectorGroupSchema,
    VoiceConnectorGroupList: VoiceConnectorGroupListSchema,
    VoiceConnectorGroupName: VoiceConnectorGroupNameSchema,
    VoiceConnectorItem: VoiceConnectorItemSchema,
    VoiceConnectorItemList: VoiceConnectorItemListSchema,
    VoiceConnectorItemPriority: VoiceConnectorItemPrioritySchema,
  })
  .get('/voice-connector-groups', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: VoiceConnectorGroupsModel.ListVoiceConnectorGroupsQuery,
    headers: VoiceConnectorGroupsModel.ListVoiceConnectorGroupsHeaders,
    response: {
      200: 'ListVoiceConnectorGroupsResponse',
      480: 'UnauthorizedClientException',
      481: 'ForbiddenException',
      482: 'BadRequestException',
      483: 'ThrottledClientException',
      484: 'ServiceUnavailableException',
      485: 'ServiceFailureException',
    },
    detail: {
      tags: [],
      description:
        "Lists the Amazon Chime Voice Connector groups for the administrator's AWS account.",
      operationId: 'ListVoiceConnectorGroups',
    },
  })
  .post('/voice-connector-groups', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: VoiceConnectorGroupsModel.CreateVoiceConnectorGroupHeaders,
    body: VoiceConnectorGroupsModel.CreateVoiceConnectorGroupBody,
    response: {
      201: 'CreateVoiceConnectorGroupResponse',
      480: 'BadRequestException',
      481: 'ForbiddenException',
      482: 'AccessDeniedException',
      483: 'UnauthorizedClientException',
      484: 'ThrottledClientException',
      485: 'ResourceLimitExceededException',
      486: 'ServiceUnavailableException',
      487: 'ServiceFailureException',
    },
    detail: {
      tags: [],
      description:
        "<p>Creates an Amazon Chime Voice Connector group under the administrator's AWS account. You can associate Amazon Chime Voice Connectors with the Amazon Chime Voice Connector group by including <code>VoiceConnectorItems</code> in the request.</p> <p>You can include Amazon Chime Voice Connectors from different AWS Regions in your group. This creates a fault tolerant mechanism for fallback in case of availability events.</p>",
      operationId: 'CreateVoiceConnectorGroup',
    },
  })
  .get('/voice-connector-groups/:voiceConnectorGroupId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: VoiceConnectorGroupsModel.GetVoiceConnectorGroupParams,
    headers: VoiceConnectorGroupsModel.GetVoiceConnectorGroupHeaders,
    response: {
      200: 'GetVoiceConnectorGroupResponse',
      480: 'UnauthorizedClientException',
      481: 'NotFoundException',
      482: 'ForbiddenException',
      483: 'BadRequestException',
      484: 'ThrottledClientException',
      485: 'ServiceUnavailableException',
      486: 'ServiceFailureException',
    },
    detail: {
      tags: [],
      description:
        ' Retrieves details for the specified Amazon Chime Voice Connector group, such as timestamps,name, and associated <code>VoiceConnectorItems</code>.',
      operationId: 'GetVoiceConnectorGroup',
    },
  })
  .put('/voice-connector-groups/:voiceConnectorGroupId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: VoiceConnectorGroupsModel.UpdateVoiceConnectorGroupParams,
    headers: VoiceConnectorGroupsModel.UpdateVoiceConnectorGroupHeaders,
    body: VoiceConnectorGroupsModel.UpdateVoiceConnectorGroupBody,
    response: {
      202: 'UpdateVoiceConnectorGroupResponse',
      480: 'UnauthorizedClientException',
      481: 'NotFoundException',
      482: 'ForbiddenException',
      483: 'BadRequestException',
      484: 'ConflictException',
      485: 'ThrottledClientException',
      486: 'ServiceUnavailableException',
      487: 'ServiceFailureException',
    },
    detail: {
      tags: [],
      description:
        'Updates details of the specified Amazon Chime Voice Connector group, such as the name and Amazon Chime Voice Connector priority ranking.',
      operationId: 'UpdateVoiceConnectorGroup',
    },
  })
  .delete('/voice-connector-groups/:voiceConnectorGroupId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: VoiceConnectorGroupsModel.DeleteVoiceConnectorGroupParams,
    headers: VoiceConnectorGroupsModel.DeleteVoiceConnectorGroupHeaders,
    response: {
      204: t.Void(),
      480: 'UnauthorizedClientException',
      481: 'NotFoundException',
      482: 'ForbiddenException',
      483: 'BadRequestException',
      484: 'ConflictException',
      485: 'ThrottledClientException',
      486: 'ServiceUnavailableException',
      487: 'ServiceFailureException',
    },
    detail: {
      tags: [],
      description:
        'Deletes the specified Amazon Chime Voice Connector group. Any <code>VoiceConnectorItems</code> and phone numbers associated with the group must be removed before it can be deleted.',
      operationId: 'DeleteVoiceConnectorGroup',
    },
  })

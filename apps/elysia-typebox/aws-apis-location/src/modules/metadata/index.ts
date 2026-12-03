import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ApiKeySchema,
  ApiKeyActionSchema,
  ApiKeyRestrictionsSchema,
  ApiKeyRestrictionsAllowActionsListSchema,
  ApiKeyRestrictionsAllowReferersListSchema,
  ApiKeyRestrictionsAllowResourcesListSchema,
  ArnSchema,
  ConflictExceptionSchema,
  CreateKeyResponseSchema,
  DeleteKeyResponseSchema,
  DescribeKeyResponseSchema,
  GeoArnSchema,
  InternalServerExceptionSchema,
  ListKeysResponseSchema,
  ListKeysResponseEntrySchema,
  ListKeysResponseEntryListSchema,
  RefererPatternSchema,
  ResourceDescriptionSchema,
  ResourceNameSchema,
  ResourceNotFoundExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  StatusSchema,
  TagMapSchema,
  TagValueSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  TokenSchema,
  UpdateKeyResponseSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { MetadataModel } from './model'

export const metadata = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ApiKey: ApiKeySchema,
    ApiKeyAction: ApiKeyActionSchema,
    ApiKeyRestrictions: ApiKeyRestrictionsSchema,
    ApiKeyRestrictionsAllowActionsList: ApiKeyRestrictionsAllowActionsListSchema,
    ApiKeyRestrictionsAllowReferersList: ApiKeyRestrictionsAllowReferersListSchema,
    ApiKeyRestrictionsAllowResourcesList: ApiKeyRestrictionsAllowResourcesListSchema,
    Arn: ArnSchema,
    ConflictException: ConflictExceptionSchema,
    CreateKeyResponse: CreateKeyResponseSchema,
    DeleteKeyResponse: DeleteKeyResponseSchema,
    DescribeKeyResponse: DescribeKeyResponseSchema,
    GeoArn: GeoArnSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListKeysResponse: ListKeysResponseSchema,
    ListKeysResponseEntry: ListKeysResponseEntrySchema,
    ListKeysResponseEntryList: ListKeysResponseEntryListSchema,
    RefererPattern: RefererPatternSchema,
    ResourceDescription: ResourceDescriptionSchema,
    ResourceName: ResourceNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    Status: StatusSchema,
    TagMap: TagMapSchema,
    TagValue: TagValueSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    Token: TokenSchema,
    UpdateKeyResponse: UpdateKeyResponseSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/metadata/v0/keys', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: MetadataModel.CreateKeyHeaders,
    body: MetadataModel.CreateKeyBody,
    response: {
      200: 'CreateKeyResponse',
      480: 'InternalServerException',
      481: 'ConflictException',
      482: 'AccessDeniedException',
      483: 'ValidationException',
      484: 'ServiceQuotaExceededException',
      485: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates an API key resource in your Amazon Web Services account, which lets you grant <code>geo:GetMap*</code> actions for Amazon Location Map resources to the API key bearer.</p> <important> <p>The API keys feature is in preview. We may add, change, or remove features before announcing general availability. For more information, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/using-apikeys.html">Using API keys</a>.</p> </important>',
      operationId: 'CreateKey',
    },
  })
  .get('/metadata/v0/keys/:KeyName', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: MetadataModel.DescribeKeyParams,
    headers: MetadataModel.DescribeKeyHeaders,
    response: {
      200: 'DescribeKeyResponse',
      480: 'InternalServerException',
      481: 'ResourceNotFoundException',
      482: 'AccessDeniedException',
      483: 'ValidationException',
      484: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        '<p>Retrieves the API key resource details.</p> <important> <p>The API keys feature is in preview. We may add, change, or remove features before announcing general availability. For more information, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/using-apikeys.html">Using API keys</a>.</p> </important>',
      operationId: 'DescribeKey',
    },
  })
  .delete('/metadata/v0/keys/:KeyName', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: MetadataModel.DeleteKeyParams,
    headers: MetadataModel.DeleteKeyHeaders,
    response: {
      200: 'DeleteKeyResponse',
      480: 'InternalServerException',
      481: 'ResourceNotFoundException',
      482: 'AccessDeniedException',
      483: 'ValidationException',
      484: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        'Deletes the specified API key. The API key must have been deactivated more than 90 days previously.',
      operationId: 'DeleteKey',
    },
  })
  .patch('/metadata/v0/keys/:KeyName', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: MetadataModel.UpdateKeyParams,
    headers: MetadataModel.UpdateKeyHeaders,
    body: MetadataModel.UpdateKeyBody,
    response: {
      200: 'UpdateKeyResponse',
      480: 'InternalServerException',
      481: 'ResourceNotFoundException',
      482: 'AccessDeniedException',
      483: 'ValidationException',
      484: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        '<p>Updates the specified properties of a given API key resource.</p> <important> <p>The API keys feature is in preview. We may add, change, or remove features before announcing general availability. For more information, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/using-apikeys.html">Using API keys</a>.</p> </important>',
      operationId: 'UpdateKey',
    },
  })
  .post('/metadata/v0/list-keys', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: MetadataModel.ListKeysQuery,
    headers: MetadataModel.ListKeysHeaders,
    body: MetadataModel.ListKeysBody,
    response: {
      200: 'ListKeysResponse',
      480: 'InternalServerException',
      481: 'AccessDeniedException',
      482: 'ValidationException',
      483: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        '<p>Lists API key resources in your Amazon Web Services account.</p> <important> <p>The API keys feature is in preview. We may add, change, or remove features before announcing general availability. For more information, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/using-apikeys.html">Using API keys</a>.</p> </important>',
      operationId: 'ListKeys',
    },
  })

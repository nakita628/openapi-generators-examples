import { Elysia, t } from 'elysia'
import {
  AlreadyStreamedExceptionSchema,
  ApplicationArnSchema,
  ApplicationArnListSchema,
  AssumeRoleArnSchema,
  BooleanSchema,
  BulkPublishResponseSchema,
  BulkPublishStatusSchema,
  CognitoStreamsSchema,
  ConcurrentModificationExceptionSchema,
  DatasetSchema,
  DatasetListSchema,
  DatasetNameSchema,
  DateSchema,
  DeleteDatasetResponseSchema,
  DescribeDatasetResponseSchema,
  DescribeIdentityPoolUsageResponseSchema,
  DescribeIdentityUsageResponseSchema,
  DeviceIdSchema,
  DuplicateRequestExceptionSchema,
  EventsSchema,
  GetBulkPublishDetailsResponseSchema,
  GetCognitoEventsResponseSchema,
  GetIdentityPoolConfigurationResponseSchema,
  IdentityIdSchema,
  IdentityPoolIdSchema,
  IdentityPoolUsageSchema,
  IdentityPoolUsageListSchema,
  IdentityUsageSchema,
  IntegerSchema,
  InternalErrorExceptionSchema,
  InvalidConfigurationExceptionSchema,
  InvalidLambdaFunctionOutputExceptionSchema,
  InvalidParameterExceptionSchema,
  LambdaFunctionArnSchema,
  LambdaThrottledExceptionSchema,
  LimitExceededExceptionSchema,
  ListDatasetsResponseSchema,
  ListIdentityPoolUsageResponseSchema,
  ListRecordsResponseSchema,
  LongSchema,
  MergedDatasetNameListSchema,
  NotAuthorizedExceptionSchema,
  OperationSchema,
  PushSyncSchema,
  RecordSchema,
  RecordKeySchema,
  RecordListSchema,
  RecordPatchSchema,
  RecordValueSchema,
  RegisterDeviceResponseSchema,
  ResourceConflictExceptionSchema,
  ResourceNotFoundExceptionSchema,
  SetIdentityPoolConfigurationResponseSchema,
  StreamNameSchema,
  StreamingStatusSchema,
  StringSchema,
  SubscribeToDatasetResponseSchema,
  TooManyRequestsExceptionSchema,
  UnsubscribeFromDatasetResponseSchema,
  UpdateRecordsResponseSchema,
} from '../../components/schemas'
import { IdentitypoolsModel } from './model'

export const identitypools = new Elysia()
  .model({
    AlreadyStreamedException: AlreadyStreamedExceptionSchema,
    ApplicationArn: ApplicationArnSchema,
    ApplicationArnList: ApplicationArnListSchema,
    AssumeRoleArn: AssumeRoleArnSchema,
    Boolean: BooleanSchema,
    BulkPublishResponse: BulkPublishResponseSchema,
    BulkPublishStatus: BulkPublishStatusSchema,
    CognitoStreams: CognitoStreamsSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    Dataset: DatasetSchema,
    DatasetList: DatasetListSchema,
    DatasetName: DatasetNameSchema,
    Date: DateSchema,
    DeleteDatasetResponse: DeleteDatasetResponseSchema,
    DescribeDatasetResponse: DescribeDatasetResponseSchema,
    DescribeIdentityPoolUsageResponse: DescribeIdentityPoolUsageResponseSchema,
    DescribeIdentityUsageResponse: DescribeIdentityUsageResponseSchema,
    DeviceId: DeviceIdSchema,
    DuplicateRequestException: DuplicateRequestExceptionSchema,
    Events: EventsSchema,
    GetBulkPublishDetailsResponse: GetBulkPublishDetailsResponseSchema,
    GetCognitoEventsResponse: GetCognitoEventsResponseSchema,
    GetIdentityPoolConfigurationResponse: GetIdentityPoolConfigurationResponseSchema,
    IdentityId: IdentityIdSchema,
    IdentityPoolId: IdentityPoolIdSchema,
    IdentityPoolUsage: IdentityPoolUsageSchema,
    IdentityPoolUsageList: IdentityPoolUsageListSchema,
    IdentityUsage: IdentityUsageSchema,
    Integer: IntegerSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidConfigurationException: InvalidConfigurationExceptionSchema,
    InvalidLambdaFunctionOutputException: InvalidLambdaFunctionOutputExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LambdaFunctionArn: LambdaFunctionArnSchema,
    LambdaThrottledException: LambdaThrottledExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ListDatasetsResponse: ListDatasetsResponseSchema,
    ListIdentityPoolUsageResponse: ListIdentityPoolUsageResponseSchema,
    ListRecordsResponse: ListRecordsResponseSchema,
    Long: LongSchema,
    MergedDatasetNameList: MergedDatasetNameListSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    Operation: OperationSchema,
    PushSync: PushSyncSchema,
    Record: RecordSchema,
    RecordKey: RecordKeySchema,
    RecordList: RecordListSchema,
    RecordPatch: RecordPatchSchema,
    RecordValue: RecordValueSchema,
    RegisterDeviceResponse: RegisterDeviceResponseSchema,
    ResourceConflictException: ResourceConflictExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SetIdentityPoolConfigurationResponse: SetIdentityPoolConfigurationResponseSchema,
    StreamName: StreamNameSchema,
    StreamingStatus: StreamingStatusSchema,
    String: StringSchema,
    SubscribeToDatasetResponse: SubscribeToDatasetResponseSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UnsubscribeFromDatasetResponse: UnsubscribeFromDatasetResponseSchema,
    UpdateRecordsResponse: UpdateRecordsResponseSchema,
  })
  .post('/identitypools/:IdentityPoolId/bulkpublish', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: IdentitypoolsModel.BulkPublishParams,
    headers: IdentitypoolsModel.BulkPublishHeaders,
    response: {
      200: 'BulkPublishResponse',
      480: 'NotAuthorizedException',
      481: 'InvalidParameterException',
      482: 'ResourceNotFoundException',
      483: 'InternalErrorException',
      484: 'DuplicateRequestException',
      485: 'AlreadyStreamedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Initiates a bulk publish of all existing datasets for an Identity Pool to the configured stream. Customers are limited to one successful bulk publish per 24 hours. Bulk publish is an asynchronous request, customers can see the status of the request via the GetBulkPublishDetails operation.</p><p>This API can only be called with developer credentials. You cannot call this API with the temporary user credentials provided by Cognito Identity.</p>',
      operationId: 'BulkPublish',
    },
  })
  .get(
    '/identitypools/:IdentityPoolId/identities/:IdentityId/datasets/:DatasetName',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: IdentitypoolsModel.DescribeDatasetParams,
      headers: IdentitypoolsModel.DescribeDatasetHeaders,
      response: {
        200: 'DescribeDatasetResponse',
        480: 'NotAuthorizedException',
        481: 'InvalidParameterException',
        482: 'ResourceNotFoundException',
        483: 'InternalErrorException',
        484: 'TooManyRequestsException',
      },
      detail: {
        tags: [],
        description:
          '<p>Gets meta data about a dataset by identity and dataset name. With Amazon Cognito Sync, each identity has access only to its own data. Thus, the credentials used to make this API call need to have access to the identity data.</p> <p>This API can be called with temporary user credentials provided by Cognito Identity or with developer credentials. You should use Cognito Identity credentials to make this API call.</p>',
        operationId: 'DescribeDataset',
      },
    },
  )
  .post(
    '/identitypools/:IdentityPoolId/identities/:IdentityId/datasets/:DatasetName',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: IdentitypoolsModel.UpdateRecordsParams,
      headers: IdentitypoolsModel.UpdateRecordsHeaders,
      body: IdentitypoolsModel.UpdateRecordsBody,
      response: {
        200: 'UpdateRecordsResponse',
        480: 'InvalidParameterException',
        481: 'LimitExceededException',
        482: 'NotAuthorizedException',
        483: 'ResourceNotFoundException',
        484: 'ResourceConflictException',
        485: 'InvalidLambdaFunctionOutputException',
        486: 'LambdaThrottledException',
        487: 'TooManyRequestsException',
        488: 'InternalErrorException',
      },
      detail: {
        tags: [],
        description:
          '<p>Posts updates to records and adds and deletes records for a dataset and user.</p> <p>The sync count in the record patch is your last known sync count for that record. The server will reject an UpdateRecords request with a ResourceConflictException if you try to patch a record with a new value but a stale sync count.</p><p>For example, if the sync count on the server is 5 for a key called highScore and you try and submit a new highScore with sync count of 4, the request will be rejected. To obtain the current sync count for a record, call ListRecords. On a successful update of the record, the response returns the new sync count for that record. You should present that sync count the next time you try to update that same record. When the record does not exist, specify the sync count as 0.</p> <p>This API can be called with temporary user credentials provided by Cognito Identity or with developer credentials.</p>',
        operationId: 'UpdateRecords',
      },
    },
  )
  .delete(
    '/identitypools/:IdentityPoolId/identities/:IdentityId/datasets/:DatasetName',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: IdentitypoolsModel.DeleteDatasetParams,
      headers: IdentitypoolsModel.DeleteDatasetHeaders,
      response: {
        200: 'DeleteDatasetResponse',
        480: 'NotAuthorizedException',
        481: 'InvalidParameterException',
        482: 'ResourceNotFoundException',
        483: 'InternalErrorException',
        484: 'TooManyRequestsException',
        485: 'ResourceConflictException',
      },
      detail: {
        tags: [],
        description:
          "<p>Deletes the specific dataset. The dataset will be deleted permanently, and the action can't be undone. Datasets that this dataset was merged with will no longer report the merge. Any subsequent operation on this dataset will result in a ResourceNotFoundException.</p> <p>This API can be called with temporary user credentials provided by Cognito Identity or with developer credentials.</p>",
        operationId: 'DeleteDataset',
      },
    },
  )
  .get('/identitypools/:IdentityPoolId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: IdentitypoolsModel.DescribeIdentityPoolUsageParams,
    headers: IdentitypoolsModel.DescribeIdentityPoolUsageHeaders,
    response: {
      200: 'DescribeIdentityPoolUsageResponse',
      480: 'NotAuthorizedException',
      481: 'InvalidParameterException',
      482: 'ResourceNotFoundException',
      483: 'InternalErrorException',
      484: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description:
        '<p>Gets usage details (for example, data storage) about a particular identity pool.</p> <p>This API can only be called with developer credentials. You cannot call this API with the temporary user credentials provided by Cognito Identity.</p>',
      operationId: 'DescribeIdentityPoolUsage',
    },
  })
  .get('/identitypools/:IdentityPoolId/identities/:IdentityId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: IdentitypoolsModel.DescribeIdentityUsageParams,
    headers: IdentitypoolsModel.DescribeIdentityUsageHeaders,
    response: {
      200: 'DescribeIdentityUsageResponse',
      480: 'NotAuthorizedException',
      481: 'InvalidParameterException',
      482: 'ResourceNotFoundException',
      483: 'InternalErrorException',
      484: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description:
        '<p>Gets usage information for an identity, including number of datasets and data usage.</p> <p>This API can be called with temporary user credentials provided by Cognito Identity or with developer credentials.</p>',
      operationId: 'DescribeIdentityUsage',
    },
  })
  .post('/identitypools/:IdentityPoolId/getBulkPublishDetails', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: IdentitypoolsModel.GetBulkPublishDetailsParams,
    headers: IdentitypoolsModel.GetBulkPublishDetailsHeaders,
    response: {
      200: 'GetBulkPublishDetailsResponse',
      480: 'NotAuthorizedException',
      481: 'InvalidParameterException',
      482: 'ResourceNotFoundException',
      483: 'InternalErrorException',
    },
    detail: {
      tags: [],
      description:
        '<p>Get the status of the last BulkPublish operation for an identity pool.</p><p>This API can only be called with developer credentials. You cannot call this API with the temporary user credentials provided by Cognito Identity.</p>',
      operationId: 'GetBulkPublishDetails',
    },
  })
  .get('/identitypools/:IdentityPoolId/events', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: IdentitypoolsModel.GetCognitoEventsParams,
    headers: IdentitypoolsModel.GetCognitoEventsHeaders,
    response: {
      200: 'GetCognitoEventsResponse',
      480: 'InvalidParameterException',
      481: 'ResourceNotFoundException',
      482: 'NotAuthorizedException',
      483: 'InternalErrorException',
      484: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description:
        '<p>Gets the events and the corresponding Lambda functions associated with an identity pool.</p><p>This API can only be called with developer credentials. You cannot call this API with the temporary user credentials provided by Cognito Identity.</p>',
      operationId: 'GetCognitoEvents',
    },
  })
  .post('/identitypools/:IdentityPoolId/events', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: IdentitypoolsModel.SetCognitoEventsParams,
    headers: IdentitypoolsModel.SetCognitoEventsHeaders,
    body: IdentitypoolsModel.SetCognitoEventsBody,
    response: {
      200: t.Void(),
      480: 'InvalidParameterException',
      481: 'ResourceNotFoundException',
      482: 'NotAuthorizedException',
      483: 'InternalErrorException',
      484: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description:
        '<p>Sets the AWS Lambda function for a given event type for an identity pool. This request only updates the key/value pair specified. Other key/values pairs are not updated. To remove a key value pair, pass a empty value for the particular key.</p><p>This API can only be called with developer credentials. You cannot call this API with the temporary user credentials provided by Cognito Identity.</p>',
      operationId: 'SetCognitoEvents',
    },
  })
  .get('/identitypools/:IdentityPoolId/configuration', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: IdentitypoolsModel.GetIdentityPoolConfigurationParams,
    headers: IdentitypoolsModel.GetIdentityPoolConfigurationHeaders,
    response: {
      200: 'GetIdentityPoolConfigurationResponse',
      480: 'NotAuthorizedException',
      481: 'InvalidParameterException',
      482: 'ResourceNotFoundException',
      483: 'InternalErrorException',
      484: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description:
        '<p>Gets the configuration settings of an identity pool.</p><p>This API can only be called with developer credentials. You cannot call this API with the temporary user credentials provided by Cognito Identity.</p>',
      operationId: 'GetIdentityPoolConfiguration',
    },
  })
  .post('/identitypools/:IdentityPoolId/configuration', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: IdentitypoolsModel.SetIdentityPoolConfigurationParams,
    headers: IdentitypoolsModel.SetIdentityPoolConfigurationHeaders,
    body: IdentitypoolsModel.SetIdentityPoolConfigurationBody,
    response: {
      200: 'SetIdentityPoolConfigurationResponse',
      480: 'NotAuthorizedException',
      481: 'InvalidParameterException',
      482: 'ResourceNotFoundException',
      483: 'InternalErrorException',
      484: 'TooManyRequestsException',
      485: 'ConcurrentModificationException',
    },
    detail: {
      tags: [],
      description:
        '<p>Sets the necessary configuration for push sync.</p><p>This API can only be called with developer credentials. You cannot call this API with the temporary user credentials provided by Cognito Identity.</p>',
      operationId: 'SetIdentityPoolConfiguration',
    },
  })
  .get(
    '/identitypools/:IdentityPoolId/identities/:IdentityId/datasets',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: IdentitypoolsModel.ListDatasetsParams,
      query: IdentitypoolsModel.ListDatasetsQuery,
      headers: IdentitypoolsModel.ListDatasetsHeaders,
      response: {
        200: 'ListDatasetsResponse',
        480: 'NotAuthorizedException',
        481: 'InvalidParameterException',
        482: 'InternalErrorException',
        483: 'TooManyRequestsException',
      },
      detail: {
        tags: [],
        description:
          '<p>Lists datasets for an identity. With Amazon Cognito Sync, each identity has access only to its own data. Thus, the credentials used to make this API call need to have access to the identity data.</p> <p>ListDatasets can be called with temporary user credentials provided by Cognito Identity or with developer credentials. You should use the Cognito Identity credentials to make this API call.</p>',
        operationId: 'ListDatasets',
      },
    },
  )
  .get('/identitypools', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: IdentitypoolsModel.ListIdentityPoolUsageQuery,
    headers: IdentitypoolsModel.ListIdentityPoolUsageHeaders,
    response: {
      200: 'ListIdentityPoolUsageResponse',
      480: 'NotAuthorizedException',
      481: 'InvalidParameterException',
      482: 'InternalErrorException',
      483: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description:
        '<p>Gets a list of identity pools registered with Cognito.</p> <p>ListIdentityPoolUsage can only be called with developer credentials. You cannot make this API call with the temporary user credentials provided by Cognito Identity.</p>',
      operationId: 'ListIdentityPoolUsage',
    },
  })
  .get(
    '/identitypools/:IdentityPoolId/identities/:IdentityId/datasets/:DatasetName/records',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: IdentitypoolsModel.ListRecordsParams,
      query: IdentitypoolsModel.ListRecordsQuery,
      headers: IdentitypoolsModel.ListRecordsHeaders,
      response: {
        200: 'ListRecordsResponse',
        480: 'InvalidParameterException',
        481: 'NotAuthorizedException',
        482: 'TooManyRequestsException',
        483: 'InternalErrorException',
      },
      detail: {
        tags: [],
        description:
          '<p>Gets paginated records, optionally changed after a particular sync count for a dataset and identity. With Amazon Cognito Sync, each identity has access only to its own data. Thus, the credentials used to make this API call need to have access to the identity data.</p> <p>ListRecords can be called with temporary user credentials provided by Cognito Identity or with developer credentials. You should use Cognito Identity credentials to make this API call.</p>',
        operationId: 'ListRecords',
      },
    },
  )
  .post(
    '/identitypools/:IdentityPoolId/identity/:IdentityId/device',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: IdentitypoolsModel.RegisterDeviceParams,
      headers: IdentitypoolsModel.RegisterDeviceHeaders,
      body: IdentitypoolsModel.RegisterDeviceBody,
      response: {
        200: 'RegisterDeviceResponse',
        480: 'NotAuthorizedException',
        481: 'InvalidParameterException',
        482: 'ResourceNotFoundException',
        483: 'InternalErrorException',
        484: 'InvalidConfigurationException',
        485: 'TooManyRequestsException',
      },
      detail: {
        tags: [],
        description:
          '<p>Registers a device to receive push sync notifications.</p><p>This API can only be called with temporary credentials provided by Cognito Identity. You cannot call this API with developer credentials.</p>',
        operationId: 'RegisterDevice',
      },
    },
  )
  .post(
    '/identitypools/:IdentityPoolId/identities/:IdentityId/datasets/:DatasetName/subscriptions/:DeviceId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: IdentitypoolsModel.SubscribeToDatasetParams,
      headers: IdentitypoolsModel.SubscribeToDatasetHeaders,
      response: {
        200: 'SubscribeToDatasetResponse',
        480: 'NotAuthorizedException',
        481: 'InvalidParameterException',
        482: 'ResourceNotFoundException',
        483: 'InternalErrorException',
        484: 'InvalidConfigurationException',
        485: 'TooManyRequestsException',
      },
      detail: {
        tags: [],
        description:
          '<p>Subscribes to receive notifications when a dataset is modified by another device.</p><p>This API can only be called with temporary credentials provided by Cognito Identity. You cannot call this API with developer credentials.</p>',
        operationId: 'SubscribeToDataset',
      },
    },
  )
  .delete(
    '/identitypools/:IdentityPoolId/identities/:IdentityId/datasets/:DatasetName/subscriptions/:DeviceId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: IdentitypoolsModel.UnsubscribeFromDatasetParams,
      headers: IdentitypoolsModel.UnsubscribeFromDatasetHeaders,
      response: {
        200: 'UnsubscribeFromDatasetResponse',
        480: 'NotAuthorizedException',
        481: 'InvalidParameterException',
        482: 'ResourceNotFoundException',
        483: 'InternalErrorException',
        484: 'InvalidConfigurationException',
        485: 'TooManyRequestsException',
      },
      detail: {
        tags: [],
        description:
          '<p>Unsubscribes from receiving notifications when a dataset is modified by another device.</p><p>This API can only be called with temporary credentials provided by Cognito Identity. You cannot call this API with developer credentials.</p>',
        operationId: 'UnsubscribeFromDataset',
      },
    },
  )

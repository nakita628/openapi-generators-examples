import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  BulkPublishResponseSchema,
  NotAuthorizedExceptionSchema,
  InvalidParameterExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InternalErrorExceptionSchema,
  DuplicateRequestExceptionSchema,
  AlreadyStreamedExceptionSchema,
  DeleteDatasetResponseSchema,
  TooManyRequestsExceptionSchema,
  ResourceConflictExceptionSchema,
  DescribeDatasetResponseSchema,
  DescribeIdentityPoolUsageResponseSchema,
  DescribeIdentityUsageResponseSchema,
  GetBulkPublishDetailsResponseSchema,
  GetCognitoEventsResponseSchema,
  GetIdentityPoolConfigurationResponseSchema,
  ListDatasetsResponseSchema,
  ListIdentityPoolUsageResponseSchema,
  ListRecordsResponseSchema,
  RegisterDeviceResponseSchema,
  InvalidConfigurationExceptionSchema,
  LambdaFunctionArnSchema,
  SetIdentityPoolConfigurationResponseSchema,
  ApplicationArnListSchema,
  AssumeRoleArnSchema,
  StreamNameSchema,
  StreamingStatusSchema,
  ConcurrentModificationExceptionSchema,
  SubscribeToDatasetResponseSchema,
  UnsubscribeFromDatasetResponseSchema,
  UpdateRecordsResponseSchema,
  RecordPatchSchema,
  LimitExceededExceptionSchema,
  InvalidLambdaFunctionOutputExceptionSchema,
  LambdaThrottledExceptionSchema,
} from '../components'

export const identitypoolsHandler = new Hono()
  .post(
    '/identitypools/:IdentityPoolId/bulkpublish',
    describeRoute({
      operationId: 'BulkPublish',
      description:
        '<p>Initiates a bulk publish of all existing datasets for an Identity Pool to the configured stream. Customers are limited to one successful bulk publish per 24 hours. Bulk publish is an asynchronous request, customers can see the status of the request via the GetBulkPublishDetails operation.</p><p>This API can only be called with developer credentials. You cannot call this API with the temporary user credentials provided by Cognito Identity.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(BulkPublishResponseSchema) } },
        },
        '480': {
          description: 'NotAuthorizedException',
          content: { 'application/json': { schema: resolver(NotAuthorizedExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'InternalErrorException',
          content: { 'application/json': { schema: resolver(InternalErrorExceptionSchema) } },
        },
        '484': {
          description: 'DuplicateRequestException',
          content: { 'application/json': { schema: resolver(DuplicateRequestExceptionSchema) } },
        },
        '485': {
          description: 'AlreadyStreamedException',
          content: { 'application/json': { schema: resolver(AlreadyStreamedExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        IdentityPoolId: type('string')
          .and(/[\w-]+:[0-9a-f-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 55 || ctx.mustBe('at most 55 characters')),
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/identitypools/:IdentityPoolId/identities/:IdentityId/datasets/:DatasetName',
    describeRoute({
      operationId: 'DescribeDataset',
      description:
        '<p>Gets meta data about a dataset by identity and dataset name. With Amazon Cognito Sync, each identity has access only to its own data. Thus, the credentials used to make this API call need to have access to the identity data.</p> <p>This API can be called with temporary user credentials provided by Cognito Identity or with developer credentials. You should use Cognito Identity credentials to make this API call.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DescribeDatasetResponseSchema) } },
        },
        '480': {
          description: 'NotAuthorizedException',
          content: { 'application/json': { schema: resolver(NotAuthorizedExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'InternalErrorException',
          content: { 'application/json': { schema: resolver(InternalErrorExceptionSchema) } },
        },
        '484': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        IdentityPoolId: type('string')
          .and(/[\w-]+:[0-9a-f-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 55 || ctx.mustBe('at most 55 characters')),
        IdentityId: type('string')
          .and(/[\w-]+:[0-9a-f-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 55 || ctx.mustBe('at most 55 characters')),
        DatasetName: type('string')
          .and(/[a-zA-Z0-9_.:-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/identitypools/:IdentityPoolId/identities/:IdentityId/datasets/:DatasetName',
    describeRoute({
      operationId: 'UpdateRecords',
      description:
        '<p>Posts updates to records and adds and deletes records for a dataset and user.</p> <p>The sync count in the record patch is your last known sync count for that record. The server will reject an UpdateRecords request with a ResourceConflictException if you try to patch a record with a new value but a stale sync count.</p><p>For example, if the sync count on the server is 5 for a key called highScore and you try and submit a new highScore with sync count of 4, the request will be rejected. To obtain the current sync count for a record, call ListRecords. On a successful update of the record, the response returns the new sync count for that record. You should present that sync count the next time you try to update that same record. When the record does not exist, specify the sync count as 0.</p> <p>This API can be called with temporary user credentials provided by Cognito Identity or with developer credentials.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateRecordsResponseSchema) } },
        },
        '480': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '481': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '482': {
          description: 'NotAuthorizedException',
          content: { 'application/json': { schema: resolver(NotAuthorizedExceptionSchema) } },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '484': {
          description: 'ResourceConflictException',
          content: { 'application/json': { schema: resolver(ResourceConflictExceptionSchema) } },
        },
        '485': {
          description: 'InvalidLambdaFunctionOutputException',
          content: {
            'application/json': { schema: resolver(InvalidLambdaFunctionOutputExceptionSchema) },
          },
        },
        '486': {
          description: 'LambdaThrottledException',
          content: { 'application/json': { schema: resolver(LambdaThrottledExceptionSchema) } },
        },
        '487': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '488': {
          description: 'InternalErrorException',
          content: { 'application/json': { schema: resolver(InternalErrorExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        IdentityPoolId: type('string')
          .and(/[\w-]+:[0-9a-f-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 55 || ctx.mustBe('at most 55 characters')),
        IdentityId: type('string')
          .and(/[\w-]+:[0-9a-f-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 55 || ctx.mustBe('at most 55 characters')),
        DatasetName: type('string')
          .and(/[a-zA-Z0-9_.:-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-client-context?': 'string',
      }),
    ),
    validator(
      'json',
      type({
        'DeviceId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The unique ID generated for this device by Cognito.'),
        'RecordPatches?': type(RecordPatchSchema).array().describe('A list of patch operations.'),
        SyncSessionToken: type('string').describe(
          'The SyncSessionToken returned by a previous call to ListRecords for this dataset and identity.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/identitypools/:IdentityPoolId/identities/:IdentityId/datasets/:DatasetName',
    describeRoute({
      operationId: 'DeleteDataset',
      description:
        "<p>Deletes the specific dataset. The dataset will be deleted permanently, and the action can't be undone. Datasets that this dataset was merged with will no longer report the merge. Any subsequent operation on this dataset will result in a ResourceNotFoundException.</p> <p>This API can be called with temporary user credentials provided by Cognito Identity or with developer credentials.</p>",
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeleteDatasetResponseSchema) } },
        },
        '480': {
          description: 'NotAuthorizedException',
          content: { 'application/json': { schema: resolver(NotAuthorizedExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'InternalErrorException',
          content: { 'application/json': { schema: resolver(InternalErrorExceptionSchema) } },
        },
        '484': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '485': {
          description: 'ResourceConflictException',
          content: { 'application/json': { schema: resolver(ResourceConflictExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        IdentityPoolId: type('string')
          .and(/[\w-]+:[0-9a-f-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 55 || ctx.mustBe('at most 55 characters')),
        IdentityId: type('string')
          .and(/[\w-]+:[0-9a-f-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 55 || ctx.mustBe('at most 55 characters')),
        DatasetName: type('string')
          .and(/[a-zA-Z0-9_.:-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/identitypools/:IdentityPoolId',
    describeRoute({
      operationId: 'DescribeIdentityPoolUsage',
      description:
        '<p>Gets usage details (for example, data storage) about a particular identity pool.</p> <p>This API can only be called with developer credentials. You cannot call this API with the temporary user credentials provided by Cognito Identity.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DescribeIdentityPoolUsageResponseSchema) },
          },
        },
        '480': {
          description: 'NotAuthorizedException',
          content: { 'application/json': { schema: resolver(NotAuthorizedExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'InternalErrorException',
          content: { 'application/json': { schema: resolver(InternalErrorExceptionSchema) } },
        },
        '484': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        IdentityPoolId: type('string')
          .and(/[\w-]+:[0-9a-f-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 55 || ctx.mustBe('at most 55 characters')),
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/identitypools/:IdentityPoolId/identities/:IdentityId',
    describeRoute({
      operationId: 'DescribeIdentityUsage',
      description:
        '<p>Gets usage information for an identity, including number of datasets and data usage.</p> <p>This API can be called with temporary user credentials provided by Cognito Identity or with developer credentials.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DescribeIdentityUsageResponseSchema) },
          },
        },
        '480': {
          description: 'NotAuthorizedException',
          content: { 'application/json': { schema: resolver(NotAuthorizedExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'InternalErrorException',
          content: { 'application/json': { schema: resolver(InternalErrorExceptionSchema) } },
        },
        '484': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        IdentityPoolId: type('string')
          .and(/[\w-]+:[0-9a-f-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 55 || ctx.mustBe('at most 55 characters')),
        IdentityId: type('string')
          .and(/[\w-]+:[0-9a-f-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 55 || ctx.mustBe('at most 55 characters')),
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/identitypools/:IdentityPoolId/getBulkPublishDetails',
    describeRoute({
      operationId: 'GetBulkPublishDetails',
      description:
        '<p>Get the status of the last BulkPublish operation for an identity pool.</p><p>This API can only be called with developer credentials. You cannot call this API with the temporary user credentials provided by Cognito Identity.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(GetBulkPublishDetailsResponseSchema) },
          },
        },
        '480': {
          description: 'NotAuthorizedException',
          content: { 'application/json': { schema: resolver(NotAuthorizedExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'InternalErrorException',
          content: { 'application/json': { schema: resolver(InternalErrorExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        IdentityPoolId: type('string')
          .and(/[\w-]+:[0-9a-f-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 55 || ctx.mustBe('at most 55 characters')),
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/identitypools/:IdentityPoolId/events',
    describeRoute({
      operationId: 'GetCognitoEvents',
      description:
        '<p>Gets the events and the corresponding Lambda functions associated with an identity pool.</p><p>This API can only be called with developer credentials. You cannot call this API with the temporary user credentials provided by Cognito Identity.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetCognitoEventsResponseSchema) } },
        },
        '480': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'NotAuthorizedException',
          content: { 'application/json': { schema: resolver(NotAuthorizedExceptionSchema) } },
        },
        '483': {
          description: 'InternalErrorException',
          content: { 'application/json': { schema: resolver(InternalErrorExceptionSchema) } },
        },
        '484': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        IdentityPoolId: type('string')
          .and(/[\w-]+:[0-9a-f-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 55 || ctx.mustBe('at most 55 characters')),
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/identitypools/:IdentityPoolId/events',
    describeRoute({
      operationId: 'SetCognitoEvents',
      description:
        '<p>Sets the AWS Lambda function for a given event type for an identity pool. This request only updates the key/value pair specified. Other key/values pairs are not updated. To remove a key value pair, pass a empty value for the particular key.</p><p>This API can only be called with developer credentials. You cannot call this API with the temporary user credentials provided by Cognito Identity.</p>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'NotAuthorizedException',
          content: { 'application/json': { schema: resolver(NotAuthorizedExceptionSchema) } },
        },
        '483': {
          description: 'InternalErrorException',
          content: { 'application/json': { schema: resolver(InternalErrorExceptionSchema) } },
        },
        '484': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        IdentityPoolId: type('string')
          .and(/[\w-]+:[0-9a-f-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 55 || ctx.mustBe('at most 55 characters')),
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    validator(
      'json',
      type({
        Events: type({ '[string]': LambdaFunctionArnSchema }).describe('The events to configure'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/identitypools/:IdentityPoolId/configuration',
    describeRoute({
      operationId: 'GetIdentityPoolConfiguration',
      description:
        '<p>Gets the configuration settings of an identity pool.</p><p>This API can only be called with developer credentials. You cannot call this API with the temporary user credentials provided by Cognito Identity.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(GetIdentityPoolConfigurationResponseSchema) },
          },
        },
        '480': {
          description: 'NotAuthorizedException',
          content: { 'application/json': { schema: resolver(NotAuthorizedExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'InternalErrorException',
          content: { 'application/json': { schema: resolver(InternalErrorExceptionSchema) } },
        },
        '484': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        IdentityPoolId: type('string')
          .and(/[\w-]+:[0-9a-f-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 55 || ctx.mustBe('at most 55 characters')),
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/identitypools/:IdentityPoolId/configuration',
    describeRoute({
      operationId: 'SetIdentityPoolConfiguration',
      description:
        '<p>Sets the necessary configuration for push sync.</p><p>This API can only be called with developer credentials. You cannot call this API with the temporary user credentials provided by Cognito Identity.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(SetIdentityPoolConfigurationResponseSchema) },
          },
        },
        '480': {
          description: 'NotAuthorizedException',
          content: { 'application/json': { schema: resolver(NotAuthorizedExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'InternalErrorException',
          content: { 'application/json': { schema: resolver(InternalErrorExceptionSchema) } },
        },
        '484': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '485': {
          description: 'ConcurrentModificationException',
          content: {
            'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'param',
      type({
        IdentityPoolId: type('string')
          .and(/[\w-]+:[0-9a-f-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 55 || ctx.mustBe('at most 55 characters')),
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    validator(
      'json',
      type({
        'PushSync?': type({
          'ApplicationArns?': type(ApplicationArnListSchema).and(
            type('unknown').describe(
              'List of SNS platform application ARNs that could be used by clients.',
            ),
          ),
          'RoleArn?': type(AssumeRoleArnSchema).and(
            type('unknown').describe(
              'A role configured to allow Cognito to call SNS on behalf of the developer.',
            ),
          ),
        }).describe('Configuration options to be applied to the identity pool.'),
        'CognitoStreams?': type({
          'StreamName?': type(StreamNameSchema).and(
            type('unknown').describe(
              'The name of the Cognito stream to receive updates. This stream must be in the developers account and in the same region as the identity pool.',
            ),
          ),
          'RoleArn?': type(AssumeRoleArnSchema).and(
            type('unknown').describe(
              'The ARN of the role Amazon Cognito can assume in order to publish to the stream. This role must grant access to Amazon Cognito (cognito-sync) to invoke PutRecord on your Cognito stream.',
            ),
          ),
          'StreamingStatus?': type(StreamingStatusSchema).and(
            type('unknown').describe(
              'Status of the Cognito streams. Valid values are: <p>ENABLED - Streaming of updates to identity pool is enabled.</p> <p>DISABLED - Streaming of updates to identity pool is disabled. Bulk publish will also fail if StreamingStatus is DISABLED.</p>',
            ),
          ),
        }).describe('Configuration options for configure Cognito streams.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/identitypools/:IdentityPoolId/identities/:IdentityId/datasets',
    describeRoute({
      operationId: 'ListDatasets',
      description:
        '<p>Lists datasets for an identity. With Amazon Cognito Sync, each identity has access only to its own data. Thus, the credentials used to make this API call need to have access to the identity data.</p> <p>ListDatasets can be called with temporary user credentials provided by Cognito Identity or with developer credentials. You should use the Cognito Identity credentials to make this API call.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListDatasetsResponseSchema) } },
        },
        '480': {
          description: 'NotAuthorizedException',
          content: { 'application/json': { schema: resolver(NotAuthorizedExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '482': {
          description: 'InternalErrorException',
          content: { 'application/json': { schema: resolver(InternalErrorExceptionSchema) } },
        },
        '483': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        IdentityPoolId: type('string')
          .and(/[\w-]+:[0-9a-f-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 55 || ctx.mustBe('at most 55 characters')),
        IdentityId: type('string')
          .and(/[\w-]+:[0-9a-f-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 55 || ctx.mustBe('at most 55 characters')),
      }),
    ),
    validator(
      'query',
      type({
        'nextToken?': 'string',
        'maxResults?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/identitypools',
    describeRoute({
      operationId: 'ListIdentityPoolUsage',
      description:
        '<p>Gets a list of identity pools registered with Cognito.</p> <p>ListIdentityPoolUsage can only be called with developer credentials. You cannot make this API call with the temporary user credentials provided by Cognito Identity.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(ListIdentityPoolUsageResponseSchema) },
          },
        },
        '480': {
          description: 'NotAuthorizedException',
          content: { 'application/json': { schema: resolver(NotAuthorizedExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '482': {
          description: 'InternalErrorException',
          content: { 'application/json': { schema: resolver(InternalErrorExceptionSchema) } },
        },
        '483': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'nextToken?': 'string',
        'maxResults?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/identitypools/:IdentityPoolId/identities/:IdentityId/datasets/:DatasetName/records',
    describeRoute({
      operationId: 'ListRecords',
      description:
        '<p>Gets paginated records, optionally changed after a particular sync count for a dataset and identity. With Amazon Cognito Sync, each identity has access only to its own data. Thus, the credentials used to make this API call need to have access to the identity data.</p> <p>ListRecords can be called with temporary user credentials provided by Cognito Identity or with developer credentials. You should use Cognito Identity credentials to make this API call.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListRecordsResponseSchema) } },
        },
        '480': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '481': {
          description: 'NotAuthorizedException',
          content: { 'application/json': { schema: resolver(NotAuthorizedExceptionSchema) } },
        },
        '482': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '483': {
          description: 'InternalErrorException',
          content: { 'application/json': { schema: resolver(InternalErrorExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        IdentityPoolId: type('string')
          .and(/[\w-]+:[0-9a-f-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 55 || ctx.mustBe('at most 55 characters')),
        IdentityId: type('string')
          .and(/[\w-]+:[0-9a-f-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 55 || ctx.mustBe('at most 55 characters')),
        DatasetName: type('string')
          .and(/[a-zA-Z0-9_.:-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    validator(
      'query',
      type({
        'lastSyncCount?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'nextToken?': 'string',
        'maxResults?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'syncSessionToken?': 'string',
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/identitypools/:IdentityPoolId/identity/:IdentityId/device',
    describeRoute({
      operationId: 'RegisterDevice',
      description:
        '<p>Registers a device to receive push sync notifications.</p><p>This API can only be called with temporary credentials provided by Cognito Identity. You cannot call this API with developer credentials.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(RegisterDeviceResponseSchema) } },
        },
        '480': {
          description: 'NotAuthorizedException',
          content: { 'application/json': { schema: resolver(NotAuthorizedExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'InternalErrorException',
          content: { 'application/json': { schema: resolver(InternalErrorExceptionSchema) } },
        },
        '484': {
          description: 'InvalidConfigurationException',
          content: {
            'application/json': { schema: resolver(InvalidConfigurationExceptionSchema) },
          },
        },
        '485': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        IdentityPoolId: type('string')
          .and(/[\w-]+:[0-9a-f-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 55 || ctx.mustBe('at most 55 characters')),
        IdentityId: type('string')
          .and(/[\w-]+:[0-9a-f-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 55 || ctx.mustBe('at most 55 characters')),
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    validator(
      'json',
      type({
        Platform: type("'APNS' | 'APNS_SANDBOX' | 'GCM' | 'ADM'").describe(
          'The SNS platform type (e.g. GCM, SDM, APNS, APNS_SANDBOX).',
        ),
        Token: type('string').describe('The push token.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/identitypools/:IdentityPoolId/identities/:IdentityId/datasets/:DatasetName/subscriptions/:DeviceId',
    describeRoute({
      operationId: 'SubscribeToDataset',
      description:
        '<p>Subscribes to receive notifications when a dataset is modified by another device.</p><p>This API can only be called with temporary credentials provided by Cognito Identity. You cannot call this API with developer credentials.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(SubscribeToDatasetResponseSchema) } },
        },
        '480': {
          description: 'NotAuthorizedException',
          content: { 'application/json': { schema: resolver(NotAuthorizedExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'InternalErrorException',
          content: { 'application/json': { schema: resolver(InternalErrorExceptionSchema) } },
        },
        '484': {
          description: 'InvalidConfigurationException',
          content: {
            'application/json': { schema: resolver(InvalidConfigurationExceptionSchema) },
          },
        },
        '485': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        IdentityPoolId: type('string')
          .and(/[\w-]+:[0-9a-f-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 55 || ctx.mustBe('at most 55 characters')),
        IdentityId: type('string')
          .and(/[\w-]+:[0-9a-f-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 55 || ctx.mustBe('at most 55 characters')),
        DatasetName: type('string')
          .and(/[a-zA-Z0-9_.:-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        DeviceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/identitypools/:IdentityPoolId/identities/:IdentityId/datasets/:DatasetName/subscriptions/:DeviceId',
    describeRoute({
      operationId: 'UnsubscribeFromDataset',
      description:
        '<p>Unsubscribes from receiving notifications when a dataset is modified by another device.</p><p>This API can only be called with temporary credentials provided by Cognito Identity. You cannot call this API with developer credentials.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(UnsubscribeFromDatasetResponseSchema) },
          },
        },
        '480': {
          description: 'NotAuthorizedException',
          content: { 'application/json': { schema: resolver(NotAuthorizedExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'InternalErrorException',
          content: { 'application/json': { schema: resolver(InternalErrorExceptionSchema) } },
        },
        '484': {
          description: 'InvalidConfigurationException',
          content: {
            'application/json': { schema: resolver(InvalidConfigurationExceptionSchema) },
          },
        },
        '485': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        IdentityPoolId: type('string')
          .and(/[\w-]+:[0-9a-f-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 55 || ctx.mustBe('at most 55 characters')),
        IdentityId: type('string')
          .and(/[\w-]+:[0-9a-f-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 55 || ctx.mustBe('at most 55 characters')),
        DatasetName: type('string')
          .and(/[a-zA-Z0-9_.:-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        DeviceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

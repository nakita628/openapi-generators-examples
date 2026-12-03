import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ApplicationArnListSchema,
  AssumeRoleArnSchema,
  BulkPublishResponseSchema,
  DeleteDatasetResponseSchema,
  DescribeDatasetResponseSchema,
  DescribeIdentityPoolUsageResponseSchema,
  DescribeIdentityUsageResponseSchema,
  GetBulkPublishDetailsResponseSchema,
  GetCognitoEventsResponseSchema,
  GetIdentityPoolConfigurationResponseSchema,
  LambdaFunctionArnSchema,
  ListDatasetsResponseSchema,
  ListIdentityPoolUsageResponseSchema,
  ListRecordsResponseSchema,
  RecordPatchSchema,
  RegisterDeviceResponseSchema,
  SetIdentityPoolConfigurationResponseSchema,
  StreamNameSchema,
  StreamingStatusSchema,
  SubscribeToDatasetResponseSchema,
  UnsubscribeFromDatasetResponseSchema,
  UpdateRecordsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const identitypoolsRouter = t.router({
  postIdentitypoolsIdentityPoolIdBulkpublish: t.procedure
    .input(
      type({
        IdentityPoolId: type('string')
          .and(/[\w-]+:[0-9a-f-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 55 || ctx.mustBe('at most 55 characters')),
      }),
    )
    .output(BulkPublishResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetName: t.procedure
    .input(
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
    )
    .output(DescribeDatasetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetName: t.procedure
    .input(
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
        'DeviceId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The unique ID generated for this device by Cognito.'),
        'RecordPatches?': type(RecordPatchSchema).array().describe('A list of patch operations.'),
        SyncSessionToken: type('string').describe(
          'The SyncSessionToken returned by a previous call to ListRecords for this dataset and identity.',
        ),
      }),
    )
    .output(UpdateRecordsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetName: t.procedure
    .input(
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
    )
    .output(DeleteDatasetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentitypoolsIdentityPoolId: t.procedure
    .input(
      type({
        IdentityPoolId: type('string')
          .and(/[\w-]+:[0-9a-f-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 55 || ctx.mustBe('at most 55 characters')),
      }),
    )
    .output(DescribeIdentityPoolUsageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentitypoolsIdentityPoolIdIdentitiesIdentityId: t.procedure
    .input(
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
    )
    .output(DescribeIdentityUsageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentitypoolsIdentityPoolIdGetBulkPublishDetails: t.procedure
    .input(
      type({
        IdentityPoolId: type('string')
          .and(/[\w-]+:[0-9a-f-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 55 || ctx.mustBe('at most 55 characters')),
      }),
    )
    .output(GetBulkPublishDetailsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentitypoolsIdentityPoolIdEvents: t.procedure
    .input(
      type({
        IdentityPoolId: type('string')
          .and(/[\w-]+:[0-9a-f-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 55 || ctx.mustBe('at most 55 characters')),
      }),
    )
    .output(GetCognitoEventsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentitypoolsIdentityPoolIdEvents: t.procedure
    .input(
      type({
        IdentityPoolId: type('string')
          .and(/[\w-]+:[0-9a-f-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 55 || ctx.mustBe('at most 55 characters')),
        Events: type({ '[string]': LambdaFunctionArnSchema }).describe('The events to configure'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentitypoolsIdentityPoolIdConfiguration: t.procedure
    .input(
      type({
        IdentityPoolId: type('string')
          .and(/[\w-]+:[0-9a-f-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 55 || ctx.mustBe('at most 55 characters')),
      }),
    )
    .output(GetIdentityPoolConfigurationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentitypoolsIdentityPoolIdConfiguration: t.procedure
    .input(
      type({
        IdentityPoolId: type('string')
          .and(/[\w-]+:[0-9a-f-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 55 || ctx.mustBe('at most 55 characters')),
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
    )
    .output(SetIdentityPoolConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasets: t.procedure
    .input(
      type({
        IdentityPoolId: type('string')
          .and(/[\w-]+:[0-9a-f-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 55 || ctx.mustBe('at most 55 characters')),
        IdentityId: type('string')
          .and(/[\w-]+:[0-9a-f-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 55 || ctx.mustBe('at most 55 characters')),
        'nextToken?': 'string',
        'maxResults?': 'number.integer',
      }),
    )
    .output(ListDatasetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentitypools: t.procedure
    .input(type({ 'nextToken?': 'string', 'maxResults?': 'number.integer' }))
    .output(ListIdentityPoolUsageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameRecords: t.procedure
    .input(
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
        'lastSyncCount?': 'number.integer',
        'nextToken?': 'string',
        'maxResults?': 'number.integer',
        'syncSessionToken?': 'string',
      }),
    )
    .output(ListRecordsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentitypoolsIdentityPoolIdIdentityIdentityIdDevice: t.procedure
    .input(
      type({
        IdentityPoolId: type('string')
          .and(/[\w-]+:[0-9a-f-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 55 || ctx.mustBe('at most 55 characters')),
        IdentityId: type('string')
          .and(/[\w-]+:[0-9a-f-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 55 || ctx.mustBe('at most 55 characters')),
        Platform: type("'APNS' | 'APNS_SANDBOX' | 'GCM' | 'ADM'").describe(
          'The SNS platform type (e.g. GCM, SDM, APNS, APNS_SANDBOX).',
        ),
        Token: type('string').describe('The push token.'),
      }),
    )
    .output(RegisterDeviceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameSubscriptionsDeviceId:
    t.procedure
      .input(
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
      )
      .output(SubscribeToDatasetResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameSubscriptionsDeviceId:
    t.procedure
      .input(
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
      )
      .output(UnsubscribeFromDatasetResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
})

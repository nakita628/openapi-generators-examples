import { t, type UnwrapSchema } from 'elysia'
import {
  ApplicationArnListSchema,
  AssumeRoleArnSchema,
  LambdaFunctionArnSchema,
  RecordPatchSchema,
  StreamNameSchema,
  StreamingStatusSchema,
} from '../../components/schemas'

export const IdentitypoolsModel = {
  BulkPublishParams: t.Object({
    IdentityPoolId: t.String({ pattern: '[\\w-]+:[0-9a-f-]+', minLength: 1, maxLength: 55 }),
  }),
  BulkPublishHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeDatasetParams: t.Object({
    IdentityPoolId: t.String({ pattern: '[\\w-]+:[0-9a-f-]+', minLength: 1, maxLength: 55 }),
    IdentityId: t.String({ pattern: '[\\w-]+:[0-9a-f-]+', minLength: 1, maxLength: 55 }),
    DatasetName: t.String({ pattern: '[a-zA-Z0-9_.:-]+', minLength: 1, maxLength: 128 }),
  }),
  DescribeDatasetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateRecordsParams: t.Object({
    IdentityPoolId: t.String({ pattern: '[\\w-]+:[0-9a-f-]+', minLength: 1, maxLength: 55 }),
    IdentityId: t.String({ pattern: '[\\w-]+:[0-9a-f-]+', minLength: 1, maxLength: 55 }),
    DatasetName: t.String({ pattern: '[a-zA-Z0-9_.:-]+', minLength: 1, maxLength: 128 }),
  }),
  UpdateRecordsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-client-context': t.Optional(t.String()),
  }),
  UpdateRecordsBody: t.Object({
    DeviceId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 256,
        description: 'The unique ID generated for this device by Cognito.',
      }),
    ),
    RecordPatches: t.Optional(
      t.Array(RecordPatchSchema, { description: 'A list of patch operations.' }),
    ),
    SyncSessionToken: t.String({
      description:
        'The SyncSessionToken returned by a previous call to ListRecords for this dataset and identity.',
    }),
  }),
  DeleteDatasetParams: t.Object({
    IdentityPoolId: t.String({ pattern: '[\\w-]+:[0-9a-f-]+', minLength: 1, maxLength: 55 }),
    IdentityId: t.String({ pattern: '[\\w-]+:[0-9a-f-]+', minLength: 1, maxLength: 55 }),
    DatasetName: t.String({ pattern: '[a-zA-Z0-9_.:-]+', minLength: 1, maxLength: 128 }),
  }),
  DeleteDatasetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeIdentityPoolUsageParams: t.Object({
    IdentityPoolId: t.String({ pattern: '[\\w-]+:[0-9a-f-]+', minLength: 1, maxLength: 55 }),
  }),
  DescribeIdentityPoolUsageHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeIdentityUsageParams: t.Object({
    IdentityPoolId: t.String({ pattern: '[\\w-]+:[0-9a-f-]+', minLength: 1, maxLength: 55 }),
    IdentityId: t.String({ pattern: '[\\w-]+:[0-9a-f-]+', minLength: 1, maxLength: 55 }),
  }),
  DescribeIdentityUsageHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetBulkPublishDetailsParams: t.Object({
    IdentityPoolId: t.String({ pattern: '[\\w-]+:[0-9a-f-]+', minLength: 1, maxLength: 55 }),
  }),
  GetBulkPublishDetailsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetCognitoEventsParams: t.Object({
    IdentityPoolId: t.String({ pattern: '[\\w-]+:[0-9a-f-]+', minLength: 1, maxLength: 55 }),
  }),
  GetCognitoEventsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  SetCognitoEventsParams: t.Object({
    IdentityPoolId: t.String({ pattern: '[\\w-]+:[0-9a-f-]+', minLength: 1, maxLength: 55 }),
  }),
  SetCognitoEventsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  SetCognitoEventsBody: t.Object({
    Events: t.Record(t.String(), LambdaFunctionArnSchema, {
      maxProperties: 1,
      description: 'The events to configure',
    }),
  }),
  GetIdentityPoolConfigurationParams: t.Object({
    IdentityPoolId: t.String({ pattern: '[\\w-]+:[0-9a-f-]+', minLength: 1, maxLength: 55 }),
  }),
  GetIdentityPoolConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  SetIdentityPoolConfigurationParams: t.Object({
    IdentityPoolId: t.String({ pattern: '[\\w-]+:[0-9a-f-]+', minLength: 1, maxLength: 55 }),
  }),
  SetIdentityPoolConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  SetIdentityPoolConfigurationBody: t.Object({
    PushSync: t.Optional(
      t.Object(
        {
          ApplicationArns: t.Optional(t.Intersect([ApplicationArnListSchema, t.Unknown()])),
          RoleArn: t.Optional(t.Intersect([AssumeRoleArnSchema, t.Unknown()])),
        },
        { description: 'Configuration options to be applied to the identity pool.' },
      ),
    ),
    CognitoStreams: t.Optional(
      t.Object(
        {
          StreamName: t.Optional(t.Intersect([StreamNameSchema, t.Unknown()])),
          RoleArn: t.Optional(t.Intersect([AssumeRoleArnSchema, t.Unknown()])),
          StreamingStatus: t.Optional(t.Intersect([StreamingStatusSchema, t.Unknown()])),
        },
        { description: 'Configuration options for configure Cognito streams.' },
      ),
    ),
  }),
  ListDatasetsParams: t.Object({
    IdentityPoolId: t.String({ pattern: '[\\w-]+:[0-9a-f-]+', minLength: 1, maxLength: 55 }),
    IdentityId: t.String({ pattern: '[\\w-]+:[0-9a-f-]+', minLength: 1, maxLength: 55 }),
  }),
  ListDatasetsQuery: t.Object({
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  ListDatasetsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListIdentityPoolUsageQuery: t.Object({
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  ListIdentityPoolUsageHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListRecordsParams: t.Object({
    IdentityPoolId: t.String({ pattern: '[\\w-]+:[0-9a-f-]+', minLength: 1, maxLength: 55 }),
    IdentityId: t.String({ pattern: '[\\w-]+:[0-9a-f-]+', minLength: 1, maxLength: 55 }),
    DatasetName: t.String({ pattern: '[a-zA-Z0-9_.:-]+', minLength: 1, maxLength: 128 }),
  }),
  ListRecordsQuery: t.Object({
    lastSyncCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    syncSessionToken: t.Optional(t.String()),
  }),
  ListRecordsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  RegisterDeviceParams: t.Object({
    IdentityPoolId: t.String({ pattern: '[\\w-]+:[0-9a-f-]+', minLength: 1, maxLength: 55 }),
    IdentityId: t.String({ pattern: '[\\w-]+:[0-9a-f-]+', minLength: 1, maxLength: 55 }),
  }),
  RegisterDeviceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  RegisterDeviceBody: t.Object({
    Platform: t.UnionEnum(['APNS', 'APNS_SANDBOX', 'GCM', 'ADM'], {
      description: 'The SNS platform type (e.g. GCM, SDM, APNS, APNS_SANDBOX).',
      default: undefined,
    }),
    Token: t.String({ description: 'The push token.' }),
  }),
  SubscribeToDatasetParams: t.Object({
    IdentityPoolId: t.String({ pattern: '[\\w-]+:[0-9a-f-]+', minLength: 1, maxLength: 55 }),
    IdentityId: t.String({ pattern: '[\\w-]+:[0-9a-f-]+', minLength: 1, maxLength: 55 }),
    DatasetName: t.String({ pattern: '[a-zA-Z0-9_.:-]+', minLength: 1, maxLength: 128 }),
    DeviceId: t.String({ minLength: 1, maxLength: 256 }),
  }),
  SubscribeToDatasetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UnsubscribeFromDatasetParams: t.Object({
    IdentityPoolId: t.String({ pattern: '[\\w-]+:[0-9a-f-]+', minLength: 1, maxLength: 55 }),
    IdentityId: t.String({ pattern: '[\\w-]+:[0-9a-f-]+', minLength: 1, maxLength: 55 }),
    DatasetName: t.String({ pattern: '[a-zA-Z0-9_.:-]+', minLength: 1, maxLength: 128 }),
    DeviceId: t.String({ minLength: 1, maxLength: 256 }),
  }),
  UnsubscribeFromDatasetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type IdentitypoolsModel = {
  [k in keyof typeof IdentitypoolsModel]: UnwrapSchema<(typeof IdentitypoolsModel)[k]>
}

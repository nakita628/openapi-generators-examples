import { t, type UnwrapSchema } from 'elysia'
import {
  AuthResourcesSchema,
  BackendAPIAuthTypeSchema,
  BackendAPIConflictResolutionSchema,
  BackendStoragePermissionsSchema,
  CreateBackendAuthIdentityPoolConfigSchema,
  CreateBackendAuthUserPoolConfigSchema,
  ListOfBackendAPIAuthTypeSchema,
  ServiceSchema,
  ServiceNameSchema,
  UpdateBackendAuthIdentityPoolConfigSchema,
  UpdateBackendAuthUserPoolConfigSchema,
  StringSchema,
} from '../../components/schemas'

export const BackendModel = {
  CloneBackendParams: t.Object({ appId: t.String(), backendEnvironmentName: t.String() }),
  CloneBackendHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CloneBackendBody: t.Object({
    targetEnvironmentName: t.String({
      description: 'The name of the destination backend environment to be created.',
    }),
  }),
  CreateBackendHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateBackendBody: t.Object({
    appId: t.String({ description: 'The app ID.' }),
    appName: t.String({ description: 'The name of the app.' }),
    backendEnvironmentName: t.String({ description: 'The name of the backend environment.' }),
    resourceConfig: t.Optional(
      t.Object(
        {},
        {
          description:
            'Defines the resource configuration for the data model in your Amplify project.',
        },
      ),
    ),
    resourceName: t.Optional(t.String({ description: 'The name of the resource.' })),
  }),
  CreateBackendAPIParams: t.Object({ appId: t.String() }),
  CreateBackendAPIHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateBackendAPIBody: t.Object({
    backendEnvironmentName: t.String({ description: 'The name of the backend environment.' }),
    resourceConfig: t.Object(
      {
        AdditionalAuthTypes: t.Optional(t.Intersect([ListOfBackendAPIAuthTypeSchema, t.Unknown()])),
        ApiName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        ConflictResolution: t.Optional(
          t.Intersect([BackendAPIConflictResolutionSchema, t.Unknown()]),
        ),
        DefaultAuthType: t.Optional(t.Intersect([BackendAPIAuthTypeSchema, t.Unknown()])),
        Service: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        TransformSchema: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
      },
      {
        description:
          'The resource config for the data model, configured as a part of the Amplify project.',
      },
    ),
    resourceName: t.String({ description: 'The name of this resource.' }),
  }),
  CreateBackendAuthParams: t.Object({ appId: t.String() }),
  CreateBackendAuthHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateBackendAuthBody: t.Object({
    backendEnvironmentName: t.String({ description: 'The name of the backend environment.' }),
    resourceConfig: t.Object(
      {
        AuthResources: t.Optional(t.Intersect([AuthResourcesSchema, t.Unknown()])),
        IdentityPoolConfigs: t.Optional(
          t.Intersect([CreateBackendAuthIdentityPoolConfigSchema, t.Unknown()]),
        ),
        Service: t.Optional(t.Intersect([ServiceSchema, t.Unknown()])),
        UserPoolConfigs: t.Optional(
          t.Intersect([CreateBackendAuthUserPoolConfigSchema, t.Unknown()]),
        ),
      },
      {
        description:
          'Defines the resource configuration when creating an auth resource in your Amplify project.',
      },
    ),
    resourceName: t.String({ description: 'The name of this resource.' }),
  }),
  CreateBackendConfigParams: t.Object({ appId: t.String() }),
  CreateBackendConfigHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateBackendConfigBody: t.Object({
    backendManagerAppId: t.Optional(
      t.String({ description: 'The app ID for the backend manager.' }),
    ),
  }),
  CreateBackendStorageParams: t.Object({ appId: t.String() }),
  CreateBackendStorageHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateBackendStorageBody: t.Object({
    backendEnvironmentName: t.String({ description: 'The name of the backend environment.' }),
    resourceConfig: t.Object(
      {
        BucketName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        Permissions: t.Optional(t.Intersect([BackendStoragePermissionsSchema, t.Unknown()])),
        ServiceName: t.Optional(t.Intersect([ServiceNameSchema, t.Unknown()])),
      },
      { description: 'The resource configuration for creating backend storage.' },
    ),
    resourceName: t.String({ description: 'The name of the storage resource.' }),
  }),
  CreateTokenParams: t.Object({ appId: t.String() }),
  CreateTokenHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteBackendParams: t.Object({ appId: t.String(), backendEnvironmentName: t.String() }),
  DeleteBackendHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteBackendAPIParams: t.Object({ appId: t.String(), backendEnvironmentName: t.String() }),
  DeleteBackendAPIHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteBackendAPIBody: t.Object({
    resourceConfig: t.Optional(
      t.Object(
        {
          AdditionalAuthTypes: t.Optional(
            t.Intersect([ListOfBackendAPIAuthTypeSchema, t.Unknown()]),
          ),
          ApiName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          ConflictResolution: t.Optional(
            t.Intersect([BackendAPIConflictResolutionSchema, t.Unknown()]),
          ),
          DefaultAuthType: t.Optional(t.Intersect([BackendAPIAuthTypeSchema, t.Unknown()])),
          Service: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          TransformSchema: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        },
        {
          description:
            'The resource config for the data model, configured as a part of the Amplify project.',
        },
      ),
    ),
    resourceName: t.String({ description: 'The name of this resource.' }),
  }),
  DeleteBackendAuthParams: t.Object({ appId: t.String(), backendEnvironmentName: t.String() }),
  DeleteBackendAuthHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteBackendAuthBody: t.Object({
    resourceName: t.String({ description: 'The name of this resource.' }),
  }),
  DeleteBackendStorageParams: t.Object({ appId: t.String(), backendEnvironmentName: t.String() }),
  DeleteBackendStorageHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteBackendStorageBody: t.Object({
    resourceName: t.String({ description: 'The name of the storage resource.' }),
    serviceName: t.Literal('S3', { description: 'The name of the storage service.' }),
  }),
  DeleteTokenParams: t.Object({ appId: t.String(), sessionId: t.String() }),
  DeleteTokenHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GenerateBackendAPIModelsParams: t.Object({
    appId: t.String(),
    backendEnvironmentName: t.String(),
  }),
  GenerateBackendAPIModelsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GenerateBackendAPIModelsBody: t.Object({
    resourceName: t.String({ description: 'The name of this resource.' }),
  }),
  GetBackendParams: t.Object({ appId: t.String() }),
  GetBackendHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetBackendBody: t.Object({
    backendEnvironmentName: t.Optional(
      t.String({ description: 'The name of the backend environment.' }),
    ),
  }),
  GetBackendAPIParams: t.Object({ appId: t.String(), backendEnvironmentName: t.String() }),
  GetBackendAPIHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetBackendAPIBody: t.Object({
    resourceConfig: t.Optional(
      t.Object(
        {
          AdditionalAuthTypes: t.Optional(
            t.Intersect([ListOfBackendAPIAuthTypeSchema, t.Unknown()]),
          ),
          ApiName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          ConflictResolution: t.Optional(
            t.Intersect([BackendAPIConflictResolutionSchema, t.Unknown()]),
          ),
          DefaultAuthType: t.Optional(t.Intersect([BackendAPIAuthTypeSchema, t.Unknown()])),
          Service: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          TransformSchema: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        },
        {
          description:
            'The resource config for the data model, configured as a part of the Amplify project.',
        },
      ),
    ),
    resourceName: t.String({ description: 'The name of this resource.' }),
  }),
  GetBackendAPIModelsParams: t.Object({ appId: t.String(), backendEnvironmentName: t.String() }),
  GetBackendAPIModelsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetBackendAPIModelsBody: t.Object({
    resourceName: t.String({ description: 'The name of this resource.' }),
  }),
  GetBackendAuthParams: t.Object({ appId: t.String(), backendEnvironmentName: t.String() }),
  GetBackendAuthHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetBackendAuthBody: t.Object({
    resourceName: t.String({ description: 'The name of this resource.' }),
  }),
  GetBackendJobParams: t.Object({
    appId: t.String(),
    backendEnvironmentName: t.String(),
    jobId: t.String(),
  }),
  GetBackendJobHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateBackendJobParams: t.Object({
    appId: t.String(),
    backendEnvironmentName: t.String(),
    jobId: t.String(),
  }),
  UpdateBackendJobHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateBackendJobBody: t.Object({
    operation: t.Optional(
      t.String({
        description:
          'Filters the list of response objects to include only those with the specified operation name.',
      }),
    ),
    status: t.Optional(
      t.String({
        description:
          'Filters the list of response objects to include only those with the specified status.',
      }),
    ),
  }),
  GetBackendStorageParams: t.Object({ appId: t.String(), backendEnvironmentName: t.String() }),
  GetBackendStorageHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetBackendStorageBody: t.Object({
    resourceName: t.String({ description: 'The name of the storage resource.' }),
  }),
  GetTokenParams: t.Object({ appId: t.String(), sessionId: t.String() }),
  GetTokenHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ImportBackendAuthParams: t.Object({ appId: t.String(), backendEnvironmentName: t.String() }),
  ImportBackendAuthHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ImportBackendAuthBody: t.Object({
    identityPoolId: t.Optional(
      t.String({ description: 'The ID of the Amazon Cognito identity pool.' }),
    ),
    nativeClientId: t.String({ description: 'The ID of the Amazon Cognito native client.' }),
    userPoolId: t.String({ description: 'The ID of the Amazon Cognito user pool.' }),
    webClientId: t.String({ description: 'The ID of the Amazon Cognito web client.' }),
  }),
  ImportBackendStorageParams: t.Object({ appId: t.String(), backendEnvironmentName: t.String() }),
  ImportBackendStorageHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ImportBackendStorageBody: t.Object({
    bucketName: t.Optional(t.String({ description: 'The name of the S3 bucket.' })),
    serviceName: t.Literal('S3', { description: 'The name of the storage service.' }),
  }),
  ListBackendJobsParams: t.Object({ appId: t.String(), backendEnvironmentName: t.String() }),
  ListBackendJobsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListBackendJobsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListBackendJobsBody: t.Object({
    jobId: t.Optional(t.String({ description: 'The ID for the job.' })),
    maxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 25,
        description: 'The maximum number of results that you want in the response.',
      }),
    ),
    nextToken: t.Optional(t.String({ description: 'The token for the next set of results.' })),
    operation: t.Optional(
      t.String({
        description:
          'Filters the list of response objects to include only those with the specified operation name.',
      }),
    ),
    status: t.Optional(
      t.String({
        description:
          'Filters the list of response objects to include only those with the specified status.',
      }),
    ),
  }),
  RemoveAllBackendsParams: t.Object({ appId: t.String() }),
  RemoveAllBackendsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  RemoveAllBackendsBody: t.Object({
    cleanAmplifyApp: t.Optional(
      t.Boolean({ description: 'Cleans up the Amplify Console app if this value is set to true.' }),
    ),
  }),
  RemoveBackendConfigParams: t.Object({ appId: t.String() }),
  RemoveBackendConfigHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateBackendAPIParams: t.Object({ appId: t.String(), backendEnvironmentName: t.String() }),
  UpdateBackendAPIHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateBackendAPIBody: t.Object({
    resourceConfig: t.Optional(
      t.Object(
        {
          AdditionalAuthTypes: t.Optional(
            t.Intersect([ListOfBackendAPIAuthTypeSchema, t.Unknown()]),
          ),
          ApiName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          ConflictResolution: t.Optional(
            t.Intersect([BackendAPIConflictResolutionSchema, t.Unknown()]),
          ),
          DefaultAuthType: t.Optional(t.Intersect([BackendAPIAuthTypeSchema, t.Unknown()])),
          Service: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          TransformSchema: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        },
        {
          description:
            'The resource config for the data model, configured as a part of the Amplify project.',
        },
      ),
    ),
    resourceName: t.String({ description: 'The name of this resource.' }),
  }),
  UpdateBackendAuthParams: t.Object({ appId: t.String(), backendEnvironmentName: t.String() }),
  UpdateBackendAuthHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateBackendAuthBody: t.Object({
    resourceConfig: t.Object(
      {
        AuthResources: t.Optional(t.Intersect([AuthResourcesSchema, t.Unknown()])),
        IdentityPoolConfigs: t.Optional(
          t.Intersect([UpdateBackendAuthIdentityPoolConfigSchema, t.Unknown()]),
        ),
        Service: t.Optional(t.Intersect([ServiceSchema, t.Unknown()])),
        UserPoolConfigs: t.Optional(
          t.Intersect([UpdateBackendAuthUserPoolConfigSchema, t.Unknown()]),
        ),
      },
      {
        description:
          'Defines the resource configuration when updating an authentication resource in your Amplify project.',
      },
    ),
    resourceName: t.String({ description: 'The name of this resource.' }),
  }),
  UpdateBackendConfigParams: t.Object({ appId: t.String() }),
  UpdateBackendConfigHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateBackendConfigBody: t.Object({
    loginAuthConfig: t.Optional(
      t.Object(
        {
          AwsCognitoIdentityPoolId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          AwsCognitoRegion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          AwsUserPoolsId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          AwsUserPoolsWebClientId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        },
        { description: 'The request object for this operation.' },
      ),
    ),
  }),
  UpdateBackendStorageParams: t.Object({ appId: t.String(), backendEnvironmentName: t.String() }),
  UpdateBackendStorageHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateBackendStorageBody: t.Object({
    resourceConfig: t.Object(
      {
        Permissions: t.Optional(t.Intersect([BackendStoragePermissionsSchema, t.Unknown()])),
        ServiceName: t.Optional(t.Intersect([ServiceNameSchema, t.Unknown()])),
      },
      { description: 'The resource configuration for updating backend storage.' },
    ),
    resourceName: t.String({ description: 'The name of the storage resource.' }),
  }),
} as const

export type BackendModel = {
  [k in keyof typeof BackendModel]: UnwrapSchema<(typeof BackendModel)[k]>
}

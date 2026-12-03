import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AuthResourcesSchema,
  BackendAPIAuthTypeSchema,
  BackendAPIConflictResolutionSchema,
  BackendStoragePermissionsSchema,
  CloneBackendResponseSchema,
  CreateBackendAPIResponseSchema,
  CreateBackendAuthIdentityPoolConfigSchema,
  CreateBackendAuthResponseSchema,
  CreateBackendAuthUserPoolConfigSchema,
  CreateBackendConfigResponseSchema,
  CreateBackendResponseSchema,
  CreateBackendStorageResponseSchema,
  CreateTokenResponseSchema,
  DeleteBackendAPIResponseSchema,
  DeleteBackendAuthResponseSchema,
  DeleteBackendResponseSchema,
  DeleteBackendStorageResponseSchema,
  DeleteTokenResponseSchema,
  GenerateBackendAPIModelsResponseSchema,
  GetBackendAPIModelsResponseSchema,
  GetBackendAPIResponseSchema,
  GetBackendAuthResponseSchema,
  GetBackendJobResponseSchema,
  GetBackendResponseSchema,
  GetBackendStorageResponseSchema,
  GetTokenResponseSchema,
  ImportBackendAuthResponseSchema,
  ImportBackendStorageResponseSchema,
  ListBackendJobsResponseSchema,
  ListOfBackendAPIAuthTypeSchema,
  RemoveAllBackendsResponseSchema,
  RemoveBackendConfigResponseSchema,
  ServiceNameSchema,
  ServiceSchema,
  StringSchema,
  UpdateBackendAPIResponseSchema,
  UpdateBackendAuthIdentityPoolConfigSchema,
  UpdateBackendAuthResponseSchema,
  UpdateBackendAuthUserPoolConfigSchema,
  UpdateBackendConfigResponseSchema,
  UpdateBackendJobResponseSchema,
  UpdateBackendStorageResponseSchema,
} from '../components'

const t = initTRPC.create()

export const backendRouter = t.router({
  postBackendAppIdEnvironmentsBackendEnvironmentNameClone: t.procedure
    .input(
      type({
        appId: 'string',
        backendEnvironmentName: 'string',
        targetEnvironmentName: type('string').describe(
          'The name of the destination backend environment to be created.',
        ),
      }),
    )
    .output(CloneBackendResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackend: t.procedure
    .input(
      type({
        appId: type('string').describe('The app ID.'),
        appName: type('string').describe('The name of the app.'),
        backendEnvironmentName: type('string').describe('The name of the backend environment.'),
        'resourceConfig?': type({}).describe(
          'Defines the resource configuration for the data model in your Amplify project.',
        ),
        'resourceName?': type('string').describe('The name of the resource.'),
      }),
    )
    .output(CreateBackendResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackendAppIdApi: t.procedure
    .input(
      type({
        appId: 'string',
        backendEnvironmentName: type('string').describe('The name of the backend environment.'),
        resourceConfig: type({
          'AdditionalAuthTypes?': type(ListOfBackendAPIAuthTypeSchema).and(
            type('unknown').describe(
              'Additional authentication methods used to interact with your data models.',
            ),
          ),
          'ApiName?': type(StringSchema).and(
            type('unknown').describe(
              'The API name used to interact with the data model, configured as a part of your Amplify project.',
            ),
          ),
          'ConflictResolution?': type(BackendAPIConflictResolutionSchema).and(
            type('unknown').describe(
              'The conflict resolution strategy for your data stored in the data models.',
            ),
          ),
          'DefaultAuthType?': type(BackendAPIAuthTypeSchema).and(
            type('unknown').describe(
              'The default authentication type for interacting with the configured data models in your Amplify project.',
            ),
          ),
          'Service?': type(StringSchema).and(
            type('unknown').describe(
              'The service used to provision and interact with the data model.',
            ),
          ),
          'TransformSchema?': type(StringSchema).and(
            type('unknown').describe(
              'The definition of the data model in the annotated transform of the GraphQL schema.',
            ),
          ),
        }).describe(
          'The resource config for the data model, configured as a part of the Amplify project.',
        ),
        resourceName: type('string').describe('The name of this resource.'),
      }),
    )
    .output(CreateBackendAPIResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackendAppIdAuth: t.procedure
    .input(
      type({
        appId: 'string',
        backendEnvironmentName: type('string').describe('The name of the backend environment.'),
        resourceConfig: type({
          'AuthResources?': type(AuthResourcesSchema).and(
            type('unknown').describe(
              'Defines whether you want to configure only authentication or both authentication and authorization settings.',
            ),
          ),
          'IdentityPoolConfigs?': type(CreateBackendAuthIdentityPoolConfigSchema).and(
            type('unknown').describe(
              'Describes the authorization configuration for the Amazon Cognito identity pool, provisioned as a part of your auth resource in the Amplify project.',
            ),
          ),
          'Service?': type(ServiceSchema).and(
            type('unknown').describe(
              'Defines the service name to use when configuring an authentication resource in your Amplify project.',
            ),
          ),
          'UserPoolConfigs?': type(CreateBackendAuthUserPoolConfigSchema).and(
            type('unknown').describe(
              'Describes authentication configuration for the Amazon Cognito user pool, provisioned as a part of your auth resource in the Amplify project.',
            ),
          ),
        }).describe(
          'Defines the resource configuration when creating an auth resource in your Amplify project.',
        ),
        resourceName: type('string').describe('The name of this resource.'),
      }),
    )
    .output(CreateBackendAuthResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackendAppIdConfig: t.procedure
    .input(
      type({
        appId: 'string',
        'backendManagerAppId?': type('string').describe('The app ID for the backend manager.'),
      }),
    )
    .output(CreateBackendConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackendAppIdStorage: t.procedure
    .input(
      type({
        appId: 'string',
        backendEnvironmentName: type('string').describe('The name of the backend environment.'),
        resourceConfig: type({
          'BucketName?': type(StringSchema).and(
            type('unknown').describe('The name of the S3 bucket.'),
          ),
          'Permissions?': type(BackendStoragePermissionsSchema).and(
            type('unknown').describe('The authorization configuration for the storage S3 bucket.'),
          ),
          'ServiceName?': type(ServiceNameSchema).and(
            type('unknown').describe('The name of the storage service.'),
          ),
        }).describe('The resource configuration for creating backend storage.'),
        resourceName: type('string').describe('The name of the storage resource.'),
      }),
    )
    .output(CreateBackendStorageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackendAppIdChallenge: t.procedure
    .input(type({ appId: 'string' }))
    .output(CreateTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackendAppIdEnvironmentsBackendEnvironmentNameRemove: t.procedure
    .input(type({ appId: 'string', backendEnvironmentName: 'string' }))
    .output(DeleteBackendResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackendAppIdApiBackendEnvironmentNameRemove: t.procedure
    .input(
      type({
        appId: 'string',
        backendEnvironmentName: 'string',
        'resourceConfig?': type({
          'AdditionalAuthTypes?': type(ListOfBackendAPIAuthTypeSchema).and(
            type('unknown').describe(
              'Additional authentication methods used to interact with your data models.',
            ),
          ),
          'ApiName?': type(StringSchema).and(
            type('unknown').describe(
              'The API name used to interact with the data model, configured as a part of your Amplify project.',
            ),
          ),
          'ConflictResolution?': type(BackendAPIConflictResolutionSchema).and(
            type('unknown').describe(
              'The conflict resolution strategy for your data stored in the data models.',
            ),
          ),
          'DefaultAuthType?': type(BackendAPIAuthTypeSchema).and(
            type('unknown').describe(
              'The default authentication type for interacting with the configured data models in your Amplify project.',
            ),
          ),
          'Service?': type(StringSchema).and(
            type('unknown').describe(
              'The service used to provision and interact with the data model.',
            ),
          ),
          'TransformSchema?': type(StringSchema).and(
            type('unknown').describe(
              'The definition of the data model in the annotated transform of the GraphQL schema.',
            ),
          ),
        }).describe(
          'The resource config for the data model, configured as a part of the Amplify project.',
        ),
        resourceName: type('string').describe('The name of this resource.'),
      }),
    )
    .output(DeleteBackendAPIResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackendAppIdAuthBackendEnvironmentNameRemove: t.procedure
    .input(
      type({
        appId: 'string',
        backendEnvironmentName: 'string',
        resourceName: type('string').describe('The name of this resource.'),
      }),
    )
    .output(DeleteBackendAuthResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackendAppIdStorageBackendEnvironmentNameRemove: t.procedure
    .input(
      type({
        appId: 'string',
        backendEnvironmentName: 'string',
        resourceName: type('string').describe('The name of the storage resource.'),
        serviceName: type("'S3'").describe('The name of the storage service.'),
      }),
    )
    .output(DeleteBackendStorageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackendAppIdChallengeSessionIdRemove: t.procedure
    .input(type({ appId: 'string', sessionId: 'string' }))
    .output(DeleteTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackendAppIdApiBackendEnvironmentNameGenerateModels: t.procedure
    .input(
      type({
        appId: 'string',
        backendEnvironmentName: 'string',
        resourceName: type('string').describe('The name of this resource.'),
      }),
    )
    .output(GenerateBackendAPIModelsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackendAppIdDetails: t.procedure
    .input(
      type({
        appId: 'string',
        'backendEnvironmentName?': type('string').describe('The name of the backend environment.'),
      }),
    )
    .output(GetBackendResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackendAppIdApiBackendEnvironmentNameDetails: t.procedure
    .input(
      type({
        appId: 'string',
        backendEnvironmentName: 'string',
        'resourceConfig?': type({
          'AdditionalAuthTypes?': type(ListOfBackendAPIAuthTypeSchema).and(
            type('unknown').describe(
              'Additional authentication methods used to interact with your data models.',
            ),
          ),
          'ApiName?': type(StringSchema).and(
            type('unknown').describe(
              'The API name used to interact with the data model, configured as a part of your Amplify project.',
            ),
          ),
          'ConflictResolution?': type(BackendAPIConflictResolutionSchema).and(
            type('unknown').describe(
              'The conflict resolution strategy for your data stored in the data models.',
            ),
          ),
          'DefaultAuthType?': type(BackendAPIAuthTypeSchema).and(
            type('unknown').describe(
              'The default authentication type for interacting with the configured data models in your Amplify project.',
            ),
          ),
          'Service?': type(StringSchema).and(
            type('unknown').describe(
              'The service used to provision and interact with the data model.',
            ),
          ),
          'TransformSchema?': type(StringSchema).and(
            type('unknown').describe(
              'The definition of the data model in the annotated transform of the GraphQL schema.',
            ),
          ),
        }).describe(
          'The resource config for the data model, configured as a part of the Amplify project.',
        ),
        resourceName: type('string').describe('The name of this resource.'),
      }),
    )
    .output(GetBackendAPIResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackendAppIdApiBackendEnvironmentNameGetModels: t.procedure
    .input(
      type({
        appId: 'string',
        backendEnvironmentName: 'string',
        resourceName: type('string').describe('The name of this resource.'),
      }),
    )
    .output(GetBackendAPIModelsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackendAppIdAuthBackendEnvironmentNameDetails: t.procedure
    .input(
      type({
        appId: 'string',
        backendEnvironmentName: 'string',
        resourceName: type('string').describe('The name of this resource.'),
      }),
    )
    .output(GetBackendAuthResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBackendAppIdJobBackendEnvironmentNameJobId: t.procedure
    .input(type({ appId: 'string', backendEnvironmentName: 'string', jobId: 'string' }))
    .output(GetBackendJobResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackendAppIdJobBackendEnvironmentNameJobId: t.procedure
    .input(
      type({
        appId: 'string',
        backendEnvironmentName: 'string',
        jobId: 'string',
        'operation?': type('string').describe(
          'Filters the list of response objects to include only those with the specified operation name.',
        ),
        'status?': type('string').describe(
          'Filters the list of response objects to include only those with the specified status.',
        ),
      }),
    )
    .output(UpdateBackendJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackendAppIdStorageBackendEnvironmentNameDetails: t.procedure
    .input(
      type({
        appId: 'string',
        backendEnvironmentName: 'string',
        resourceName: type('string').describe('The name of the storage resource.'),
      }),
    )
    .output(GetBackendStorageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBackendAppIdChallengeSessionId: t.procedure
    .input(type({ appId: 'string', sessionId: 'string' }))
    .output(GetTokenResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackendAppIdAuthBackendEnvironmentNameImport: t.procedure
    .input(
      type({
        appId: 'string',
        backendEnvironmentName: 'string',
        'identityPoolId?': type('string').describe('The ID of the Amazon Cognito identity pool.'),
        nativeClientId: type('string').describe('The ID of the Amazon Cognito native client.'),
        userPoolId: type('string').describe('The ID of the Amazon Cognito user pool.'),
        webClientId: type('string').describe('The ID of the Amazon Cognito web client.'),
      }),
    )
    .output(ImportBackendAuthResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackendAppIdStorageBackendEnvironmentNameImport: t.procedure
    .input(
      type({
        appId: 'string',
        backendEnvironmentName: 'string',
        'bucketName?': type('string').describe('The name of the S3 bucket.'),
        serviceName: type("'S3'").describe('The name of the storage service.'),
      }),
    )
    .output(ImportBackendStorageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackendAppIdJobBackendEnvironmentName: t.procedure
    .input(
      type({
        appId: 'string',
        backendEnvironmentName: 'string',
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'jobId?': type('string').describe('The ID for the job.'),
        'maxResults?': type('number.integer >= 1 & number.integer <= 25').describe(
          'The maximum number of results that you want in the response.',
        ),
        'nextToken?': type('string').describe('The token for the next set of results.'),
        'operation?': type('string').describe(
          'Filters the list of response objects to include only those with the specified operation name.',
        ),
        'status?': type('string').describe(
          'Filters the list of response objects to include only those with the specified status.',
        ),
      }),
    )
    .output(ListBackendJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackendAppIdRemove: t.procedure
    .input(
      type({
        appId: 'string',
        'cleanAmplifyApp?': type('boolean').describe(
          'Cleans up the Amplify Console app if this value is set to true.',
        ),
      }),
    )
    .output(RemoveAllBackendsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackendAppIdConfigRemove: t.procedure
    .input(type({ appId: 'string' }))
    .output(RemoveBackendConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackendAppIdApiBackendEnvironmentName: t.procedure
    .input(
      type({
        appId: 'string',
        backendEnvironmentName: 'string',
        'resourceConfig?': type({
          'AdditionalAuthTypes?': type(ListOfBackendAPIAuthTypeSchema).and(
            type('unknown').describe(
              'Additional authentication methods used to interact with your data models.',
            ),
          ),
          'ApiName?': type(StringSchema).and(
            type('unknown').describe(
              'The API name used to interact with the data model, configured as a part of your Amplify project.',
            ),
          ),
          'ConflictResolution?': type(BackendAPIConflictResolutionSchema).and(
            type('unknown').describe(
              'The conflict resolution strategy for your data stored in the data models.',
            ),
          ),
          'DefaultAuthType?': type(BackendAPIAuthTypeSchema).and(
            type('unknown').describe(
              'The default authentication type for interacting with the configured data models in your Amplify project.',
            ),
          ),
          'Service?': type(StringSchema).and(
            type('unknown').describe(
              'The service used to provision and interact with the data model.',
            ),
          ),
          'TransformSchema?': type(StringSchema).and(
            type('unknown').describe(
              'The definition of the data model in the annotated transform of the GraphQL schema.',
            ),
          ),
        }).describe(
          'The resource config for the data model, configured as a part of the Amplify project.',
        ),
        resourceName: type('string').describe('The name of this resource.'),
      }),
    )
    .output(UpdateBackendAPIResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackendAppIdAuthBackendEnvironmentName: t.procedure
    .input(
      type({
        appId: 'string',
        backendEnvironmentName: 'string',
        resourceConfig: type({
          'AuthResources?': type(AuthResourcesSchema).and(
            type('unknown').describe(
              'Defines the service name to use when configuring an authentication resource in your Amplify project.',
            ),
          ),
          'IdentityPoolConfigs?': type(UpdateBackendAuthIdentityPoolConfigSchema).and(
            type('unknown').describe(
              'Describes the authorization configuration for the Amazon Cognito identity pool, provisioned as a part of your auth resource in the Amplify project.',
            ),
          ),
          'Service?': type(ServiceSchema).and(
            type('unknown').describe(
              'Defines the service name to use when configuring an authentication resource in your Amplify project.',
            ),
          ),
          'UserPoolConfigs?': type(UpdateBackendAuthUserPoolConfigSchema).and(
            type('unknown').describe(
              'Describes the authentication configuration for the Amazon Cognito user pool, provisioned as a part of your auth resource in the Amplify project.',
            ),
          ),
        }).describe(
          'Defines the resource configuration when updating an authentication resource in your Amplify project.',
        ),
        resourceName: type('string').describe('The name of this resource.'),
      }),
    )
    .output(UpdateBackendAuthResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackendAppIdConfigUpdate: t.procedure
    .input(
      type({
        appId: 'string',
        'loginAuthConfig?': type({
          'AwsCognitoIdentityPoolId?': type(StringSchema).and(
            type('unknown').describe(
              'The Amazon Cognito identity pool ID used for the Amplify Admin UI login authorization.',
            ),
          ),
          'AwsCognitoRegion?': type(StringSchema).and(
            type('unknown').describe('The AWS Region for the Amplify Admin UI login.'),
          ),
          'AwsUserPoolsId?': type(StringSchema).and(
            type('unknown').describe(
              'The Amazon Cognito user pool ID used for Amplify Admin UI login authentication.',
            ),
          ),
          'AwsUserPoolsWebClientId?': type(StringSchema).and(
            type('unknown').describe('The web client ID for the Amazon Cognito user pools.'),
          ),
        }).describe('The request object for this operation.'),
      }),
    )
    .output(UpdateBackendConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackendAppIdStorageBackendEnvironmentName: t.procedure
    .input(
      type({
        appId: 'string',
        backendEnvironmentName: 'string',
        resourceConfig: type({
          'Permissions?': type(BackendStoragePermissionsSchema).and(
            type('unknown').describe('The authorization configuration for the storage S3 bucket.'),
          ),
          'ServiceName?': type(ServiceNameSchema).and(
            type('unknown').describe('The name of the storage service.'),
          ),
        }).describe('The resource configuration for updating backend storage.'),
        resourceName: type('string').describe('The name of the storage resource.'),
      }),
    )
    .output(UpdateBackendStorageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

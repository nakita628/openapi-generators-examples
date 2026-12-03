import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  ListOfBackendAPIAuthTypeSchema,
  StringSchema,
  BackendAPIConflictResolutionSchema,
  BackendAPIAuthTypeSchema,
  AuthResourcesSchema,
  CreateBackendAuthIdentityPoolConfigSchema,
  ServiceSchema,
  CreateBackendAuthUserPoolConfigSchema,
  BackendStoragePermissionsSchema,
  ServiceNameSchema,
  UpdateBackendAuthIdentityPoolConfigSchema,
  UpdateBackendAuthUserPoolConfigSchema,
} from '../components'

export const backendHandler = new Hono()
  .post(
    '/backend/:appId/environments/:backendEnvironmentName/clone',
    sValidator('param', type({ appId: 'string', backendEnvironmentName: 'string' })),
    sValidator(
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
    sValidator(
      'json',
      type({
        targetEnvironmentName: type('string').describe(
          'The name of the destination backend environment to be created.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend',
    sValidator(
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
    sValidator(
      'json',
      type({
        appId: type('string').describe('The app ID.'),
        appName: type('string').describe('The name of the app.'),
        backendEnvironmentName: type('string').describe('The name of the backend environment.'),
        'resourceConfig?': type({}).describe(
          'Defines the resource configuration for the data model in your Amplify project.',
        ),
        'resourceName?': type('string').describe('The name of the resource.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/api',
    sValidator('param', type({ appId: 'string' })),
    sValidator(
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
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/auth',
    sValidator('param', type({ appId: 'string' })),
    sValidator(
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
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/config',
    sValidator('param', type({ appId: 'string' })),
    sValidator(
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
    sValidator(
      'json',
      type({
        'backendManagerAppId?': type('string').describe('The app ID for the backend manager.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/storage',
    sValidator('param', type({ appId: 'string' })),
    sValidator(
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
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/challenge',
    sValidator('param', type({ appId: 'string' })),
    sValidator(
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
    '/backend/:appId/environments/:backendEnvironmentName/remove',
    sValidator('param', type({ appId: 'string', backendEnvironmentName: 'string' })),
    sValidator(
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
    '/backend/:appId/api/:backendEnvironmentName/remove',
    sValidator('param', type({ appId: 'string', backendEnvironmentName: 'string' })),
    sValidator(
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
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/auth/:backendEnvironmentName/remove',
    sValidator('param', type({ appId: 'string', backendEnvironmentName: 'string' })),
    sValidator(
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
    sValidator(
      'json',
      type({ resourceName: type('string').describe('The name of this resource.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/storage/:backendEnvironmentName/remove',
    sValidator('param', type({ appId: 'string', backendEnvironmentName: 'string' })),
    sValidator(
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
    sValidator(
      'json',
      type({
        resourceName: type('string').describe('The name of the storage resource.'),
        serviceName: type("'S3'").describe('The name of the storage service.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/challenge/:sessionId/remove',
    sValidator('param', type({ appId: 'string', sessionId: 'string' })),
    sValidator(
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
    '/backend/:appId/api/:backendEnvironmentName/generateModels',
    sValidator('param', type({ appId: 'string', backendEnvironmentName: 'string' })),
    sValidator(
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
    sValidator(
      'json',
      type({ resourceName: type('string').describe('The name of this resource.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/details',
    sValidator('param', type({ appId: 'string' })),
    sValidator(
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
    sValidator(
      'json',
      type({
        'backendEnvironmentName?': type('string').describe('The name of the backend environment.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/api/:backendEnvironmentName/details',
    sValidator('param', type({ appId: 'string', backendEnvironmentName: 'string' })),
    sValidator(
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
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/api/:backendEnvironmentName/getModels',
    sValidator('param', type({ appId: 'string', backendEnvironmentName: 'string' })),
    sValidator(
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
    sValidator(
      'json',
      type({ resourceName: type('string').describe('The name of this resource.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/auth/:backendEnvironmentName/details',
    sValidator('param', type({ appId: 'string', backendEnvironmentName: 'string' })),
    sValidator(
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
    sValidator(
      'json',
      type({ resourceName: type('string').describe('The name of this resource.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/backend/:appId/job/:backendEnvironmentName/:jobId',
    sValidator(
      'param',
      type({ appId: 'string', backendEnvironmentName: 'string', jobId: 'string' }),
    ),
    sValidator(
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
    '/backend/:appId/job/:backendEnvironmentName/:jobId',
    sValidator(
      'param',
      type({ appId: 'string', backendEnvironmentName: 'string', jobId: 'string' }),
    ),
    sValidator(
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
    sValidator(
      'json',
      type({
        'operation?': type('string').describe(
          'Filters the list of response objects to include only those with the specified operation name.',
        ),
        'status?': type('string').describe(
          'Filters the list of response objects to include only those with the specified status.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/storage/:backendEnvironmentName/details',
    sValidator('param', type({ appId: 'string', backendEnvironmentName: 'string' })),
    sValidator(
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
    sValidator(
      'json',
      type({ resourceName: type('string').describe('The name of the storage resource.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/backend/:appId/challenge/:sessionId',
    sValidator('param', type({ appId: 'string', sessionId: 'string' })),
    sValidator(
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
    '/backend/:appId/auth/:backendEnvironmentName/import',
    sValidator('param', type({ appId: 'string', backendEnvironmentName: 'string' })),
    sValidator(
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
    sValidator(
      'json',
      type({
        'identityPoolId?': type('string').describe('The ID of the Amazon Cognito identity pool.'),
        nativeClientId: type('string').describe('The ID of the Amazon Cognito native client.'),
        userPoolId: type('string').describe('The ID of the Amazon Cognito user pool.'),
        webClientId: type('string').describe('The ID of the Amazon Cognito web client.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/storage/:backendEnvironmentName/import',
    sValidator('param', type({ appId: 'string', backendEnvironmentName: 'string' })),
    sValidator(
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
    sValidator(
      'json',
      type({
        'bucketName?': type('string').describe('The name of the S3 bucket.'),
        serviceName: type("'S3'").describe('The name of the storage service.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/job/:backendEnvironmentName',
    sValidator('param', type({ appId: 'string', backendEnvironmentName: 'string' })),
    sValidator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
    sValidator(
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
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/remove',
    sValidator('param', type({ appId: 'string' })),
    sValidator(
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
    sValidator(
      'json',
      type({
        'cleanAmplifyApp?': type('boolean').describe(
          'Cleans up the Amplify Console app if this value is set to true.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/config/remove',
    sValidator('param', type({ appId: 'string' })),
    sValidator(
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
    '/backend/:appId/api/:backendEnvironmentName',
    sValidator('param', type({ appId: 'string', backendEnvironmentName: 'string' })),
    sValidator(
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
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/auth/:backendEnvironmentName',
    sValidator('param', type({ appId: 'string', backendEnvironmentName: 'string' })),
    sValidator(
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
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/config/update',
    sValidator('param', type({ appId: 'string' })),
    sValidator(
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
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/storage/:backendEnvironmentName',
    sValidator('param', type({ appId: 'string', backendEnvironmentName: 'string' })),
    sValidator(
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
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator('param', z.object({ appId: z.string(), backendEnvironmentName: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        targetEnvironmentName: z
          .string()
          .meta({ description: 'The name of the destination backend environment to be created.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        appId: z.string().meta({ description: 'The app ID.' }),
        appName: z.string().meta({ description: 'The name of the app.' }),
        backendEnvironmentName: z
          .string()
          .meta({ description: 'The name of the backend environment.' }),
        resourceConfig: z
          .object({})
          .meta({
            description:
              'Defines the resource configuration for the data model in your Amplify project.',
          })
          .exactOptional(),
        resourceName: z.string().meta({ description: 'The name of the resource.' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/api',
    sValidator('param', z.object({ appId: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        backendEnvironmentName: z
          .string()
          .meta({ description: 'The name of the backend environment.' }),
        resourceConfig: z
          .object({
            AdditionalAuthTypes: z
              .intersection(
                ListOfBackendAPIAuthTypeSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Additional authentication methods used to interact with your data models.',
                  }),
              )
              .exactOptional(),
            ApiName: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The API name used to interact with the data model, configured as a part of your Amplify project.',
                  }),
              )
              .exactOptional(),
            ConflictResolution: z
              .intersection(
                BackendAPIConflictResolutionSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The conflict resolution strategy for your data stored in the data models.',
                  }),
              )
              .exactOptional(),
            DefaultAuthType: z
              .intersection(
                BackendAPIAuthTypeSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The default authentication type for interacting with the configured data models in your Amplify project.',
                  }),
              )
              .exactOptional(),
            Service: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description: 'The service used to provision and interact with the data model.',
                  }),
              )
              .exactOptional(),
            TransformSchema: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The definition of the data model in the annotated transform of the GraphQL schema.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The resource config for the data model, configured as a part of the Amplify project.',
          }),
        resourceName: z.string().meta({ description: 'The name of this resource.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/auth',
    sValidator('param', z.object({ appId: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        backendEnvironmentName: z
          .string()
          .meta({ description: 'The name of the backend environment.' }),
        resourceConfig: z
          .object({
            AuthResources: z
              .intersection(
                AuthResourcesSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Defines whether you want to configure only authentication or both authentication and authorization settings.',
                  }),
              )
              .exactOptional(),
            IdentityPoolConfigs: z
              .intersection(
                CreateBackendAuthIdentityPoolConfigSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Describes the authorization configuration for the Amazon Cognito identity pool, provisioned as a part of your auth resource in the Amplify project.',
                  }),
              )
              .exactOptional(),
            Service: z
              .intersection(
                ServiceSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Defines the service name to use when configuring an authentication resource in your Amplify project.',
                  }),
              )
              .exactOptional(),
            UserPoolConfigs: z
              .intersection(
                CreateBackendAuthUserPoolConfigSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Describes authentication configuration for the Amazon Cognito user pool, provisioned as a part of your auth resource in the Amplify project.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Defines the resource configuration when creating an auth resource in your Amplify project.',
          }),
        resourceName: z.string().meta({ description: 'The name of this resource.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/config',
    sValidator('param', z.object({ appId: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        backendManagerAppId: z
          .string()
          .meta({ description: 'The app ID for the backend manager.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/storage',
    sValidator('param', z.object({ appId: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        backendEnvironmentName: z
          .string()
          .meta({ description: 'The name of the backend environment.' }),
        resourceConfig: z
          .object({
            BucketName: z
              .intersection(
                StringSchema,
                z.any().meta({ description: 'The name of the S3 bucket.' }),
              )
              .exactOptional(),
            Permissions: z
              .intersection(
                BackendStoragePermissionsSchema,
                z
                  .any()
                  .meta({
                    description: 'The authorization configuration for the storage S3 bucket.',
                  }),
              )
              .exactOptional(),
            ServiceName: z
              .intersection(
                ServiceNameSchema,
                z.any().meta({ description: 'The name of the storage service.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The resource configuration for creating backend storage.' }),
        resourceName: z.string().meta({ description: 'The name of the storage resource.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/challenge',
    sValidator('param', z.object({ appId: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/environments/:backendEnvironmentName/remove',
    sValidator('param', z.object({ appId: z.string(), backendEnvironmentName: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/api/:backendEnvironmentName/remove',
    sValidator('param', z.object({ appId: z.string(), backendEnvironmentName: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        resourceConfig: z
          .object({
            AdditionalAuthTypes: z
              .intersection(
                ListOfBackendAPIAuthTypeSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Additional authentication methods used to interact with your data models.',
                  }),
              )
              .exactOptional(),
            ApiName: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The API name used to interact with the data model, configured as a part of your Amplify project.',
                  }),
              )
              .exactOptional(),
            ConflictResolution: z
              .intersection(
                BackendAPIConflictResolutionSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The conflict resolution strategy for your data stored in the data models.',
                  }),
              )
              .exactOptional(),
            DefaultAuthType: z
              .intersection(
                BackendAPIAuthTypeSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The default authentication type for interacting with the configured data models in your Amplify project.',
                  }),
              )
              .exactOptional(),
            Service: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description: 'The service used to provision and interact with the data model.',
                  }),
              )
              .exactOptional(),
            TransformSchema: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The definition of the data model in the annotated transform of the GraphQL schema.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The resource config for the data model, configured as a part of the Amplify project.',
          })
          .exactOptional(),
        resourceName: z.string().meta({ description: 'The name of this resource.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/auth/:backendEnvironmentName/remove',
    sValidator('param', z.object({ appId: z.string(), backendEnvironmentName: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({ resourceName: z.string().meta({ description: 'The name of this resource.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/storage/:backendEnvironmentName/remove',
    sValidator('param', z.object({ appId: z.string(), backendEnvironmentName: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        resourceName: z.string().meta({ description: 'The name of the storage resource.' }),
        serviceName: z.literal('S3').meta({ description: 'The name of the storage service.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/challenge/:sessionId/remove',
    sValidator('param', z.object({ appId: z.string(), sessionId: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/api/:backendEnvironmentName/generateModels',
    sValidator('param', z.object({ appId: z.string(), backendEnvironmentName: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({ resourceName: z.string().meta({ description: 'The name of this resource.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/details',
    sValidator('param', z.object({ appId: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        backendEnvironmentName: z
          .string()
          .meta({ description: 'The name of the backend environment.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/api/:backendEnvironmentName/details',
    sValidator('param', z.object({ appId: z.string(), backendEnvironmentName: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        resourceConfig: z
          .object({
            AdditionalAuthTypes: z
              .intersection(
                ListOfBackendAPIAuthTypeSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Additional authentication methods used to interact with your data models.',
                  }),
              )
              .exactOptional(),
            ApiName: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The API name used to interact with the data model, configured as a part of your Amplify project.',
                  }),
              )
              .exactOptional(),
            ConflictResolution: z
              .intersection(
                BackendAPIConflictResolutionSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The conflict resolution strategy for your data stored in the data models.',
                  }),
              )
              .exactOptional(),
            DefaultAuthType: z
              .intersection(
                BackendAPIAuthTypeSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The default authentication type for interacting with the configured data models in your Amplify project.',
                  }),
              )
              .exactOptional(),
            Service: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description: 'The service used to provision and interact with the data model.',
                  }),
              )
              .exactOptional(),
            TransformSchema: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The definition of the data model in the annotated transform of the GraphQL schema.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The resource config for the data model, configured as a part of the Amplify project.',
          })
          .exactOptional(),
        resourceName: z.string().meta({ description: 'The name of this resource.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/api/:backendEnvironmentName/getModels',
    sValidator('param', z.object({ appId: z.string(), backendEnvironmentName: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({ resourceName: z.string().meta({ description: 'The name of this resource.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/auth/:backendEnvironmentName/details',
    sValidator('param', z.object({ appId: z.string(), backendEnvironmentName: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({ resourceName: z.string().meta({ description: 'The name of this resource.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/backend/:appId/job/:backendEnvironmentName/:jobId',
    sValidator(
      'param',
      z.object({ appId: z.string(), backendEnvironmentName: z.string(), jobId: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/job/:backendEnvironmentName/:jobId',
    sValidator(
      'param',
      z.object({ appId: z.string(), backendEnvironmentName: z.string(), jobId: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        operation: z
          .string()
          .meta({
            description:
              'Filters the list of response objects to include only those with the specified operation name.',
          })
          .exactOptional(),
        status: z
          .string()
          .meta({
            description:
              'Filters the list of response objects to include only those with the specified status.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/storage/:backendEnvironmentName/details',
    sValidator('param', z.object({ appId: z.string(), backendEnvironmentName: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        resourceName: z.string().meta({ description: 'The name of the storage resource.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/backend/:appId/challenge/:sessionId',
    sValidator('param', z.object({ appId: z.string(), sessionId: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/auth/:backendEnvironmentName/import',
    sValidator('param', z.object({ appId: z.string(), backendEnvironmentName: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        identityPoolId: z
          .string()
          .meta({ description: 'The ID of the Amazon Cognito identity pool.' })
          .exactOptional(),
        nativeClientId: z
          .string()
          .meta({ description: 'The ID of the Amazon Cognito native client.' }),
        userPoolId: z.string().meta({ description: 'The ID of the Amazon Cognito user pool.' }),
        webClientId: z.string().meta({ description: 'The ID of the Amazon Cognito web client.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/storage/:backendEnvironmentName/import',
    sValidator('param', z.object({ appId: z.string(), backendEnvironmentName: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        bucketName: z.string().meta({ description: 'The name of the S3 bucket.' }).exactOptional(),
        serviceName: z.literal('S3').meta({ description: 'The name of the storage service.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/job/:backendEnvironmentName',
    sValidator('param', z.object({ appId: z.string(), backendEnvironmentName: z.string() })),
    sValidator(
      'query',
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        jobId: z.string().meta({ description: 'The ID for the job.' }).exactOptional(),
        maxResults: z
          .int()
          .min(1)
          .max(25)
          .meta({ description: 'The maximum number of results that you want in the response.' })
          .exactOptional(),
        nextToken: z
          .string()
          .meta({ description: 'The token for the next set of results.' })
          .exactOptional(),
        operation: z
          .string()
          .meta({
            description:
              'Filters the list of response objects to include only those with the specified operation name.',
          })
          .exactOptional(),
        status: z
          .string()
          .meta({
            description:
              'Filters the list of response objects to include only those with the specified status.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/remove',
    sValidator('param', z.object({ appId: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        cleanAmplifyApp: z
          .boolean()
          .meta({ description: 'Cleans up the Amplify Console app if this value is set to true.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/config/remove',
    sValidator('param', z.object({ appId: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/api/:backendEnvironmentName',
    sValidator('param', z.object({ appId: z.string(), backendEnvironmentName: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        resourceConfig: z
          .object({
            AdditionalAuthTypes: z
              .intersection(
                ListOfBackendAPIAuthTypeSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Additional authentication methods used to interact with your data models.',
                  }),
              )
              .exactOptional(),
            ApiName: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The API name used to interact with the data model, configured as a part of your Amplify project.',
                  }),
              )
              .exactOptional(),
            ConflictResolution: z
              .intersection(
                BackendAPIConflictResolutionSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The conflict resolution strategy for your data stored in the data models.',
                  }),
              )
              .exactOptional(),
            DefaultAuthType: z
              .intersection(
                BackendAPIAuthTypeSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The default authentication type for interacting with the configured data models in your Amplify project.',
                  }),
              )
              .exactOptional(),
            Service: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description: 'The service used to provision and interact with the data model.',
                  }),
              )
              .exactOptional(),
            TransformSchema: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The definition of the data model in the annotated transform of the GraphQL schema.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The resource config for the data model, configured as a part of the Amplify project.',
          })
          .exactOptional(),
        resourceName: z.string().meta({ description: 'The name of this resource.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/auth/:backendEnvironmentName',
    sValidator('param', z.object({ appId: z.string(), backendEnvironmentName: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        resourceConfig: z
          .object({
            AuthResources: z
              .intersection(
                AuthResourcesSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Defines the service name to use when configuring an authentication resource in your Amplify project.',
                  }),
              )
              .exactOptional(),
            IdentityPoolConfigs: z
              .intersection(
                UpdateBackendAuthIdentityPoolConfigSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Describes the authorization configuration for the Amazon Cognito identity pool, provisioned as a part of your auth resource in the Amplify project.',
                  }),
              )
              .exactOptional(),
            Service: z
              .intersection(
                ServiceSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Defines the service name to use when configuring an authentication resource in your Amplify project.',
                  }),
              )
              .exactOptional(),
            UserPoolConfigs: z
              .intersection(
                UpdateBackendAuthUserPoolConfigSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Describes the authentication configuration for the Amazon Cognito user pool, provisioned as a part of your auth resource in the Amplify project.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Defines the resource configuration when updating an authentication resource in your Amplify project.',
          }),
        resourceName: z.string().meta({ description: 'The name of this resource.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/config/update',
    sValidator('param', z.object({ appId: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        loginAuthConfig: z
          .object({
            AwsCognitoIdentityPoolId: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Amazon Cognito identity pool ID used for the Amplify Admin UI login authorization.',
                  }),
              )
              .exactOptional(),
            AwsCognitoRegion: z
              .intersection(
                StringSchema,
                z.any().meta({ description: 'The AWS Region for the Amplify Admin UI login.' }),
              )
              .exactOptional(),
            AwsUserPoolsId: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Amazon Cognito user pool ID used for Amplify Admin UI login authentication.',
                  }),
              )
              .exactOptional(),
            AwsUserPoolsWebClientId: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({ description: 'The web client ID for the Amazon Cognito user pools.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The request object for this operation.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/storage/:backendEnvironmentName',
    sValidator('param', z.object({ appId: z.string(), backendEnvironmentName: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        resourceConfig: z
          .object({
            Permissions: z
              .intersection(
                BackendStoragePermissionsSchema,
                z
                  .any()
                  .meta({
                    description: 'The authorization configuration for the storage S3 bucket.',
                  }),
              )
              .exactOptional(),
            ServiceName: z
              .intersection(
                ServiceNameSchema,
                z.any().meta({ description: 'The name of the storage service.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The resource configuration for updating backend storage.' }),
        resourceName: z.string().meta({ description: 'The name of the storage resource.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

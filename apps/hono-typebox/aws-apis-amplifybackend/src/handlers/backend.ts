import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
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
    tbValidator(
      'param',
      Type.Object({ appId: Type.String(), backendEnvironmentName: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        targetEnvironmentName: Type.String({
          description: 'The name of the destination backend environment to be created.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        appId: Type.String({ description: 'The app ID.' }),
        appName: Type.String({ description: 'The name of the app.' }),
        backendEnvironmentName: Type.String({
          description: 'The name of the backend environment.',
        }),
        resourceConfig: Type.Optional(
          Type.Object(
            {},
            {
              description:
                'Defines the resource configuration for the data model in your Amplify project.',
            },
          ),
        ),
        resourceName: Type.Optional(Type.String({ description: 'The name of the resource.' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/api',
    tbValidator('param', Type.Object({ appId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        backendEnvironmentName: Type.String({
          description: 'The name of the backend environment.',
        }),
        resourceConfig: Type.Object(
          {
            AdditionalAuthTypes: Type.Optional(
              Type.Intersect([
                ListOfBackendAPIAuthTypeSchema,
                Type.Any({
                  description:
                    'Additional authentication methods used to interact with your data models.',
                }),
              ]),
            ),
            ApiName: Type.Optional(
              Type.Intersect([
                StringSchema,
                Type.Any({
                  description:
                    'The API name used to interact with the data model, configured as a part of your Amplify project.',
                }),
              ]),
            ),
            ConflictResolution: Type.Optional(
              Type.Intersect([
                BackendAPIConflictResolutionSchema,
                Type.Any({
                  description:
                    'The conflict resolution strategy for your data stored in the data models.',
                }),
              ]),
            ),
            DefaultAuthType: Type.Optional(
              Type.Intersect([
                BackendAPIAuthTypeSchema,
                Type.Any({
                  description:
                    'The default authentication type for interacting with the configured data models in your Amplify project.',
                }),
              ]),
            ),
            Service: Type.Optional(
              Type.Intersect([
                StringSchema,
                Type.Any({
                  description: 'The service used to provision and interact with the data model.',
                }),
              ]),
            ),
            TransformSchema: Type.Optional(
              Type.Intersect([
                StringSchema,
                Type.Any({
                  description:
                    'The definition of the data model in the annotated transform of the GraphQL schema.',
                }),
              ]),
            ),
          },
          {
            description:
              'The resource config for the data model, configured as a part of the Amplify project.',
          },
        ),
        resourceName: Type.String({ description: 'The name of this resource.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/auth',
    tbValidator('param', Type.Object({ appId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        backendEnvironmentName: Type.String({
          description: 'The name of the backend environment.',
        }),
        resourceConfig: Type.Object(
          {
            AuthResources: Type.Optional(
              Type.Intersect([
                AuthResourcesSchema,
                Type.Any({
                  description:
                    'Defines whether you want to configure only authentication or both authentication and authorization settings.',
                }),
              ]),
            ),
            IdentityPoolConfigs: Type.Optional(
              Type.Intersect([
                CreateBackendAuthIdentityPoolConfigSchema,
                Type.Any({
                  description:
                    'Describes the authorization configuration for the Amazon Cognito identity pool, provisioned as a part of your auth resource in the Amplify project.',
                }),
              ]),
            ),
            Service: Type.Optional(
              Type.Intersect([
                ServiceSchema,
                Type.Any({
                  description:
                    'Defines the service name to use when configuring an authentication resource in your Amplify project.',
                }),
              ]),
            ),
            UserPoolConfigs: Type.Optional(
              Type.Intersect([
                CreateBackendAuthUserPoolConfigSchema,
                Type.Any({
                  description:
                    'Describes authentication configuration for the Amazon Cognito user pool, provisioned as a part of your auth resource in the Amplify project.',
                }),
              ]),
            ),
          },
          {
            description:
              'Defines the resource configuration when creating an auth resource in your Amplify project.',
          },
        ),
        resourceName: Type.String({ description: 'The name of this resource.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/config',
    tbValidator('param', Type.Object({ appId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        backendManagerAppId: Type.Optional(
          Type.String({ description: 'The app ID for the backend manager.' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/storage',
    tbValidator('param', Type.Object({ appId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        backendEnvironmentName: Type.String({
          description: 'The name of the backend environment.',
        }),
        resourceConfig: Type.Object(
          {
            BucketName: Type.Optional(
              Type.Intersect([
                StringSchema,
                Type.Any({ description: 'The name of the S3 bucket.' }),
              ]),
            ),
            Permissions: Type.Optional(
              Type.Intersect([
                BackendStoragePermissionsSchema,
                Type.Any({
                  description: 'The authorization configuration for the storage S3 bucket.',
                }),
              ]),
            ),
            ServiceName: Type.Optional(
              Type.Intersect([
                ServiceNameSchema,
                Type.Any({ description: 'The name of the storage service.' }),
              ]),
            ),
          },
          { description: 'The resource configuration for creating backend storage.' },
        ),
        resourceName: Type.String({ description: 'The name of the storage resource.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/challenge',
    tbValidator('param', Type.Object({ appId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/environments/:backendEnvironmentName/remove',
    tbValidator(
      'param',
      Type.Object({ appId: Type.String(), backendEnvironmentName: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/api/:backendEnvironmentName/remove',
    tbValidator(
      'param',
      Type.Object({ appId: Type.String(), backendEnvironmentName: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        resourceConfig: Type.Optional(
          Type.Object(
            {
              AdditionalAuthTypes: Type.Optional(
                Type.Intersect([
                  ListOfBackendAPIAuthTypeSchema,
                  Type.Any({
                    description:
                      'Additional authentication methods used to interact with your data models.',
                  }),
                ]),
              ),
              ApiName: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({
                    description:
                      'The API name used to interact with the data model, configured as a part of your Amplify project.',
                  }),
                ]),
              ),
              ConflictResolution: Type.Optional(
                Type.Intersect([
                  BackendAPIConflictResolutionSchema,
                  Type.Any({
                    description:
                      'The conflict resolution strategy for your data stored in the data models.',
                  }),
                ]),
              ),
              DefaultAuthType: Type.Optional(
                Type.Intersect([
                  BackendAPIAuthTypeSchema,
                  Type.Any({
                    description:
                      'The default authentication type for interacting with the configured data models in your Amplify project.',
                  }),
                ]),
              ),
              Service: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({
                    description: 'The service used to provision and interact with the data model.',
                  }),
                ]),
              ),
              TransformSchema: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({
                    description:
                      'The definition of the data model in the annotated transform of the GraphQL schema.',
                  }),
                ]),
              ),
            },
            {
              description:
                'The resource config for the data model, configured as a part of the Amplify project.',
            },
          ),
        ),
        resourceName: Type.String({ description: 'The name of this resource.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/auth/:backendEnvironmentName/remove',
    tbValidator(
      'param',
      Type.Object({ appId: Type.String(), backendEnvironmentName: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({ resourceName: Type.String({ description: 'The name of this resource.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/storage/:backendEnvironmentName/remove',
    tbValidator(
      'param',
      Type.Object({ appId: Type.String(), backendEnvironmentName: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        resourceName: Type.String({ description: 'The name of the storage resource.' }),
        serviceName: Type.Literal('S3', { description: 'The name of the storage service.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/challenge/:sessionId/remove',
    tbValidator('param', Type.Object({ appId: Type.String(), sessionId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/api/:backendEnvironmentName/generateModels',
    tbValidator(
      'param',
      Type.Object({ appId: Type.String(), backendEnvironmentName: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({ resourceName: Type.String({ description: 'The name of this resource.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/details',
    tbValidator('param', Type.Object({ appId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        backendEnvironmentName: Type.Optional(
          Type.String({ description: 'The name of the backend environment.' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/api/:backendEnvironmentName/details',
    tbValidator(
      'param',
      Type.Object({ appId: Type.String(), backendEnvironmentName: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        resourceConfig: Type.Optional(
          Type.Object(
            {
              AdditionalAuthTypes: Type.Optional(
                Type.Intersect([
                  ListOfBackendAPIAuthTypeSchema,
                  Type.Any({
                    description:
                      'Additional authentication methods used to interact with your data models.',
                  }),
                ]),
              ),
              ApiName: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({
                    description:
                      'The API name used to interact with the data model, configured as a part of your Amplify project.',
                  }),
                ]),
              ),
              ConflictResolution: Type.Optional(
                Type.Intersect([
                  BackendAPIConflictResolutionSchema,
                  Type.Any({
                    description:
                      'The conflict resolution strategy for your data stored in the data models.',
                  }),
                ]),
              ),
              DefaultAuthType: Type.Optional(
                Type.Intersect([
                  BackendAPIAuthTypeSchema,
                  Type.Any({
                    description:
                      'The default authentication type for interacting with the configured data models in your Amplify project.',
                  }),
                ]),
              ),
              Service: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({
                    description: 'The service used to provision and interact with the data model.',
                  }),
                ]),
              ),
              TransformSchema: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({
                    description:
                      'The definition of the data model in the annotated transform of the GraphQL schema.',
                  }),
                ]),
              ),
            },
            {
              description:
                'The resource config for the data model, configured as a part of the Amplify project.',
            },
          ),
        ),
        resourceName: Type.String({ description: 'The name of this resource.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/api/:backendEnvironmentName/getModels',
    tbValidator(
      'param',
      Type.Object({ appId: Type.String(), backendEnvironmentName: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({ resourceName: Type.String({ description: 'The name of this resource.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/auth/:backendEnvironmentName/details',
    tbValidator(
      'param',
      Type.Object({ appId: Type.String(), backendEnvironmentName: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({ resourceName: Type.String({ description: 'The name of this resource.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/backend/:appId/job/:backendEnvironmentName/:jobId',
    tbValidator(
      'param',
      Type.Object({
        appId: Type.String(),
        backendEnvironmentName: Type.String(),
        jobId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/job/:backendEnvironmentName/:jobId',
    tbValidator(
      'param',
      Type.Object({
        appId: Type.String(),
        backendEnvironmentName: Type.String(),
        jobId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        operation: Type.Optional(
          Type.String({
            description:
              'Filters the list of response objects to include only those with the specified operation name.',
          }),
        ),
        status: Type.Optional(
          Type.String({
            description:
              'Filters the list of response objects to include only those with the specified status.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/storage/:backendEnvironmentName/details',
    tbValidator(
      'param',
      Type.Object({ appId: Type.String(), backendEnvironmentName: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        resourceName: Type.String({ description: 'The name of the storage resource.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/backend/:appId/challenge/:sessionId',
    tbValidator('param', Type.Object({ appId: Type.String(), sessionId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/auth/:backendEnvironmentName/import',
    tbValidator(
      'param',
      Type.Object({ appId: Type.String(), backendEnvironmentName: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        identityPoolId: Type.Optional(
          Type.String({ description: 'The ID of the Amazon Cognito identity pool.' }),
        ),
        nativeClientId: Type.String({ description: 'The ID of the Amazon Cognito native client.' }),
        userPoolId: Type.String({ description: 'The ID of the Amazon Cognito user pool.' }),
        webClientId: Type.String({ description: 'The ID of the Amazon Cognito web client.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/storage/:backendEnvironmentName/import',
    tbValidator(
      'param',
      Type.Object({ appId: Type.String(), backendEnvironmentName: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        bucketName: Type.Optional(Type.String({ description: 'The name of the S3 bucket.' })),
        serviceName: Type.Literal('S3', { description: 'The name of the storage service.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/job/:backendEnvironmentName',
    tbValidator(
      'param',
      Type.Object({ appId: Type.String(), backendEnvironmentName: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        jobId: Type.Optional(Type.String({ description: 'The ID for the job.' })),
        maxResults: Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 25,
            description: 'The maximum number of results that you want in the response.',
          }),
        ),
        nextToken: Type.Optional(
          Type.String({ description: 'The token for the next set of results.' }),
        ),
        operation: Type.Optional(
          Type.String({
            description:
              'Filters the list of response objects to include only those with the specified operation name.',
          }),
        ),
        status: Type.Optional(
          Type.String({
            description:
              'Filters the list of response objects to include only those with the specified status.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/remove',
    tbValidator('param', Type.Object({ appId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        cleanAmplifyApp: Type.Optional(
          Type.Boolean({
            description: 'Cleans up the Amplify Console app if this value is set to true.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/config/remove',
    tbValidator('param', Type.Object({ appId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/api/:backendEnvironmentName',
    tbValidator(
      'param',
      Type.Object({ appId: Type.String(), backendEnvironmentName: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        resourceConfig: Type.Optional(
          Type.Object(
            {
              AdditionalAuthTypes: Type.Optional(
                Type.Intersect([
                  ListOfBackendAPIAuthTypeSchema,
                  Type.Any({
                    description:
                      'Additional authentication methods used to interact with your data models.',
                  }),
                ]),
              ),
              ApiName: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({
                    description:
                      'The API name used to interact with the data model, configured as a part of your Amplify project.',
                  }),
                ]),
              ),
              ConflictResolution: Type.Optional(
                Type.Intersect([
                  BackendAPIConflictResolutionSchema,
                  Type.Any({
                    description:
                      'The conflict resolution strategy for your data stored in the data models.',
                  }),
                ]),
              ),
              DefaultAuthType: Type.Optional(
                Type.Intersect([
                  BackendAPIAuthTypeSchema,
                  Type.Any({
                    description:
                      'The default authentication type for interacting with the configured data models in your Amplify project.',
                  }),
                ]),
              ),
              Service: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({
                    description: 'The service used to provision and interact with the data model.',
                  }),
                ]),
              ),
              TransformSchema: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({
                    description:
                      'The definition of the data model in the annotated transform of the GraphQL schema.',
                  }),
                ]),
              ),
            },
            {
              description:
                'The resource config for the data model, configured as a part of the Amplify project.',
            },
          ),
        ),
        resourceName: Type.String({ description: 'The name of this resource.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/auth/:backendEnvironmentName',
    tbValidator(
      'param',
      Type.Object({ appId: Type.String(), backendEnvironmentName: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        resourceConfig: Type.Object(
          {
            AuthResources: Type.Optional(
              Type.Intersect([
                AuthResourcesSchema,
                Type.Any({
                  description:
                    'Defines the service name to use when configuring an authentication resource in your Amplify project.',
                }),
              ]),
            ),
            IdentityPoolConfigs: Type.Optional(
              Type.Intersect([
                UpdateBackendAuthIdentityPoolConfigSchema,
                Type.Any({
                  description:
                    'Describes the authorization configuration for the Amazon Cognito identity pool, provisioned as a part of your auth resource in the Amplify project.',
                }),
              ]),
            ),
            Service: Type.Optional(
              Type.Intersect([
                ServiceSchema,
                Type.Any({
                  description:
                    'Defines the service name to use when configuring an authentication resource in your Amplify project.',
                }),
              ]),
            ),
            UserPoolConfigs: Type.Optional(
              Type.Intersect([
                UpdateBackendAuthUserPoolConfigSchema,
                Type.Any({
                  description:
                    'Describes the authentication configuration for the Amazon Cognito user pool, provisioned as a part of your auth resource in the Amplify project.',
                }),
              ]),
            ),
          },
          {
            description:
              'Defines the resource configuration when updating an authentication resource in your Amplify project.',
          },
        ),
        resourceName: Type.String({ description: 'The name of this resource.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/config/update',
    tbValidator('param', Type.Object({ appId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        loginAuthConfig: Type.Optional(
          Type.Object(
            {
              AwsCognitoIdentityPoolId: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({
                    description:
                      'The Amazon Cognito identity pool ID used for the Amplify Admin UI login authorization.',
                  }),
                ]),
              ),
              AwsCognitoRegion: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({ description: 'The AWS Region for the Amplify Admin UI login.' }),
                ]),
              ),
              AwsUserPoolsId: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({
                    description:
                      'The Amazon Cognito user pool ID used for Amplify Admin UI login authentication.',
                  }),
                ]),
              ),
              AwsUserPoolsWebClientId: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({ description: 'The web client ID for the Amazon Cognito user pools.' }),
                ]),
              ),
            },
            { description: 'The request object for this operation.' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/storage/:backendEnvironmentName',
    tbValidator(
      'param',
      Type.Object({ appId: Type.String(), backendEnvironmentName: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        resourceConfig: Type.Object(
          {
            Permissions: Type.Optional(
              Type.Intersect([
                BackendStoragePermissionsSchema,
                Type.Any({
                  description: 'The authorization configuration for the storage S3 bucket.',
                }),
              ]),
            ),
            ServiceName: Type.Optional(
              Type.Intersect([
                ServiceNameSchema,
                Type.Any({ description: 'The name of the storage service.' }),
              ]),
            ),
          },
          { description: 'The resource configuration for updating backend storage.' },
        ),
        resourceName: Type.String({ description: 'The name of the storage resource.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

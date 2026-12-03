import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator('param', v.object({ appId: v.string(), backendEnvironmentName: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        targetEnvironmentName: v.pipe(
          v.string(),
          v.description('The name of the destination backend environment to be created.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        appId: v.pipe(v.string(), v.description('The app ID.')),
        appName: v.pipe(v.string(), v.description('The name of the app.')),
        backendEnvironmentName: v.pipe(
          v.string(),
          v.description('The name of the backend environment.'),
        ),
        resourceConfig: v.optional(
          v.pipe(
            v.partial(v.object({})),
            v.description(
              'Defines the resource configuration for the data model in your Amplify project.',
            ),
          ),
        ),
        resourceName: v.optional(v.pipe(v.string(), v.description('The name of the resource.'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/api',
    sValidator('param', v.object({ appId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        backendEnvironmentName: v.pipe(
          v.string(),
          v.description('The name of the backend environment.'),
        ),
        resourceConfig: v.pipe(
          v.partial(
            v.object({
              AdditionalAuthTypes: v.intersect([
                ListOfBackendAPIAuthTypeSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Additional authentication methods used to interact with your data models.',
                  ),
                ),
              ]),
              ApiName: v.intersect([
                StringSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The API name used to interact with the data model, configured as a part of your Amplify project.',
                  ),
                ),
              ]),
              ConflictResolution: v.intersect([
                BackendAPIConflictResolutionSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The conflict resolution strategy for your data stored in the data models.',
                  ),
                ),
              ]),
              DefaultAuthType: v.intersect([
                BackendAPIAuthTypeSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The default authentication type for interacting with the configured data models in your Amplify project.',
                  ),
                ),
              ]),
              Service: v.intersect([
                StringSchema,
                v.pipe(
                  v.any(),
                  v.description('The service used to provision and interact with the data model.'),
                ),
              ]),
              TransformSchema: v.intersect([
                StringSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The definition of the data model in the annotated transform of the GraphQL schema.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'The resource config for the data model, configured as a part of the Amplify project.',
          ),
        ),
        resourceName: v.pipe(v.string(), v.description('The name of this resource.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/auth',
    sValidator('param', v.object({ appId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        backendEnvironmentName: v.pipe(
          v.string(),
          v.description('The name of the backend environment.'),
        ),
        resourceConfig: v.pipe(
          v.partial(
            v.object({
              AuthResources: v.intersect([
                AuthResourcesSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Defines whether you want to configure only authentication or both authentication and authorization settings.',
                  ),
                ),
              ]),
              IdentityPoolConfigs: v.intersect([
                CreateBackendAuthIdentityPoolConfigSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Describes the authorization configuration for the Amazon Cognito identity pool, provisioned as a part of your auth resource in the Amplify project.',
                  ),
                ),
              ]),
              Service: v.intersect([
                ServiceSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Defines the service name to use when configuring an authentication resource in your Amplify project.',
                  ),
                ),
              ]),
              UserPoolConfigs: v.intersect([
                CreateBackendAuthUserPoolConfigSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Describes authentication configuration for the Amazon Cognito user pool, provisioned as a part of your auth resource in the Amplify project.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Defines the resource configuration when creating an auth resource in your Amplify project.',
          ),
        ),
        resourceName: v.pipe(v.string(), v.description('The name of this resource.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/config',
    sValidator('param', v.object({ appId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          backendManagerAppId: v.pipe(
            v.string(),
            v.description('The app ID for the backend manager.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/storage',
    sValidator('param', v.object({ appId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        backendEnvironmentName: v.pipe(
          v.string(),
          v.description('The name of the backend environment.'),
        ),
        resourceConfig: v.pipe(
          v.partial(
            v.object({
              BucketName: v.intersect([
                StringSchema,
                v.pipe(v.any(), v.description('The name of the S3 bucket.')),
              ]),
              Permissions: v.intersect([
                BackendStoragePermissionsSchema,
                v.pipe(
                  v.any(),
                  v.description('The authorization configuration for the storage S3 bucket.'),
                ),
              ]),
              ServiceName: v.intersect([
                ServiceNameSchema,
                v.pipe(v.any(), v.description('The name of the storage service.')),
              ]),
            }),
          ),
          v.description('The resource configuration for creating backend storage.'),
        ),
        resourceName: v.pipe(v.string(), v.description('The name of the storage resource.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/challenge',
    sValidator('param', v.object({ appId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/environments/:backendEnvironmentName/remove',
    sValidator('param', v.object({ appId: v.string(), backendEnvironmentName: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/api/:backendEnvironmentName/remove',
    sValidator('param', v.object({ appId: v.string(), backendEnvironmentName: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        resourceConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                AdditionalAuthTypes: v.intersect([
                  ListOfBackendAPIAuthTypeSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Additional authentication methods used to interact with your data models.',
                    ),
                  ),
                ]),
                ApiName: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The API name used to interact with the data model, configured as a part of your Amplify project.',
                    ),
                  ),
                ]),
                ConflictResolution: v.intersect([
                  BackendAPIConflictResolutionSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The conflict resolution strategy for your data stored in the data models.',
                    ),
                  ),
                ]),
                DefaultAuthType: v.intersect([
                  BackendAPIAuthTypeSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The default authentication type for interacting with the configured data models in your Amplify project.',
                    ),
                  ),
                ]),
                Service: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The service used to provision and interact with the data model.',
                    ),
                  ),
                ]),
                TransformSchema: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The definition of the data model in the annotated transform of the GraphQL schema.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'The resource config for the data model, configured as a part of the Amplify project.',
            ),
          ),
        ),
        resourceName: v.pipe(v.string(), v.description('The name of this resource.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/auth/:backendEnvironmentName/remove',
    sValidator('param', v.object({ appId: v.string(), backendEnvironmentName: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({ resourceName: v.pipe(v.string(), v.description('The name of this resource.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/storage/:backendEnvironmentName/remove',
    sValidator('param', v.object({ appId: v.string(), backendEnvironmentName: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        resourceName: v.pipe(v.string(), v.description('The name of the storage resource.')),
        serviceName: v.pipe(v.literal('S3'), v.description('The name of the storage service.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/challenge/:sessionId/remove',
    sValidator('param', v.object({ appId: v.string(), sessionId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/api/:backendEnvironmentName/generateModels',
    sValidator('param', v.object({ appId: v.string(), backendEnvironmentName: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({ resourceName: v.pipe(v.string(), v.description('The name of this resource.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/details',
    sValidator('param', v.object({ appId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          backendEnvironmentName: v.pipe(
            v.string(),
            v.description('The name of the backend environment.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/api/:backendEnvironmentName/details',
    sValidator('param', v.object({ appId: v.string(), backendEnvironmentName: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        resourceConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                AdditionalAuthTypes: v.intersect([
                  ListOfBackendAPIAuthTypeSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Additional authentication methods used to interact with your data models.',
                    ),
                  ),
                ]),
                ApiName: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The API name used to interact with the data model, configured as a part of your Amplify project.',
                    ),
                  ),
                ]),
                ConflictResolution: v.intersect([
                  BackendAPIConflictResolutionSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The conflict resolution strategy for your data stored in the data models.',
                    ),
                  ),
                ]),
                DefaultAuthType: v.intersect([
                  BackendAPIAuthTypeSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The default authentication type for interacting with the configured data models in your Amplify project.',
                    ),
                  ),
                ]),
                Service: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The service used to provision and interact with the data model.',
                    ),
                  ),
                ]),
                TransformSchema: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The definition of the data model in the annotated transform of the GraphQL schema.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'The resource config for the data model, configured as a part of the Amplify project.',
            ),
          ),
        ),
        resourceName: v.pipe(v.string(), v.description('The name of this resource.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/api/:backendEnvironmentName/getModels',
    sValidator('param', v.object({ appId: v.string(), backendEnvironmentName: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({ resourceName: v.pipe(v.string(), v.description('The name of this resource.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/auth/:backendEnvironmentName/details',
    sValidator('param', v.object({ appId: v.string(), backendEnvironmentName: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({ resourceName: v.pipe(v.string(), v.description('The name of this resource.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/backend/:appId/job/:backendEnvironmentName/:jobId',
    sValidator(
      'param',
      v.object({ appId: v.string(), backendEnvironmentName: v.string(), jobId: v.string() }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/job/:backendEnvironmentName/:jobId',
    sValidator(
      'param',
      v.object({ appId: v.string(), backendEnvironmentName: v.string(), jobId: v.string() }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          operation: v.pipe(
            v.string(),
            v.description(
              'Filters the list of response objects to include only those with the specified operation name.',
            ),
          ),
          status: v.pipe(
            v.string(),
            v.description(
              'Filters the list of response objects to include only those with the specified status.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/storage/:backendEnvironmentName/details',
    sValidator('param', v.object({ appId: v.string(), backendEnvironmentName: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        resourceName: v.pipe(v.string(), v.description('The name of the storage resource.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/backend/:appId/challenge/:sessionId',
    sValidator('param', v.object({ appId: v.string(), sessionId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/auth/:backendEnvironmentName/import',
    sValidator('param', v.object({ appId: v.string(), backendEnvironmentName: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        identityPoolId: v.optional(
          v.pipe(v.string(), v.description('The ID of the Amazon Cognito identity pool.')),
        ),
        nativeClientId: v.pipe(
          v.string(),
          v.description('The ID of the Amazon Cognito native client.'),
        ),
        userPoolId: v.pipe(v.string(), v.description('The ID of the Amazon Cognito user pool.')),
        webClientId: v.pipe(v.string(), v.description('The ID of the Amazon Cognito web client.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/storage/:backendEnvironmentName/import',
    sValidator('param', v.object({ appId: v.string(), backendEnvironmentName: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        bucketName: v.optional(v.pipe(v.string(), v.description('The name of the S3 bucket.'))),
        serviceName: v.pipe(v.literal('S3'), v.description('The name of the storage service.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/job/:backendEnvironmentName',
    sValidator('param', v.object({ appId: v.string(), backendEnvironmentName: v.string() })),
    sValidator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          jobId: v.pipe(v.string(), v.description('The ID for the job.')),
          maxResults: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(25)),
            v.description('The maximum number of results that you want in the response.'),
          ),
          nextToken: v.pipe(v.string(), v.description('The token for the next set of results.')),
          operation: v.pipe(
            v.string(),
            v.description(
              'Filters the list of response objects to include only those with the specified operation name.',
            ),
          ),
          status: v.pipe(
            v.string(),
            v.description(
              'Filters the list of response objects to include only those with the specified status.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/remove',
    sValidator('param', v.object({ appId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          cleanAmplifyApp: v.pipe(
            v.boolean(),
            v.description('Cleans up the Amplify Console app if this value is set to true.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/config/remove',
    sValidator('param', v.object({ appId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/api/:backendEnvironmentName',
    sValidator('param', v.object({ appId: v.string(), backendEnvironmentName: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        resourceConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                AdditionalAuthTypes: v.intersect([
                  ListOfBackendAPIAuthTypeSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Additional authentication methods used to interact with your data models.',
                    ),
                  ),
                ]),
                ApiName: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The API name used to interact with the data model, configured as a part of your Amplify project.',
                    ),
                  ),
                ]),
                ConflictResolution: v.intersect([
                  BackendAPIConflictResolutionSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The conflict resolution strategy for your data stored in the data models.',
                    ),
                  ),
                ]),
                DefaultAuthType: v.intersect([
                  BackendAPIAuthTypeSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The default authentication type for interacting with the configured data models in your Amplify project.',
                    ),
                  ),
                ]),
                Service: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The service used to provision and interact with the data model.',
                    ),
                  ),
                ]),
                TransformSchema: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The definition of the data model in the annotated transform of the GraphQL schema.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'The resource config for the data model, configured as a part of the Amplify project.',
            ),
          ),
        ),
        resourceName: v.pipe(v.string(), v.description('The name of this resource.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/auth/:backendEnvironmentName',
    sValidator('param', v.object({ appId: v.string(), backendEnvironmentName: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        resourceConfig: v.pipe(
          v.partial(
            v.object({
              AuthResources: v.intersect([
                AuthResourcesSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Defines the service name to use when configuring an authentication resource in your Amplify project.',
                  ),
                ),
              ]),
              IdentityPoolConfigs: v.intersect([
                UpdateBackendAuthIdentityPoolConfigSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Describes the authorization configuration for the Amazon Cognito identity pool, provisioned as a part of your auth resource in the Amplify project.',
                  ),
                ),
              ]),
              Service: v.intersect([
                ServiceSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Defines the service name to use when configuring an authentication resource in your Amplify project.',
                  ),
                ),
              ]),
              UserPoolConfigs: v.intersect([
                UpdateBackendAuthUserPoolConfigSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Describes the authentication configuration for the Amazon Cognito user pool, provisioned as a part of your auth resource in the Amplify project.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Defines the resource configuration when updating an authentication resource in your Amplify project.',
          ),
        ),
        resourceName: v.pipe(v.string(), v.description('The name of this resource.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/config/update',
    sValidator('param', v.object({ appId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          loginAuthConfig: v.pipe(
            v.partial(
              v.object({
                AwsCognitoIdentityPoolId: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The Amazon Cognito identity pool ID used for the Amplify Admin UI login authorization.',
                    ),
                  ),
                ]),
                AwsCognitoRegion: v.intersect([
                  StringSchema,
                  v.pipe(v.any(), v.description('The AWS Region for the Amplify Admin UI login.')),
                ]),
                AwsUserPoolsId: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The Amazon Cognito user pool ID used for Amplify Admin UI login authentication.',
                    ),
                  ),
                ]),
                AwsUserPoolsWebClientId: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description('The web client ID for the Amazon Cognito user pools.'),
                  ),
                ]),
              }),
            ),
            v.description('The request object for this operation.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/storage/:backendEnvironmentName',
    sValidator('param', v.object({ appId: v.string(), backendEnvironmentName: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        resourceConfig: v.pipe(
          v.partial(
            v.object({
              Permissions: v.intersect([
                BackendStoragePermissionsSchema,
                v.pipe(
                  v.any(),
                  v.description('The authorization configuration for the storage S3 bucket.'),
                ),
              ]),
              ServiceName: v.intersect([
                ServiceNameSchema,
                v.pipe(v.any(), v.description('The name of the storage service.')),
              ]),
            }),
          ),
          v.description('The resource configuration for updating backend storage.'),
        ),
        resourceName: v.pipe(v.string(), v.description('The name of the storage resource.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

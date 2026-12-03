import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  CloneBackendResponseSchema,
  NotFoundExceptionSchema,
  GatewayTimeoutExceptionSchema,
  TooManyRequestsExceptionSchema,
  BadRequestExceptionSchema,
  CreateBackendResponseSchema,
  CreateBackendAPIResponseSchema,
  ListOfBackendAPIAuthTypeSchema,
  StringSchema,
  BackendAPIConflictResolutionSchema,
  BackendAPIAuthTypeSchema,
  CreateBackendAuthResponseSchema,
  AuthResourcesSchema,
  CreateBackendAuthIdentityPoolConfigSchema,
  ServiceSchema,
  CreateBackendAuthUserPoolConfigSchema,
  CreateBackendConfigResponseSchema,
  CreateBackendStorageResponseSchema,
  BackendStoragePermissionsSchema,
  ServiceNameSchema,
  CreateTokenResponseSchema,
  DeleteBackendResponseSchema,
  DeleteBackendAPIResponseSchema,
  DeleteBackendAuthResponseSchema,
  DeleteBackendStorageResponseSchema,
  DeleteTokenResponseSchema,
  GenerateBackendAPIModelsResponseSchema,
  GetBackendResponseSchema,
  GetBackendAPIResponseSchema,
  GetBackendAPIModelsResponseSchema,
  GetBackendAuthResponseSchema,
  GetBackendJobResponseSchema,
  GetBackendStorageResponseSchema,
  GetTokenResponseSchema,
  ImportBackendAuthResponseSchema,
  ImportBackendStorageResponseSchema,
  ListBackendJobsResponseSchema,
  RemoveAllBackendsResponseSchema,
  RemoveBackendConfigResponseSchema,
  UpdateBackendAPIResponseSchema,
  UpdateBackendAuthResponseSchema,
  UpdateBackendAuthIdentityPoolConfigSchema,
  UpdateBackendAuthUserPoolConfigSchema,
  UpdateBackendConfigResponseSchema,
  UpdateBackendJobResponseSchema,
  UpdateBackendStorageResponseSchema,
} from '../components'

export const backendHandler = new Hono()
  .post(
    '/backend/:appId/environments/:backendEnvironmentName/clone',
    describeRoute({
      operationId: 'CloneBackend',
      description: 'This operation clones an existing backend.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CloneBackendResponseSchema) } },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'GatewayTimeoutException',
          content: { 'application/json': { schema: resolver(GatewayTimeoutExceptionSchema) } },
        },
        '482': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '483': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
      },
    }),
    validator('param', v.object({ appId: v.string(), backendEnvironmentName: v.string() })),
    validator(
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
    validator(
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
    describeRoute({
      operationId: 'CreateBackend',
      description:
        'This operation creates a backend for an Amplify app. Backends are automatically created at the time of app creation.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateBackendResponseSchema) } },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'GatewayTimeoutException',
          content: { 'application/json': { schema: resolver(GatewayTimeoutExceptionSchema) } },
        },
        '482': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '483': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
      },
    }),
    validator(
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
    validator(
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
    describeRoute({
      operationId: 'CreateBackendAPI',
      description: 'Creates a new backend API resource.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateBackendAPIResponseSchema) } },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'GatewayTimeoutException',
          content: { 'application/json': { schema: resolver(GatewayTimeoutExceptionSchema) } },
        },
        '482': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '483': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
      },
    }),
    validator('param', v.object({ appId: v.string() })),
    validator(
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
    validator(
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
    describeRoute({
      operationId: 'CreateBackendAuth',
      description: 'Creates a new backend authentication resource.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateBackendAuthResponseSchema) } },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'GatewayTimeoutException',
          content: { 'application/json': { schema: resolver(GatewayTimeoutExceptionSchema) } },
        },
        '482': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '483': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
      },
    }),
    validator('param', v.object({ appId: v.string() })),
    validator(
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
    validator(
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
    describeRoute({
      operationId: 'CreateBackendConfig',
      description: 'Creates a config object for a backend.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateBackendConfigResponseSchema) } },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'GatewayTimeoutException',
          content: { 'application/json': { schema: resolver(GatewayTimeoutExceptionSchema) } },
        },
        '482': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '483': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
      },
    }),
    validator('param', v.object({ appId: v.string() })),
    validator(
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
    validator(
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
    describeRoute({
      operationId: 'CreateBackendStorage',
      description: 'Creates a backend storage resource.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateBackendStorageResponseSchema) } },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'GatewayTimeoutException',
          content: { 'application/json': { schema: resolver(GatewayTimeoutExceptionSchema) } },
        },
        '482': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '483': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
      },
    }),
    validator('param', v.object({ appId: v.string() })),
    validator(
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
    validator(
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
    describeRoute({
      operationId: 'CreateToken',
      description:
        'Generates a one-time challenge code to authenticate a user into your Amplify Admin UI.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateTokenResponseSchema) } },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'GatewayTimeoutException',
          content: { 'application/json': { schema: resolver(GatewayTimeoutExceptionSchema) } },
        },
        '482': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '483': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
      },
    }),
    validator('param', v.object({ appId: v.string() })),
    validator(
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
    describeRoute({
      operationId: 'DeleteBackend',
      description: 'Removes an existing environment from your Amplify project.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeleteBackendResponseSchema) } },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'GatewayTimeoutException',
          content: { 'application/json': { schema: resolver(GatewayTimeoutExceptionSchema) } },
        },
        '482': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '483': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
      },
    }),
    validator('param', v.object({ appId: v.string(), backendEnvironmentName: v.string() })),
    validator(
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
    describeRoute({
      operationId: 'DeleteBackendAPI',
      description: 'Deletes an existing backend API resource.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeleteBackendAPIResponseSchema) } },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'GatewayTimeoutException',
          content: { 'application/json': { schema: resolver(GatewayTimeoutExceptionSchema) } },
        },
        '482': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '483': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
      },
    }),
    validator('param', v.object({ appId: v.string(), backendEnvironmentName: v.string() })),
    validator(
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
    validator(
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
    describeRoute({
      operationId: 'DeleteBackendAuth',
      description: 'Deletes an existing backend authentication resource.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeleteBackendAuthResponseSchema) } },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'GatewayTimeoutException',
          content: { 'application/json': { schema: resolver(GatewayTimeoutExceptionSchema) } },
        },
        '482': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '483': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
      },
    }),
    validator('param', v.object({ appId: v.string(), backendEnvironmentName: v.string() })),
    validator(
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
    validator(
      'json',
      v.object({ resourceName: v.pipe(v.string(), v.description('The name of this resource.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/storage/:backendEnvironmentName/remove',
    describeRoute({
      operationId: 'DeleteBackendStorage',
      description: 'Removes the specified backend storage resource.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeleteBackendStorageResponseSchema) } },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'GatewayTimeoutException',
          content: { 'application/json': { schema: resolver(GatewayTimeoutExceptionSchema) } },
        },
        '482': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '483': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
      },
    }),
    validator('param', v.object({ appId: v.string(), backendEnvironmentName: v.string() })),
    validator(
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
    validator(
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
    describeRoute({
      operationId: 'DeleteToken',
      description: 'Deletes the challenge token based on the given appId and sessionId.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeleteTokenResponseSchema) } },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'GatewayTimeoutException',
          content: { 'application/json': { schema: resolver(GatewayTimeoutExceptionSchema) } },
        },
        '482': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '483': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
      },
    }),
    validator('param', v.object({ appId: v.string(), sessionId: v.string() })),
    validator(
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
    describeRoute({
      operationId: 'GenerateBackendAPIModels',
      description: 'Generates a model schema for an existing backend API resource.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(GenerateBackendAPIModelsResponseSchema) },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'GatewayTimeoutException',
          content: { 'application/json': { schema: resolver(GatewayTimeoutExceptionSchema) } },
        },
        '482': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '483': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
      },
    }),
    validator('param', v.object({ appId: v.string(), backendEnvironmentName: v.string() })),
    validator(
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
    validator(
      'json',
      v.object({ resourceName: v.pipe(v.string(), v.description('The name of this resource.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/details',
    describeRoute({
      operationId: 'GetBackend',
      description: 'Provides project-level details for your Amplify UI project.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetBackendResponseSchema) } },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'GatewayTimeoutException',
          content: { 'application/json': { schema: resolver(GatewayTimeoutExceptionSchema) } },
        },
        '482': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '483': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
      },
    }),
    validator('param', v.object({ appId: v.string() })),
    validator(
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
    validator(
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
    describeRoute({
      operationId: 'GetBackendAPI',
      description: 'Gets the details for a backend API.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetBackendAPIResponseSchema) } },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'GatewayTimeoutException',
          content: { 'application/json': { schema: resolver(GatewayTimeoutExceptionSchema) } },
        },
        '482': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '483': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
      },
    }),
    validator('param', v.object({ appId: v.string(), backendEnvironmentName: v.string() })),
    validator(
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
    validator(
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
    describeRoute({
      operationId: 'GetBackendAPIModels',
      description: 'Gets a model introspection schema for an existing backend API resource.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetBackendAPIModelsResponseSchema) } },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'GatewayTimeoutException',
          content: { 'application/json': { schema: resolver(GatewayTimeoutExceptionSchema) } },
        },
        '482': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '483': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
      },
    }),
    validator('param', v.object({ appId: v.string(), backendEnvironmentName: v.string() })),
    validator(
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
    validator(
      'json',
      v.object({ resourceName: v.pipe(v.string(), v.description('The name of this resource.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backend/:appId/auth/:backendEnvironmentName/details',
    describeRoute({
      operationId: 'GetBackendAuth',
      description: 'Gets a backend auth details.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetBackendAuthResponseSchema) } },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'GatewayTimeoutException',
          content: { 'application/json': { schema: resolver(GatewayTimeoutExceptionSchema) } },
        },
        '482': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '483': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
      },
    }),
    validator('param', v.object({ appId: v.string(), backendEnvironmentName: v.string() })),
    validator(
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
    validator(
      'json',
      v.object({ resourceName: v.pipe(v.string(), v.description('The name of this resource.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/backend/:appId/job/:backendEnvironmentName/:jobId',
    describeRoute({
      operationId: 'GetBackendJob',
      description: 'Returns information about a specific job.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetBackendJobResponseSchema) } },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'GatewayTimeoutException',
          content: { 'application/json': { schema: resolver(GatewayTimeoutExceptionSchema) } },
        },
        '482': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '483': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({ appId: v.string(), backendEnvironmentName: v.string(), jobId: v.string() }),
    ),
    validator(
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
    describeRoute({
      operationId: 'UpdateBackendJob',
      description: 'Updates a specific job.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateBackendJobResponseSchema) } },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'GatewayTimeoutException',
          content: { 'application/json': { schema: resolver(GatewayTimeoutExceptionSchema) } },
        },
        '482': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '483': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({ appId: v.string(), backendEnvironmentName: v.string(), jobId: v.string() }),
    ),
    validator(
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
    validator(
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
    describeRoute({
      operationId: 'GetBackendStorage',
      description: 'Gets details for a backend storage resource.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetBackendStorageResponseSchema) } },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'GatewayTimeoutException',
          content: { 'application/json': { schema: resolver(GatewayTimeoutExceptionSchema) } },
        },
        '482': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '483': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
      },
    }),
    validator('param', v.object({ appId: v.string(), backendEnvironmentName: v.string() })),
    validator(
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
    validator(
      'json',
      v.object({
        resourceName: v.pipe(v.string(), v.description('The name of the storage resource.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/backend/:appId/challenge/:sessionId',
    describeRoute({
      operationId: 'GetToken',
      description: 'Gets the challenge token based on the given appId and sessionId.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetTokenResponseSchema) } },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'GatewayTimeoutException',
          content: { 'application/json': { schema: resolver(GatewayTimeoutExceptionSchema) } },
        },
        '482': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '483': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
      },
    }),
    validator('param', v.object({ appId: v.string(), sessionId: v.string() })),
    validator(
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
    describeRoute({
      operationId: 'ImportBackendAuth',
      description: 'Imports an existing backend authentication resource.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ImportBackendAuthResponseSchema) } },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'GatewayTimeoutException',
          content: { 'application/json': { schema: resolver(GatewayTimeoutExceptionSchema) } },
        },
        '482': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '483': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
      },
    }),
    validator('param', v.object({ appId: v.string(), backendEnvironmentName: v.string() })),
    validator(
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
    validator(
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
    describeRoute({
      operationId: 'ImportBackendStorage',
      description: 'Imports an existing backend storage resource.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ImportBackendStorageResponseSchema) } },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'GatewayTimeoutException',
          content: { 'application/json': { schema: resolver(GatewayTimeoutExceptionSchema) } },
        },
        '482': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '483': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
      },
    }),
    validator('param', v.object({ appId: v.string(), backendEnvironmentName: v.string() })),
    validator(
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
    validator(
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
    describeRoute({
      operationId: 'ListBackendJobs',
      description: 'Lists the jobs for the backend of an Amplify app.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListBackendJobsResponseSchema) } },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'GatewayTimeoutException',
          content: { 'application/json': { schema: resolver(GatewayTimeoutExceptionSchema) } },
        },
        '482': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '483': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
      },
    }),
    validator('param', v.object({ appId: v.string(), backendEnvironmentName: v.string() })),
    validator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
    validator(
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
    validator(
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
    describeRoute({
      operationId: 'RemoveAllBackends',
      description: 'Removes all backend environments from your Amplify project.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(RemoveAllBackendsResponseSchema) } },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'GatewayTimeoutException',
          content: { 'application/json': { schema: resolver(GatewayTimeoutExceptionSchema) } },
        },
        '482': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '483': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
      },
    }),
    validator('param', v.object({ appId: v.string() })),
    validator(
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
    validator(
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
    describeRoute({
      operationId: 'RemoveBackendConfig',
      description: 'Removes the AWS resources required to access the Amplify Admin UI.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(RemoveBackendConfigResponseSchema) } },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'GatewayTimeoutException',
          content: { 'application/json': { schema: resolver(GatewayTimeoutExceptionSchema) } },
        },
        '482': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '483': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
      },
    }),
    validator('param', v.object({ appId: v.string() })),
    validator(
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
    describeRoute({
      operationId: 'UpdateBackendAPI',
      description: 'Updates an existing backend API resource.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateBackendAPIResponseSchema) } },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'GatewayTimeoutException',
          content: { 'application/json': { schema: resolver(GatewayTimeoutExceptionSchema) } },
        },
        '482': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '483': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
      },
    }),
    validator('param', v.object({ appId: v.string(), backendEnvironmentName: v.string() })),
    validator(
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
    validator(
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
    describeRoute({
      operationId: 'UpdateBackendAuth',
      description: 'Updates an existing backend authentication resource.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateBackendAuthResponseSchema) } },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'GatewayTimeoutException',
          content: { 'application/json': { schema: resolver(GatewayTimeoutExceptionSchema) } },
        },
        '482': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '483': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
      },
    }),
    validator('param', v.object({ appId: v.string(), backendEnvironmentName: v.string() })),
    validator(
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
    validator(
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
    describeRoute({
      operationId: 'UpdateBackendConfig',
      description: 'Updates the AWS resources required to access the Amplify Admin UI.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateBackendConfigResponseSchema) } },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'GatewayTimeoutException',
          content: { 'application/json': { schema: resolver(GatewayTimeoutExceptionSchema) } },
        },
        '482': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '483': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
      },
    }),
    validator('param', v.object({ appId: v.string() })),
    validator(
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
    validator(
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
    describeRoute({
      operationId: 'UpdateBackendStorage',
      description: 'Updates an existing backend storage resource.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateBackendStorageResponseSchema) } },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'GatewayTimeoutException',
          content: { 'application/json': { schema: resolver(GatewayTimeoutExceptionSchema) } },
        },
        '482': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '483': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
      },
    }),
    validator('param', v.object({ appId: v.string(), backendEnvironmentName: v.string() })),
    validator(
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
    validator(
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

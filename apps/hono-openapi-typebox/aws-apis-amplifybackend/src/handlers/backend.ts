import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const backendHandler = new Hono()
  .post(
    '/backend/:appId/environments/:backendEnvironmentName/clone',
    describeRoute({
      operationId: 'CloneBackend',
      description: 'This operation clones an existing backend.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CloneBackendResponseSchema)),
            },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'GatewayTimeoutException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GatewayTimeoutExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ appId: Type.String(), backendEnvironmentName: Type.String() }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          targetEnvironmentName: Type.String({
            description: 'The name of the destination backend environment to be created.',
          }),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateBackendResponseSchema)),
            },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'GatewayTimeoutException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GatewayTimeoutExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateBackendAPIResponseSchema)),
            },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'GatewayTimeoutException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GatewayTimeoutExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ appId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateBackendAuthResponseSchema)),
            },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'GatewayTimeoutException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GatewayTimeoutExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ appId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateBackendConfigResponseSchema)),
            },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'GatewayTimeoutException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GatewayTimeoutExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ appId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          backendManagerAppId: Type.Optional(
            Type.String({ description: 'The app ID for the backend manager.' }),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateBackendStorageResponseSchema)),
            },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'GatewayTimeoutException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GatewayTimeoutExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ appId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CreateTokenResponseSchema)) },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'GatewayTimeoutException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GatewayTimeoutExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ appId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteBackendResponseSchema)),
            },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'GatewayTimeoutException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GatewayTimeoutExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ appId: Type.String(), backendEnvironmentName: Type.String() }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteBackendAPIResponseSchema)),
            },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'GatewayTimeoutException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GatewayTimeoutExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ appId: Type.String(), backendEnvironmentName: Type.String() }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
                      description:
                        'The service used to provision and interact with the data model.',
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteBackendAuthResponseSchema)),
            },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'GatewayTimeoutException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GatewayTimeoutExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ appId: Type.String(), backendEnvironmentName: Type.String() }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ resourceName: Type.String({ description: 'The name of this resource.' }) }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteBackendStorageResponseSchema)),
            },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'GatewayTimeoutException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GatewayTimeoutExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ appId: Type.String(), backendEnvironmentName: Type.String() }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          resourceName: Type.String({ description: 'The name of the storage resource.' }),
          serviceName: Type.Literal('S3', { description: 'The name of the storage service.' }),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DeleteTokenResponseSchema)) },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'GatewayTimeoutException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GatewayTimeoutExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ appId: Type.String(), sessionId: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(GenerateBackendAPIModelsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'GatewayTimeoutException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GatewayTimeoutExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ appId: Type.String(), backendEnvironmentName: Type.String() }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ resourceName: Type.String({ description: 'The name of this resource.' }) }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GetBackendResponseSchema)) },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'GatewayTimeoutException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GatewayTimeoutExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ appId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          backendEnvironmentName: Type.Optional(
            Type.String({ description: 'The name of the backend environment.' }),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetBackendAPIResponseSchema)),
            },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'GatewayTimeoutException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GatewayTimeoutExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ appId: Type.String(), backendEnvironmentName: Type.String() }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
                      description:
                        'The service used to provision and interact with the data model.',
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetBackendAPIModelsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'GatewayTimeoutException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GatewayTimeoutExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ appId: Type.String(), backendEnvironmentName: Type.String() }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ resourceName: Type.String({ description: 'The name of this resource.' }) }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetBackendAuthResponseSchema)),
            },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'GatewayTimeoutException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GatewayTimeoutExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ appId: Type.String(), backendEnvironmentName: Type.String() }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ resourceName: Type.String({ description: 'The name of this resource.' }) }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetBackendJobResponseSchema)),
            },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'GatewayTimeoutException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GatewayTimeoutExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          appId: Type.String(),
          backendEnvironmentName: Type.String(),
          jobId: Type.String(),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateBackendJobResponseSchema)),
            },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'GatewayTimeoutException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GatewayTimeoutExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          appId: Type.String(),
          backendEnvironmentName: Type.String(),
          jobId: Type.String(),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetBackendStorageResponseSchema)),
            },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'GatewayTimeoutException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GatewayTimeoutExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ appId: Type.String(), backendEnvironmentName: Type.String() }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          resourceName: Type.String({ description: 'The name of the storage resource.' }),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GetTokenResponseSchema)) },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'GatewayTimeoutException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GatewayTimeoutExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ appId: Type.String(), sessionId: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ImportBackendAuthResponseSchema)),
            },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'GatewayTimeoutException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GatewayTimeoutExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ appId: Type.String(), backendEnvironmentName: Type.String() }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          identityPoolId: Type.Optional(
            Type.String({ description: 'The ID of the Amazon Cognito identity pool.' }),
          ),
          nativeClientId: Type.String({
            description: 'The ID of the Amazon Cognito native client.',
          }),
          userPoolId: Type.String({ description: 'The ID of the Amazon Cognito user pool.' }),
          webClientId: Type.String({ description: 'The ID of the Amazon Cognito web client.' }),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ImportBackendStorageResponseSchema)),
            },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'GatewayTimeoutException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GatewayTimeoutExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ appId: Type.String(), backendEnvironmentName: Type.String() }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          bucketName: Type.Optional(Type.String({ description: 'The name of the S3 bucket.' })),
          serviceName: Type.Literal('S3', { description: 'The name of the storage service.' }),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListBackendJobsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'GatewayTimeoutException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GatewayTimeoutExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ appId: Type.String(), backendEnvironmentName: Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          MaxResults: Type.Optional(Type.String()),
          NextToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RemoveAllBackendsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'GatewayTimeoutException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GatewayTimeoutExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ appId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          cleanAmplifyApp: Type.Optional(
            Type.Boolean({
              description: 'Cleans up the Amplify Console app if this value is set to true.',
            }),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RemoveBackendConfigResponseSchema)),
            },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'GatewayTimeoutException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GatewayTimeoutExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ appId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateBackendAPIResponseSchema)),
            },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'GatewayTimeoutException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GatewayTimeoutExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ appId: Type.String(), backendEnvironmentName: Type.String() }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
                      description:
                        'The service used to provision and interact with the data model.',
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateBackendAuthResponseSchema)),
            },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'GatewayTimeoutException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GatewayTimeoutExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ appId: Type.String(), backendEnvironmentName: Type.String() }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateBackendConfigResponseSchema)),
            },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'GatewayTimeoutException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GatewayTimeoutExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ appId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
                    Type.Any({
                      description: 'The web client ID for the Amazon Cognito user pools.',
                    }),
                  ]),
                ),
              },
              { description: 'The request object for this operation.' },
            ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateBackendStorageResponseSchema)),
            },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'GatewayTimeoutException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GatewayTimeoutExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ appId: Type.String(), backendEnvironmentName: Type.String() }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  TagSchema,
  ValidationExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InternalServerExceptionSchema,
  ThrottlingExceptionSchema,
  ConflictExceptionSchema,
  AccessDeniedExceptionSchema,
  CreateNetworkAnalyzerConfigurationResponseSchema,
  WirelessDeviceFrameInfoSchema,
  LogLevelSchema,
  WirelessDeviceIdSchema,
  WirelessGatewayIdSchema,
  DeleteNetworkAnalyzerConfigurationResponseSchema,
  GetNetworkAnalyzerConfigurationResponseSchema,
  ListNetworkAnalyzerConfigurationsResponseSchema,
  UpdateNetworkAnalyzerConfigurationResponseSchema,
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

export const networkAnalyzerConfigurationsHandler = new Hono()
  .get(
    '/network-analyzer-configurations',
    describeRoute({
      operationId: 'ListNetworkAnalyzerConfigurations',
      description: 'Lists the network analyzer configurations.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListNetworkAnalyzerConfigurationsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '481': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          nextToken: Type.Optional(Type.String({ maxLength: 4096 })),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/network-analyzer-configurations',
    describeRoute({
      operationId: 'CreateNetworkAnalyzerConfiguration',
      description: 'Creates a new network analyzer configuration.',
      responses: {
        '201': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(CreateNetworkAnalyzerConfigurationResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '484': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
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
          Name: Type.String({
            pattern: '[a-zA-Z0-9-_]+',
            minLength: 1,
            maxLength: 1024,
            description: 'Name of the network analyzer configuration.',
          }),
          TraceContent: Type.Optional(
            Type.Object(
              {
                WirelessDeviceFrameInfo: Type.Optional(WirelessDeviceFrameInfoSchema),
                LogLevel: Type.Optional(LogLevelSchema),
              },
              {
                description:
                  'Trace content for your wireless gateway and wireless device resources.',
              },
            ),
          ),
          WirelessDevices: Type.Optional(
            Type.Array(WirelessDeviceIdSchema, {
              minItems: 0,
              maxItems: 250,
              description:
                'Wireless device resources to add to the network analyzer configuration. Provide the <code>WirelessDeviceId</code> of the resource to add in the input array.',
            }),
          ),
          WirelessGateways: Type.Optional(
            Type.Array(WirelessGatewayIdSchema, {
              description:
                'Wireless gateway resources to add to the network analyzer configuration. Provide the <code>WirelessGatewayId</code> of the resource to add in the input array.',
            }),
          ),
          Description: Type.Optional(
            Type.String({ maxLength: 2048, description: 'The description of the new resource.' }),
          ),
          Tags: Type.Optional(
            Type.Array(TagSchema, {
              minItems: 0,
              maxItems: 200,
              description:
                'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
            }),
          ),
          ClientRequestToken: Type.Optional(
            Type.String({
              pattern: '^[a-zA-Z0-9-_]+$',
              minLength: 1,
              maxLength: 64,
              description:
                'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/network-analyzer-configurations/:ConfigurationName',
    describeRoute({
      operationId: 'GetNetworkAnalyzerConfiguration',
      description: 'Get network analyzer configuration.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetNetworkAnalyzerConfigurationResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '481': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          ConfigurationName: Type.String({
            pattern: '[a-zA-Z0-9-_]+',
            minLength: 1,
            maxLength: 1024,
            description: 'Name of the network analyzer configuration.',
          }),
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
  .delete(
    '/network-analyzer-configurations/:ConfigurationName',
    describeRoute({
      operationId: 'DeleteNetworkAnalyzerConfiguration',
      description: 'Deletes a network analyzer configuration.',
      responses: {
        '204': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(DeleteNetworkAnalyzerConfigurationResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '485': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          ConfigurationName: Type.String({
            pattern: '[a-zA-Z0-9-_]+',
            minLength: 1,
            maxLength: 1024,
            description: 'Name of the network analyzer configuration.',
          }),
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
  .patch(
    '/network-analyzer-configurations/:ConfigurationName',
    describeRoute({
      operationId: 'UpdateNetworkAnalyzerConfiguration',
      description: 'Update network analyzer configuration.',
      responses: {
        '204': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(UpdateNetworkAnalyzerConfigurationResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '481': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          ConfigurationName: Type.String({
            pattern: '[a-zA-Z0-9-_]+',
            minLength: 1,
            maxLength: 1024,
            description: 'Name of the network analyzer configuration.',
          }),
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
          TraceContent: Type.Optional(
            Type.Object(
              {
                WirelessDeviceFrameInfo: Type.Optional(WirelessDeviceFrameInfoSchema),
                LogLevel: Type.Optional(LogLevelSchema),
              },
              {
                description:
                  'Trace content for your wireless gateway and wireless device resources.',
              },
            ),
          ),
          WirelessDevicesToAdd: Type.Optional(
            Type.Array(WirelessDeviceIdSchema, {
              minItems: 0,
              maxItems: 250,
              description:
                'Wireless device resources to add to the network analyzer configuration. Provide the <code>WirelessDeviceId</code> of the resource to add in the input array.',
            }),
          ),
          WirelessDevicesToRemove: Type.Optional(
            Type.Array(WirelessDeviceIdSchema, {
              minItems: 0,
              maxItems: 250,
              description:
                'Wireless device resources to remove from the network analyzer configuration. Provide the <code>WirelessDeviceId</code> of the resources to remove in the input array.',
            }),
          ),
          WirelessGatewaysToAdd: Type.Optional(
            Type.Array(WirelessGatewayIdSchema, {
              description:
                'Wireless gateway resources to add to the network analyzer configuration. Provide the <code>WirelessGatewayId</code> of the resource to add in the input array.',
            }),
          ),
          WirelessGatewaysToRemove: Type.Optional(
            Type.Array(WirelessGatewayIdSchema, {
              description:
                'Wireless gateway resources to remove from the network analyzer configuration. Provide the <code>WirelessGatewayId</code> of the resources to remove in the input array.',
            }),
          ),
          Description: Type.Optional(
            Type.String({ maxLength: 2048, description: 'The description of the new resource.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              schema: resolver(ListNetworkAnalyzerConfigurationsResponseSchema),
            },
          },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '481': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '482': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          maxResults: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(250),
            ),
            v.description('The maximum number of results to return in this operation.'),
          ),
          nextToken: v.pipe(v.string(), v.maxCodePoints(4096)),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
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
    '/network-analyzer-configurations',
    describeRoute({
      operationId: 'CreateNetworkAnalyzerConfiguration',
      description: 'Creates a new network analyzer configuration.',
      responses: {
        '201': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(CreateNetworkAnalyzerConfigurationResponseSchema),
            },
          },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '483': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '484': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '485': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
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
        Name: v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9-_]+/), v.minCodePoints(1), v.maxCodePoints(1024)),
          v.description('Name of the network analyzer configuration.'),
        ),
        TraceContent: v.optional(
          v.pipe(
            v.partial(
              v.object({
                WirelessDeviceFrameInfo: WirelessDeviceFrameInfoSchema,
                LogLevel: LogLevelSchema,
              }),
            ),
            v.description('Trace content for your wireless gateway and wireless device resources.'),
          ),
        ),
        WirelessDevices: v.optional(
          v.pipe(
            v.pipe(v.array(WirelessDeviceIdSchema), v.minLength(0), v.maxLength(250)),
            v.description(
              'Wireless device resources to add to the network analyzer configuration. Provide the <code>WirelessDeviceId</code> of the resource to add in the input array.',
            ),
          ),
        ),
        WirelessGateways: v.optional(
          v.pipe(
            v.array(WirelessGatewayIdSchema),
            v.description(
              'Wireless gateway resources to add to the network analyzer configuration. Provide the <code>WirelessGatewayId</code> of the resource to add in the input array.',
            ),
          ),
        ),
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(2048)),
            v.description('The description of the new resource.'),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(200)),
            v.description(
              'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
            ),
          ),
        ),
        ClientRequestToken: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[a-zA-Z0-9-_]+$/),
              v.minCodePoints(1),
              v.maxCodePoints(64),
            ),
            v.description(
              'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
            ),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(GetNetworkAnalyzerConfigurationResponseSchema) },
          },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '481': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '484': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        ConfigurationName: v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9-_]+/), v.minCodePoints(1), v.maxCodePoints(1024)),
          v.description('Name of the network analyzer configuration.'),
        ),
      }),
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
              schema: resolver(DeleteNetworkAnalyzerConfigurationResponseSchema),
            },
          },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '483': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '484': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '485': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        ConfigurationName: v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9-_]+/), v.minCodePoints(1), v.maxCodePoints(1024)),
          v.description('Name of the network analyzer configuration.'),
        ),
      }),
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
              schema: resolver(UpdateNetworkAnalyzerConfigurationResponseSchema),
            },
          },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '481': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '484': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        ConfigurationName: v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9-_]+/), v.minCodePoints(1), v.maxCodePoints(1024)),
          v.description('Name of the network analyzer configuration.'),
        ),
      }),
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
          TraceContent: v.pipe(
            v.partial(
              v.object({
                WirelessDeviceFrameInfo: WirelessDeviceFrameInfoSchema,
                LogLevel: LogLevelSchema,
              }),
            ),
            v.description('Trace content for your wireless gateway and wireless device resources.'),
          ),
          WirelessDevicesToAdd: v.pipe(
            v.pipe(v.array(WirelessDeviceIdSchema), v.minLength(0), v.maxLength(250)),
            v.description(
              'Wireless device resources to add to the network analyzer configuration. Provide the <code>WirelessDeviceId</code> of the resource to add in the input array.',
            ),
          ),
          WirelessDevicesToRemove: v.pipe(
            v.pipe(v.array(WirelessDeviceIdSchema), v.minLength(0), v.maxLength(250)),
            v.description(
              'Wireless device resources to remove from the network analyzer configuration. Provide the <code>WirelessDeviceId</code> of the resources to remove in the input array.',
            ),
          ),
          WirelessGatewaysToAdd: v.pipe(
            v.array(WirelessGatewayIdSchema),
            v.description(
              'Wireless gateway resources to add to the network analyzer configuration. Provide the <code>WirelessGatewayId</code> of the resource to add in the input array.',
            ),
          ),
          WirelessGatewaysToRemove: v.pipe(
            v.array(WirelessGatewayIdSchema),
            v.description(
              'Wireless gateway resources to remove from the network analyzer configuration. Provide the <code>WirelessGatewayId</code> of the resources to remove in the input array.',
            ),
          ),
          Description: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(2048)),
            v.description('The description of the new resource.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

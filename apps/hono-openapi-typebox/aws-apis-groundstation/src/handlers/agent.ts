import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InvalidParameterExceptionSchema,
  DependencyExceptionSchema,
  ResourceNotFoundExceptionSchema,
  GetAgentConfigurationResponseSchema,
  RegisterAgentResponseSchema,
  AgentCpuCoresListSchema,
  VersionStringSchema,
  ComponentVersionListSchema,
  InstanceIdSchema,
  InstanceTypeSchema,
  CapabilityArnListSchema,
  IpAddressListSchema,
  UpdateAgentStatusResponseSchema,
  SignatureMapSchema,
  AgentStatusSchema,
  ComponentStatusDataSchema,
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

export const agentHandler = new Hono()
  .get(
    '/agent/:agentId/configuration',
    describeRoute({
      operationId: 'GetAgentConfiguration',
      description:
        "<note> <p> For use by AWS Ground Station Agent and shouldn't be called directly.</p> </note> <p>Gets the latest configuration information for a registered agent.</p>",
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetAgentConfigurationResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidParameterException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'DependencyException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DependencyExceptionSchema)) },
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
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          agentId: Type.String({
            pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
            minLength: 1,
            maxLength: 128,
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
  .post(
    '/agent',
    describeRoute({
      operationId: 'RegisterAgent',
      description:
        "<note> <p> For use by AWS Ground Station Agent and shouldn't be called directly.</p> </note> <p> Registers a new agent with AWS Ground Station. </p>",
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RegisterAgentResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidParameterException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'DependencyException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DependencyExceptionSchema)) },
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
          agentDetails: Type.Object(
            {
              agentCpuCores: Type.Optional(
                Type.Intersect([
                  AgentCpuCoresListSchema,
                  Type.Any({ description: 'List of CPU cores reserved for the agent.' }),
                ]),
              ),
              agentVersion: Type.Optional(
                Type.Intersect([
                  VersionStringSchema,
                  Type.Any({ description: 'Current agent version.' }),
                ]),
              ),
              componentVersions: Type.Optional(
                Type.Intersect([
                  ComponentVersionListSchema,
                  Type.Any({ description: 'List of versions being used by agent components.' }),
                ]),
              ),
              instanceId: Type.Optional(
                Type.Intersect([
                  InstanceIdSchema,
                  Type.Any({ description: 'ID of EC2 instance agent is running on.' }),
                ]),
              ),
              instanceType: Type.Optional(
                Type.Intersect([
                  InstanceTypeSchema,
                  Type.Any({ description: 'Type of EC2 instance agent is running on.' }),
                ]),
              ),
              reservedCpuCores: Type.Optional(
                Type.Intersect([
                  AgentCpuCoresListSchema,
                  Type.Any({
                    description:
                      '<note> <p>This field should not be used. Use agentCpuCores instead.</p> </note> <p>List of CPU cores reserved for processes other than the agent running on the EC2 instance.</p>',
                  }),
                ]),
              ),
            },
            { description: 'Detailed information about the agent.' },
          ),
          discoveryData: Type.Object(
            {
              capabilityArns: Type.Optional(
                Type.Intersect([
                  CapabilityArnListSchema,
                  Type.Any({ description: 'List of capabilities to associate with agent.' }),
                ]),
              ),
              privateIpAddresses: Type.Optional(
                Type.Intersect([
                  IpAddressListSchema,
                  Type.Any({
                    description: 'List of private IP addresses to associate with agent.',
                  }),
                ]),
              ),
              publicIpAddresses: Type.Optional(
                Type.Intersect([
                  IpAddressListSchema,
                  Type.Any({ description: 'List of public IP addresses to associate with agent.' }),
                ]),
              ),
            },
            { description: 'Data for agent discovery.' },
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/agent/:agentId',
    describeRoute({
      operationId: 'UpdateAgentStatus',
      description:
        "<note> <p> For use by AWS Ground Station Agent and shouldn't be called directly.</p> </note> <p>Update the status of the agent.</p>",
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateAgentStatusResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidParameterException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'DependencyException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DependencyExceptionSchema)) },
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
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          agentId: Type.String({
            pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
            minLength: 1,
            maxLength: 128,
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
          aggregateStatus: Type.Object(
            {
              signatureMap: Type.Optional(
                Type.Intersect([
                  SignatureMapSchema,
                  Type.Any({ description: 'Sparse map of failure signatures.' }),
                ]),
              ),
              status: Type.Optional(
                Type.Intersect([AgentStatusSchema, Type.Any({ description: 'Aggregate status.' })]),
              ),
            },
            { description: 'Aggregate status of Agent components.' },
          ),
          componentStatuses: Type.Array(ComponentStatusDataSchema, {
            minItems: 0,
            maxItems: 20,
            description: 'List of component statuses for agent.',
          }),
          taskId: Type.String({
            pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
            minLength: 1,
            maxLength: 128,
            description: 'GUID of agent task.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

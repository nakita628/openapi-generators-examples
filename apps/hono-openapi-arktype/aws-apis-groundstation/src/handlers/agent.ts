import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
            'application/json': { schema: resolver(GetAgentConfigurationResponseSchema) },
          },
        },
        '480': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '481': {
          description: 'DependencyException',
          content: { 'application/json': { schema: resolver(DependencyExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        agentId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    validator(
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
    '/agent',
    describeRoute({
      operationId: 'RegisterAgent',
      description:
        "<note> <p> For use by AWS Ground Station Agent and shouldn't be called directly.</p> </note> <p> Registers a new agent with AWS Ground Station. </p>",
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(RegisterAgentResponseSchema) } },
        },
        '480': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '481': {
          description: 'DependencyException',
          content: { 'application/json': { schema: resolver(DependencyExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
      },
    }),
    validator(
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
    validator(
      'json',
      type({
        agentDetails: type({
          'agentCpuCores?': type(AgentCpuCoresListSchema).and(
            type('unknown').describe('List of CPU cores reserved for the agent.'),
          ),
          'agentVersion?': type(VersionStringSchema).and(
            type('unknown').describe('Current agent version.'),
          ),
          'componentVersions?': type(ComponentVersionListSchema).and(
            type('unknown').describe('List of versions being used by agent components.'),
          ),
          'instanceId?': type(InstanceIdSchema).and(
            type('unknown').describe('ID of EC2 instance agent is running on.'),
          ),
          'instanceType?': type(InstanceTypeSchema).and(
            type('unknown').describe('Type of EC2 instance agent is running on.'),
          ),
          'reservedCpuCores?': type(AgentCpuCoresListSchema).and(
            type('unknown').describe(
              '<note> <p>This field should not be used. Use agentCpuCores instead.</p> </note> <p>List of CPU cores reserved for processes other than the agent running on the EC2 instance.</p>',
            ),
          ),
        }).describe('Detailed information about the agent.'),
        discoveryData: type({
          'capabilityArns?': type(CapabilityArnListSchema).and(
            type('unknown').describe('List of capabilities to associate with agent.'),
          ),
          'privateIpAddresses?': type(IpAddressListSchema).and(
            type('unknown').describe('List of private IP addresses to associate with agent.'),
          ),
          'publicIpAddresses?': type(IpAddressListSchema).and(
            type('unknown').describe('List of public IP addresses to associate with agent.'),
          ),
        }).describe('Data for agent discovery.'),
      }),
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
          content: { 'application/json': { schema: resolver(UpdateAgentStatusResponseSchema) } },
        },
        '480': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '481': {
          description: 'DependencyException',
          content: { 'application/json': { schema: resolver(DependencyExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        agentId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    validator(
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
    validator(
      'json',
      type({
        aggregateStatus: type({
          'signatureMap?': type(SignatureMapSchema).and(
            type('unknown').describe('Sparse map of failure signatures.'),
          ),
          'status?': type(AgentStatusSchema).and(type('unknown').describe('Aggregate status.')),
        }).describe('Aggregate status of Agent components.'),
        componentStatuses: type(type(ComponentStatusDataSchema).array())
          .and(type('0 <= unknown[] <= 20'))
          .describe('List of component statuses for agent.'),
        taskId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('GUID of agent task.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

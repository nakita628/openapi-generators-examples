import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        agentId: v.pipe(
          v.string(),
          v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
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
        agentDetails: v.pipe(
          v.partial(
            v.object({
              agentCpuCores: v.intersect([
                AgentCpuCoresListSchema,
                v.pipe(v.any(), v.description('List of CPU cores reserved for the agent.')),
              ]),
              agentVersion: v.intersect([
                VersionStringSchema,
                v.pipe(v.any(), v.description('Current agent version.')),
              ]),
              componentVersions: v.intersect([
                ComponentVersionListSchema,
                v.pipe(v.any(), v.description('List of versions being used by agent components.')),
              ]),
              instanceId: v.intersect([
                InstanceIdSchema,
                v.pipe(v.any(), v.description('ID of EC2 instance agent is running on.')),
              ]),
              instanceType: v.intersect([
                InstanceTypeSchema,
                v.pipe(v.any(), v.description('Type of EC2 instance agent is running on.')),
              ]),
              reservedCpuCores: v.intersect([
                AgentCpuCoresListSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<note> <p>This field should not be used. Use agentCpuCores instead.</p> </note> <p>List of CPU cores reserved for processes other than the agent running on the EC2 instance.</p>',
                  ),
                ),
              ]),
            }),
          ),
          v.description('Detailed information about the agent.'),
        ),
        discoveryData: v.pipe(
          v.partial(
            v.object({
              capabilityArns: v.intersect([
                CapabilityArnListSchema,
                v.pipe(v.any(), v.description('List of capabilities to associate with agent.')),
              ]),
              privateIpAddresses: v.intersect([
                IpAddressListSchema,
                v.pipe(
                  v.any(),
                  v.description('List of private IP addresses to associate with agent.'),
                ),
              ]),
              publicIpAddresses: v.intersect([
                IpAddressListSchema,
                v.pipe(
                  v.any(),
                  v.description('List of public IP addresses to associate with agent.'),
                ),
              ]),
            }),
          ),
          v.description('Data for agent discovery.'),
        ),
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
      v.object({
        agentId: v.pipe(
          v.string(),
          v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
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
      v.object({
        aggregateStatus: v.pipe(
          v.partial(
            v.object({
              signatureMap: v.intersect([
                SignatureMapSchema,
                v.pipe(v.any(), v.description('Sparse map of failure signatures.')),
              ]),
              status: v.intersect([
                AgentStatusSchema,
                v.pipe(v.any(), v.description('Aggregate status.')),
              ]),
            }),
          ),
          v.description('Aggregate status of Agent components.'),
        ),
        componentStatuses: v.pipe(
          v.pipe(v.array(ComponentStatusDataSchema), v.minLength(0), v.maxLength(20)),
          v.description('List of component statuses for agent.'),
        ),
        taskId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
          v.description('GUID of agent task.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

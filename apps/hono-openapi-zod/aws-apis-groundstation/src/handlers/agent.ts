import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        agentId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .min(1)
          .max(128),
      }),
    ),
    validator(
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
    validator(
      'json',
      z.object({
        agentDetails: z
          .object({
            agentCpuCores: z
              .intersection(
                AgentCpuCoresListSchema,
                z.any().meta({ description: 'List of CPU cores reserved for the agent.' }),
              )
              .exactOptional(),
            agentVersion: z
              .intersection(
                VersionStringSchema,
                z.any().meta({ description: 'Current agent version.' }),
              )
              .exactOptional(),
            componentVersions: z
              .intersection(
                ComponentVersionListSchema,
                z.any().meta({ description: 'List of versions being used by agent components.' }),
              )
              .exactOptional(),
            instanceId: z
              .intersection(
                InstanceIdSchema,
                z.any().meta({ description: 'ID of EC2 instance agent is running on.' }),
              )
              .exactOptional(),
            instanceType: z
              .intersection(
                InstanceTypeSchema,
                z.any().meta({ description: 'Type of EC2 instance agent is running on.' }),
              )
              .exactOptional(),
            reservedCpuCores: z
              .intersection(
                AgentCpuCoresListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<note> <p>This field should not be used. Use agentCpuCores instead.</p> </note> <p>List of CPU cores reserved for processes other than the agent running on the EC2 instance.</p>',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Detailed information about the agent.' }),
        discoveryData: z
          .object({
            capabilityArns: z
              .intersection(
                CapabilityArnListSchema,
                z.any().meta({ description: 'List of capabilities to associate with agent.' }),
              )
              .exactOptional(),
            privateIpAddresses: z
              .intersection(
                IpAddressListSchema,
                z
                  .any()
                  .meta({ description: 'List of private IP addresses to associate with agent.' }),
              )
              .exactOptional(),
            publicIpAddresses: z
              .intersection(
                IpAddressListSchema,
                z
                  .any()
                  .meta({ description: 'List of public IP addresses to associate with agent.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Data for agent discovery.' }),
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
      z.object({
        agentId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .min(1)
          .max(128),
      }),
    ),
    validator(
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
    validator(
      'json',
      z.object({
        aggregateStatus: z
          .object({
            signatureMap: z
              .intersection(
                SignatureMapSchema,
                z.any().meta({ description: 'Sparse map of failure signatures.' }),
              )
              .exactOptional(),
            status: z
              .intersection(AgentStatusSchema, z.any().meta({ description: 'Aggregate status.' }))
              .exactOptional(),
          })
          .meta({ description: 'Aggregate status of Agent components.' }),
        componentStatuses: z
          .array(ComponentStatusDataSchema)
          .min(0)
          .max(20)
          .meta({ description: 'List of component statuses for agent.' }),
        taskId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .min(1)
          .max(128)
          .meta({ description: 'GUID of agent task.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

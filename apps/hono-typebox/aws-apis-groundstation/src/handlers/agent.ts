import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  AgentCpuCoresListSchema,
  VersionStringSchema,
  ComponentVersionListSchema,
  InstanceIdSchema,
  InstanceTypeSchema,
  CapabilityArnListSchema,
  IpAddressListSchema,
  SignatureMapSchema,
  AgentStatusSchema,
  ComponentStatusDataSchema,
} from '../components'

export const agentHandler = new Hono()
  .get(
    '/agent/:agentId/configuration',
    tbValidator(
      'param',
      Type.Object({
        agentId: Type.String({
          pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
          minLength: 1,
          maxLength: 128,
        }),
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
    '/agent',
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
                Type.Any({ description: 'List of private IP addresses to associate with agent.' }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/agent/:agentId',
    tbValidator(
      'param',
      Type.Object({
        agentId: Type.String({
          pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
          minLength: 1,
          maxLength: 128,
        }),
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
    (c) => { throw new Error('Not implemented') },
  )

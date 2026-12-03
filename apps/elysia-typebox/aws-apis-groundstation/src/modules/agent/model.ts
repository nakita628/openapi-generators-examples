import { t, type UnwrapSchema } from 'elysia'
import {
  AgentCpuCoresListSchema,
  AgentStatusSchema,
  CapabilityArnListSchema,
  ComponentStatusDataSchema,
  ComponentVersionListSchema,
  InstanceIdSchema,
  InstanceTypeSchema,
  IpAddressListSchema,
  SignatureMapSchema,
  VersionStringSchema,
} from '../../components/schemas'

export const AgentModel = {
  GetAgentConfigurationParams: t.Object({
    agentId: t.String({
      pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
      minLength: 1,
      maxLength: 128,
    }),
  }),
  GetAgentConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  RegisterAgentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  RegisterAgentBody: t.Object({
    agentDetails: t.Object(
      {
        agentCpuCores: t.Optional(t.Intersect([AgentCpuCoresListSchema, t.Unknown()])),
        agentVersion: t.Optional(t.Intersect([VersionStringSchema, t.Unknown()])),
        componentVersions: t.Optional(t.Intersect([ComponentVersionListSchema, t.Unknown()])),
        instanceId: t.Optional(t.Intersect([InstanceIdSchema, t.Unknown()])),
        instanceType: t.Optional(t.Intersect([InstanceTypeSchema, t.Unknown()])),
        reservedCpuCores: t.Optional(t.Intersect([AgentCpuCoresListSchema, t.Unknown()])),
      },
      { description: 'Detailed information about the agent.' },
    ),
    discoveryData: t.Object(
      {
        capabilityArns: t.Optional(t.Intersect([CapabilityArnListSchema, t.Unknown()])),
        privateIpAddresses: t.Optional(t.Intersect([IpAddressListSchema, t.Unknown()])),
        publicIpAddresses: t.Optional(t.Intersect([IpAddressListSchema, t.Unknown()])),
      },
      { description: 'Data for agent discovery.' },
    ),
  }),
  UpdateAgentStatusParams: t.Object({
    agentId: t.String({
      pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
      minLength: 1,
      maxLength: 128,
    }),
  }),
  UpdateAgentStatusHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateAgentStatusBody: t.Object({
    aggregateStatus: t.Object(
      {
        signatureMap: t.Optional(t.Intersect([SignatureMapSchema, t.Unknown()])),
        status: t.Optional(t.Intersect([AgentStatusSchema, t.Unknown()])),
      },
      { description: 'Aggregate status of Agent components.' },
    ),
    componentStatuses: t.Array(ComponentStatusDataSchema, {
      minItems: 0,
      maxItems: 20,
      description: 'List of component statuses for agent.',
    }),
    taskId: t.String({
      pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
      minLength: 1,
      maxLength: 128,
      description: 'GUID of agent task.',
    }),
  }),
} as const

export type AgentModel = { [k in keyof typeof AgentModel]: UnwrapSchema<(typeof AgentModel)[k]> }

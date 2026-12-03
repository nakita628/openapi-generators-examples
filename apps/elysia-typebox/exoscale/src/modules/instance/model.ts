import { t, type UnwrapSchema } from 'elysia'
import {
  AntiAffinityGroupRefSchema,
  DeployTargetRefSchema,
  InstanceStateSchema,
  InstanceTypeSchema,
  InstanceTypeRefSchema,
  LabelsSchema,
  ManagerSchema,
  PublicIpAssignmentSchema,
  SecurityGroupSchema,
  SecurityGroupRefSchema,
  SshKeySchema,
  SshKeyRefSchema,
  TemplateSchema,
  TemplateRefSchema,
} from '../../components/schemas'

export const InstanceModel = {
  resetInstanceFieldParams: t.Object({
    id: t.String({ format: 'uuid' }),
    field: t.Literal('labels'),
  }),
  getInstanceParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  updateInstanceParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  updateInstanceBody: t.Object({
    name: t.Optional(t.String({ minLength: 1, maxLength: 255, description: 'Instance name' })),
    'user-data': t.Optional(
      t.String({
        minLength: 1,
        maxLength: 32768,
        description: 'Instance Cloud-init user-data (base64 encoded)',
      }),
    ),
    'public-ip-assignment': t.Optional(PublicIpAssignmentSchema),
    labels: t.Optional(LabelsSchema),
    'application-consistent-snapshot-enabled': t.Optional(
      t.Boolean({ description: 'Enable/Disable Application Consistent Snapshot for Instance' }),
    ),
  }),
  deleteInstanceParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  listInstancesQuery: t.Object({
    'manager-id': t.Optional(t.String({ format: 'uuid' })),
    'manager-type': t.Optional(t.Literal('instance-pool')),
    'ip-address': t.Optional(t.String()),
    labels: t.Optional(t.String()),
  }),
  listInstancesResponse200: t.Object({
    instances: t.Optional(
      t.Array(
        t.Object(
          {
            'public-ip-assignment': t.Optional(PublicIpAssignmentSchema),
            labels: t.Optional(LabelsSchema),
            'security-groups': t.Optional(
              t.Array(SecurityGroupSchema, { description: 'Instance Security Groups' }),
            ),
            name: t.Optional(
              t.String({ minLength: 1, maxLength: 255, description: 'Instance name' }),
            ),
            'instance-type': t.Optional(InstanceTypeSchema),
            'private-networks': t.Optional(
              t.Array(
                t.Object(
                  {
                    id: t.Optional(t.String({ format: 'uuid', description: 'Private Network ID' })),
                    'mac-address': t.Optional(
                      t.String({ description: 'Private Network MAC address' }),
                    ),
                  },
                  { description: 'Private Network' },
                ),
                { description: 'Instance Private Networks' },
              ),
            ),
            template: t.Optional(TemplateSchema),
            state: t.Optional(InstanceStateSchema),
            'ssh-key': t.Optional(SshKeySchema),
            'mac-address': t.Optional(t.String({ description: 'Instance MAC address' })),
            manager: t.Optional(ManagerSchema),
            'ipv6-address': t.Optional(t.String({ description: 'Instance IPv6 address' })),
            id: t.Optional(t.String({ format: 'uuid', description: 'Instance ID' })),
            'ssh-keys': t.Optional(t.Array(SshKeySchema, { description: 'Instance SSH Keys' })),
            'created-at': t.Optional(t.Date({ description: 'Instance creation date' })),
            'public-ip': t.Optional(
              t.String({ format: 'ipv4', description: 'Instance public IPv4 address' }),
            ),
          },
          { description: 'Instance' },
        ),
      ),
    ),
  }),
  createInstanceBody: t.Object({
    'application-consistent-snapshot-enabled': t.Optional(
      t.Boolean({ description: 'Enable application-consistent snapshot for the instance' }),
    ),
    'anti-affinity-groups': t.Optional(
      t.Array(AntiAffinityGroupRefSchema, {
        uniqueItems: true,
        description: 'Instance Anti-affinity Groups',
      }),
    ),
    'public-ip-assignment': t.Optional(PublicIpAssignmentSchema),
    labels: t.Optional(LabelsSchema),
    'auto-start': t.Optional(
      t.Boolean({ description: 'Start Instance on creation (default: true)' }),
    ),
    'security-groups': t.Optional(
      t.Array(SecurityGroupRefSchema, {
        uniqueItems: true,
        description: 'Instance Security Groups',
      }),
    ),
    name: t.Optional(t.String({ minLength: 1, maxLength: 255, description: 'Instance name' })),
    'instance-type': InstanceTypeRefSchema,
    template: TemplateRefSchema,
    'secureboot-enabled': t.Optional(t.Boolean({ description: 'Enable secure boot' })),
    'ssh-key': t.Optional(SshKeyRefSchema),
    'user-data': t.Optional(
      t.String({
        minLength: 1,
        maxLength: 32768,
        description: 'Instance Cloud-init user-data (base64 encoded)',
      }),
    ),
    'tpm-enabled': t.Optional(t.Boolean({ description: 'Enable Trusted Platform Module (TPM)' })),
    'deploy-target': t.Optional(DeployTargetRefSchema),
    'ipv6-enabled': t.Optional(
      t.Boolean({ description: 'Enable IPv6. DEPRECATED: use `public-ip-assignments`.' }),
    ),
    'disk-size': t.Integer({
      format: 'int64',
      minimum: 10,
      maximum: 51200,
      description: 'Instance disk size in GiB',
    }),
    'ssh-keys': t.Optional(
      t.Array(SshKeyRefSchema, { uniqueItems: true, description: 'Instance SSH Keys' }),
    ),
  }),
} as const

export type InstanceModel = {
  [k in keyof typeof InstanceModel]: UnwrapSchema<(typeof InstanceModel)[k]>
}

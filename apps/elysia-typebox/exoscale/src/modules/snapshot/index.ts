import { Elysia } from 'elysia'
import {
  AntiAffinityGroupRefSchema,
  DeployTargetRefSchema,
  ElasticIpRefSchema,
  InstanceSchema,
  InstanceStateSchema,
  InstanceTypeSchema,
  LabelsSchema,
  ManagerSchema,
  OperationSchema,
  PublicIpAssignmentSchema,
  SecurityGroupRefSchema,
  SnapshotSchema,
  SnapshotRefSchema,
  SshKeySchema,
  TemplateSchema,
  ZoneNameSchema,
} from '../../components/schemas'
import { SnapshotModel } from './model'

export const snapshot = new Elysia()
  .model({
    AntiAffinityGroupRef: AntiAffinityGroupRefSchema,
    DeployTargetRef: DeployTargetRefSchema,
    ElasticIpRef: ElasticIpRefSchema,
    Instance: InstanceSchema,
    InstanceState: InstanceStateSchema,
    InstanceType: InstanceTypeSchema,
    Labels: LabelsSchema,
    Manager: ManagerSchema,
    Operation: OperationSchema,
    PublicIpAssignment: PublicIpAssignmentSchema,
    SecurityGroupRef: SecurityGroupRefSchema,
    Snapshot: SnapshotSchema,
    SnapshotRef: SnapshotRefSchema,
    SshKey: SshKeySchema,
    Template: TemplateSchema,
    ZoneName: ZoneNameSchema,
  })
  .get('/snapshot/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SnapshotModel.getSnapshotParams,
    response: { 200: 'Snapshot' },
    detail: {
      tags: ['snapshot'],
      summary: 'Retrieve Snapshot details',
      operationId: 'get-snapshot',
    },
  })
  .delete('/snapshot/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SnapshotModel.deleteSnapshotParams,
    response: { 200: 'Operation' },
    detail: { tags: ['snapshot'], summary: 'Delete a Snapshot', operationId: 'delete-snapshot' },
  })
  .get('/snapshot', () => { throw new Error('Not implemented') }, {
    response: { 200: SnapshotModel.listSnapshotsResponse200 },
    detail: { tags: ['snapshot'], summary: 'List Snapshots', operationId: 'list-snapshots' },
  })

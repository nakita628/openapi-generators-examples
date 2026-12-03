import { Elysia } from 'elysia'
import {
  AntiAffinityGroupSchema,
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
  SnapshotRefSchema,
  SshKeySchema,
  TemplateSchema,
  ZoneNameSchema,
} from '../../components/schemas'
import { AntiAffinityGroupModel } from './model'

export const antiAffinityGroup = new Elysia()
  .model({
    AntiAffinityGroup: AntiAffinityGroupSchema,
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
    SnapshotRef: SnapshotRefSchema,
    SshKey: SshKeySchema,
    Template: TemplateSchema,
    ZoneName: ZoneNameSchema,
  })
  .get('/anti-affinity-group', () => { throw new Error('Not implemented') }, {
    response: { 200: AntiAffinityGroupModel.listAntiAffinityGroupsResponse200 },
    detail: {
      tags: ['anti-affinity-group'],
      summary: 'List Anti-affinity Groups',
      operationId: 'list-anti-affinity-groups',
    },
  })
  .post('/anti-affinity-group', ({ body }) => { throw new Error('Not implemented') }, {
    body: AntiAffinityGroupModel.createAntiAffinityGroupBody,
    response: { 200: 'Operation' },
    detail: {
      tags: ['anti-affinity-group'],
      summary: 'Create an Anti-affinity Group',
      operationId: 'create-anti-affinity-group',
    },
  })
  .get('/anti-affinity-group/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AntiAffinityGroupModel.getAntiAffinityGroupParams,
    response: { 200: 'AntiAffinityGroup' },
    detail: {
      tags: ['anti-affinity-group'],
      summary: 'Retrieve Anti-affinity Group details',
      operationId: 'get-anti-affinity-group',
    },
  })
  .delete('/anti-affinity-group/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AntiAffinityGroupModel.deleteAntiAffinityGroupParams,
    response: { 200: 'Operation' },
    detail: {
      tags: ['anti-affinity-group'],
      summary: 'Delete an Anti-affinity Group',
      operationId: 'delete-anti-affinity-group',
    },
  })

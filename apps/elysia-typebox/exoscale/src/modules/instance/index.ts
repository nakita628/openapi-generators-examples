import { Elysia } from 'elysia'
import {
  AntiAffinityGroupRefSchema,
  DeployTargetRefSchema,
  ElasticIpRefSchema,
  InstanceSchema,
  InstanceStateSchema,
  InstanceTypeSchema,
  InstanceTypeRefSchema,
  LabelsSchema,
  ManagerSchema,
  OperationSchema,
  PublicIpAssignmentSchema,
  SecurityGroupSchema,
  SecurityGroupRefSchema,
  SecurityGroupResourceSchema,
  SecurityGroupRuleSchema,
  SnapshotRefSchema,
  SshKeySchema,
  SshKeyRefSchema,
  TemplateSchema,
  TemplateRefSchema,
  ZoneNameSchema,
} from '../../components/schemas'
import { InstanceModel } from './model'

export const instance = new Elysia()
  .model({
    AntiAffinityGroupRef: AntiAffinityGroupRefSchema,
    DeployTargetRef: DeployTargetRefSchema,
    ElasticIpRef: ElasticIpRefSchema,
    Instance: InstanceSchema,
    InstanceState: InstanceStateSchema,
    InstanceType: InstanceTypeSchema,
    InstanceTypeRef: InstanceTypeRefSchema,
    Labels: LabelsSchema,
    Manager: ManagerSchema,
    Operation: OperationSchema,
    PublicIpAssignment: PublicIpAssignmentSchema,
    SecurityGroup: SecurityGroupSchema,
    SecurityGroupRef: SecurityGroupRefSchema,
    SecurityGroupResource: SecurityGroupResourceSchema,
    SecurityGroupRule: SecurityGroupRuleSchema,
    SnapshotRef: SnapshotRefSchema,
    SshKey: SshKeySchema,
    SshKeyRef: SshKeyRefSchema,
    Template: TemplateSchema,
    TemplateRef: TemplateRefSchema,
    ZoneName: ZoneNameSchema,
  })
  .delete('/instance/:id/:field', ({ params }) => { throw new Error('Not implemented') }, {
    params: InstanceModel.resetInstanceFieldParams,
    response: { 200: 'Operation' },
    detail: {
      tags: ['instance'],
      summary: 'Reset Instance field',
      operationId: 'reset-instance-field',
    },
  })
  .get('/instance/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: InstanceModel.getInstanceParams,
    response: { 200: 'Instance' },
    detail: {
      tags: ['instance'],
      summary: 'Retrieve Compute instance details',
      operationId: 'get-instance',
    },
  })
  .put('/instance/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: InstanceModel.updateInstanceParams,
    body: InstanceModel.updateInstanceBody,
    response: { 200: 'Operation' },
    detail: {
      tags: ['instance'],
      summary: 'Update a Compute instance',
      operationId: 'update-instance',
    },
  })
  .delete('/instance/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: InstanceModel.deleteInstanceParams,
    response: { 200: 'Operation' },
    detail: {
      tags: ['instance'],
      summary: 'Delete a Compute instance',
      operationId: 'delete-instance',
    },
  })
  .get('/instance', ({ query }) => { throw new Error('Not implemented') }, {
    query: InstanceModel.listInstancesQuery,
    response: { 200: InstanceModel.listInstancesResponse200 },
    detail: {
      tags: ['instance'],
      summary: 'List Compute instances',
      operationId: 'list-instances',
    },
  })
  .post('/instance', ({ body }) => { throw new Error('Not implemented') }, {
    body: InstanceModel.createInstanceBody,
    response: { 200: 'Operation' },
    detail: {
      tags: ['instance'],
      summary: 'Create a Compute instance',
      operationId: 'create-instance',
    },
  })

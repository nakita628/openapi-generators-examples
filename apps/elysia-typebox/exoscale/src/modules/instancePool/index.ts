import { Elysia } from 'elysia'
import {
  AntiAffinityGroupRefSchema,
  DeployTargetRefSchema,
  ElasticIpRefSchema,
  InstancePoolSchema,
  InstanceRefSchema,
  InstanceTypeRefSchema,
  LabelsSchema,
  ManagerSchema,
  OperationSchema,
  PrivateNetworkRefSchema,
  PublicIpAssignmentSchema,
  SecurityGroupRefSchema,
  SshKeyRefSchema,
  TemplateRefSchema,
} from '../../components/schemas'
import { InstancePoolModel } from './model'

export const instancePool = new Elysia()
  .model({
    AntiAffinityGroupRef: AntiAffinityGroupRefSchema,
    DeployTargetRef: DeployTargetRefSchema,
    ElasticIpRef: ElasticIpRefSchema,
    InstancePool: InstancePoolSchema,
    InstanceRef: InstanceRefSchema,
    InstanceTypeRef: InstanceTypeRefSchema,
    Labels: LabelsSchema,
    Manager: ManagerSchema,
    Operation: OperationSchema,
    PrivateNetworkRef: PrivateNetworkRefSchema,
    PublicIpAssignment: PublicIpAssignmentSchema,
    SecurityGroupRef: SecurityGroupRefSchema,
    SshKeyRef: SshKeyRefSchema,
    TemplateRef: TemplateRefSchema,
  })
  .get('/instance-pool', () => { throw new Error('Not implemented') }, {
    response: { 200: InstancePoolModel.listInstancePoolsResponse200 },
    detail: {
      tags: ['instance-pool'],
      summary: 'List Instance Pools',
      operationId: 'list-instance-pools',
    },
  })
  .post('/instance-pool', ({ body }) => { throw new Error('Not implemented') }, {
    body: InstancePoolModel.createInstancePoolBody,
    response: { 200: 'Operation' },
    detail: {
      tags: ['instance-pool'],
      summary: 'Create an Instance Pool',
      operationId: 'create-instance-pool',
    },
  })
  .get('/instance-pool/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: InstancePoolModel.getInstancePoolParams,
    response: { 200: 'InstancePool' },
    detail: {
      tags: ['instance-pool'],
      summary: 'Retrieve Instance Pool details',
      operationId: 'get-instance-pool',
    },
  })
  .put('/instance-pool/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: InstancePoolModel.updateInstancePoolParams,
    body: InstancePoolModel.updateInstancePoolBody,
    response: { 200: 'Operation' },
    detail: {
      tags: ['instance-pool'],
      summary: 'Update an Instance Pool',
      operationId: 'update-instance-pool',
    },
  })
  .delete('/instance-pool/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: InstancePoolModel.deleteInstancePoolParams,
    response: { 200: 'Operation' },
    detail: {
      tags: ['instance-pool'],
      summary: 'Delete an Instance Pool',
      operationId: 'delete-instance-pool',
    },
  })
  .delete('/instance-pool/:id/:field', ({ params }) => { throw new Error('Not implemented') }, {
    params: InstancePoolModel.resetInstancePoolFieldParams,
    response: { 200: 'Operation' },
    detail: {
      tags: ['instance-pool'],
      summary: 'Reset an Instance Pool field to its default value',
      operationId: 'reset-instance-pool-field',
    },
  })

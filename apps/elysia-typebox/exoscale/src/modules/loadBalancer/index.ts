import { Elysia } from 'elysia'
import {
  AntiAffinityGroupRefSchema,
  DeployTargetRefSchema,
  ElasticIpRefSchema,
  InstancePoolSchema,
  InstanceRefSchema,
  InstanceTypeRefSchema,
  LabelsSchema,
  LoadBalancerSchema,
  LoadBalancerServerStatusSchema,
  LoadBalancerServiceSchema,
  LoadBalancerServiceHealthcheckSchema,
  ManagerSchema,
  OperationSchema,
  PrivateNetworkRefSchema,
  PublicIpAssignmentSchema,
  SecurityGroupRefSchema,
  SshKeyRefSchema,
  TemplateRefSchema,
} from '../../components/schemas'
import { LoadBalancerModel } from './model'

export const loadBalancer = new Elysia()
  .model({
    AntiAffinityGroupRef: AntiAffinityGroupRefSchema,
    DeployTargetRef: DeployTargetRefSchema,
    ElasticIpRef: ElasticIpRefSchema,
    InstancePool: InstancePoolSchema,
    InstanceRef: InstanceRefSchema,
    InstanceTypeRef: InstanceTypeRefSchema,
    Labels: LabelsSchema,
    LoadBalancer: LoadBalancerSchema,
    LoadBalancerServerStatus: LoadBalancerServerStatusSchema,
    LoadBalancerService: LoadBalancerServiceSchema,
    LoadBalancerServiceHealthcheck: LoadBalancerServiceHealthcheckSchema,
    Manager: ManagerSchema,
    Operation: OperationSchema,
    PrivateNetworkRef: PrivateNetworkRefSchema,
    PublicIpAssignment: PublicIpAssignmentSchema,
    SecurityGroupRef: SecurityGroupRefSchema,
    SshKeyRef: SshKeyRefSchema,
    TemplateRef: TemplateRefSchema,
  })
  .get('/load-balancer/:id/service/:service-id', ({ params }) => { throw new Error('Not implemented') }, {
    params: LoadBalancerModel.getLoadBalancerServiceParams,
    response: { 200: 'LoadBalancerService' },
    detail: {
      tags: ['network-load-balancer'],
      summary: 'Retrieve Load Balancer Service details',
      operationId: 'get-load-balancer-service',
    },
  })
  .put('/load-balancer/:id/service/:service-id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: LoadBalancerModel.updateLoadBalancerServiceParams,
    body: LoadBalancerModel.updateLoadBalancerServiceBody,
    response: { 200: 'Operation' },
    detail: {
      tags: ['network-load-balancer'],
      summary: 'Update a Load Balancer Service',
      operationId: 'update-load-balancer-service',
    },
  })
  .delete('/load-balancer/:id/service/:service-id', ({ params }) => { throw new Error('Not implemented') }, {
    params: LoadBalancerModel.deleteLoadBalancerServiceParams,
    response: { 200: 'Operation' },
    detail: {
      tags: ['network-load-balancer'],
      summary: 'Delete a Load Balancer Service',
      operationId: 'delete-load-balancer-service',
    },
  })
  .get('/load-balancer', () => { throw new Error('Not implemented') }, {
    response: { 200: LoadBalancerModel.listLoadBalancersResponse200 },
    detail: {
      tags: ['network-load-balancer'],
      summary: 'List Load Balancers',
      operationId: 'list-load-balancers',
    },
  })
  .post('/load-balancer', ({ body }) => { throw new Error('Not implemented') }, {
    body: LoadBalancerModel.createLoadBalancerBody,
    response: { 200: 'Operation' },
    detail: {
      tags: ['network-load-balancer'],
      summary: 'Create a Load Balancer',
      operationId: 'create-load-balancer',
    },
  })
  .delete('/load-balancer/:id/:field', ({ params }) => { throw new Error('Not implemented') }, {
    params: LoadBalancerModel.resetLoadBalancerFieldParams,
    response: { 200: 'Operation' },
    detail: {
      tags: ['network-load-balancer'],
      summary: 'Reset a Load Balancer field to its default value',
      operationId: 'reset-load-balancer-field',
    },
  })
  .delete('/load-balancer/:id/service/:service-id/:field', ({ params }) => { throw new Error('Not implemented') }, {
    params: LoadBalancerModel.resetLoadBalancerServiceFieldParams,
    response: { 200: 'Operation' },
    detail: {
      tags: ['network-load-balancer', 'compute'],
      summary: 'Reset a Load Balancer Service field to its default value',
      operationId: 'reset-load-balancer-service-field',
    },
  })
  .post('/load-balancer/:id/service', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: LoadBalancerModel.addServiceToLoadBalancerParams,
    body: LoadBalancerModel.addServiceToLoadBalancerBody,
    response: { 200: 'Operation' },
    detail: {
      tags: ['network-load-balancer'],
      summary: 'Add a Load Balancer Service',
      operationId: 'add-service-to-load-balancer',
    },
  })
  .get('/load-balancer/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: LoadBalancerModel.getLoadBalancerParams,
    response: { 200: 'LoadBalancer' },
    detail: {
      tags: ['network-load-balancer'],
      summary: 'Retrieve Load Balancer details',
      operationId: 'get-load-balancer',
    },
  })
  .put('/load-balancer/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: LoadBalancerModel.updateLoadBalancerParams,
    body: LoadBalancerModel.updateLoadBalancerBody,
    response: { 200: 'Operation' },
    detail: {
      tags: ['network-load-balancer'],
      summary: 'Update a Load Balancer',
      operationId: 'update-load-balancer',
    },
  })
  .delete('/load-balancer/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: LoadBalancerModel.deleteLoadBalancerParams,
    response: { 200: 'Operation' },
    detail: {
      tags: ['network-load-balancer'],
      summary: 'Delete a Load Balancer',
      operationId: 'delete-load-balancer',
    },
  })

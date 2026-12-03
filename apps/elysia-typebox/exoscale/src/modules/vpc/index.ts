import { Elysia } from 'elysia'
import {
  EmptySchema,
  InstanceRefSchema,
  LabelsSchema,
  ListRouteEntrySchema,
  ListSubnetEntrySchema,
  ListVpcEntrySchema,
  OperationSchema,
  RouteSchema,
  SubnetSchema,
  VpcSchema,
} from '../../components/schemas'
import { VpcModel } from './model'

export const vpc = new Elysia()
  .model({
    Empty: EmptySchema,
    InstanceRef: InstanceRefSchema,
    Labels: LabelsSchema,
    ListRouteEntry: ListRouteEntrySchema,
    ListSubnetEntry: ListSubnetEntrySchema,
    ListVpcEntry: ListVpcEntrySchema,
    Operation: OperationSchema,
    Route: RouteSchema,
    Subnet: SubnetSchema,
    Vpc: VpcSchema,
  })
  .put('/vpc/:vpc-id/subnet/:subnet-id/attach', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: VpcModel.attachInstanceToSubnetParams,
    body: VpcModel.attachInstanceToSubnetBody,
    response: { 200: 'Operation' },
    detail: {
      tags: ['vpc-subnet'],
      summary: '[BETA] Attach a Compute instance to a Subnet',
      operationId: 'attach-instance-to-subnet',
    },
  })
  .get('/vpc/:vpc-id/route', ({ params }) => { throw new Error('Not implemented') }, {
    params: VpcModel.listVpcRoutesParams,
    response: { 200: VpcModel.listVpcRoutesResponse200 },
    detail: {
      tags: ['vpc-route'],
      summary: '[BETA] List VPC routes',
      operationId: 'list-vpc-routes',
    },
  })
  .get('/vpc', () => { throw new Error('Not implemented') }, {
    response: { 200: VpcModel.listVpcsResponse200 },
    detail: { tags: ['vpc-management'], summary: '[BETA] List VPCs', operationId: 'list-vpcs' },
  })
  .post('/vpc', ({ body }) => { throw new Error('Not implemented') }, {
    body: VpcModel.createVpcBody,
    response: { 200: 'Operation' },
    detail: { tags: ['vpc-management'], summary: '[BETA] Create a VPC', operationId: 'create-vpc' },
  })
  .get('/vpc/:vpc-id/subnet/:subnet-id/route', ({ params }) => { throw new Error('Not implemented') }, {
    params: VpcModel.listRoutesParams,
    response: { 200: VpcModel.listRoutesResponse200 },
    detail: {
      tags: ['vpc-route'],
      summary: '[BETA] List Subnet routes',
      operationId: 'list-routes',
    },
  })
  .post('/vpc/:vpc-id/subnet/:subnet-id/route', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: VpcModel.createRouteParams,
    body: VpcModel.createRouteBody,
    response: { 200: 'Route' },
    detail: { tags: ['vpc-route'], summary: '[BETA] Create a route', operationId: 'create-route' },
  })
  .get('/vpc/:vpc-id/subnet', ({ params }) => { throw new Error('Not implemented') }, {
    params: VpcModel.listSubnetsParams,
    response: { 200: VpcModel.listSubnetsResponse200 },
    detail: { tags: ['vpc-subnet'], summary: '[BETA] List Subnets', operationId: 'list-subnets' },
  })
  .post('/vpc/:vpc-id/subnet', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: VpcModel.createSubnetParams,
    body: VpcModel.createSubnetBody,
    response: { 200: 'Operation' },
    detail: {
      tags: ['vpc-subnet'],
      summary: '[BETA] Create a Subnet',
      operationId: 'create-subnet',
    },
  })
  .delete('/vpc/:vpc-id/subnet/:subnet-id/route/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: VpcModel.deleteRouteParams,
    response: { 200: 'Empty' },
    detail: { tags: ['vpc-route'], summary: '[BETA] Delete a route', operationId: 'delete-route' },
  })
  .get('/vpc/:vpc-id/subnet/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: VpcModel.getSubnetParams,
    response: { 200: 'Subnet' },
    detail: {
      tags: ['vpc-subnet'],
      summary: '[BETA] Retrieve Subnet details',
      operationId: 'get-subnet',
    },
  })
  .put('/vpc/:vpc-id/subnet/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: VpcModel.updateSubnetParams,
    body: VpcModel.updateSubnetBody,
    response: { 200: 'Subnet' },
    detail: {
      tags: ['vpc-subnet'],
      summary: '[BETA] Update a Subnet',
      operationId: 'update-subnet',
    },
  })
  .delete('/vpc/:vpc-id/subnet/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: VpcModel.deleteSubnetParams,
    response: { 200: 'Empty' },
    detail: {
      tags: ['vpc-subnet'],
      summary: '[BETA] Delete a Subnet',
      operationId: 'delete-subnet',
    },
  })
  .put('/vpc/:vpc-id/subnet/:subnet-id/detach', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: VpcModel.detachInstanceFromSubnetParams,
    body: VpcModel.detachInstanceFromSubnetBody,
    response: { 200: 'Operation' },
    detail: {
      tags: ['vpc-subnet'],
      summary: '[BETA] Detach a Compute instance from a Subnet',
      operationId: 'detach-instance-from-subnet',
    },
  })
  .get('/vpc/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: VpcModel.getVpcParams,
    response: { 200: 'Vpc' },
    detail: {
      tags: ['vpc-management'],
      summary: '[BETA] Retrieve VPC details',
      operationId: 'get-vpc',
    },
  })
  .put('/vpc/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: VpcModel.updateVpcParams,
    body: VpcModel.updateVpcBody,
    response: { 200: 'Vpc' },
    detail: { tags: ['vpc-management'], summary: '[BETA] Update a VPC', operationId: 'update-vpc' },
  })
  .delete('/vpc/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: VpcModel.deleteVpcParams,
    response: { 200: 'Empty' },
    detail: { tags: ['vpc-management'], summary: '[BETA] Delete a VPC', operationId: 'delete-vpc' },
  })

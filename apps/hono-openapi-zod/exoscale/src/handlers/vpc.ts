import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  SubnetSchema,
  ListSubnetEntrySchema,
  VpcSchema,
  RouteSchema,
  InstanceRefSchema,
  ListVpcEntrySchema,
  LabelsSchema,
  OperationSchema,
  ListRouteEntrySchema,
  EmptySchema,
} from '../components'

export const vpcHandler = new Hono()
  .put(
    '/vpc/:vpc-id/subnet/:subnet-id/attach',
    describeRoute({
      tags: ['vpc-subnet'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: '[BETA] Attach a Compute instance to a Subnet',
      operationId: 'attach-instance-to-subnet',
    }),
    validator('param', z.object({ 'vpc-id': z.uuid(), 'subnet-id': z.uuid() })),
    validator(
      'json',
      z.object({
        instance: InstanceRefSchema.meta({ description: 'Compute instance' }),
        ipv4: z.ipv4().meta({ description: 'Instance IPv4' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vpc/:vpc-id/route',
    describeRoute({
      tags: ['vpc-route'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': {
              schema: resolver(z.object({ routes: z.array(ListRouteEntrySchema).exactOptional() })),
            },
          },
        },
      },
      description: '',
      summary: '[BETA] List VPC routes',
      operationId: 'list-vpc-routes',
    }),
    validator('param', z.object({ 'vpc-id': z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vpc',
    describeRoute({
      tags: ['vpc-management'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': {
              schema: resolver(z.object({ vpcs: z.array(ListVpcEntrySchema).exactOptional() })),
            },
          },
        },
      },
      description: '',
      summary: '[BETA] List VPCs',
      operationId: 'list-vpcs',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/vpc',
    describeRoute({
      tags: ['vpc-management'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: '[BETA] Create a VPC',
      operationId: 'create-vpc',
    }),
    validator(
      'json',
      z.object({
        name: z.string().min(1).max(255).meta({ description: 'VPC name' }),
        description: z.string().max(4096).meta({ description: 'VPC description' }).exactOptional(),
        labels: LabelsSchema.meta({ description: 'Resource labels' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vpc/:vpc-id/subnet/:subnet-id/route',
    describeRoute({
      tags: ['vpc-route'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': {
              schema: resolver(z.object({ routes: z.array(ListRouteEntrySchema).exactOptional() })),
            },
          },
        },
      },
      description: '',
      summary: '[BETA] List Subnet routes',
      operationId: 'list-routes',
    }),
    validator('param', z.object({ 'vpc-id': z.uuid(), 'subnet-id': z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/vpc/:vpc-id/subnet/:subnet-id/route',
    describeRoute({
      tags: ['vpc-route'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(RouteSchema) } },
        },
      },
      description: '',
      summary: '[BETA] Create a route',
      operationId: 'create-route',
    }),
    validator('param', z.object({ 'vpc-id': z.uuid(), 'subnet-id': z.uuid() })),
    validator(
      'json',
      z.object({
        description: z
          .string()
          .max(4096)
          .meta({ description: 'Route description' })
          .exactOptional(),
        destination: z.string().meta({ description: 'Route destination CIDR' }),
        target: z.string().meta({ description: 'Route target' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vpc/:vpc-id/subnet',
    describeRoute({
      tags: ['vpc-subnet'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ subnets: z.array(ListSubnetEntrySchema).exactOptional() }),
              ),
            },
          },
        },
      },
      description: '',
      summary: '[BETA] List Subnets',
      operationId: 'list-subnets',
    }),
    validator('param', z.object({ 'vpc-id': z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/vpc/:vpc-id/subnet',
    describeRoute({
      tags: ['vpc-subnet'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: '[BETA] Create a Subnet',
      operationId: 'create-subnet',
    }),
    validator('param', z.object({ 'vpc-id': z.uuid() })),
    validator(
      'json',
      z.object({
        name: z.string().min(1).max(255).meta({ description: 'Subnet name' }),
        description: z
          .string()
          .max(4096)
          .meta({ description: 'Subnet description' })
          .exactOptional(),
        labels: LabelsSchema.meta({ description: 'Resource labels' }).exactOptional(),
        addressfamily: z.literal('inet4').meta({ description: 'Subnet address family' }),
        'address-space': z.literal('private').meta({ description: 'Subnet address space' }),
        'ipv4-block': z.string().meta({ description: 'Subnet ipv4 CIDR' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/vpc/:vpc-id/subnet/:subnet-id/route/:id',
    describeRoute({
      tags: ['vpc-route'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(EmptySchema) } },
        },
      },
      description: '',
      summary: '[BETA] Delete a route',
      operationId: 'delete-route',
    }),
    validator('param', z.object({ 'vpc-id': z.uuid(), 'subnet-id': z.uuid(), id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vpc/:vpc-id/subnet/:id',
    describeRoute({
      tags: ['vpc-subnet'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(SubnetSchema) } },
        },
      },
      description: '',
      summary: '[BETA] Retrieve Subnet details',
      operationId: 'get-subnet',
    }),
    validator('param', z.object({ 'vpc-id': z.uuid(), id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/vpc/:vpc-id/subnet/:id',
    describeRoute({
      tags: ['vpc-subnet'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(SubnetSchema) } },
        },
      },
      description: '',
      summary: '[BETA] Update a Subnet',
      operationId: 'update-subnet',
    }),
    validator('param', z.object({ 'vpc-id': z.uuid(), id: z.uuid() })),
    validator(
      'json',
      z.object({
        name: z
          .string()
          .min(1)
          .max(255)
          .nullable()
          .meta({ description: 'Subnet name' })
          .exactOptional(),
        description: z
          .string()
          .max(4096)
          .nullable()
          .meta({ description: 'Subnet description' })
          .exactOptional(),
        labels: LabelsSchema.nullable().meta({ description: 'Resource labels' }).exactOptional(),
        'ipv4-block': z.string().nullable().meta({ description: 'Subnet CIDR' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/vpc/:vpc-id/subnet/:id',
    describeRoute({
      tags: ['vpc-subnet'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(EmptySchema) } },
        },
      },
      description: '',
      summary: '[BETA] Delete a Subnet',
      operationId: 'delete-subnet',
    }),
    validator('param', z.object({ 'vpc-id': z.uuid(), id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/vpc/:vpc-id/subnet/:subnet-id/detach',
    describeRoute({
      tags: ['vpc-subnet'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: '[BETA] Detach a Compute instance from a Subnet',
      operationId: 'detach-instance-from-subnet',
    }),
    validator('param', z.object({ 'vpc-id': z.uuid(), 'subnet-id': z.uuid() })),
    validator(
      'json',
      z.object({ instance: InstanceRefSchema.meta({ description: 'Compute instance' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vpc/:id',
    describeRoute({
      tags: ['vpc-management'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(VpcSchema) } },
        },
      },
      description: '',
      summary: '[BETA] Retrieve VPC details',
      operationId: 'get-vpc',
    }),
    validator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/vpc/:id',
    describeRoute({
      tags: ['vpc-management'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(VpcSchema) } },
        },
      },
      description: '',
      summary: '[BETA] Update a VPC',
      operationId: 'update-vpc',
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator(
      'json',
      z.object({
        name: z
          .string()
          .min(1)
          .max(255)
          .nullable()
          .meta({ description: 'VPC name' })
          .exactOptional(),
        description: z
          .string()
          .max(4096)
          .nullable()
          .meta({ description: 'VPC description' })
          .exactOptional(),
        labels: LabelsSchema.nullable().meta({ description: 'Resource labels' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/vpc/:id',
    describeRoute({
      tags: ['vpc-management'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(EmptySchema) } },
        },
      },
      description: '',
      summary: '[BETA] Delete a VPC',
      operationId: 'delete-vpc',
    }),
    validator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )

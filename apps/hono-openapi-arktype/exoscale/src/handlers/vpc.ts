import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    validator('param', type({ 'vpc-id': 'string.uuid', 'subnet-id': 'string.uuid' })),
    validator(
      'json',
      type({
        instance: InstanceRefSchema.describe('Compute instance'),
        'ipv4?': type('string.ip.v4').describe('Instance IPv4'),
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
              schema: resolver(type({ 'routes?': type(ListRouteEntrySchema).array() })),
            },
          },
        },
      },
      description: '',
      summary: '[BETA] List VPC routes',
      operationId: 'list-vpc-routes',
    }),
    validator('param', type({ 'vpc-id': 'string.uuid' })),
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
              schema: resolver(type({ 'vpcs?': type(ListVpcEntrySchema).array() })),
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
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('VPC name'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
          .describe('VPC description'),
        'labels?': LabelsSchema.describe('Resource labels'),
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
              schema: resolver(type({ 'routes?': type(ListRouteEntrySchema).array() })),
            },
          },
        },
      },
      description: '',
      summary: '[BETA] List Subnet routes',
      operationId: 'list-routes',
    }),
    validator('param', type({ 'vpc-id': 'string.uuid', 'subnet-id': 'string.uuid' })),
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
    validator('param', type({ 'vpc-id': 'string.uuid', 'subnet-id': 'string.uuid' })),
    validator(
      'json',
      type({
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
          .describe('Route description'),
        destination: type('string').describe('Route destination CIDR'),
        target: type('string').describe('Route target'),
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
              schema: resolver(type({ 'subnets?': type(ListSubnetEntrySchema).array() })),
            },
          },
        },
      },
      description: '',
      summary: '[BETA] List Subnets',
      operationId: 'list-subnets',
    }),
    validator('param', type({ 'vpc-id': 'string.uuid' })),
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
    validator('param', type({ 'vpc-id': 'string.uuid' })),
    validator(
      'json',
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Subnet name'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
          .describe('Subnet description'),
        'labels?': LabelsSchema.describe('Resource labels'),
        addressfamily: type("'inet4'").describe('Subnet address family'),
        'address-space': type("'private'").describe('Subnet address space'),
        'ipv4-block?': type('string').describe('Subnet ipv4 CIDR'),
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
    validator(
      'param',
      type({ 'vpc-id': 'string.uuid', 'subnet-id': 'string.uuid', id: 'string.uuid' }),
    ),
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
    validator('param', type({ 'vpc-id': 'string.uuid', id: 'string.uuid' })),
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
    validator('param', type({ 'vpc-id': 'string.uuid', id: 'string.uuid' })),
    validator(
      'json',
      type({
        'name?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        )
          .or('null')
          .describe('Subnet name'),
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
          ),
        )
          .or('null')
          .describe('Subnet description'),
        'labels?': type(LabelsSchema).or('null').describe('Resource labels'),
        'ipv4-block?': type('string | null').describe('Subnet CIDR'),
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
    validator('param', type({ 'vpc-id': 'string.uuid', id: 'string.uuid' })),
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
    validator('param', type({ 'vpc-id': 'string.uuid', 'subnet-id': 'string.uuid' })),
    validator('json', type({ instance: InstanceRefSchema.describe('Compute instance') })),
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
    validator('param', type({ id: 'string.uuid' })),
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
    validator('param', type({ id: 'string.uuid' })),
    validator(
      'json',
      type({
        'name?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        )
          .or('null')
          .describe('VPC name'),
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
          ),
        )
          .or('null')
          .describe('VPC description'),
        'labels?': type(LabelsSchema).or('null').describe('Resource labels'),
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
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )

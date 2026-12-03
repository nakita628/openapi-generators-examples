import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const vpcHandler = new Hono()
  .put(
    '/vpc/:vpc-id/subnet/:subnet-id/attach',
    describeRoute({
      tags: ['vpc-subnet'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: '[BETA] Attach a Compute instance to a Subnet',
      operationId: 'attach-instance-to-subnet',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          'vpc-id': Type.String({ format: 'uuid' }),
          'subnet-id': Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          instance: InstanceRefSchema,
          ipv4: Type.Optional(Type.String({ format: 'ipv4', description: 'Instance IPv4' })),
        }),
      ),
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ routes: Type.Optional(Type.Array(ListRouteEntrySchema)) }),
                ),
              ),
            },
          },
        },
      },
      description: '',
      summary: '[BETA] List VPC routes',
      operationId: 'list-vpc-routes',
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ 'vpc-id': Type.String({ format: 'uuid' }) })),
    ),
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ vpcs: Type.Optional(Type.Array(ListVpcEntrySchema)) }),
                ),
              ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: '[BETA] Create a VPC',
      operationId: 'create-vpc',
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.String({ minLength: 1, maxLength: 255, description: 'VPC name' }),
          description: Type.Optional(
            Type.String({ maxLength: 4096, description: 'VPC description' }),
          ),
          labels: Type.Optional(LabelsSchema),
        }),
      ),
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ routes: Type.Optional(Type.Array(ListRouteEntrySchema)) }),
                ),
              ),
            },
          },
        },
      },
      description: '',
      summary: '[BETA] List Subnet routes',
      operationId: 'list-routes',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          'vpc-id': Type.String({ format: 'uuid' }),
          'subnet-id': Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/vpc/:vpc-id/subnet/:subnet-id/route',
    describeRoute({
      tags: ['vpc-route'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(RouteSchema)) } },
        },
      },
      description: '',
      summary: '[BETA] Create a route',
      operationId: 'create-route',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          'vpc-id': Type.String({ format: 'uuid' }),
          'subnet-id': Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          description: Type.Optional(
            Type.String({ maxLength: 4096, description: 'Route description' }),
          ),
          destination: Type.String({ description: 'Route destination CIDR' }),
          target: Type.String({ description: 'Route target' }),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({ subnets: Type.Optional(Type.Array(ListSubnetEntrySchema)) }),
                ),
              ),
            },
          },
        },
      },
      description: '',
      summary: '[BETA] List Subnets',
      operationId: 'list-subnets',
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ 'vpc-id': Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/vpc/:vpc-id/subnet',
    describeRoute({
      tags: ['vpc-subnet'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: '[BETA] Create a Subnet',
      operationId: 'create-subnet',
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ 'vpc-id': Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.String({ minLength: 1, maxLength: 255, description: 'Subnet name' }),
          description: Type.Optional(
            Type.String({ maxLength: 4096, description: 'Subnet description' }),
          ),
          labels: Type.Optional(LabelsSchema),
          addressfamily: Type.Literal('inet4', { description: 'Subnet address family' }),
          'address-space': Type.Literal('private', { description: 'Subnet address space' }),
          'ipv4-block': Type.Optional(Type.String({ description: 'Subnet ipv4 CIDR' })),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(EmptySchema)) } },
        },
      },
      description: '',
      summary: '[BETA] Delete a route',
      operationId: 'delete-route',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          'vpc-id': Type.String({ format: 'uuid' }),
          'subnet-id': Type.String({ format: 'uuid' }),
          id: Type.String({ format: 'uuid' }),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(SubnetSchema)) } },
        },
      },
      description: '',
      summary: '[BETA] Retrieve Subnet details',
      operationId: 'get-subnet',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          'vpc-id': Type.String({ format: 'uuid' }),
          id: Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/vpc/:vpc-id/subnet/:id',
    describeRoute({
      tags: ['vpc-subnet'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(SubnetSchema)) } },
        },
      },
      description: '',
      summary: '[BETA] Update a Subnet',
      operationId: 'update-subnet',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          'vpc-id': Type.String({ format: 'uuid' }),
          id: Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(
            Type.Union([
              Type.String({ minLength: 1, maxLength: 255, description: 'Subnet name' }),
              Type.Null(),
            ]),
          ),
          description: Type.Optional(
            Type.Union([
              Type.String({ maxLength: 4096, description: 'Subnet description' }),
              Type.Null(),
            ]),
          ),
          labels: Type.Optional(Type.Union([LabelsSchema, Type.Null()])),
          'ipv4-block': Type.Optional(
            Type.Union([Type.String({ description: 'Subnet CIDR' }), Type.Null()]),
          ),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(EmptySchema)) } },
        },
      },
      description: '',
      summary: '[BETA] Delete a Subnet',
      operationId: 'delete-subnet',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          'vpc-id': Type.String({ format: 'uuid' }),
          id: Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/vpc/:vpc-id/subnet/:subnet-id/detach',
    describeRoute({
      tags: ['vpc-subnet'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: '[BETA] Detach a Compute instance from a Subnet',
      operationId: 'detach-instance-from-subnet',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          'vpc-id': Type.String({ format: 'uuid' }),
          'subnet-id': Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Object({ instance: InstanceRefSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vpc/:id',
    describeRoute({
      tags: ['vpc-management'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(VpcSchema)) } },
        },
      },
      description: '',
      summary: '[BETA] Retrieve VPC details',
      operationId: 'get-vpc',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/vpc/:id',
    describeRoute({
      tags: ['vpc-management'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(VpcSchema)) } },
        },
      },
      description: '',
      summary: '[BETA] Update a VPC',
      operationId: 'update-vpc',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(
            Type.Union([
              Type.String({ minLength: 1, maxLength: 255, description: 'VPC name' }),
              Type.Null(),
            ]),
          ),
          description: Type.Optional(
            Type.Union([
              Type.String({ maxLength: 4096, description: 'VPC description' }),
              Type.Null(),
            ]),
          ),
          labels: Type.Optional(Type.Union([LabelsSchema, Type.Null()])),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(EmptySchema)) } },
        },
      },
      description: '',
      summary: '[BETA] Delete a VPC',
      operationId: 'delete-vpc',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: '[BETA] Attach a Compute instance to a Subnet',
      operationId: 'attach-instance-to-subnet',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'vpc-id': Schema.String.check(Schema.isUUID()),
          'subnet-id': Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          instance: InstanceRefSchema.annotate({ description: 'Compute instance' }),
          ipv4: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
              ),
            ).annotate({ description: 'Instance IPv4' }),
          ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({ routes: Schema.optionalKey(Schema.Array(ListRouteEntrySchema)) }),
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
      Schema.toStandardSchemaV1(Schema.Struct({ 'vpc-id': Schema.String.check(Schema.isUUID()) })),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({ vpcs: Schema.optionalKey(Schema.Array(ListVpcEntrySchema)) }),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: '[BETA] Create a VPC',
      operationId: 'create-vpc',
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({ description: 'VPC name' }),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 4096, {
                expected: 'a string of at most 4096 characters',
              }),
            ).annotate({ description: 'VPC description' }),
          ),
          labels: Schema.optionalKey(LabelsSchema.annotate({ description: 'Resource labels' })),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({ routes: Schema.optionalKey(Schema.Array(ListRouteEntrySchema)) }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'vpc-id': Schema.String.check(Schema.isUUID()),
          'subnet-id': Schema.String.check(Schema.isUUID()),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(RouteSchema)) },
          },
        },
      },
      description: '',
      summary: '[BETA] Create a route',
      operationId: 'create-route',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'vpc-id': Schema.String.check(Schema.isUUID()),
          'subnet-id': Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 4096, {
                expected: 'a string of at most 4096 characters',
              }),
            ).annotate({ description: 'Route description' }),
          ),
          destination: Schema.String.annotate({ description: 'Route destination CIDR' }),
          target: Schema.String.annotate({ description: 'Route target' }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    subnets: Schema.optionalKey(Schema.Array(ListSubnetEntrySchema)),
                  }),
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
      Schema.toStandardSchemaV1(Schema.Struct({ 'vpc-id': Schema.String.check(Schema.isUUID()) })),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: '[BETA] Create a Subnet',
      operationId: 'create-subnet',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ 'vpc-id': Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({ description: 'Subnet name' }),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 4096, {
                expected: 'a string of at most 4096 characters',
              }),
            ).annotate({ description: 'Subnet description' }),
          ),
          labels: Schema.optionalKey(LabelsSchema.annotate({ description: 'Resource labels' })),
          addressfamily: Schema.Literal('inet4').annotate({ description: 'Subnet address family' }),
          'address-space': Schema.Literal('private').annotate({
            description: 'Subnet address space',
          }),
          'ipv4-block': Schema.optionalKey(
            Schema.String.annotate({ description: 'Subnet ipv4 CIDR' }),
          ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(EmptySchema)) },
          },
        },
      },
      description: '',
      summary: '[BETA] Delete a route',
      operationId: 'delete-route',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'vpc-id': Schema.String.check(Schema.isUUID()),
          'subnet-id': Schema.String.check(Schema.isUUID()),
          id: Schema.String.check(Schema.isUUID()),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SubnetSchema)) },
          },
        },
      },
      description: '',
      summary: '[BETA] Retrieve Subnet details',
      operationId: 'get-subnet',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'vpc-id': Schema.String.check(Schema.isUUID()),
          id: Schema.String.check(Schema.isUUID()),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SubnetSchema)) },
          },
        },
      },
      description: '',
      summary: '[BETA] Update a Subnet',
      operationId: 'update-subnet',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'vpc-id': Schema.String.check(Schema.isUUID()),
          id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ).annotate({ description: 'Subnet name' }),
          ),
          description: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 4096, {
                  expected: 'a string of at most 4096 characters',
                }),
              ),
            ).annotate({ description: 'Subnet description' }),
          ),
          labels: Schema.optionalKey(
            Schema.NullOr(LabelsSchema).annotate({ description: 'Resource labels' }),
          ),
          'ipv4-block': Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Subnet CIDR' }),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(EmptySchema)) },
          },
        },
      },
      description: '',
      summary: '[BETA] Delete a Subnet',
      operationId: 'delete-subnet',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'vpc-id': Schema.String.check(Schema.isUUID()),
          id: Schema.String.check(Schema.isUUID()),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: '[BETA] Detach a Compute instance from a Subnet',
      operationId: 'detach-instance-from-subnet',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'vpc-id': Schema.String.check(Schema.isUUID()),
          'subnet-id': Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          instance: InstanceRefSchema.annotate({ description: 'Compute instance' }),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(VpcSchema)) },
          },
        },
      },
      description: '',
      summary: '[BETA] Retrieve VPC details',
      operationId: 'get-vpc',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/vpc/:id',
    describeRoute({
      tags: ['vpc-management'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(VpcSchema)) },
          },
        },
      },
      description: '',
      summary: '[BETA] Update a VPC',
      operationId: 'update-vpc',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ).annotate({ description: 'VPC name' }),
          ),
          description: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 4096, {
                  expected: 'a string of at most 4096 characters',
                }),
              ),
            ).annotate({ description: 'VPC description' }),
          ),
          labels: Schema.optionalKey(
            Schema.NullOr(LabelsSchema).annotate({ description: 'Resource labels' }),
          ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(EmptySchema)) },
          },
        },
      },
      description: '',
      summary: '[BETA] Delete a VPC',
      operationId: 'delete-vpc',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )

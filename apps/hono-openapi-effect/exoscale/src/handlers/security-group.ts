import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  OperationSchema,
  SecurityGroupResourceSchema,
  InstanceSchema,
  SecurityGroupSchema,
} from '../components'

export const securityGroupHandler = new Hono()
  .delete(
    '/security-group/:id/rules/:rule-id',
    describeRoute({
      tags: ['security-group'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Delete a Security Group rule',
      operationId: 'delete-rule-from-security-group',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          'rule-id': Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/security-group',
    describeRoute({
      tags: ['security-group'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'security-groups': Schema.optionalKey(Schema.Array(SecurityGroupSchema)),
                  }),
                ),
              ),
            },
          },
        },
      },
      description:
        'Lists security groups. When visibility is set to public, lists public security groups.\nPublic security groups are objects maintained by Exoscale which contain source addresses for\nrelevant services hosted by Exoscale. They can be used a source in ingress rules and as a destination\nin egress rules.',
      summary: 'List Security Groups.',
      operationId: 'list-security-groups',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ visibility: Schema.optionalKey(Schema.Literals(['private', 'public'])) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/security-group',
    describeRoute({
      tags: ['security-group'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Create a Security Group',
      operationId: 'create-security-group',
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
          ).annotate({ description: 'Security Group name' }),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'Security Group description' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/security-group/:id',
    describeRoute({
      tags: ['security-group'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SecurityGroupSchema)),
            },
          },
        },
      },
      description: '',
      summary: 'Retrieve Security Group details',
      operationId: 'get-security-group',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/security-group/:id',
    describeRoute({
      tags: ['security-group'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Delete a Security Group',
      operationId: 'delete-security-group',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/security-group/:id:attach',
    describeRoute({
      tags: ['security-group'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Attach a Compute instance to a Security Group',
      operationId: 'attach-instance-to-security-group',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ instance: InstanceSchema.annotate({ description: 'Compute instance' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/security-group/:id/rules',
    describeRoute({
      tags: ['security-group'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Create a Security Group rule',
      operationId: 'add-rule-to-security-group',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'flow-direction': Schema.Literals(['ingress', 'egress']).annotate({
            description: 'Network flow direction to match',
          }),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'Security Group rule description' }),
          ),
          network: Schema.optionalKey(
            Schema.String.annotate({ description: 'CIDR-formatted network allowed' }),
          ),
          'security-group': Schema.optionalKey(
            SecurityGroupResourceSchema.annotate({ description: 'Security Group allowed' }),
          ),
          protocol: Schema.Literals([
            'tcp',
            'esp',
            'icmp',
            'udp',
            'gre',
            'ah',
            'ipip',
            'icmpv6',
          ]).annotate({ description: 'Network protocol' }),
          icmp: Schema.optionalKey(
            Schema.Struct({
              code: Schema.optionalKey(
                Schema.NullOr(
                  Schema.Union([
                    Schema.BigInt,
                    Schema.Number.check(Schema.isInt()),
                    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                  ])
                    .pipe(
                      Schema.decodeTo(
                        Schema.BigInt,
                        SchemaTransformation.transform({
                          decode: (input) => BigInt(input),
                          encode: (output) => output,
                        }),
                      ),
                    )
                    .check(
                      Schema.isBetweenBigInt({
                        minimum: -9223372036854775808n,
                        maximum: 9223372036854775807n,
                      }),
                      Schema.isGreaterThanOrEqualToBigInt(-1n),
                      Schema.isLessThanOrEqualToBigInt(254n),
                    ),
                ),
              ),
              type: Schema.optionalKey(
                Schema.NullOr(
                  Schema.Union([
                    Schema.BigInt,
                    Schema.Number.check(Schema.isInt()),
                    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                  ])
                    .pipe(
                      Schema.decodeTo(
                        Schema.BigInt,
                        SchemaTransformation.transform({
                          decode: (input) => BigInt(input),
                          encode: (output) => output,
                        }),
                      ),
                    )
                    .check(
                      Schema.isBetweenBigInt({
                        minimum: -9223372036854775808n,
                        maximum: 9223372036854775807n,
                      }),
                      Schema.isGreaterThanOrEqualToBigInt(-1n),
                      Schema.isLessThanOrEqualToBigInt(254n),
                    ),
                ),
              ),
            }).annotate({ description: 'ICMP details (default: -1 (ANY))' }),
          ),
          'start-port': Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(1n),
                Schema.isLessThanOrEqualToBigInt(65535n),
              )
              .annotate({ description: 'Start port of the range' }),
          ),
          'end-port': Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(1n),
                Schema.isLessThanOrEqualToBigInt(65535n),
              )
              .annotate({ description: 'End port of the range' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/security-group/:id:remove-source',
    describeRoute({
      tags: ['security-group'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Remove an external source from a Security Group',
      operationId: 'remove-external-source-from-security-group',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cidr: Schema.String.annotate({ description: 'CIDR-formatted network to remove' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/security-group/:id:detach',
    describeRoute({
      tags: ['security-group'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Detach a Compute instance from a Security Group',
      operationId: 'detach-instance-from-security-group',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ instance: InstanceSchema.annotate({ description: 'Compute instance' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/security-group/:id:add-source',
    describeRoute({
      tags: ['security-group'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Add an external source as a member of a Security Group',
      operationId: 'add-external-source-to-security-group',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cidr: Schema.String.annotate({ description: 'CIDR-formatted network to add' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

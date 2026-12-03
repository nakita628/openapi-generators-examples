import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  OperationSchema,
  SecurityGroupResourceSchema,
  InstanceSchema,
  SecurityGroupSchema,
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

export const securityGroupHandler = new Hono()
  .delete(
    '/security-group/:id/rules/:rule-id',
    describeRoute({
      tags: ['security-group'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Delete a Security Group rule',
      operationId: 'delete-rule-from-security-group',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ format: 'uuid' }),
          'rule-id': Type.String({ format: 'uuid' }),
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
                toStandardSchemaV1(
                  Type.Object({
                    'security-groups': Type.Optional(Type.Array(SecurityGroupSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          visibility: Type.Optional(Type.Union([Type.Literal('private'), Type.Literal('public')])),
        }),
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
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Create a Security Group',
      operationId: 'create-security-group',
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.String({ minLength: 1, maxLength: 255, description: 'Security Group name' }),
          description: Type.Optional(
            Type.String({ maxLength: 255, description: 'Security Group description' }),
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
            'application/json': { schema: resolver(toStandardSchemaV1(SecurityGroupSchema)) },
          },
        },
      },
      description: '',
      summary: 'Retrieve Security Group details',
      operationId: 'get-security-group',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Delete a Security Group',
      operationId: 'delete-security-group',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Attach a Compute instance to a Security Group',
      operationId: 'attach-instance-to-security-group',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator('json', toStandardSchemaV1(Type.Object({ instance: InstanceSchema }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Create a Security Group rule',
      operationId: 'add-rule-to-security-group',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          'flow-direction': Type.Union([Type.Literal('ingress'), Type.Literal('egress')], {
            description: 'Network flow direction to match',
          }),
          description: Type.Optional(
            Type.String({ maxLength: 255, description: 'Security Group rule description' }),
          ),
          network: Type.Optional(Type.String({ description: 'CIDR-formatted network allowed' })),
          'security-group': Type.Optional(SecurityGroupResourceSchema),
          protocol: Type.Union(
            [
              Type.Literal('tcp'),
              Type.Literal('esp'),
              Type.Literal('icmp'),
              Type.Literal('udp'),
              Type.Literal('gre'),
              Type.Literal('ah'),
              Type.Literal('ipip'),
              Type.Literal('icmpv6'),
            ],
            { description: 'Network protocol' },
          ),
          icmp: Type.Optional(
            Type.Object(
              {
                code: Type.Optional(
                  Type.Union([Type.Integer({ minimum: -1, maximum: 254 }), Type.Null()]),
                ),
                type: Type.Optional(
                  Type.Union([Type.Integer({ minimum: -1, maximum: 254 }), Type.Null()]),
                ),
              },
              { description: 'ICMP details (default: -1 (ANY))' },
            ),
          ),
          'start-port': Type.Optional(
            Type.Integer({ minimum: 1, maximum: 65535, description: 'Start port of the range' }),
          ),
          'end-port': Type.Optional(
            Type.Integer({ minimum: 1, maximum: 65535, description: 'End port of the range' }),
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
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Remove an external source from a Security Group',
      operationId: 'remove-external-source-from-security-group',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ cidr: Type.String({ description: 'CIDR-formatted network to remove' }) }),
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
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Detach a Compute instance from a Security Group',
      operationId: 'detach-instance-from-security-group',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator('json', toStandardSchemaV1(Type.Object({ instance: InstanceSchema }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Add an external source as a member of a Security Group',
      operationId: 'add-external-source-to-security-group',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ cidr: Type.String({ description: 'CIDR-formatted network to add' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

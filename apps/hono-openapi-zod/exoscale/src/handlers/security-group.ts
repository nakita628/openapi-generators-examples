import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Delete a Security Group rule',
      operationId: 'delete-rule-from-security-group',
    }),
    validator('param', z.object({ id: z.uuid(), 'rule-id': z.uuid() })),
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
                z.object({ 'security-groups': z.array(SecurityGroupSchema).exactOptional() }),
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
    validator('query', z.object({ visibility: z.enum(['private', 'public']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/security-group',
    describeRoute({
      tags: ['security-group'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Create a Security Group',
      operationId: 'create-security-group',
    }),
    validator(
      'json',
      z.object({
        name: z.string().min(1).max(255).meta({ description: 'Security Group name' }),
        description: z
          .string()
          .max(255)
          .meta({ description: 'Security Group description' })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(SecurityGroupSchema) } },
        },
      },
      description: '',
      summary: 'Retrieve Security Group details',
      operationId: 'get-security-group',
    }),
    validator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/security-group/:id',
    describeRoute({
      tags: ['security-group'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Delete a Security Group',
      operationId: 'delete-security-group',
    }),
    validator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/security-group/:id:attach',
    describeRoute({
      tags: ['security-group'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Attach a Compute instance to a Security Group',
      operationId: 'attach-instance-to-security-group',
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator(
      'json',
      z.object({ instance: InstanceSchema.meta({ description: 'Compute instance' }) }),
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
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Create a Security Group rule',
      operationId: 'add-rule-to-security-group',
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator(
      'json',
      z.object({
        'flow-direction': z
          .enum(['ingress', 'egress'])
          .meta({ description: 'Network flow direction to match' }),
        description: z
          .string()
          .max(255)
          .meta({ description: 'Security Group rule description' })
          .exactOptional(),
        network: z.string().meta({ description: 'CIDR-formatted network allowed' }).exactOptional(),
        'security-group': SecurityGroupResourceSchema.meta({
          description: 'Security Group allowed',
        }).exactOptional(),
        protocol: z
          .enum(['tcp', 'esp', 'icmp', 'udp', 'gre', 'ah', 'ipip', 'icmpv6'])
          .meta({ description: 'Network protocol' }),
        icmp: z
          .object({
            code: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(-1n).max(254n))
              .nullable()
              .exactOptional(),
            type: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(-1n).max(254n))
              .nullable()
              .exactOptional(),
          })
          .meta({ description: 'ICMP details (default: -1 (ANY))' })
          .exactOptional(),
        'start-port': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(65535n))
          .meta({ description: 'Start port of the range' })
          .exactOptional(),
        'end-port': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(65535n))
          .meta({ description: 'End port of the range' })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Remove an external source from a Security Group',
      operationId: 'remove-external-source-from-security-group',
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator(
      'json',
      z.object({ cidr: z.string().meta({ description: 'CIDR-formatted network to remove' }) }),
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
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Detach a Compute instance from a Security Group',
      operationId: 'detach-instance-from-security-group',
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator(
      'json',
      z.object({ instance: InstanceSchema.meta({ description: 'Compute instance' }) }),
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
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Add an external source as a member of a Security Group',
      operationId: 'add-external-source-to-security-group',
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator(
      'json',
      z.object({ cidr: z.string().meta({ description: 'CIDR-formatted network to add' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

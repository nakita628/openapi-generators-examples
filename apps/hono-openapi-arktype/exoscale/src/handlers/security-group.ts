import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    validator('param', type({ id: 'string.uuid', 'rule-id': 'string.uuid' })),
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
              schema: resolver(type({ 'security-groups?': type(SecurityGroupSchema).array() })),
            },
          },
        },
      },
      description:
        'Lists security groups. When visibility is set to public, lists public security groups.\nPublic security groups are objects maintained by Exoscale which contain source addresses for\nrelevant services hosted by Exoscale. They can be used a source in ingress rules and as a destination\nin egress rules.',
      summary: 'List Security Groups.',
      operationId: 'list-security-groups',
    }),
    validator('query', type({ 'visibility?': "'private' | 'public'" })),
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
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Security Group name'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Security Group description'),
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
    validator('param', type({ id: 'string.uuid' })),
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
    validator('param', type({ id: 'string.uuid' })),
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
    validator('param', type({ id: 'string.uuid' })),
    validator('json', type({ instance: InstanceSchema.describe('Compute instance') })),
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
    validator('param', type({ id: 'string.uuid' })),
    validator(
      'json',
      type({
        'flow-direction': type("'ingress' | 'egress'").describe('Network flow direction to match'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Security Group rule description'),
        'network?': type('string').describe('CIDR-formatted network allowed'),
        'security-group?': SecurityGroupResourceSchema.describe('Security Group allowed'),
        protocol: type(
          "'tcp' | 'esp' | 'icmp' | 'udp' | 'gre' | 'ah' | 'ipip' | 'icmpv6'",
        ).describe('Network protocol'),
        'icmp?': type({
          'code?': type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= -1n || ctx.mustBe('at least -1'))
              .narrow((data, ctx) => data <= 254n || ctx.mustBe('at most 254')),
          ).or('null'),
          'type?': type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= -1n || ctx.mustBe('at least -1'))
              .narrow((data, ctx) => data <= 254n || ctx.mustBe('at most 254')),
          ).or('null'),
        }).describe('ICMP details (default: -1 (ANY))'),
        'start-port?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 65535n || ctx.mustBe('at most 65535'))
          .describe('Start port of the range'),
        'end-port?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 65535n || ctx.mustBe('at most 65535'))
          .describe('End port of the range'),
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
    validator('param', type({ id: 'string.uuid' })),
    validator('json', type({ cidr: type('string').describe('CIDR-formatted network to remove') })),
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
    validator('param', type({ id: 'string.uuid' })),
    validator('json', type({ instance: InstanceSchema.describe('Compute instance') })),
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
    validator('param', type({ id: 'string.uuid' })),
    validator('json', type({ cidr: type('string').describe('CIDR-formatted network to add') })),
    (c) => { throw new Error('Not implemented') },
  )

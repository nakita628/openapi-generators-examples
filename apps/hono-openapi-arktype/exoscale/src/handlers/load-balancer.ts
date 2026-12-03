import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  LoadBalancerSchema,
  LoadBalancerServiceHealthcheckSchema,
  LoadBalancerServiceSchema,
  LabelsSchema,
  OperationSchema,
  InstancePoolSchema,
} from '../components'

export const loadBalancerHandler = new Hono()
  .get(
    '/load-balancer/:id/service/:service-id',
    describeRoute({
      tags: ['network-load-balancer'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(LoadBalancerServiceSchema) } },
        },
      },
      description: '',
      summary: 'Retrieve Load Balancer Service details',
      operationId: 'get-load-balancer-service',
    }),
    validator('param', type({ id: 'string.uuid', 'service-id': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/load-balancer/:id/service/:service-id',
    describeRoute({
      tags: ['network-load-balancer'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Update a Load Balancer Service',
      operationId: 'update-load-balancer-service',
    }),
    validator('param', type({ id: 'string.uuid', 'service-id': 'string.uuid' })),
    validator(
      'json',
      type({
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Load Balancer Service name'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Load Balancer Service description'),
        'protocol?': type("'tcp' | 'udp'").describe('Network traffic protocol'),
        'strategy?': type("'round-robin' | 'maglev-hash' | 'source-hash'").describe(
          'Load balancing strategy',
        ),
        'port?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 65535n || ctx.mustBe('at most 65535'))
          .describe("Port exposed on the Load Balancer's public IP"),
        'target-port?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 65535n || ctx.mustBe('at most 65535'))
          .describe(
            'Port on which the network traffic will be forwarded to on the receiving instance',
          ),
        'healthcheck?': LoadBalancerServiceHealthcheckSchema.describe('Healthcheck configuration'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/load-balancer/:id/service/:service-id',
    describeRoute({
      tags: ['network-load-balancer'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Delete a Load Balancer Service',
      operationId: 'delete-load-balancer-service',
    }),
    validator('param', type({ id: 'string.uuid', 'service-id': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/load-balancer',
    describeRoute({
      tags: ['network-load-balancer'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': {
              schema: resolver(type({ 'load-balancers?': type(LoadBalancerSchema).array() })),
            },
          },
        },
      },
      description: '',
      summary: 'List Load Balancers',
      operationId: 'list-load-balancers',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/load-balancer',
    describeRoute({
      tags: ['network-load-balancer'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Create a Load Balancer',
      operationId: 'create-load-balancer',
    }),
    validator(
      'json',
      type({
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Load Balancer description'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Load Balancer name'),
        'labels?': LabelsSchema.describe('Load balancer labels'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/load-balancer/:id/:field',
    describeRoute({
      tags: ['network-load-balancer'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Reset a Load Balancer field to its default value',
      operationId: 'reset-load-balancer-field',
    }),
    validator('param', type({ id: 'string.uuid', field: "'description' | 'labels'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/load-balancer/:id/service/:service-id/:field',
    describeRoute({
      tags: ['network-load-balancer', 'compute'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Reset a Load Balancer Service field to its default value',
      operationId: 'reset-load-balancer-service-field',
    }),
    validator(
      'param',
      type({ id: 'string.uuid', 'service-id': 'string.uuid', field: "'description'" }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/load-balancer/:id/service',
    describeRoute({
      tags: ['network-load-balancer'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Add a Load Balancer Service',
      operationId: 'add-service-to-load-balancer',
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator(
      'json',
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Load Balancer Service name'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Load Balancer Service description'),
        'instance-pool': InstancePoolSchema.describe('Instance Pool to forward traffic to'),
        protocol: type("'tcp' | 'udp'").describe('Network traffic protocol'),
        strategy: type("'round-robin' | 'maglev-hash' | 'source-hash'").describe(
          'Load balancing strategy',
        ),
        port: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 65535n || ctx.mustBe('at most 65535'))
          .describe("Port exposed on the Load Balancer's public IP"),
        'target-port': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 65535n || ctx.mustBe('at most 65535'))
          .describe(
            'Port on which the network traffic will be forwarded to on the receiving instance',
          ),
        healthcheck: LoadBalancerServiceHealthcheckSchema.describe('Healthcheck configuration'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/load-balancer/:id',
    describeRoute({
      tags: ['network-load-balancer'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(LoadBalancerSchema) } },
        },
      },
      description: '',
      summary: 'Retrieve Load Balancer details',
      operationId: 'get-load-balancer',
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/load-balancer/:id',
    describeRoute({
      tags: ['network-load-balancer'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Update a Load Balancer',
      operationId: 'update-load-balancer',
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator(
      'json',
      type({
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Load Balancer name'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Load Balancer description'),
        'labels?': LabelsSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/load-balancer/:id',
    describeRoute({
      tags: ['network-load-balancer'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Delete a Load Balancer',
      operationId: 'delete-load-balancer',
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )

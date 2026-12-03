import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator('param', z.object({ id: z.uuid(), 'service-id': z.uuid() })),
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
    validator('param', z.object({ id: z.uuid(), 'service-id': z.uuid() })),
    validator(
      'json',
      z.object({
        name: z
          .string()
          .max(255)
          .meta({ description: 'Load Balancer Service name' })
          .exactOptional(),
        description: z
          .string()
          .max(255)
          .meta({ description: 'Load Balancer Service description' })
          .exactOptional(),
        protocol: z
          .enum(['tcp', 'udp'])
          .meta({ description: 'Network traffic protocol' })
          .exactOptional(),
        strategy: z
          .enum(['round-robin', 'maglev-hash', 'source-hash'])
          .meta({ description: 'Load balancing strategy' })
          .exactOptional(),
        port: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(65535n))
          .meta({ description: "Port exposed on the Load Balancer's public IP" })
          .exactOptional(),
        'target-port': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(65535n))
          .meta({
            description:
              'Port on which the network traffic will be forwarded to on the receiving instance',
          })
          .exactOptional(),
        healthcheck: LoadBalancerServiceHealthcheckSchema.meta({
          description: 'Healthcheck configuration',
        }).exactOptional(),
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
    validator('param', z.object({ id: z.uuid(), 'service-id': z.uuid() })),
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
              schema: resolver(
                z.object({ 'load-balancers': z.array(LoadBalancerSchema).exactOptional() }),
              ),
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
      z.object({
        description: z
          .string()
          .max(255)
          .meta({ description: 'Load Balancer description' })
          .exactOptional(),
        name: z.string().min(1).max(255).meta({ description: 'Load Balancer name' }),
        labels: LabelsSchema.meta({ description: 'Load balancer labels' }).exactOptional(),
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
    validator('param', z.object({ id: z.uuid(), field: z.enum(['description', 'labels']) })),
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
      z.object({ id: z.uuid(), 'service-id': z.uuid(), field: z.literal('description') }),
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
    validator('param', z.object({ id: z.uuid() })),
    validator(
      'json',
      z.object({
        name: z.string().min(1).max(255).meta({ description: 'Load Balancer Service name' }),
        description: z
          .string()
          .max(255)
          .meta({ description: 'Load Balancer Service description' })
          .exactOptional(),
        'instance-pool': InstancePoolSchema.meta({
          description: 'Instance Pool to forward traffic to',
        }),
        protocol: z.enum(['tcp', 'udp']).meta({ description: 'Network traffic protocol' }),
        strategy: z
          .enum(['round-robin', 'maglev-hash', 'source-hash'])
          .meta({ description: 'Load balancing strategy' }),
        port: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(65535n))
          .meta({ description: "Port exposed on the Load Balancer's public IP" }),
        'target-port': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(65535n))
          .meta({
            description:
              'Port on which the network traffic will be forwarded to on the receiving instance',
          }),
        healthcheck: LoadBalancerServiceHealthcheckSchema.meta({
          description: 'Healthcheck configuration',
        }),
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
    validator('param', z.object({ id: z.uuid() })),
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
    validator('param', z.object({ id: z.uuid() })),
    validator(
      'json',
      z.object({
        name: z
          .string()
          .min(1)
          .max(255)
          .meta({ description: 'Load Balancer name' })
          .exactOptional(),
        description: z
          .string()
          .max(255)
          .meta({ description: 'Load Balancer description' })
          .exactOptional(),
        labels: LabelsSchema.exactOptional(),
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
    validator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )

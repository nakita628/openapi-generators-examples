import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ElasticIpSchema,
  InstanceRefSchema,
  ElasticIpHealthcheckSchema,
  LabelsSchema,
  OperationSchema,
} from '../components'

export const elasticIpHandler = new Hono()
  .get(
    '/elastic-ip',
    describeRoute({
      tags: ['elastic-ip'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ 'elastic-ips': z.array(ElasticIpSchema).exactOptional() }),
              ),
            },
          },
        },
      },
      description: '',
      summary: 'List Elastic IPs',
      operationId: 'list-elastic-ips',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/elastic-ip',
    describeRoute({
      tags: ['elastic-ip'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Create an Elastic IP',
      operationId: 'create-elastic-ip',
    }),
    validator(
      'json',
      z.object({
        addressfamily: z
          .enum(['inet4', 'inet6'])
          .meta({ description: 'Elastic IP address family (default: :inet4)' })
          .exactOptional(),
        description: z
          .string()
          .max(255)
          .meta({ description: 'Elastic IP description' })
          .exactOptional(),
        healthcheck: ElasticIpHealthcheckSchema.meta({
          description: 'Elastic IP healthcheck',
        }).exactOptional(),
        labels: LabelsSchema.meta({ description: 'Resource labels' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/elastic-ip/:id/:field',
    describeRoute({
      tags: ['elastic-ip'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Reset an Elastic IP field to its default value',
      operationId: 'reset-elastic-ip-field',
    }),
    validator('param', z.object({ id: z.uuid(), field: z.literal('description') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/elastic-ip/:id:detach',
    describeRoute({
      tags: ['elastic-ip'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Detach a Compute instance from an Elastic IP',
      operationId: 'detach-instance-from-elastic-ip',
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator(
      'json',
      z.object({ instance: InstanceRefSchema.meta({ description: 'Compute instance' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/elastic-ip/:id:attach',
    describeRoute({
      tags: ['elastic-ip'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Attach a Compute instance to an Elastic IP',
      operationId: 'attach-instance-to-elastic-ip',
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator(
      'json',
      z.object({ instance: InstanceRefSchema.meta({ description: 'Compute instance' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/elastic-ip/:id',
    describeRoute({
      tags: ['elastic-ip'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(ElasticIpSchema) } },
        },
      },
      description: '',
      summary: 'Retrieve Elastic IP details',
      operationId: 'get-elastic-ip',
    }),
    validator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/elastic-ip/:id',
    describeRoute({
      tags: ['elastic-ip'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Update an Elastic IP',
      operationId: 'update-elastic-ip',
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator(
      'json',
      z.object({
        description: z
          .string()
          .max(255)
          .meta({ description: 'Elastic IP description' })
          .exactOptional(),
        healthcheck: ElasticIpHealthcheckSchema.meta({
          description: 'Elastic IP healthcheck',
        }).exactOptional(),
        labels: LabelsSchema.meta({ description: 'Resource labels' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/elastic-ip/:id',
    describeRoute({
      tags: ['elastic-ip'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Delete an Elastic IP',
      operationId: 'delete-elastic-ip',
    }),
    validator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )

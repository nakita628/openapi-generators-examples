import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
              schema: resolver(type({ 'elastic-ips?': type(ElasticIpSchema).array() })),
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
      type({
        'addressfamily?': type("'inet4' | 'inet6'").describe(
          'Elastic IP address family (default: :inet4)',
        ),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Elastic IP description'),
        'healthcheck?': ElasticIpHealthcheckSchema.describe('Elastic IP healthcheck'),
        'labels?': LabelsSchema.describe('Resource labels'),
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
    validator('param', type({ id: 'string.uuid', field: "'description'" })),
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
    validator('param', type({ id: 'string.uuid' })),
    validator('json', type({ instance: InstanceRefSchema.describe('Compute instance') })),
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
    validator('param', type({ id: 'string.uuid' })),
    validator('json', type({ instance: InstanceRefSchema.describe('Compute instance') })),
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
    validator('param', type({ id: 'string.uuid' })),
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
    validator('param', type({ id: 'string.uuid' })),
    validator(
      'json',
      type({
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Elastic IP description'),
        'healthcheck?': ElasticIpHealthcheckSchema.describe('Elastic IP healthcheck'),
        'labels?': LabelsSchema.describe('Resource labels'),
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
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              schema: resolver(v.partial(v.object({ 'elastic-ips': v.array(ElasticIpSchema) }))),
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
      v.partial(
        v.object({
          addressfamily: v.pipe(
            v.picklist(['inet4', 'inet6']),
            v.description('Elastic IP address family (default: :inet4)'),
          ),
          description: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('Elastic IP description'),
          ),
          healthcheck: v.pipe(ElasticIpHealthcheckSchema, v.description('Elastic IP healthcheck')),
          labels: v.pipe(LabelsSchema, v.description('Resource labels')),
        }),
      ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        field: v.literal('description'),
      }),
    ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'json',
      v.object({ instance: v.pipe(InstanceRefSchema, v.description('Compute instance')) }),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'json',
      v.object({ instance: v.pipe(InstanceRefSchema, v.description('Compute instance')) }),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          description: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('Elastic IP description'),
          ),
          healthcheck: v.pipe(ElasticIpHealthcheckSchema, v.description('Elastic IP healthcheck')),
          labels: v.pipe(LabelsSchema, v.description('Resource labels')),
        }),
      ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

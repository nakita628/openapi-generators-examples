import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  PrivateNetworkSchema,
  LabelsSchema,
  PrivateNetworkOptionsSchema,
  OperationSchema,
  InstanceSchema,
} from '../components'

export const privateNetworkHandler = new Hono()
  .put(
    '/private-network/:id:attach',
    describeRoute({
      tags: ['private-network'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Attach a Compute instance to a Private Network',
      operationId: 'attach-instance-to-private-network',
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator(
      'json',
      type({
        'ip?': type('string.ip.v4').describe(
          'Static IP address lease for the corresponding network interface',
        ),
        instance: type({ 'id?': type('string.uuid').describe('Instance ID') }).describe(
          'Compute instance',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/private-network/:id:update-ip',
    describeRoute({
      tags: ['private-network'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Update the IP address of an instance attached to a managed private network',
      operationId: 'update-private-network-instance-ip',
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator(
      'json',
      type({
        'ip?': type('string.ip.v4').describe(
          'Static IP address lease for the corresponding network interface',
        ),
        'instance?': type({ id: type('string.uuid').describe('Instance ID') }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/private-network',
    describeRoute({
      tags: ['private-network'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': {
              schema: resolver(type({ 'private-networks?': type(PrivateNetworkSchema).array() })),
            },
          },
        },
      },
      description: '',
      summary: 'List Private Networks',
      operationId: 'list-private-networks',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/private-network',
    describeRoute({
      tags: ['private-network'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Create a Private Network',
      operationId: 'create-private-network',
    }),
    validator(
      'json',
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Private Network name'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Private Network description'),
        'netmask?': type('string.ip.v4').describe('Private Network netmask'),
        'start-ip?': type('string.ip.v4').describe('Private Network start IP address'),
        'end-ip?': type('string.ip.v4').describe('Private Network end IP address'),
        'labels?': LabelsSchema.describe('Resource labels'),
        'options?': PrivateNetworkOptionsSchema.describe('DHCP options'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/private-network/:id:detach',
    describeRoute({
      tags: ['private-network'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Detach a Compute instance from a Private Network',
      operationId: 'detach-instance-from-private-network',
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator('json', type({ instance: InstanceSchema.describe('Compute instance') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/private-network/:id',
    describeRoute({
      tags: ['private-network'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(PrivateNetworkSchema) } },
        },
      },
      description: '',
      summary: 'Retrieve Private Network details',
      operationId: 'get-private-network',
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/private-network/:id',
    describeRoute({
      tags: ['private-network'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Update a Private Network',
      operationId: 'update-private-network',
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator(
      'json',
      type({
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Private Network name'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Private Network description'),
        'netmask?': type('string.ip.v4').describe('Private Network netmask'),
        'start-ip?': type('string.ip.v4').describe('Private Network start IP address'),
        'end-ip?': type('string.ip.v4').describe('Private Network end IP address'),
        'labels?': LabelsSchema.describe('Resource labels'),
        'options?': PrivateNetworkOptionsSchema.describe('DHCP options'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/private-network/:id',
    describeRoute({
      tags: ['private-network'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Delete a Private Network',
      operationId: 'delete-private-network',
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/private-network/:id/:field',
    describeRoute({
      tags: ['private-network'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Reset Private Network field',
      operationId: 'reset-private-network-field',
    }),
    validator('param', type({ id: 'string.uuid', field: "'labels'" })),
    (c) => { throw new Error('Not implemented') },
  )

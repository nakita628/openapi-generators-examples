import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ErrorSchema, StackSchema } from '../components'

export const stacksHandler = new Hono()
  .get(
    '/stacks',
    describeRoute({
      operationId: 'ListStacks',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type({ 'stacks?': type(StackSchema).array() })),
            },
          },
          description: 'Influx stacks found',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'List all installed InfluxDB templates',
      tags: ['InfluxDB Templates'],
    }),
    validator('query', type({ orgID: 'string', 'name?': 'string', 'stackID?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stacks',
    describeRoute({
      operationId: 'CreateStack',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(StackSchema) } },
          description: 'InfluxDB Stack created',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Create a new stack',
      tags: ['InfluxDB Templates'],
    }),
    validator(
      'json',
      type({
        'description?': 'string',
        'name?': 'string',
        'orgID?': 'string',
        'urls?': 'string[]',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stacks/:stack_id',
    describeRoute({
      operationId: 'ReadStack',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(StackSchema) } },
          description: 'The InfluxDB stack',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Retrieve a stack',
      tags: ['InfluxDB Templates'],
    }),
    validator('param', type({ stack_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stacks/:stack_id',
    describeRoute({
      operationId: 'DeleteStack',
      responses: {
        '204': { description: 'The stack and its associated resources are deleted' },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Delete a stack and associated resources',
      tags: ['InfluxDB Templates'],
    }),
    validator('param', type({ stack_id: 'string' })),
    validator('query', type({ orgID: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stacks/:stack_id',
    describeRoute({
      operationId: 'UpdateStack',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(StackSchema) } },
          description: 'Influx stack updated',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Update an InfluxDB Stack',
      tags: ['InfluxDB Templates'],
    }),
    validator('param', type({ stack_id: 'string' })),
    validator(
      'json',
      type({
        'additionalResources?': type(
          type({ kind: 'string', resourceID: 'string', 'templateMetaName?': 'string' }),
        ).array(),
        'description?': 'string | null',
        'name?': 'string | null',
        'templateURLs?': 'string[] | null',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stacks/:stack_id/uninstall',
    describeRoute({
      operationId: 'UninstallStack',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(StackSchema) } },
          description: 'Influx stack uninstalled',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Uninstall an InfluxDB Stack',
      tags: ['InfluxDB Templates'],
    }),
    validator('param', type({ stack_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )

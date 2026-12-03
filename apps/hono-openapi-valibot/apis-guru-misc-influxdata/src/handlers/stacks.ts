import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              schema: resolver(v.partial(v.object({ stacks: v.array(StackSchema) }))),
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
    validator(
      'query',
      v.object({
        orgID: v.string(),
        name: v.optional(v.string()),
        stackID: v.optional(v.string()),
      }),
    ),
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
      v.partial(
        v.object({
          description: v.string(),
          name: v.string(),
          orgID: v.string(),
          urls: v.array(v.string()),
        }),
      ),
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
    validator('param', v.object({ stack_id: v.string() })),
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
    validator('param', v.object({ stack_id: v.string() })),
    validator('query', v.object({ orgID: v.string() })),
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
    validator('param', v.object({ stack_id: v.string() })),
    validator(
      'json',
      v.partial(
        v.object({
          additionalResources: v.array(
            v.object({
              kind: v.string(),
              resourceID: v.string(),
              templateMetaName: v.optional(v.string()),
            }),
          ),
          description: v.nullable(v.string()),
          name: v.nullable(v.string()),
          templateURLs: v.nullable(v.array(v.string())),
        }),
      ),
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
    validator('param', v.object({ stack_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )

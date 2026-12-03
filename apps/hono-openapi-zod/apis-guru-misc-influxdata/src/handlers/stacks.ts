import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              schema: resolver(z.object({ stacks: z.array(StackSchema).exactOptional() })),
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
      z.object({
        orgID: z.string(),
        name: z.string().exactOptional(),
        stackID: z.string().exactOptional(),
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
      z.object({
        description: z.string().exactOptional(),
        name: z.string().exactOptional(),
        orgID: z.string().exactOptional(),
        urls: z.array(z.string()).exactOptional(),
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
    validator('param', z.object({ stack_id: z.string() })),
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
    validator('param', z.object({ stack_id: z.string() })),
    validator('query', z.object({ orgID: z.string() })),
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
    validator('param', z.object({ stack_id: z.string() })),
    validator(
      'json',
      z.object({
        additionalResources: z
          .array(
            z.object({
              kind: z.string(),
              resourceID: z.string(),
              templateMetaName: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        description: z.string().nullable().exactOptional(),
        name: z.string().nullable().exactOptional(),
        templateURLs: z.array(z.string()).nullable().exactOptional(),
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
    validator('param', z.object({ stack_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  GatewayInfoSchema,
  PrometheusAlertSchema,
  FunctionDeploymentSchema,
  FunctionStatusSchema,
  DeleteFunctionRequestSchema,
  ScaleServiceRequestSchema,
  SecretDescriptionSchema,
  SecretSchema,
  LogEntrySchema,
  ListNamespaceResponseSchema,
} from '../components'

export const systemHandler = new Hono()
  .get(
    '/system/info',
    describeRoute({
      operationId: 'GetSystemInfo',
      description: 'Get system provider information',
      summary: 'Get info such as provider version number and provider orchestrator',
      tags: ['system'],
      responses: {
        '200': {
          description: 'Info result',
          content: { 'application/json': { schema: resolver(GatewayInfoSchema) } },
        },
        '500': { description: 'Internal Server Error' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/system/alert',
    describeRoute({
      operationId: 'ScaleAlert',
      description: 'Scale a function based on an alert',
      summary:
        'Event-sink for AlertManager, for auto-scaling\n\nInternal use for AlertManager, requires valid AlertManager alert\nJSON\n',
      tags: ['internal'],
      responses: {
        '200': { description: 'Alert handled successfully' },
        '500': { description: 'Internal error with swarm or request JSON invalid' },
      },
    }),
    validator('json', PrometheusAlertSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/system/functions',
    describeRoute({
      operationId: 'GetFunctions',
      description: 'Get a list of deployed functions',
      summary: 'Get a list of deployed functions with: stats and image digest',
      tags: ['system'],
      responses: {
        '200': {
          description: 'List of deployed functions.',
          content: { 'application/json': { schema: resolver(z.array(FunctionStatusSchema)) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/system/functions',
    describeRoute({
      operationId: 'UpdateFunction',
      description: 'update a function spec',
      summary: 'Update a function.',
      tags: ['system'],
      responses: {
        '200': { description: 'Accepted' },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
    }),
    validator('json', FunctionDeploymentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/system/functions',
    describeRoute({
      operationId: 'DeployFunction',
      description: 'Deploy a new function.',
      summary: 'Deploy a new function.',
      tags: ['system'],
      responses: {
        '202': { description: 'Accepted' },
        '400': { description: 'Bad Request' },
        '500': { description: 'Internal Server Error' },
      },
    }),
    validator('json', FunctionDeploymentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/system/functions',
    describeRoute({
      operationId: 'DeleteFunction',
      description: 'Remove a deployed function.',
      summary: 'Remove a deployed function.',
      tags: ['system'],
      responses: {
        '200': { description: 'OK' },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
    }),
    validator('json', DeleteFunctionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/system/scale-function/:functionName',
    describeRoute({
      operationId: 'ScaleFunction',
      description: 'Scale a function',
      summary: 'Scale a function to a specific replica count',
      tags: ['system'],
      responses: {
        '200': { description: 'Scaling OK' },
        '202': { description: 'Scaling OK' },
        '404': { description: 'Function not found' },
        '500': { description: 'Error scaling function' },
      },
    }),
    validator('param', z.object({ functionName: z.string() })),
    validator('json', ScaleServiceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/system/function/:functionName',
    describeRoute({
      operationId: 'GetFunctionStatus',
      description: 'Get the status of a function by name',
      tags: ['system'],
      responses: {
        '200': {
          description: 'Function Summary',
          content: { '*/*': { schema: resolver(FunctionStatusSchema) } },
        },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
    }),
    validator('param', z.object({ functionName: z.string() })),
    validator('query', z.object({ namespace: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/system/secrets',
    describeRoute({
      operationId: 'ListSecrets',
      description: 'Get a list of secret names and metadata from the provider',
      summary: 'Get a list of secret names and metadata from the provider',
      tags: ['system'],
      responses: {
        '200': {
          description: 'List of submitted secrets.',
          content: { 'application/json': { schema: resolver(SecretDescriptionSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/system/secrets',
    describeRoute({
      operationId: 'UpdateSecret',
      description: 'Update a secret.',
      summary: 'Update a secret, the value is replaced.',
      tags: ['system'],
      responses: {
        '200': { description: 'Ok' },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
        '405': { description: 'Method Not Allowed. Secret update is not allowed in faas-swarm.' },
        '500': { description: 'Internal Server Error' },
      },
    }),
    validator('json', SecretSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/system/secrets',
    describeRoute({
      operationId: 'CreateSecret',
      description: 'Create a new secret.',
      tags: ['system'],
      responses: {
        '201': { description: 'Created' },
        '400': { description: 'Bad Request' },
        '500': { description: 'Internal Server Error' },
      },
    }),
    validator('json', SecretSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/system/secrets',
    describeRoute({
      operationId: 'DeleteSecret',
      description: 'Remove a secret.',
      tags: ['system'],
      responses: {
        '204': { description: 'OK' },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
    }),
    validator('json', SecretDescriptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/system/logs',
    describeRoute({
      operationId: 'GetFunctionLogs',
      description: 'Get a stream of the logs for a specific function',
      tags: ['system'],
      responses: {
        '200': {
          description: 'Newline delimited stream of log messages',
          content: { 'application/x-ndjson': { schema: resolver(LogEntrySchema) } },
        },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
    }),
    validator(
      'query',
      z.object({
        name: z.string(),
        namespace: z.string().exactOptional(),
        instance: z.string().exactOptional(),
        tail: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        follow: z.stringbool().exactOptional(),
        since: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/system/namespaces',
    describeRoute({
      operationId: 'ListNamespaces',
      description: 'Get a list of namespaces',
      tags: ['system'],
      responses: {
        '200': {
          description: 'List of namespaces',
          content: { 'application/json': { schema: resolver(ListNamespaceResponseSchema) } },
        },
        '500': { description: 'Internal Server Error' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GatewayInfoSchema)) },
          },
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
    validator('json', toStandardSchemaV1(PrometheusAlertSchema)),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(FunctionStatusSchema))),
            },
          },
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
    validator('json', toStandardSchemaV1(FunctionDeploymentSchema)),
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
    validator('json', toStandardSchemaV1(FunctionDeploymentSchema)),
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
    validator('json', toStandardSchemaV1(DeleteFunctionRequestSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ functionName: Type.String() }))),
    validator('json', toStandardSchemaV1(ScaleServiceRequestSchema)),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(FunctionStatusSchema)) } },
        },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ functionName: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ namespace: Type.Optional(Type.String()) })),
    ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SecretDescriptionSchema)) },
          },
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
    validator('json', toStandardSchemaV1(SecretSchema)),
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
    validator('json', toStandardSchemaV1(SecretSchema)),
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
    validator('json', toStandardSchemaV1(SecretDescriptionSchema)),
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
          content: {
            'application/x-ndjson': { schema: resolver(toStandardSchemaV1(LogEntrySchema)) },
          },
        },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          name: Type.String(),
          namespace: Type.Optional(Type.String()),
          instance: Type.Optional(Type.String()),
          tail: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          follow: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          since: Type.Optional(Type.String({ format: 'date-time' })),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListNamespaceResponseSchema)),
            },
          },
        },
        '500': { description: 'Internal Server Error' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )

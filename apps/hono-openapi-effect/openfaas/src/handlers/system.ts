import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(GatewayInfoSchema)) },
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
    validator('json', Schema.toStandardSchemaV1(PrometheusAlertSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(FunctionStatusSchema))),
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
    validator('json', Schema.toStandardSchemaV1(FunctionDeploymentSchema)),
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
    validator('json', Schema.toStandardSchemaV1(FunctionDeploymentSchema)),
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
    validator('json', Schema.toStandardSchemaV1(DeleteFunctionRequestSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ functionName: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(ScaleServiceRequestSchema)),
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
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(FunctionStatusSchema)) } },
        },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ functionName: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.optionalKey(Schema.String) })),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SecretDescriptionSchema)),
            },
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
    validator('json', Schema.toStandardSchemaV1(SecretSchema)),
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
    validator('json', Schema.toStandardSchemaV1(SecretSchema)),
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
    validator('json', Schema.toStandardSchemaV1(SecretDescriptionSchema)),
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
            'application/x-ndjson': { schema: resolver(Schema.toStandardSchemaV1(LogEntrySchema)) },
          },
        },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          namespace: Schema.optionalKey(Schema.String),
          instance: Schema.optionalKey(Schema.String),
          tail: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          follow: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          since: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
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
              schema: resolver(Schema.toStandardSchemaV1(ListNamespaceResponseSchema)),
            },
          },
        },
        '500': { description: 'Internal Server Error' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )

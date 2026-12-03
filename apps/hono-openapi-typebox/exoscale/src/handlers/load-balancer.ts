import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  LoadBalancerSchema,
  LoadBalancerServiceHealthcheckSchema,
  LoadBalancerServiceSchema,
  LabelsSchema,
  OperationSchema,
  InstancePoolSchema,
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

export const loadBalancerHandler = new Hono()
  .get(
    '/load-balancer/:id/service/:service-id',
    describeRoute({
      tags: ['network-load-balancer'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LoadBalancerServiceSchema)) },
          },
        },
      },
      description: '',
      summary: 'Retrieve Load Balancer Service details',
      operationId: 'get-load-balancer-service',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ format: 'uuid' }),
          'service-id': Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/load-balancer/:id/service/:service-id',
    describeRoute({
      tags: ['network-load-balancer'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Update a Load Balancer Service',
      operationId: 'update-load-balancer-service',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ format: 'uuid' }),
          'service-id': Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(
            Type.String({ maxLength: 255, description: 'Load Balancer Service name' }),
          ),
          description: Type.Optional(
            Type.String({ maxLength: 255, description: 'Load Balancer Service description' }),
          ),
          protocol: Type.Optional(
            Type.Union([Type.Literal('tcp'), Type.Literal('udp')], {
              description: 'Network traffic protocol',
            }),
          ),
          strategy: Type.Optional(
            Type.Union(
              [
                Type.Literal('round-robin'),
                Type.Literal('maglev-hash'),
                Type.Literal('source-hash'),
              ],
              { description: 'Load balancing strategy' },
            ),
          ),
          port: Type.Optional(
            Type.Integer({
              minimum: 1,
              maximum: 65535,
              description: "Port exposed on the Load Balancer's public IP",
            }),
          ),
          'target-port': Type.Optional(
            Type.Integer({
              minimum: 1,
              maximum: 65535,
              description:
                'Port on which the network traffic will be forwarded to on the receiving instance',
            }),
          ),
          healthcheck: Type.Optional(LoadBalancerServiceHealthcheckSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/load-balancer/:id/service/:service-id',
    describeRoute({
      tags: ['network-load-balancer'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Delete a Load Balancer Service',
      operationId: 'delete-load-balancer-service',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ format: 'uuid' }),
          'service-id': Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/load-balancer',
    describeRoute({
      tags: ['network-load-balancer'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ 'load-balancers': Type.Optional(Type.Array(LoadBalancerSchema)) }),
                ),
              ),
            },
          },
        },
      },
      description: '',
      summary: 'List Load Balancers',
      operationId: 'list-load-balancers',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/load-balancer',
    describeRoute({
      tags: ['network-load-balancer'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Create a Load Balancer',
      operationId: 'create-load-balancer',
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          description: Type.Optional(
            Type.String({ maxLength: 255, description: 'Load Balancer description' }),
          ),
          name: Type.String({ minLength: 1, maxLength: 255, description: 'Load Balancer name' }),
          labels: Type.Optional(LabelsSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/load-balancer/:id/:field',
    describeRoute({
      tags: ['network-load-balancer'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Reset a Load Balancer field to its default value',
      operationId: 'reset-load-balancer-field',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ format: 'uuid' }),
          field: Type.Union([Type.Literal('description'), Type.Literal('labels')]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/load-balancer/:id/service/:service-id/:field',
    describeRoute({
      tags: ['network-load-balancer', 'compute'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Reset a Load Balancer Service field to its default value',
      operationId: 'reset-load-balancer-service-field',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ format: 'uuid' }),
          'service-id': Type.String({ format: 'uuid' }),
          field: Type.Literal('description'),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/load-balancer/:id/service',
    describeRoute({
      tags: ['network-load-balancer'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Add a Load Balancer Service',
      operationId: 'add-service-to-load-balancer',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.String({
            minLength: 1,
            maxLength: 255,
            description: 'Load Balancer Service name',
          }),
          description: Type.Optional(
            Type.String({ maxLength: 255, description: 'Load Balancer Service description' }),
          ),
          'instance-pool': InstancePoolSchema,
          protocol: Type.Union([Type.Literal('tcp'), Type.Literal('udp')], {
            description: 'Network traffic protocol',
          }),
          strategy: Type.Union(
            [Type.Literal('round-robin'), Type.Literal('maglev-hash'), Type.Literal('source-hash')],
            { description: 'Load balancing strategy' },
          ),
          port: Type.Integer({
            minimum: 1,
            maximum: 65535,
            description: "Port exposed on the Load Balancer's public IP",
          }),
          'target-port': Type.Integer({
            minimum: 1,
            maximum: 65535,
            description:
              'Port on which the network traffic will be forwarded to on the receiving instance',
          }),
          healthcheck: LoadBalancerServiceHealthcheckSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/load-balancer/:id',
    describeRoute({
      tags: ['network-load-balancer'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LoadBalancerSchema)) },
          },
        },
      },
      description: '',
      summary: 'Retrieve Load Balancer details',
      operationId: 'get-load-balancer',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/load-balancer/:id',
    describeRoute({
      tags: ['network-load-balancer'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Update a Load Balancer',
      operationId: 'update-load-balancer',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(
            Type.String({ minLength: 1, maxLength: 255, description: 'Load Balancer name' }),
          ),
          description: Type.Optional(
            Type.String({ maxLength: 255, description: 'Load Balancer description' }),
          ),
          labels: Type.Optional(LabelsSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/load-balancer/:id',
    describeRoute({
      tags: ['network-load-balancer'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Delete a Load Balancer',
      operationId: 'delete-load-balancer',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  PrivateNetworkSchema,
  LabelsSchema,
  PrivateNetworkOptionsSchema,
  OperationSchema,
  InstanceSchema,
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

export const privateNetworkHandler = new Hono()
  .put(
    '/private-network/:id:attach',
    describeRoute({
      tags: ['private-network'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Attach a Compute instance to a Private Network',
      operationId: 'attach-instance-to-private-network',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          ip: Type.Optional(
            Type.String({
              format: 'ipv4',
              description: 'Static IP address lease for the corresponding network interface',
            }),
          ),
          instance: Type.Object(
            { id: Type.Optional(Type.String({ format: 'uuid', description: 'Instance ID' })) },
            { description: 'Compute instance' },
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Update the IP address of an instance attached to a managed private network',
      operationId: 'update-private-network-instance-ip',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          ip: Type.Optional(
            Type.String({
              format: 'ipv4',
              description: 'Static IP address lease for the corresponding network interface',
            }),
          ),
          instance: Type.Optional(
            Type.Object({ id: Type.String({ format: 'uuid', description: 'Instance ID' }) }),
          ),
        }),
      ),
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    'private-networks': Type.Optional(Type.Array(PrivateNetworkSchema)),
                  }),
                ),
              ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Create a Private Network',
      operationId: 'create-private-network',
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.String({ minLength: 1, maxLength: 255, description: 'Private Network name' }),
          description: Type.Optional(
            Type.String({ maxLength: 255, description: 'Private Network description' }),
          ),
          netmask: Type.Optional(
            Type.String({ format: 'ipv4', description: 'Private Network netmask' }),
          ),
          'start-ip': Type.Optional(
            Type.String({ format: 'ipv4', description: 'Private Network start IP address' }),
          ),
          'end-ip': Type.Optional(
            Type.String({ format: 'ipv4', description: 'Private Network end IP address' }),
          ),
          labels: Type.Optional(LabelsSchema),
          options: Type.Optional(PrivateNetworkOptionsSchema),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Detach a Compute instance from a Private Network',
      operationId: 'detach-instance-from-private-network',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator('json', toStandardSchemaV1(Type.Object({ instance: InstanceSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/private-network/:id',
    describeRoute({
      tags: ['private-network'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PrivateNetworkSchema)) },
          },
        },
      },
      description: '',
      summary: 'Retrieve Private Network details',
      operationId: 'get-private-network',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/private-network/:id',
    describeRoute({
      tags: ['private-network'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Update a Private Network',
      operationId: 'update-private-network',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(
            Type.String({ minLength: 1, maxLength: 255, description: 'Private Network name' }),
          ),
          description: Type.Optional(
            Type.String({ maxLength: 255, description: 'Private Network description' }),
          ),
          netmask: Type.Optional(
            Type.String({ format: 'ipv4', description: 'Private Network netmask' }),
          ),
          'start-ip': Type.Optional(
            Type.String({ format: 'ipv4', description: 'Private Network start IP address' }),
          ),
          'end-ip': Type.Optional(
            Type.String({ format: 'ipv4', description: 'Private Network end IP address' }),
          ),
          labels: Type.Optional(LabelsSchema),
          options: Type.Optional(PrivateNetworkOptionsSchema),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Delete a Private Network',
      operationId: 'delete-private-network',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/private-network/:id/:field',
    describeRoute({
      tags: ['private-network'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Reset Private Network field',
      operationId: 'reset-private-network-field',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ id: Type.String({ format: 'uuid' }), field: Type.Literal('labels') }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

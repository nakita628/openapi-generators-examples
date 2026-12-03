import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ElasticIpSchema,
  InstanceRefSchema,
  ElasticIpHealthcheckSchema,
  LabelsSchema,
  OperationSchema,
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ 'elastic-ips': Type.Optional(Type.Array(ElasticIpSchema)) }),
                ),
              ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Create an Elastic IP',
      operationId: 'create-elastic-ip',
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          addressfamily: Type.Optional(
            Type.Union([Type.Literal('inet4'), Type.Literal('inet6')], {
              description: 'Elastic IP address family (default: :inet4)',
            }),
          ),
          description: Type.Optional(
            Type.String({ maxLength: 255, description: 'Elastic IP description' }),
          ),
          healthcheck: Type.Optional(ElasticIpHealthcheckSchema),
          labels: Type.Optional(LabelsSchema),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Reset an Elastic IP field to its default value',
      operationId: 'reset-elastic-ip-field',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ id: Type.String({ format: 'uuid' }), field: Type.Literal('description') }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Detach a Compute instance from an Elastic IP',
      operationId: 'detach-instance-from-elastic-ip',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator('json', toStandardSchemaV1(Type.Object({ instance: InstanceRefSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/elastic-ip/:id:attach',
    describeRoute({
      tags: ['elastic-ip'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Attach a Compute instance to an Elastic IP',
      operationId: 'attach-instance-to-elastic-ip',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator('json', toStandardSchemaV1(Type.Object({ instance: InstanceRefSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/elastic-ip/:id',
    describeRoute({
      tags: ['elastic-ip'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ElasticIpSchema)) },
          },
        },
      },
      description: '',
      summary: 'Retrieve Elastic IP details',
      operationId: 'get-elastic-ip',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/elastic-ip/:id',
    describeRoute({
      tags: ['elastic-ip'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Update an Elastic IP',
      operationId: 'update-elastic-ip',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          description: Type.Optional(
            Type.String({ maxLength: 255, description: 'Elastic IP description' }),
          ),
          healthcheck: Type.Optional(ElasticIpHealthcheckSchema),
          labels: Type.Optional(LabelsSchema),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Delete an Elastic IP',
      operationId: 'delete-elastic-ip',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )

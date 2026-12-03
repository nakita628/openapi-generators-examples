import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  JsonSchemaThanosSchema,
  OperationSchema,
  DbaasServiceThanosSchema,
  DbaasServiceNameSchema,
  DbaasUserUsernameSchema,
  DbaasUserThanosSecretsSchema,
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

export const dbaasThanosHandler = new Hono()
  .put(
    '/dbaas-thanos/:name/maintenance/start',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: null,
      summary: 'Initiate Thanos maintenance update',
      operationId: 'start-dbaas-thanos-maintenance',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: DbaasServiceNameSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dbaas-thanos/:service-name/user/:username/password/reveal',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DbaasUserThanosSecretsSchema)),
            },
          },
        },
      },
      description: null,
      summary: 'Reveal the secrets of a DBaaS Thanos user',
      operationId: 'reveal-dbaas-thanos-user-password',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dbaas-thanos/:name',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DbaasServiceThanosSchema)) },
          },
        },
      },
      description: 'Get a DBaaS Thanos service',
      summary: '',
      operationId: 'get-dbaas-service-thanos',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: DbaasServiceNameSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-thanos/:name',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: 'Update a DBaaS Thanos service',
      summary: '',
      operationId: 'update-dbaas-service-thanos',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: DbaasServiceNameSchema }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          maintenance: Type.Optional(
            Type.Object(
              {
                dow: Type.Union(
                  [
                    Type.Literal('saturday'),
                    Type.Literal('tuesday'),
                    Type.Literal('never'),
                    Type.Literal('wednesday'),
                    Type.Literal('sunday'),
                    Type.Literal('friday'),
                    Type.Literal('monday'),
                    Type.Literal('thursday'),
                  ],
                  { description: 'Day of week for installing updates' },
                ),
                time: Type.String({
                  minLength: 8,
                  maxLength: 8,
                  description: 'Time for installing updates, UTC',
                }),
              },
              { description: 'Automatic maintenance settings' },
            ),
          ),
          plan: Type.Optional(
            Type.String({ minLength: 1, maxLength: 128, description: 'Subscription plan' }),
          ),
          'termination-protection': Type.Optional(
            Type.Boolean({
              description: 'Service is protected against termination and powering off',
            }),
          ),
          'ip-filter': Type.Optional(
            Type.Array(Type.String(), {
              description: 'Allowed CIDR address blocks for incoming connections',
            }),
          ),
          'thanos-settings': Type.Optional(JsonSchemaThanosSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-thanos/:name',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: 'Create a DBaaS Thanos service',
      summary: 'Create a DBaaS Thanos service',
      operationId: 'create-dbaas-service-thanos',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: DbaasServiceNameSchema }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          maintenance: Type.Optional(
            Type.Object(
              {
                dow: Type.Union(
                  [
                    Type.Literal('saturday'),
                    Type.Literal('tuesday'),
                    Type.Literal('never'),
                    Type.Literal('wednesday'),
                    Type.Literal('sunday'),
                    Type.Literal('friday'),
                    Type.Literal('monday'),
                    Type.Literal('thursday'),
                  ],
                  { description: 'Day of week for installing updates' },
                ),
                time: Type.String({
                  minLength: 8,
                  maxLength: 8,
                  description: 'Time for installing updates, UTC',
                }),
              },
              { description: 'Automatic maintenance settings' },
            ),
          ),
          plan: Type.String({ minLength: 1, maxLength: 128, description: 'Subscription plan' }),
          'termination-protection': Type.Optional(
            Type.Boolean({
              description: 'Service is protected against termination and powering off',
            }),
          ),
          'ip-filter': Type.Optional(
            Type.Array(Type.String(), {
              description: 'Allowed CIDR address blocks for incoming connections',
            }),
          ),
          'thanos-settings': Type.Optional(JsonSchemaThanosSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-thanos/:name',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: null,
      summary: 'Delete a Thanos service',
      operationId: 'delete-dbaas-service-thanos',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )

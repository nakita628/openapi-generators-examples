import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  JsonSchemaGrafanaSchema,
  DbaasUserPasswordSchema,
  OperationSchema,
  DbaasServiceNameSchema,
  DbaasUserGrafanaSecretsSchema,
  DbaasServiceGrafanaSchema,
  DbaasUserUsernameSchema,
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

export const dbaasGrafanaHandler = new Hono()
  .put(
    '/dbaas-grafana/:name/maintenance/start',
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
      summary: 'Initiate Grafana maintenance update',
      operationId: 'start-dbaas-grafana-maintenance',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: DbaasServiceNameSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dbaas-grafana/:service-name/user/:username/password/reveal',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DbaasUserGrafanaSecretsSchema)),
            },
          },
        },
      },
      description: null,
      summary: 'Reveal the secrets of a DBaaS Grafana user',
      operationId: 'reveal-dbaas-grafana-user-password',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-grafana/:service-name/user/:username/password/reset',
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
      description: 'If no password is provided one will be generated automatically.',
      summary: 'Reset the credentials of a DBaaS Grafana user',
      operationId: 'reset-dbaas-grafana-user-password',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ password: Type.Optional(DbaasUserPasswordSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dbaas-grafana/:name',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DbaasServiceGrafanaSchema)) },
          },
        },
      },
      description: null,
      summary: 'Get a DBaaS Grafana service',
      operationId: 'get-dbaas-service-grafana',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: DbaasServiceNameSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-grafana/:name',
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
      summary: 'Update a DBaaS Grafana service',
      operationId: 'update-dbaas-service-grafana',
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
          'grafana-settings': Type.Optional(JsonSchemaGrafanaSchema),
          'ip-filter': Type.Optional(
            Type.Array(Type.String(), {
              description: 'Allowed CIDR address blocks for incoming connections',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-grafana/:name',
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
      description: 'Create a DBaaS Grafana service',
      summary: '',
      operationId: 'create-dbaas-service-grafana',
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
          'fork-from-service': Type.Optional(DbaasServiceNameSchema),
          'grafana-settings': Type.Optional(JsonSchemaGrafanaSchema),
          'ip-filter': Type.Optional(
            Type.Array(Type.String(), {
              description: 'Allowed CIDR address blocks for incoming connections',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-grafana/:name',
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
      summary: 'Delete a Grafana service',
      operationId: 'delete-dbaas-service-grafana',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )

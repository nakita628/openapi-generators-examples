import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  JsonSchemaSchemaRegistrySchema,
  DbaasKafkaTopicAclEntrySchema,
  DbaasUserKafkaConnectSecretsSchema,
  JsonSchemaKafkaConnectSchema,
  JsonSchemaKafkaSchema,
  DbaasServiceKafkaSchema,
  DbaasUserPasswordSchema,
  DbaasUserKafkaSecretsSchema,
  DbaasKafkaSchemaRegistryAclEntrySchema,
  DbaasKafkaAclsSchema,
  OperationSchema,
  JsonSchemaKafkaRestSchema,
  DbaasServiceNameSchema,
  DbaasKafkaAclIdSchema,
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

export const dbaasKafkaHandler = new Hono()
  .get(
    '/dbaas-kafka/:name',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DbaasServiceKafkaSchema)) },
          },
        },
      },
      description: null,
      summary: 'Get a DBaaS Kafka service',
      operationId: 'get-dbaas-service-kafka',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: DbaasServiceNameSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-kafka/:name',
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
      description: 'Update a DBaaS Kafka service',
      summary: 'Update a DBaaS Kafka service',
      operationId: 'update-dbaas-service-kafka',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: DbaasServiceNameSchema }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          'authentication-methods': Type.Optional(
            Type.Object(
              {
                certificate: Type.Optional(
                  Type.Boolean({ description: 'Enable certificate/SSL authentication' }),
                ),
                sasl: Type.Optional(Type.Boolean({ description: 'Enable SASL authentication' })),
              },
              { description: 'Kafka authentication methods' },
            ),
          ),
          'kafka-rest-enabled': Type.Optional(
            Type.Boolean({ description: 'Enable Kafka-REST service' }),
          ),
          'kafka-connect-enabled': Type.Optional(
            Type.Boolean({
              description:
                'Allow clients to connect to kafka_connect from the public internet for service nodes that are in a project VPC or another type of private network',
            }),
          ),
          'ip-filter': Type.Optional(
            Type.Array(Type.String(), {
              description:
                "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
            }),
          ),
          'schema-registry-settings': Type.Optional(JsonSchemaSchemaRegistrySchema),
          'kafka-rest-settings': Type.Optional(JsonSchemaKafkaRestSchema),
          'termination-protection': Type.Optional(
            Type.Boolean({
              description: 'Service is protected against termination and powering off',
            }),
          ),
          'kafka-connect-settings': Type.Optional(JsonSchemaKafkaConnectSchema),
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
          'kafka-settings': Type.Optional(JsonSchemaKafkaSchema),
          'schema-registry-enabled': Type.Optional(
            Type.Boolean({ description: 'Enable Schema-Registry service' }),
          ),
          version: Type.Optional(Type.String({ minLength: 1, description: 'Kafka major version' })),
          plan: Type.Optional(
            Type.String({ minLength: 1, maxLength: 128, description: 'Subscription plan' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-kafka/:name',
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
      description: 'Create a DBaaS Kafka service',
      summary: 'Create a DBaaS Kafka service',
      operationId: 'create-dbaas-service-kafka',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: DbaasServiceNameSchema }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          'authentication-methods': Type.Optional(
            Type.Object(
              {
                certificate: Type.Optional(
                  Type.Boolean({ description: 'Enable certificate/SSL authentication' }),
                ),
                sasl: Type.Optional(Type.Boolean({ description: 'Enable SASL authentication' })),
              },
              { description: 'Kafka authentication methods' },
            ),
          ),
          'kafka-rest-enabled': Type.Optional(
            Type.Boolean({ description: 'Enable Kafka-REST service' }),
          ),
          'kafka-connect-enabled': Type.Optional(
            Type.Boolean({
              description:
                'Allow clients to connect to kafka_connect from the public internet for service nodes that are in a project VPC or another type of private network',
            }),
          ),
          'ip-filter': Type.Optional(
            Type.Array(Type.String(), {
              description:
                "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
            }),
          ),
          'schema-registry-settings': Type.Optional(JsonSchemaSchemaRegistrySchema),
          'kafka-rest-settings': Type.Optional(JsonSchemaKafkaRestSchema),
          'termination-protection': Type.Optional(
            Type.Boolean({
              description: 'Service is protected against termination and powering off',
            }),
          ),
          'kafka-connect-settings': Type.Optional(JsonSchemaKafkaConnectSchema),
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
          'kafka-settings': Type.Optional(JsonSchemaKafkaSchema),
          'schema-registry-enabled': Type.Optional(
            Type.Boolean({ description: 'Enable Schema-Registry service' }),
          ),
          version: Type.Optional(Type.String({ minLength: 1, description: 'Kafka major version' })),
          plan: Type.String({ minLength: 1, maxLength: 128, description: 'Subscription plan' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-kafka/:name',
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
      summary: 'Delete a Kafka service',
      operationId: 'delete-dbaas-service-kafka',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-kafka/:name/schema-registry/acl-config',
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
      summary: 'Add a Kafka Schema Registry ACL entry',
      operationId: 'create-dbaas-kafka-schema-registry-acl-config',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: DbaasServiceNameSchema }))),
    validator('json', toStandardSchemaV1(DbaasKafkaSchemaRegistryAclEntrySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dbaas-kafka/:service-name/connect/password/reveal',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DbaasUserKafkaConnectSecretsSchema)),
            },
          },
        },
      },
      description: null,
      summary: 'Reveal the secrets for DBaaS Kafka Connect',
      operationId: 'reveal-dbaas-kafka-connect-password',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ 'service-name': DbaasServiceNameSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-kafka/:service-name/user',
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
      summary: 'Create a DBaaS Kafka user',
      operationId: 'create-dbaas-kafka-user',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ 'service-name': DbaasServiceNameSchema }))),
    validator('json', toStandardSchemaV1(Type.Object({ username: DbaasUserUsernameSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-kafka/:name/topic/acl-config',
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
      summary: 'Add a Kafka topic ACL entry',
      operationId: 'create-dbaas-kafka-topic-acl-config',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: DbaasServiceNameSchema }))),
    validator('json', toStandardSchemaV1(DbaasKafkaTopicAclEntrySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-kafka/:name/schema-registry/acl-config/:acl-id',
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
      summary: 'Delete a Kafka ACL entry',
      operationId: 'delete-dbaas-kafka-schema-registry-acl-config',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ name: DbaasServiceNameSchema, 'acl-id': DbaasKafkaAclIdSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-kafka/:service-name/user/:username',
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
      summary: 'Delete a DBaaS kafka user',
      operationId: 'delete-dbaas-kafka-user',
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
    '/dbaas-kafka/:service-name/user/:username/password/reveal',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DbaasUserKafkaSecretsSchema)),
            },
          },
        },
      },
      description: null,
      summary: 'Reveal the secrets of a DBaaS Kafka user',
      operationId: 'reveal-dbaas-kafka-user-password',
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
    '/dbaas-kafka/:name/maintenance/start',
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
      summary: 'Initiate Kafka maintenance update',
      operationId: 'start-dbaas-kafka-maintenance',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: DbaasServiceNameSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dbaas-kafka/:name/acl-config',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DbaasKafkaAclsSchema)) },
          },
        },
      },
      description: null,
      summary: 'Get DBaaS kafka ACL configuration',
      operationId: 'get-dbaas-kafka-acl-config',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: DbaasServiceNameSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-kafka/:service-name/user/:username/password/reset',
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
      summary: 'Reset the credentials of a DBaaS Kafka user',
      operationId: 'reset-dbaas-kafka-user-password',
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
  .delete(
    '/dbaas-kafka/:name/topic/acl-config/:acl-id',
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
      summary: 'Delete a Kafka ACL entry',
      operationId: 'delete-dbaas-kafka-topic-acl-config',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ name: DbaasServiceNameSchema, 'acl-id': DbaasKafkaAclIdSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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

export const dbaasKafkaHandler = new Hono()
  .get(
    '/dbaas-kafka/:name',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(DbaasServiceKafkaSchema) } },
        },
      },
      description: null,
      summary: 'Get a DBaaS Kafka service',
      operationId: 'get-dbaas-service-kafka',
    }),
    validator('param', type({ name: DbaasServiceNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-kafka/:name',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: 'Update a DBaaS Kafka service',
      summary: 'Update a DBaaS Kafka service',
      operationId: 'update-dbaas-service-kafka',
    }),
    validator('param', type({ name: DbaasServiceNameSchema })),
    validator(
      'json',
      type({
        'authentication-methods?': type({
          'certificate?': type('boolean').describe('Enable certificate/SSL authentication'),
          'sasl?': type('boolean').describe('Enable SASL authentication'),
        }).describe('Kafka authentication methods'),
        'kafka-rest-enabled?': type('boolean').describe('Enable Kafka-REST service'),
        'kafka-connect-enabled?': type('boolean').describe(
          'Allow clients to connect to kafka_connect from the public internet for service nodes that are in a project VPC or another type of private network',
        ),
        'ip-filter?': type('string[]').describe(
          "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
        ),
        'schema-registry-settings?': JsonSchemaSchemaRegistrySchema.describe(
          'Schema Registry configuration',
        ),
        'kafka-rest-settings?': JsonSchemaKafkaRestSchema.describe('Kafka REST configuration'),
        'termination-protection?': type('boolean').describe(
          'Service is protected against termination and powering off',
        ),
        'kafka-connect-settings?': JsonSchemaKafkaConnectSchema.describe(
          'Kafka Connect configuration values',
        ),
        'maintenance?': type({
          dow: type(
            "'saturday' | 'tuesday' | 'never' | 'wednesday' | 'sunday' | 'friday' | 'monday' | 'thursday'",
          ).describe('Day of week for installing updates'),
          time: type('string')
            .narrow((data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'))
            .describe('Time for installing updates, UTC'),
        }).describe('Automatic maintenance settings'),
        'kafka-settings?': JsonSchemaKafkaSchema.describe('Kafka-specific settings'),
        'schema-registry-enabled?': type('boolean').describe('Enable Schema-Registry service'),
        'version?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Kafka major version'),
        'plan?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('Subscription plan'),
      }),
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
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: 'Create a DBaaS Kafka service',
      summary: 'Create a DBaaS Kafka service',
      operationId: 'create-dbaas-service-kafka',
    }),
    validator('param', type({ name: DbaasServiceNameSchema })),
    validator(
      'json',
      type({
        'authentication-methods?': type({
          'certificate?': type('boolean').describe('Enable certificate/SSL authentication'),
          'sasl?': type('boolean').describe('Enable SASL authentication'),
        }).describe('Kafka authentication methods'),
        'kafka-rest-enabled?': type('boolean').describe('Enable Kafka-REST service'),
        'kafka-connect-enabled?': type('boolean').describe(
          'Allow clients to connect to kafka_connect from the public internet for service nodes that are in a project VPC or another type of private network',
        ),
        'ip-filter?': type('string[]').describe(
          "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
        ),
        'schema-registry-settings?': JsonSchemaSchemaRegistrySchema.describe(
          'Schema Registry configuration',
        ),
        'kafka-rest-settings?': JsonSchemaKafkaRestSchema.describe('Kafka REST configuration'),
        'termination-protection?': type('boolean').describe(
          'Service is protected against termination and powering off',
        ),
        'kafka-connect-settings?': JsonSchemaKafkaConnectSchema.describe(
          'Kafka Connect configuration values',
        ),
        'maintenance?': type({
          dow: type(
            "'saturday' | 'tuesday' | 'never' | 'wednesday' | 'sunday' | 'friday' | 'monday' | 'thursday'",
          ).describe('Day of week for installing updates'),
          time: type('string')
            .narrow((data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'))
            .describe('Time for installing updates, UTC'),
        }).describe('Automatic maintenance settings'),
        'kafka-settings?': JsonSchemaKafkaSchema.describe('Kafka-specific settings'),
        'schema-registry-enabled?': type('boolean').describe('Enable Schema-Registry service'),
        'version?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Kafka major version'),
        plan: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('Subscription plan'),
      }),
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
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: null,
      summary: 'Delete a Kafka service',
      operationId: 'delete-dbaas-service-kafka',
    }),
    validator('param', type({ name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-kafka/:name/schema-registry/acl-config',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: null,
      summary: 'Add a Kafka Schema Registry ACL entry',
      operationId: 'create-dbaas-kafka-schema-registry-acl-config',
    }),
    validator('param', type({ name: DbaasServiceNameSchema })),
    validator('json', DbaasKafkaSchemaRegistryAclEntrySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dbaas-kafka/:service-name/connect/password/reveal',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(DbaasUserKafkaConnectSecretsSchema) } },
        },
      },
      description: null,
      summary: 'Reveal the secrets for DBaaS Kafka Connect',
      operationId: 'reveal-dbaas-kafka-connect-password',
    }),
    validator('param', type({ 'service-name': DbaasServiceNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-kafka/:service-name/user',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: null,
      summary: 'Create a DBaaS Kafka user',
      operationId: 'create-dbaas-kafka-user',
    }),
    validator('param', type({ 'service-name': DbaasServiceNameSchema })),
    validator('json', type({ username: DbaasUserUsernameSchema.describe('Username') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-kafka/:name/topic/acl-config',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: null,
      summary: 'Add a Kafka topic ACL entry',
      operationId: 'create-dbaas-kafka-topic-acl-config',
    }),
    validator('param', type({ name: DbaasServiceNameSchema })),
    validator('json', DbaasKafkaTopicAclEntrySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-kafka/:name/schema-registry/acl-config/:acl-id',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: null,
      summary: 'Delete a Kafka ACL entry',
      operationId: 'delete-dbaas-kafka-schema-registry-acl-config',
    }),
    validator('param', type({ name: DbaasServiceNameSchema, 'acl-id': DbaasKafkaAclIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-kafka/:service-name/user/:username',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: null,
      summary: 'Delete a DBaaS kafka user',
      operationId: 'delete-dbaas-kafka-user',
    }),
    validator(
      'param',
      type({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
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
          content: { 'application/json': { schema: resolver(DbaasUserKafkaSecretsSchema) } },
        },
      },
      description: null,
      summary: 'Reveal the secrets of a DBaaS Kafka user',
      operationId: 'reveal-dbaas-kafka-user-password',
    }),
    validator(
      'param',
      type({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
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
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: null,
      summary: 'Initiate Kafka maintenance update',
      operationId: 'start-dbaas-kafka-maintenance',
    }),
    validator('param', type({ name: DbaasServiceNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dbaas-kafka/:name/acl-config',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(DbaasKafkaAclsSchema) } },
        },
      },
      description: null,
      summary: 'Get DBaaS kafka ACL configuration',
      operationId: 'get-dbaas-kafka-acl-config',
    }),
    validator('param', type({ name: DbaasServiceNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-kafka/:service-name/user/:username/password/reset',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: 'If no password is provided one will be generated automatically.',
      summary: 'Reset the credentials of a DBaaS Kafka user',
      operationId: 'reset-dbaas-kafka-user-password',
    }),
    validator(
      'param',
      type({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
    ),
    validator('json', type({ 'password?': DbaasUserPasswordSchema.describe('New password') })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-kafka/:name/topic/acl-config/:acl-id',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: null,
      summary: 'Delete a Kafka ACL entry',
      operationId: 'delete-dbaas-kafka-topic-acl-config',
    }),
    validator('param', type({ name: DbaasServiceNameSchema, 'acl-id': DbaasKafkaAclIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )

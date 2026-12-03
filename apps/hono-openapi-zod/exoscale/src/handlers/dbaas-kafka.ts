import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator('param', z.object({ name: DbaasServiceNameSchema })),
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
    validator('param', z.object({ name: DbaasServiceNameSchema })),
    validator(
      'json',
      z.object({
        'authentication-methods': z
          .object({
            certificate: z
              .boolean()
              .meta({ description: 'Enable certificate/SSL authentication' })
              .exactOptional(),
            sasl: z.boolean().meta({ description: 'Enable SASL authentication' }).exactOptional(),
          })
          .meta({ description: 'Kafka authentication methods' })
          .exactOptional(),
        'kafka-rest-enabled': z
          .boolean()
          .meta({ description: 'Enable Kafka-REST service' })
          .exactOptional(),
        'kafka-connect-enabled': z
          .boolean()
          .meta({
            description:
              'Allow clients to connect to kafka_connect from the public internet for service nodes that are in a project VPC or another type of private network',
          })
          .exactOptional(),
        'ip-filter': z
          .array(z.string())
          .meta({
            description: "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
          })
          .exactOptional(),
        'schema-registry-settings': JsonSchemaSchemaRegistrySchema.meta({
          description: 'Schema Registry configuration',
        }).exactOptional(),
        'kafka-rest-settings': JsonSchemaKafkaRestSchema.meta({
          description: 'Kafka REST configuration',
        }).exactOptional(),
        'termination-protection': z
          .boolean()
          .meta({ description: 'Service is protected against termination and powering off' })
          .exactOptional(),
        'kafka-connect-settings': JsonSchemaKafkaConnectSchema.meta({
          description: 'Kafka Connect configuration values',
        }).exactOptional(),
        maintenance: z
          .object({
            dow: z
              .enum([
                'saturday',
                'tuesday',
                'never',
                'wednesday',
                'sunday',
                'friday',
                'monday',
                'thursday',
              ])
              .meta({ description: 'Day of week for installing updates' }),
            time: z.string().length(8).meta({ description: 'Time for installing updates, UTC' }),
          })
          .meta({ description: 'Automatic maintenance settings' })
          .exactOptional(),
        'kafka-settings': JsonSchemaKafkaSchema.meta({
          description: 'Kafka-specific settings',
        }).exactOptional(),
        'schema-registry-enabled': z
          .boolean()
          .meta({ description: 'Enable Schema-Registry service' })
          .exactOptional(),
        version: z.string().min(1).meta({ description: 'Kafka major version' }).exactOptional(),
        plan: z.string().min(1).max(128).meta({ description: 'Subscription plan' }).exactOptional(),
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
    validator('param', z.object({ name: DbaasServiceNameSchema })),
    validator(
      'json',
      z.object({
        'authentication-methods': z
          .object({
            certificate: z
              .boolean()
              .meta({ description: 'Enable certificate/SSL authentication' })
              .exactOptional(),
            sasl: z.boolean().meta({ description: 'Enable SASL authentication' }).exactOptional(),
          })
          .meta({ description: 'Kafka authentication methods' })
          .exactOptional(),
        'kafka-rest-enabled': z
          .boolean()
          .meta({ description: 'Enable Kafka-REST service' })
          .exactOptional(),
        'kafka-connect-enabled': z
          .boolean()
          .meta({
            description:
              'Allow clients to connect to kafka_connect from the public internet for service nodes that are in a project VPC or another type of private network',
          })
          .exactOptional(),
        'ip-filter': z
          .array(z.string())
          .meta({
            description: "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
          })
          .exactOptional(),
        'schema-registry-settings': JsonSchemaSchemaRegistrySchema.meta({
          description: 'Schema Registry configuration',
        }).exactOptional(),
        'kafka-rest-settings': JsonSchemaKafkaRestSchema.meta({
          description: 'Kafka REST configuration',
        }).exactOptional(),
        'termination-protection': z
          .boolean()
          .meta({ description: 'Service is protected against termination and powering off' })
          .exactOptional(),
        'kafka-connect-settings': JsonSchemaKafkaConnectSchema.meta({
          description: 'Kafka Connect configuration values',
        }).exactOptional(),
        maintenance: z
          .object({
            dow: z
              .enum([
                'saturday',
                'tuesday',
                'never',
                'wednesday',
                'sunday',
                'friday',
                'monday',
                'thursday',
              ])
              .meta({ description: 'Day of week for installing updates' }),
            time: z.string().length(8).meta({ description: 'Time for installing updates, UTC' }),
          })
          .meta({ description: 'Automatic maintenance settings' })
          .exactOptional(),
        'kafka-settings': JsonSchemaKafkaSchema.meta({
          description: 'Kafka-specific settings',
        }).exactOptional(),
        'schema-registry-enabled': z
          .boolean()
          .meta({ description: 'Enable Schema-Registry service' })
          .exactOptional(),
        version: z.string().min(1).meta({ description: 'Kafka major version' }).exactOptional(),
        plan: z.string().min(1).max(128).meta({ description: 'Subscription plan' }),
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
    validator('param', z.object({ name: z.string() })),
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
    validator('param', z.object({ name: DbaasServiceNameSchema })),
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
    validator('param', z.object({ 'service-name': DbaasServiceNameSchema })),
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
    validator('param', z.object({ 'service-name': DbaasServiceNameSchema })),
    validator(
      'json',
      z.object({ username: DbaasUserUsernameSchema.meta({ description: 'Username' }) }),
    ),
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
    validator('param', z.object({ name: DbaasServiceNameSchema })),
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
    validator('param', z.object({ name: DbaasServiceNameSchema, 'acl-id': DbaasKafkaAclIdSchema })),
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
      z.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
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
      z.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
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
    validator('param', z.object({ name: DbaasServiceNameSchema })),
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
    validator('param', z.object({ name: DbaasServiceNameSchema })),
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
      z.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
    ),
    validator(
      'json',
      z.object({
        password: DbaasUserPasswordSchema.meta({ description: 'New password' }).exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: null,
      summary: 'Delete a Kafka ACL entry',
      operationId: 'delete-dbaas-kafka-topic-acl-config',
    }),
    validator('param', z.object({ name: DbaasServiceNameSchema, 'acl-id': DbaasKafkaAclIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )

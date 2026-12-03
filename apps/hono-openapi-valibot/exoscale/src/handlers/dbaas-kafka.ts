import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator('param', v.object({ name: DbaasServiceNameSchema })),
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
    validator('param', v.object({ name: DbaasServiceNameSchema })),
    validator(
      'json',
      v.partial(
        v.object({
          'authentication-methods': v.pipe(
            v.partial(
              v.object({
                certificate: v.pipe(
                  v.boolean(),
                  v.description('Enable certificate/SSL authentication'),
                ),
                sasl: v.pipe(v.boolean(), v.description('Enable SASL authentication')),
              }),
            ),
            v.description('Kafka authentication methods'),
          ),
          'kafka-rest-enabled': v.pipe(v.boolean(), v.description('Enable Kafka-REST service')),
          'kafka-connect-enabled': v.pipe(
            v.boolean(),
            v.description(
              'Allow clients to connect to kafka_connect from the public internet for service nodes that are in a project VPC or another type of private network',
            ),
          ),
          'ip-filter': v.pipe(
            v.array(v.string()),
            v.description(
              "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
            ),
          ),
          'schema-registry-settings': v.pipe(
            JsonSchemaSchemaRegistrySchema,
            v.description('Schema Registry configuration'),
          ),
          'kafka-rest-settings': v.pipe(
            JsonSchemaKafkaRestSchema,
            v.description('Kafka REST configuration'),
          ),
          'termination-protection': v.pipe(
            v.boolean(),
            v.description('Service is protected against termination and powering off'),
          ),
          'kafka-connect-settings': v.pipe(
            JsonSchemaKafkaConnectSchema,
            v.description('Kafka Connect configuration values'),
          ),
          maintenance: v.pipe(
            v.object({
              dow: v.pipe(
                v.picklist([
                  'saturday',
                  'tuesday',
                  'never',
                  'wednesday',
                  'sunday',
                  'friday',
                  'monday',
                  'thursday',
                ]),
                v.description('Day of week for installing updates'),
              ),
              time: v.pipe(
                v.pipe(v.string(), v.codePoints(8)),
                v.description('Time for installing updates, UTC'),
              ),
            }),
            v.description('Automatic maintenance settings'),
          ),
          'kafka-settings': v.pipe(JsonSchemaKafkaSchema, v.description('Kafka-specific settings')),
          'schema-registry-enabled': v.pipe(
            v.boolean(),
            v.description('Enable Schema-Registry service'),
          ),
          version: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description('Kafka major version'),
          ),
          plan: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
            v.description('Subscription plan'),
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
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: 'Create a DBaaS Kafka service',
      summary: 'Create a DBaaS Kafka service',
      operationId: 'create-dbaas-service-kafka',
    }),
    validator('param', v.object({ name: DbaasServiceNameSchema })),
    validator(
      'json',
      v.object({
        'authentication-methods': v.optional(
          v.pipe(
            v.partial(
              v.object({
                certificate: v.pipe(
                  v.boolean(),
                  v.description('Enable certificate/SSL authentication'),
                ),
                sasl: v.pipe(v.boolean(), v.description('Enable SASL authentication')),
              }),
            ),
            v.description('Kafka authentication methods'),
          ),
        ),
        'kafka-rest-enabled': v.optional(
          v.pipe(v.boolean(), v.description('Enable Kafka-REST service')),
        ),
        'kafka-connect-enabled': v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Allow clients to connect to kafka_connect from the public internet for service nodes that are in a project VPC or another type of private network',
            ),
          ),
        ),
        'ip-filter': v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
            ),
          ),
        ),
        'schema-registry-settings': v.optional(
          v.pipe(JsonSchemaSchemaRegistrySchema, v.description('Schema Registry configuration')),
        ),
        'kafka-rest-settings': v.optional(
          v.pipe(JsonSchemaKafkaRestSchema, v.description('Kafka REST configuration')),
        ),
        'termination-protection': v.optional(
          v.pipe(
            v.boolean(),
            v.description('Service is protected against termination and powering off'),
          ),
        ),
        'kafka-connect-settings': v.optional(
          v.pipe(JsonSchemaKafkaConnectSchema, v.description('Kafka Connect configuration values')),
        ),
        maintenance: v.optional(
          v.pipe(
            v.object({
              dow: v.pipe(
                v.picklist([
                  'saturday',
                  'tuesday',
                  'never',
                  'wednesday',
                  'sunday',
                  'friday',
                  'monday',
                  'thursday',
                ]),
                v.description('Day of week for installing updates'),
              ),
              time: v.pipe(
                v.pipe(v.string(), v.codePoints(8)),
                v.description('Time for installing updates, UTC'),
              ),
            }),
            v.description('Automatic maintenance settings'),
          ),
        ),
        'kafka-settings': v.optional(
          v.pipe(JsonSchemaKafkaSchema, v.description('Kafka-specific settings')),
        ),
        'schema-registry-enabled': v.optional(
          v.pipe(v.boolean(), v.description('Enable Schema-Registry service')),
        ),
        version: v.optional(
          v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Kafka major version')),
        ),
        plan: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description('Subscription plan'),
        ),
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
    validator('param', v.object({ name: v.string() })),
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
    validator('param', v.object({ name: DbaasServiceNameSchema })),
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
    validator('param', v.object({ 'service-name': DbaasServiceNameSchema })),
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
    validator('param', v.object({ 'service-name': DbaasServiceNameSchema })),
    validator(
      'json',
      v.object({ username: v.pipe(DbaasUserUsernameSchema, v.description('Username')) }),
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
    validator('param', v.object({ name: DbaasServiceNameSchema })),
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
    validator('param', v.object({ name: DbaasServiceNameSchema, 'acl-id': DbaasKafkaAclIdSchema })),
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
      v.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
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
      v.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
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
    validator('param', v.object({ name: DbaasServiceNameSchema })),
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
    validator('param', v.object({ name: DbaasServiceNameSchema })),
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
      v.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
    ),
    validator(
      'json',
      v.partial(
        v.object({ password: v.pipe(DbaasUserPasswordSchema, v.description('New password')) }),
      ),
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
    validator('param', v.object({ name: DbaasServiceNameSchema, 'acl-id': DbaasKafkaAclIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )

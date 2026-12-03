import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  JsonSchemaSchemaRegistrySchema,
  DbaasKafkaTopicAclEntrySchema,
  JsonSchemaKafkaConnectSchema,
  JsonSchemaKafkaSchema,
  DbaasUserPasswordSchema,
  DbaasKafkaSchemaRegistryAclEntrySchema,
  JsonSchemaKafkaRestSchema,
  DbaasServiceNameSchema,
  DbaasKafkaAclIdSchema,
  DbaasUserUsernameSchema,
} from '../components'

export const dbaasKafkaHandler = new Hono()
  .get('/dbaas-kafka/:name', sValidator('param', type({ name: DbaasServiceNameSchema })), (c) => { throw new Error('Not implemented') })
  .put(
    '/dbaas-kafka/:name',
    sValidator('param', type({ name: DbaasServiceNameSchema })),
    sValidator(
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
    sValidator('param', type({ name: DbaasServiceNameSchema })),
    sValidator(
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
  .delete('/dbaas-kafka/:name', sValidator('param', type({ name: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/dbaas-kafka/:name/schema-registry/acl-config',
    sValidator('param', type({ name: DbaasServiceNameSchema })),
    sValidator('json', DbaasKafkaSchemaRegistryAclEntrySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dbaas-kafka/:service-name/connect/password/reveal',
    sValidator('param', type({ 'service-name': DbaasServiceNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-kafka/:service-name/user',
    sValidator('param', type({ 'service-name': DbaasServiceNameSchema })),
    sValidator('json', type({ username: DbaasUserUsernameSchema.describe('Username') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-kafka/:name/topic/acl-config',
    sValidator('param', type({ name: DbaasServiceNameSchema })),
    sValidator('json', DbaasKafkaTopicAclEntrySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-kafka/:name/schema-registry/acl-config/:acl-id',
    sValidator('param', type({ name: DbaasServiceNameSchema, 'acl-id': DbaasKafkaAclIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-kafka/:service-name/user/:username',
    sValidator(
      'param',
      type({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dbaas-kafka/:service-name/user/:username/password/reveal',
    sValidator(
      'param',
      type({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-kafka/:name/maintenance/start',
    sValidator('param', type({ name: DbaasServiceNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dbaas-kafka/:name/acl-config',
    sValidator('param', type({ name: DbaasServiceNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-kafka/:service-name/user/:username/password/reset',
    sValidator(
      'param',
      type({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
    ),
    sValidator('json', type({ 'password?': DbaasUserPasswordSchema.describe('New password') })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-kafka/:name/topic/acl-config/:acl-id',
    sValidator('param', type({ name: DbaasServiceNameSchema, 'acl-id': DbaasKafkaAclIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )

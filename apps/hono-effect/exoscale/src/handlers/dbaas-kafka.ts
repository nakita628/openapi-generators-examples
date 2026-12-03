import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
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
  .get(
    '/dbaas-kafka/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: DbaasServiceNameSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-kafka/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: DbaasServiceNameSchema }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'authentication-methods': Schema.optionalKey(
            Schema.Struct({
              certificate: Schema.optionalKey(
                Schema.Boolean.annotate({ description: 'Enable certificate/SSL authentication' }),
              ),
              sasl: Schema.optionalKey(
                Schema.Boolean.annotate({ description: 'Enable SASL authentication' }),
              ),
            }).annotate({ description: 'Kafka authentication methods' }),
          ),
          'kafka-rest-enabled': Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Enable Kafka-REST service' }),
          ),
          'kafka-connect-enabled': Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Allow clients to connect to kafka_connect from the public internet for service nodes that are in a project VPC or another type of private network',
            }),
          ),
          'ip-filter': Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
            }),
          ),
          'schema-registry-settings': Schema.optionalKey(
            JsonSchemaSchemaRegistrySchema.annotate({
              description: 'Schema Registry configuration',
            }),
          ),
          'kafka-rest-settings': Schema.optionalKey(
            JsonSchemaKafkaRestSchema.annotate({ description: 'Kafka REST configuration' }),
          ),
          'termination-protection': Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Service is protected against termination and powering off',
            }),
          ),
          'kafka-connect-settings': Schema.optionalKey(
            JsonSchemaKafkaConnectSchema.annotate({
              description: 'Kafka Connect configuration values',
            }),
          ),
          maintenance: Schema.optionalKey(
            Schema.Struct({
              dow: Schema.Literals([
                'saturday',
                'tuesday',
                'never',
                'wednesday',
                'sunday',
                'friday',
                'monday',
                'thursday',
              ]).annotate({ description: 'Day of week for installing updates' }),
              time: Schema.String.check(
                Schema.makeFilter((input) => [...input].length === 8, {
                  expected: 'a string of 8 characters',
                }),
              ).annotate({ description: 'Time for installing updates, UTC' }),
            }).annotate({ description: 'Automatic maintenance settings' }),
          ),
          'kafka-settings': Schema.optionalKey(
            JsonSchemaKafkaSchema.annotate({ description: 'Kafka-specific settings' }),
          ),
          'schema-registry-enabled': Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Enable Schema-Registry service' }),
          ),
          version: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ description: 'Kafka major version' }),
          ),
          plan: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ description: 'Subscription plan' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-kafka/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: DbaasServiceNameSchema }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'authentication-methods': Schema.optionalKey(
            Schema.Struct({
              certificate: Schema.optionalKey(
                Schema.Boolean.annotate({ description: 'Enable certificate/SSL authentication' }),
              ),
              sasl: Schema.optionalKey(
                Schema.Boolean.annotate({ description: 'Enable SASL authentication' }),
              ),
            }).annotate({ description: 'Kafka authentication methods' }),
          ),
          'kafka-rest-enabled': Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Enable Kafka-REST service' }),
          ),
          'kafka-connect-enabled': Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Allow clients to connect to kafka_connect from the public internet for service nodes that are in a project VPC or another type of private network',
            }),
          ),
          'ip-filter': Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
            }),
          ),
          'schema-registry-settings': Schema.optionalKey(
            JsonSchemaSchemaRegistrySchema.annotate({
              description: 'Schema Registry configuration',
            }),
          ),
          'kafka-rest-settings': Schema.optionalKey(
            JsonSchemaKafkaRestSchema.annotate({ description: 'Kafka REST configuration' }),
          ),
          'termination-protection': Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Service is protected against termination and powering off',
            }),
          ),
          'kafka-connect-settings': Schema.optionalKey(
            JsonSchemaKafkaConnectSchema.annotate({
              description: 'Kafka Connect configuration values',
            }),
          ),
          maintenance: Schema.optionalKey(
            Schema.Struct({
              dow: Schema.Literals([
                'saturday',
                'tuesday',
                'never',
                'wednesday',
                'sunday',
                'friday',
                'monday',
                'thursday',
              ]).annotate({ description: 'Day of week for installing updates' }),
              time: Schema.String.check(
                Schema.makeFilter((input) => [...input].length === 8, {
                  expected: 'a string of 8 characters',
                }),
              ).annotate({ description: 'Time for installing updates, UTC' }),
            }).annotate({ description: 'Automatic maintenance settings' }),
          ),
          'kafka-settings': Schema.optionalKey(
            JsonSchemaKafkaSchema.annotate({ description: 'Kafka-specific settings' }),
          ),
          'schema-registry-enabled': Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Enable Schema-Registry service' }),
          ),
          version: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ description: 'Kafka major version' }),
          ),
          plan: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({ description: 'Subscription plan' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-kafka/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-kafka/:name/schema-registry/acl-config',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: DbaasServiceNameSchema }))),
    sValidator('json', Schema.toStandardSchemaV1(DbaasKafkaSchemaRegistryAclEntrySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dbaas-kafka/:service-name/connect/password/reveal',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ 'service-name': DbaasServiceNameSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-kafka/:service-name/user',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ 'service-name': DbaasServiceNameSchema })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ username: DbaasUserUsernameSchema.annotate({ description: 'Username' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-kafka/:name/topic/acl-config',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: DbaasServiceNameSchema }))),
    sValidator('json', Schema.toStandardSchemaV1(DbaasKafkaTopicAclEntrySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-kafka/:name/schema-registry/acl-config/:acl-id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ name: DbaasServiceNameSchema, 'acl-id': DbaasKafkaAclIdSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-kafka/:service-name/user/:username',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'service-name': DbaasServiceNameSchema,
          username: DbaasUserUsernameSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dbaas-kafka/:service-name/user/:username/password/reveal',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'service-name': DbaasServiceNameSchema,
          username: DbaasUserUsernameSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-kafka/:name/maintenance/start',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: DbaasServiceNameSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dbaas-kafka/:name/acl-config',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: DbaasServiceNameSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-kafka/:service-name/user/:username/password/reset',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'service-name': DbaasServiceNameSchema,
          username: DbaasUserUsernameSchema,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          password: Schema.optionalKey(
            DbaasUserPasswordSchema.annotate({ description: 'New password' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-kafka/:name/topic/acl-config/:acl-id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ name: DbaasServiceNameSchema, 'acl-id': DbaasKafkaAclIdSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

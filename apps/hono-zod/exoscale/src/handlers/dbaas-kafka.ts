import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator('param', z.object({ name: DbaasServiceNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-kafka/:name',
    sValidator('param', z.object({ name: DbaasServiceNameSchema })),
    sValidator(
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
    sValidator('param', z.object({ name: DbaasServiceNameSchema })),
    sValidator(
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
  .delete('/dbaas-kafka/:name', sValidator('param', z.object({ name: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/dbaas-kafka/:name/schema-registry/acl-config',
    sValidator('param', z.object({ name: DbaasServiceNameSchema })),
    sValidator('json', DbaasKafkaSchemaRegistryAclEntrySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dbaas-kafka/:service-name/connect/password/reveal',
    sValidator('param', z.object({ 'service-name': DbaasServiceNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-kafka/:service-name/user',
    sValidator('param', z.object({ 'service-name': DbaasServiceNameSchema })),
    sValidator(
      'json',
      z.object({ username: DbaasUserUsernameSchema.meta({ description: 'Username' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-kafka/:name/topic/acl-config',
    sValidator('param', z.object({ name: DbaasServiceNameSchema })),
    sValidator('json', DbaasKafkaTopicAclEntrySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-kafka/:name/schema-registry/acl-config/:acl-id',
    sValidator(
      'param',
      z.object({ name: DbaasServiceNameSchema, 'acl-id': DbaasKafkaAclIdSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-kafka/:service-name/user/:username',
    sValidator(
      'param',
      z.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dbaas-kafka/:service-name/user/:username/password/reveal',
    sValidator(
      'param',
      z.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-kafka/:name/maintenance/start',
    sValidator('param', z.object({ name: DbaasServiceNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dbaas-kafka/:name/acl-config',
    sValidator('param', z.object({ name: DbaasServiceNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-kafka/:service-name/user/:username/password/reset',
    sValidator(
      'param',
      z.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
    ),
    sValidator(
      'json',
      z.object({
        password: DbaasUserPasswordSchema.meta({ description: 'New password' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-kafka/:name/topic/acl-config/:acl-id',
    sValidator(
      'param',
      z.object({ name: DbaasServiceNameSchema, 'acl-id': DbaasKafkaAclIdSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

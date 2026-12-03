import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator('param', v.object({ name: DbaasServiceNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-kafka/:name',
    sValidator('param', v.object({ name: DbaasServiceNameSchema })),
    sValidator(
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
    sValidator('param', v.object({ name: DbaasServiceNameSchema })),
    sValidator(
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
  .delete('/dbaas-kafka/:name', sValidator('param', v.object({ name: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/dbaas-kafka/:name/schema-registry/acl-config',
    sValidator('param', v.object({ name: DbaasServiceNameSchema })),
    sValidator('json', DbaasKafkaSchemaRegistryAclEntrySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dbaas-kafka/:service-name/connect/password/reveal',
    sValidator('param', v.object({ 'service-name': DbaasServiceNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-kafka/:service-name/user',
    sValidator('param', v.object({ 'service-name': DbaasServiceNameSchema })),
    sValidator(
      'json',
      v.object({ username: v.pipe(DbaasUserUsernameSchema, v.description('Username')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-kafka/:name/topic/acl-config',
    sValidator('param', v.object({ name: DbaasServiceNameSchema })),
    sValidator('json', DbaasKafkaTopicAclEntrySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-kafka/:name/schema-registry/acl-config/:acl-id',
    sValidator(
      'param',
      v.object({ name: DbaasServiceNameSchema, 'acl-id': DbaasKafkaAclIdSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-kafka/:service-name/user/:username',
    sValidator(
      'param',
      v.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dbaas-kafka/:service-name/user/:username/password/reveal',
    sValidator(
      'param',
      v.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-kafka/:name/maintenance/start',
    sValidator('param', v.object({ name: DbaasServiceNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dbaas-kafka/:name/acl-config',
    sValidator('param', v.object({ name: DbaasServiceNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-kafka/:service-name/user/:username/password/reset',
    sValidator(
      'param',
      v.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({ password: v.pipe(DbaasUserPasswordSchema, v.description('New password')) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-kafka/:name/topic/acl-config/:acl-id',
    sValidator(
      'param',
      v.object({ name: DbaasServiceNameSchema, 'acl-id': DbaasKafkaAclIdSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

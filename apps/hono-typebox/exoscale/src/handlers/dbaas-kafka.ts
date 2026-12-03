import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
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
    tbValidator('param', Type.Object({ name: DbaasServiceNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-kafka/:name',
    tbValidator('param', Type.Object({ name: DbaasServiceNameSchema })),
    tbValidator(
      'json',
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
            description: "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-kafka/:name',
    tbValidator('param', Type.Object({ name: DbaasServiceNameSchema })),
    tbValidator(
      'json',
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
            description: "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-kafka/:name',
    tbValidator('param', Type.Object({ name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-kafka/:name/schema-registry/acl-config',
    tbValidator('param', Type.Object({ name: DbaasServiceNameSchema })),
    tbValidator('json', DbaasKafkaSchemaRegistryAclEntrySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dbaas-kafka/:service-name/connect/password/reveal',
    tbValidator('param', Type.Object({ 'service-name': DbaasServiceNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-kafka/:service-name/user',
    tbValidator('param', Type.Object({ 'service-name': DbaasServiceNameSchema })),
    tbValidator('json', Type.Object({ username: DbaasUserUsernameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-kafka/:name/topic/acl-config',
    tbValidator('param', Type.Object({ name: DbaasServiceNameSchema })),
    tbValidator('json', DbaasKafkaTopicAclEntrySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-kafka/:name/schema-registry/acl-config/:acl-id',
    tbValidator(
      'param',
      Type.Object({ name: DbaasServiceNameSchema, 'acl-id': DbaasKafkaAclIdSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-kafka/:service-name/user/:username',
    tbValidator(
      'param',
      Type.Object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dbaas-kafka/:service-name/user/:username/password/reveal',
    tbValidator(
      'param',
      Type.Object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-kafka/:name/maintenance/start',
    tbValidator('param', Type.Object({ name: DbaasServiceNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dbaas-kafka/:name/acl-config',
    tbValidator('param', Type.Object({ name: DbaasServiceNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-kafka/:service-name/user/:username/password/reset',
    tbValidator(
      'param',
      Type.Object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
    ),
    tbValidator('json', Type.Object({ password: Type.Optional(DbaasUserPasswordSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-kafka/:name/topic/acl-config/:acl-id',
    tbValidator(
      'param',
      Type.Object({ name: DbaasServiceNameSchema, 'acl-id': DbaasKafkaAclIdSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

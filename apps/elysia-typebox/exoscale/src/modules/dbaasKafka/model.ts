import { t, type UnwrapSchema } from 'elysia'
import {
  DbaasUserPasswordSchema,
  DbaasUserUsernameSchema,
  JsonSchemaKafkaSchema,
  JsonSchemaKafkaConnectSchema,
  JsonSchemaKafkaRestSchema,
  JsonSchemaSchemaRegistrySchema,
} from '../../components/schemas'

export const DbaasKafkaModel = {
  getDbaasServiceKafkaParams: t.Object({ name: t.String({ minLength: 0, maxLength: 63 }) }),
  updateDbaasServiceKafkaParams: t.Object({ name: t.String({ minLength: 0, maxLength: 63 }) }),
  updateDbaasServiceKafkaBody: t.Object({
    'authentication-methods': t.Optional(
      t.Object(
        {
          certificate: t.Optional(
            t.Boolean({ description: 'Enable certificate/SSL authentication' }),
          ),
          sasl: t.Optional(t.Boolean({ description: 'Enable SASL authentication' })),
        },
        { description: 'Kafka authentication methods' },
      ),
    ),
    'kafka-rest-enabled': t.Optional(t.Boolean({ description: 'Enable Kafka-REST service' })),
    'kafka-connect-enabled': t.Optional(
      t.Boolean({
        description:
          'Allow clients to connect to kafka_connect from the public internet for service nodes that are in a project VPC or another type of private network',
      }),
    ),
    'ip-filter': t.Optional(
      t.Array(t.String(), {
        description: "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
      }),
    ),
    'schema-registry-settings': t.Optional(JsonSchemaSchemaRegistrySchema),
    'kafka-rest-settings': t.Optional(JsonSchemaKafkaRestSchema),
    'termination-protection': t.Optional(
      t.Boolean({ description: 'Service is protected against termination and powering off' }),
    ),
    'kafka-connect-settings': t.Optional(JsonSchemaKafkaConnectSchema),
    maintenance: t.Optional(
      t.Object(
        {
          dow: t.UnionEnum(
            ['saturday', 'tuesday', 'never', 'wednesday', 'sunday', 'friday', 'monday', 'thursday'],
            { description: 'Day of week for installing updates', default: undefined },
          ),
          time: t.String({
            minLength: 8,
            maxLength: 8,
            description: 'Time for installing updates, UTC',
          }),
        },
        { description: 'Automatic maintenance settings' },
      ),
    ),
    'kafka-settings': t.Optional(JsonSchemaKafkaSchema),
    'schema-registry-enabled': t.Optional(
      t.Boolean({ description: 'Enable Schema-Registry service' }),
    ),
    version: t.Optional(t.String({ minLength: 1, description: 'Kafka major version' })),
    plan: t.Optional(t.String({ minLength: 1, maxLength: 128, description: 'Subscription plan' })),
  }),
  createDbaasServiceKafkaParams: t.Object({ name: t.String({ minLength: 0, maxLength: 63 }) }),
  createDbaasServiceKafkaBody: t.Object({
    'authentication-methods': t.Optional(
      t.Object(
        {
          certificate: t.Optional(
            t.Boolean({ description: 'Enable certificate/SSL authentication' }),
          ),
          sasl: t.Optional(t.Boolean({ description: 'Enable SASL authentication' })),
        },
        { description: 'Kafka authentication methods' },
      ),
    ),
    'kafka-rest-enabled': t.Optional(t.Boolean({ description: 'Enable Kafka-REST service' })),
    'kafka-connect-enabled': t.Optional(
      t.Boolean({
        description:
          'Allow clients to connect to kafka_connect from the public internet for service nodes that are in a project VPC or another type of private network',
      }),
    ),
    'ip-filter': t.Optional(
      t.Array(t.String(), {
        description: "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
      }),
    ),
    'schema-registry-settings': t.Optional(JsonSchemaSchemaRegistrySchema),
    'kafka-rest-settings': t.Optional(JsonSchemaKafkaRestSchema),
    'termination-protection': t.Optional(
      t.Boolean({ description: 'Service is protected against termination and powering off' }),
    ),
    'kafka-connect-settings': t.Optional(JsonSchemaKafkaConnectSchema),
    maintenance: t.Optional(
      t.Object(
        {
          dow: t.UnionEnum(
            ['saturday', 'tuesday', 'never', 'wednesday', 'sunday', 'friday', 'monday', 'thursday'],
            { description: 'Day of week for installing updates', default: undefined },
          ),
          time: t.String({
            minLength: 8,
            maxLength: 8,
            description: 'Time for installing updates, UTC',
          }),
        },
        { description: 'Automatic maintenance settings' },
      ),
    ),
    'kafka-settings': t.Optional(JsonSchemaKafkaSchema),
    'schema-registry-enabled': t.Optional(
      t.Boolean({ description: 'Enable Schema-Registry service' }),
    ),
    version: t.Optional(t.String({ minLength: 1, description: 'Kafka major version' })),
    plan: t.String({ minLength: 1, maxLength: 128, description: 'Subscription plan' }),
  }),
  deleteDbaasServiceKafkaParams: t.Object({ name: t.String() }),
  createDbaasKafkaSchemaRegistryAclConfigParams: t.Object({
    name: t.String({ minLength: 0, maxLength: 63 }),
  }),
  revealDbaasKafkaConnectPasswordParams: t.Object({
    'service-name': t.String({ minLength: 0, maxLength: 63 }),
  }),
  createDbaasKafkaUserParams: t.Object({
    'service-name': t.String({ minLength: 0, maxLength: 63 }),
  }),
  createDbaasKafkaUserBody: t.Object({ username: DbaasUserUsernameSchema }),
  createDbaasKafkaTopicAclConfigParams: t.Object({
    name: t.String({ minLength: 0, maxLength: 63 }),
  }),
  deleteDbaasKafkaSchemaRegistryAclConfigParams: t.Object({
    name: t.String({ minLength: 0, maxLength: 63 }),
    'acl-id': t.String({ minLength: 1, maxLength: 40 }),
  }),
  deleteDbaasKafkaUserParams: t.Object({
    'service-name': t.String({ minLength: 0, maxLength: 63 }),
    username: t.String({ minLength: 1, maxLength: 64 }),
  }),
  revealDbaasKafkaUserPasswordParams: t.Object({
    'service-name': t.String({ minLength: 0, maxLength: 63 }),
    username: t.String({ minLength: 1, maxLength: 64 }),
  }),
  startDbaasKafkaMaintenanceParams: t.Object({ name: t.String({ minLength: 0, maxLength: 63 }) }),
  getDbaasKafkaAclConfigParams: t.Object({ name: t.String({ minLength: 0, maxLength: 63 }) }),
  resetDbaasKafkaUserPasswordParams: t.Object({
    'service-name': t.String({ minLength: 0, maxLength: 63 }),
    username: t.String({ minLength: 1, maxLength: 64 }),
  }),
  resetDbaasKafkaUserPasswordBody: t.Object({ password: t.Optional(DbaasUserPasswordSchema) }),
  deleteDbaasKafkaTopicAclConfigParams: t.Object({
    name: t.String({ minLength: 0, maxLength: 63 }),
    'acl-id': t.String({ minLength: 1, maxLength: 40 }),
  }),
} as const

export type DbaasKafkaModel = {
  [k in keyof typeof DbaasKafkaModel]: UnwrapSchema<(typeof DbaasKafkaModel)[k]>
}

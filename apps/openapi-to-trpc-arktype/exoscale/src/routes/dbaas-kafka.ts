import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DbaasKafkaAclIdSchema,
  DbaasKafkaAclsSchema,
  DbaasServiceKafkaSchema,
  DbaasServiceNameSchema,
  DbaasUserKafkaConnectSecretsSchema,
  DbaasUserKafkaSecretsSchema,
  DbaasUserPasswordSchema,
  DbaasUserUsernameSchema,
  JsonSchemaKafkaConnectSchema,
  JsonSchemaKafkaRestSchema,
  JsonSchemaKafkaSchema,
  JsonSchemaSchemaRegistrySchema,
  OperationSchema,
} from '../components'

const t = initTRPC.create()

export const dbaasKafkaRouter = t.router({
  getDbaasKafkaName: t.procedure
    .input(type({ name: DbaasServiceNameSchema }))
    .output(DbaasServiceKafkaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDbaasKafkaName: t.procedure
    .input(
      type({
        name: DbaasServiceNameSchema,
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
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDbaasKafkaName: t.procedure
    .input(
      type({
        name: DbaasServiceNameSchema,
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
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDbaasKafkaName: t.procedure
    .input(type({ name: 'string' }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDbaasKafkaNameSchemaRegistryAclConfig: t.procedure
    .input(
      type({
        name: DbaasServiceNameSchema,
        'id?': DbaasKafkaAclIdSchema.describe('Kafka ACL ID'),
        username: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Kafka username or username pattern'),
        resource: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 249 || ctx.mustBe('at most 249 characters'))
          .describe('Kafka Schema Registry name or pattern'),
        permission: type("'schema_registry_read' | 'schema_registry_write'").describe(
          'Kafka Schema Registry permission',
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDbaasKafkaServiceNameConnectPasswordReveal: t.procedure
    .input(type({ 'service-name': DbaasServiceNameSchema }))
    .output(DbaasUserKafkaConnectSecretsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDbaasKafkaServiceNameUser: t.procedure
    .input(
      type({
        'service-name': DbaasServiceNameSchema,
        username: DbaasUserUsernameSchema.describe('Username'),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDbaasKafkaNameTopicAclConfig: t.procedure
    .input(
      type({
        name: DbaasServiceNameSchema,
        'id?': DbaasKafkaAclIdSchema.describe('Kafka ACL ID'),
        username: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Kafka username or username pattern'),
        topic: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 249 || ctx.mustBe('at most 249 characters'))
          .describe('Kafka topic name or pattern'),
        permission: type("'admin' | 'read' | 'readwrite' | 'write'").describe('Kafka permission'),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDbaasKafkaNameSchemaRegistryAclConfigAclId: t.procedure
    .input(type({ name: DbaasServiceNameSchema, 'acl-id': DbaasKafkaAclIdSchema }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDbaasKafkaServiceNameUserUsername: t.procedure
    .input(type({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDbaasKafkaServiceNameUserUsernamePasswordReveal: t.procedure
    .input(type({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
    .output(DbaasUserKafkaSecretsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDbaasKafkaNameMaintenanceStart: t.procedure
    .input(type({ name: DbaasServiceNameSchema }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDbaasKafkaNameAclConfig: t.procedure
    .input(type({ name: DbaasServiceNameSchema }))
    .output(DbaasKafkaAclsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDbaasKafkaServiceNameUserUsernamePasswordReset: t.procedure
    .input(
      type({
        'service-name': DbaasServiceNameSchema,
        username: DbaasUserUsernameSchema,
        'password?': DbaasUserPasswordSchema.describe('New password'),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDbaasKafkaNameTopicAclConfigAclId: t.procedure
    .input(type({ name: DbaasServiceNameSchema, 'acl-id': DbaasKafkaAclIdSchema }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { Elysia } from 'elysia'
import {
  DbaasIntegrationSchema,
  DbaasKafkaAclIdSchema,
  DbaasKafkaAclsSchema,
  DbaasKafkaSchemaRegistryAclEntrySchema,
  DbaasKafkaTopicAclEntrySchema,
  DbaasNodeStateSchema,
  DbaasNodeStateProgressUpdateSchema,
  DbaasServiceBackupSchema,
  DbaasServiceKafkaSchema,
  DbaasServiceMaintenanceSchema,
  DbaasServiceNameSchema,
  DbaasServiceNotificationSchema,
  DbaasServiceTypeNameSchema,
  DbaasServiceUpdateSchema,
  DbaasUserKafkaConnectSecretsSchema,
  DbaasUserKafkaSecretsSchema,
  DbaasUserPasswordSchema,
  DbaasUserUsernameSchema,
  EnumComponentRouteSchema,
  EnumComponentUsageSchema,
  EnumKafkaAuthMethodSchema,
  EnumServiceStateSchema,
  JsonSchemaKafkaSchema,
  JsonSchemaKafkaConnectSchema,
  JsonSchemaKafkaRestSchema,
  JsonSchemaSchemaRegistrySchema,
  OperationSchema,
} from '../../components/schemas'
import { DbaasKafkaModel } from './model'

export const dbaasKafka = new Elysia()
  .model({
    DbaasIntegration: DbaasIntegrationSchema,
    DbaasKafkaAclId: DbaasKafkaAclIdSchema,
    DbaasKafkaAcls: DbaasKafkaAclsSchema,
    DbaasKafkaSchemaRegistryAclEntry: DbaasKafkaSchemaRegistryAclEntrySchema,
    DbaasKafkaTopicAclEntry: DbaasKafkaTopicAclEntrySchema,
    DbaasNodeState: DbaasNodeStateSchema,
    DbaasNodeStateProgressUpdate: DbaasNodeStateProgressUpdateSchema,
    DbaasServiceBackup: DbaasServiceBackupSchema,
    DbaasServiceKafka: DbaasServiceKafkaSchema,
    DbaasServiceMaintenance: DbaasServiceMaintenanceSchema,
    DbaasServiceName: DbaasServiceNameSchema,
    DbaasServiceNotification: DbaasServiceNotificationSchema,
    DbaasServiceTypeName: DbaasServiceTypeNameSchema,
    DbaasServiceUpdate: DbaasServiceUpdateSchema,
    DbaasUserKafkaConnectSecrets: DbaasUserKafkaConnectSecretsSchema,
    DbaasUserKafkaSecrets: DbaasUserKafkaSecretsSchema,
    DbaasUserPassword: DbaasUserPasswordSchema,
    DbaasUserUsername: DbaasUserUsernameSchema,
    EnumComponentRoute: EnumComponentRouteSchema,
    EnumComponentUsage: EnumComponentUsageSchema,
    EnumKafkaAuthMethod: EnumKafkaAuthMethodSchema,
    EnumServiceState: EnumServiceStateSchema,
    JsonSchemaKafka: JsonSchemaKafkaSchema,
    JsonSchemaKafkaConnect: JsonSchemaKafkaConnectSchema,
    JsonSchemaKafkaRest: JsonSchemaKafkaRestSchema,
    JsonSchemaSchemaRegistry: JsonSchemaSchemaRegistrySchema,
    Operation: OperationSchema,
  })
  .get('/dbaas-kafka/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: DbaasKafkaModel.getDbaasServiceKafkaParams,
    response: { 200: 'DbaasServiceKafka' },
    detail: {
      tags: ['dbaas'],
      summary: 'Get a DBaaS Kafka service',
      operationId: 'get-dbaas-service-kafka',
    },
  })
  .put('/dbaas-kafka/:name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DbaasKafkaModel.updateDbaasServiceKafkaParams,
    body: DbaasKafkaModel.updateDbaasServiceKafkaBody,
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      summary: 'Update a DBaaS Kafka service',
      description: 'Update a DBaaS Kafka service',
      operationId: 'update-dbaas-service-kafka',
    },
  })
  .post('/dbaas-kafka/:name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DbaasKafkaModel.createDbaasServiceKafkaParams,
    body: DbaasKafkaModel.createDbaasServiceKafkaBody,
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      summary: 'Create a DBaaS Kafka service',
      description: 'Create a DBaaS Kafka service',
      operationId: 'create-dbaas-service-kafka',
    },
  })
  .delete('/dbaas-kafka/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: DbaasKafkaModel.deleteDbaasServiceKafkaParams,
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      summary: 'Delete a Kafka service',
      operationId: 'delete-dbaas-service-kafka',
    },
  })
  .post('/dbaas-kafka/:name/schema-registry/acl-config', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DbaasKafkaModel.createDbaasKafkaSchemaRegistryAclConfigParams,
    body: 'DbaasKafkaSchemaRegistryAclEntry',
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      summary: 'Add a Kafka Schema Registry ACL entry',
      operationId: 'create-dbaas-kafka-schema-registry-acl-config',
    },
  })
  .get('/dbaas-kafka/:service-name/connect/password/reveal', ({ params }) => { throw new Error('Not implemented') }, {
    params: DbaasKafkaModel.revealDbaasKafkaConnectPasswordParams,
    response: { 200: 'DbaasUserKafkaConnectSecrets' },
    detail: {
      tags: ['dbaas'],
      summary: 'Reveal the secrets for DBaaS Kafka Connect',
      operationId: 'reveal-dbaas-kafka-connect-password',
    },
  })
  .post('/dbaas-kafka/:service-name/user', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DbaasKafkaModel.createDbaasKafkaUserParams,
    body: DbaasKafkaModel.createDbaasKafkaUserBody,
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      summary: 'Create a DBaaS Kafka user',
      operationId: 'create-dbaas-kafka-user',
    },
  })
  .post('/dbaas-kafka/:name/topic/acl-config', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DbaasKafkaModel.createDbaasKafkaTopicAclConfigParams,
    body: 'DbaasKafkaTopicAclEntry',
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      summary: 'Add a Kafka topic ACL entry',
      operationId: 'create-dbaas-kafka-topic-acl-config',
    },
  })
  .delete('/dbaas-kafka/:name/schema-registry/acl-config/:acl-id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DbaasKafkaModel.deleteDbaasKafkaSchemaRegistryAclConfigParams,
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      summary: 'Delete a Kafka ACL entry',
      operationId: 'delete-dbaas-kafka-schema-registry-acl-config',
    },
  })
  .delete('/dbaas-kafka/:service-name/user/:username', ({ params }) => { throw new Error('Not implemented') }, {
    params: DbaasKafkaModel.deleteDbaasKafkaUserParams,
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      summary: 'Delete a DBaaS kafka user',
      operationId: 'delete-dbaas-kafka-user',
    },
  })
  .get('/dbaas-kafka/:service-name/user/:username/password/reveal', ({ params }) => { throw new Error('Not implemented') }, {
    params: DbaasKafkaModel.revealDbaasKafkaUserPasswordParams,
    response: { 200: 'DbaasUserKafkaSecrets' },
    detail: {
      tags: ['dbaas'],
      summary: 'Reveal the secrets of a DBaaS Kafka user',
      operationId: 'reveal-dbaas-kafka-user-password',
    },
  })
  .put('/dbaas-kafka/:name/maintenance/start', ({ params }) => { throw new Error('Not implemented') }, {
    params: DbaasKafkaModel.startDbaasKafkaMaintenanceParams,
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      summary: 'Initiate Kafka maintenance update',
      operationId: 'start-dbaas-kafka-maintenance',
    },
  })
  .get('/dbaas-kafka/:name/acl-config', ({ params }) => { throw new Error('Not implemented') }, {
    params: DbaasKafkaModel.getDbaasKafkaAclConfigParams,
    response: { 200: 'DbaasKafkaAcls' },
    detail: {
      tags: ['dbaas'],
      summary: 'Get DBaaS kafka ACL configuration',
      operationId: 'get-dbaas-kafka-acl-config',
    },
  })
  .put('/dbaas-kafka/:service-name/user/:username/password/reset', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DbaasKafkaModel.resetDbaasKafkaUserPasswordParams,
    body: DbaasKafkaModel.resetDbaasKafkaUserPasswordBody,
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      summary: 'Reset the credentials of a DBaaS Kafka user',
      description: 'If no password is provided one will be generated automatically.',
      operationId: 'reset-dbaas-kafka-user-password',
    },
  })
  .delete('/dbaas-kafka/:name/topic/acl-config/:acl-id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DbaasKafkaModel.deleteDbaasKafkaTopicAclConfigParams,
    response: { 200: 'Operation' },
    detail: {
      tags: ['dbaas'],
      summary: 'Delete a Kafka ACL entry',
      operationId: 'delete-dbaas-kafka-topic-acl-config',
    },
  })

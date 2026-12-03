import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  AclOperationSchema,
  AclPatternTypeSchema,
  AclPermissionSchema,
  AclResourceTypeSchema,
  AlterConfigBatchRequestDataSchema,
  CreateAclRequestDataSchema,
  CreateAclRequestDataListSchema,
  CreateTopicRequestDataSchema,
  ProduceBatchRequestSchema,
  ProduceRequestSchema,
  UpdateConfigRequestDataSchema,
  UpdatePartitionCountRequestDataSchema,
  CreateTopicResponseResponse,
  DeleteAclsResponseResponse,
  GetBrokerConfigResponseResponse,
  GetBrokerResponseResponse,
  GetClusterConfigResponseResponse,
  GetClusterResponseResponse,
  GetConsumerAssignmentResponseResponse,
  GetConsumerGroupResponseResponse,
  GetConsumerGroupLagSummaryResponseResponse,
  GetConsumerLagResponseResponse,
  GetConsumerResponseResponse,
  GetPartitionResponseResponse,
  GetReassignmentResponseResponse,
  GetReplicaResponseResponse,
  GetTopicConfigResponseResponse,
  GetTopicResponseResponse,
  ListAllReassignmentsResponseResponse,
  ListBrokerConfigsResponseResponse,
  ListBrokersResponseResponse,
  ListClusterConfigsResponseResponse,
  ListClustersResponseResponse,
  ListConsumerAssignmentsResponseResponse,
  ListConsumerGroupsResponseResponse,
  ListConsumerLagsResponseResponse,
  ListConsumersResponseResponse,
  ListPartitionOffsetsResponseResponse,
  ListPartitionsResponseResponse,
  ListReplicasResponseResponse,
  ListTopicConfigsResponseResponse,
  ListTopicsResponseResponse,
  ProduceBatchResponseResponse,
  ProduceResponseResponse,
  SearchAclsResponseResponse,
  SearchReassignmentsByTopicResponseResponse,
  SearchReplicasByBrokerResponseResponse,
  BadRequestErrorResponseResponse,
  BadRequestErrorResponseCreateAclsResponse,
  BadRequestErrorResponseCreateTopicResponse,
  BadRequestErrorResponseDeleteAclsResponse,
  BadRequestErrorResponseProduceRecordsResponse,
  UnprocessableEntityProduceRecordResponse,
  BadRequestErrorResponseUpdatePartitionCountTopicResponse,
  UnauthorizedErrorResponseResponse,
  ForbiddenErrorResponseResponse,
  NotFoundErrorResponseResponse,
  TooManyRequestsErrorResponseResponse,
  RequestEntityTooLargeErrorResponseResponse,
  UnsupportedMediaTypeErrorResponseResponse,
  ServerErrorResponseResponse,
} from '../components'

export const clustersHandler = new Hono()
  .get(
    '/clusters',
    describeRoute({
      summary: 'List Clusters',
      operationId: 'listKafkaClusters',
      description:
        "[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\n'Return a list of known Kafka clusters. Currently both Kafka and Kafka REST\nProxy are only aware of the Kafka cluster pointed at by the\n``bootstrap.servers`` configuration. Therefore only one Kafka cluster will be returned in the\nresponse.'",
      tags: ['Cluster (v3)'],
      responses: {
        '200': ListClustersResponseResponse,
        '400': BadRequestErrorResponseResponse,
        '401': UnauthorizedErrorResponseResponse,
        '403': ForbiddenErrorResponseResponse,
        '429': TooManyRequestsErrorResponseResponse,
        '5XX': ServerErrorResponseResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id',
    describeRoute({
      summary: 'Get Cluster',
      operationId: 'getKafkaCluster',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReturn the Kafka cluster with the specified ``cluster_id``.',
      tags: ['Cluster (v3)'],
      responses: {
        '200': GetClusterResponseResponse,
        '400': BadRequestErrorResponseResponse,
        '401': UnauthorizedErrorResponseResponse,
        '403': ForbiddenErrorResponseResponse,
        '429': TooManyRequestsErrorResponseResponse,
        '5XX': ServerErrorResponseResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ cluster_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/clusters/:cluster_id/acls:batch',
    describeRoute({
      summary: 'Batch Create ACLs',
      operationId: 'batchCreateKafkaAcls',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nCreate ACLs.',
      tags: ['ACL (v3)'],
      responses: {
        '201': { description: 'Created' },
        '400': BadRequestErrorResponseCreateAclsResponse,
        '401': UnauthorizedErrorResponseResponse,
        '403': ForbiddenErrorResponseResponse,
        '429': TooManyRequestsErrorResponseResponse,
        '5XX': ServerErrorResponseResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ cluster_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(CreateAclRequestDataListSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/acls',
    describeRoute({
      summary: 'List ACLs',
      operationId: 'getKafkaAcls',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReturn a list of ACLs that match the search criteria.',
      tags: ['ACL (v3)'],
      responses: {
        '200': SearchAclsResponseResponse,
        '400': BadRequestErrorResponseResponse,
        '401': UnauthorizedErrorResponseResponse,
        '403': ForbiddenErrorResponseResponse,
        '429': TooManyRequestsErrorResponseResponse,
        '5XX': ServerErrorResponseResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ cluster_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resource_type: Schema.optionalKey(AclResourceTypeSchema),
          resource_name: Schema.optionalKey(Schema.String),
          pattern_type: Schema.optionalKey(AclPatternTypeSchema),
          principal: Schema.optionalKey(Schema.String),
          host: Schema.optionalKey(Schema.String),
          operation: Schema.optionalKey(AclOperationSchema),
          permission: Schema.optionalKey(AclPermissionSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/clusters/:cluster_id/acls',
    describeRoute({
      summary: 'Create an ACL',
      operationId: 'createKafkaAcls',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nCreate an ACL.',
      tags: ['ACL (v3)'],
      responses: {
        '201': { description: 'Created' },
        '400': BadRequestErrorResponseCreateAclsResponse,
        '401': UnauthorizedErrorResponseResponse,
        '403': ForbiddenErrorResponseResponse,
        '429': TooManyRequestsErrorResponseResponse,
        '5XX': ServerErrorResponseResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ cluster_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(CreateAclRequestDataSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/clusters/:cluster_id/acls',
    describeRoute({
      summary: 'Delete ACLs',
      operationId: 'deleteKafkaAcls',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nDelete the ACLs that match the search criteria.',
      tags: ['ACL (v3)'],
      responses: {
        '200': DeleteAclsResponseResponse,
        '400': BadRequestErrorResponseDeleteAclsResponse,
        '401': UnauthorizedErrorResponseResponse,
        '403': ForbiddenErrorResponseResponse,
        '429': TooManyRequestsErrorResponseResponse,
        '5XX': ServerErrorResponseResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ cluster_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resource_type: AclResourceTypeSchema,
          resource_name: Schema.optionalKey(Schema.String),
          pattern_type: AclPatternTypeSchema,
          principal: Schema.optionalKey(Schema.String),
          host: Schema.optionalKey(Schema.String),
          operation: AclOperationSchema,
          permission: AclPermissionSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/broker-configs',
    describeRoute({
      summary: 'List Dynamic Broker Configs',
      operationId: 'listKafkaClusterConfigs',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReturn a list of dynamic cluster-wide broker configuration parameters for the specified Kafka\ncluster. Returns an empty list if there are no dynamic cluster-wide broker configuration parameters.',
      tags: ['Configs (v3)'],
      responses: {
        '200': ListClusterConfigsResponseResponse,
        '400': BadRequestErrorResponseResponse,
        '401': UnauthorizedErrorResponseResponse,
        '403': ForbiddenErrorResponseResponse,
        '429': TooManyRequestsErrorResponseResponse,
        '5XX': ServerErrorResponseResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ cluster_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/clusters/:cluster_id/broker-configs:alter',
    describeRoute({
      summary: 'Batch Alter Dynamic Broker Configs',
      operationId: 'updateKafkaClusterConfigs',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nUpdate or delete a set of dynamic cluster-wide broker configuration parameters.',
      tags: ['Configs (v3)'],
      responses: {
        '204': { description: 'No Content' },
        '400': BadRequestErrorResponseResponse,
        '401': UnauthorizedErrorResponseResponse,
        '403': ForbiddenErrorResponseResponse,
        '429': TooManyRequestsErrorResponseResponse,
        '5XX': ServerErrorResponseResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ cluster_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(AlterConfigBatchRequestDataSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/broker-configs/:name',
    describeRoute({
      summary: 'Get Dynamic Broker Config',
      operationId: 'getKafkaClusterConfig',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReturn the dynamic cluster-wide broker configuration parameter specified by ``name``.',
      tags: ['Configs (v3)'],
      responses: {
        '200': GetClusterConfigResponseResponse,
        '400': BadRequestErrorResponseResponse,
        '401': UnauthorizedErrorResponseResponse,
        '403': ForbiddenErrorResponseResponse,
        '429': TooManyRequestsErrorResponseResponse,
        '5XX': ServerErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ cluster_id: Schema.String, name: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/clusters/:cluster_id/broker-configs/:name',
    describeRoute({
      summary: 'Update Dynamic Broker Config',
      operationId: 'updateKafkaClusterConfig',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nUpdate the dynamic cluster-wide broker configuration parameter specified by ``name``.',
      tags: ['Configs (v3)'],
      responses: {
        '204': { description: 'No Content' },
        '400': BadRequestErrorResponseResponse,
        '401': UnauthorizedErrorResponseResponse,
        '403': ForbiddenErrorResponseResponse,
        '429': TooManyRequestsErrorResponseResponse,
        '5XX': ServerErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ cluster_id: Schema.String, name: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateConfigRequestDataSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/clusters/:cluster_id/broker-configs/:name',
    describeRoute({
      summary: 'Reset Dynamic Broker Config',
      operationId: 'deleteKafkaClusterConfig',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReset the configuration parameter specified by ``name`` to its\ndefault value by deleting a dynamic cluster-wide configuration.',
      tags: ['Configs (v3)'],
      responses: {
        '204': { description: 'No Content' },
        '400': BadRequestErrorResponseResponse,
        '401': UnauthorizedErrorResponseResponse,
        '403': ForbiddenErrorResponseResponse,
        '429': TooManyRequestsErrorResponseResponse,
        '5XX': ServerErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ cluster_id: Schema.String, name: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/brokers',
    describeRoute({
      summary: 'List Brokers',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReturn a list of brokers that belong to the specified\nKafka cluster.',
      tags: ['Broker (v3)'],
      responses: {
        '200': ListBrokersResponseResponse,
        '400': BadRequestErrorResponseResponse,
        '401': UnauthorizedErrorResponseResponse,
        '403': ForbiddenErrorResponseResponse,
        '429': TooManyRequestsErrorResponseResponse,
        '5XX': ServerErrorResponseResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ cluster_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/brokers/:broker_id',
    describeRoute({
      summary: 'Get Broker',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReturn the broker specified by ``broker_id``.',
      tags: ['Broker (v3)'],
      responses: {
        '200': GetBrokerResponseResponse,
        '400': BadRequestErrorResponseResponse,
        '401': UnauthorizedErrorResponseResponse,
        '403': ForbiddenErrorResponseResponse,
        '429': TooManyRequestsErrorResponseResponse,
        '5XX': ServerErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_id: Schema.String,
          broker_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/brokers/-/configs',
    describeRoute({
      summary: 'List Dynamic Broker Configs',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReturn the list of dynamic configuration parameters for all the brokers in the given Kafka cluster.',
      tags: ['Configs (v3)'],
      responses: {
        '200': ListBrokerConfigsResponseResponse,
        '400': BadRequestErrorResponseResponse,
        '401': UnauthorizedErrorResponseResponse,
        '403': ForbiddenErrorResponseResponse,
        '429': TooManyRequestsErrorResponseResponse,
        '5XX': ServerErrorResponseResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ cluster_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/brokers/:broker_id/configs',
    describeRoute({
      summary: 'List Broker Configs',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReturn the list of configuration parameters that belong to the specified Kafka broker.',
      tags: ['Configs (v3)'],
      responses: {
        '200': ListBrokerConfigsResponseResponse,
        '400': BadRequestErrorResponseResponse,
        '401': UnauthorizedErrorResponseResponse,
        '403': ForbiddenErrorResponseResponse,
        '429': TooManyRequestsErrorResponseResponse,
        '5XX': ServerErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_id: Schema.String,
          broker_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/clusters/:cluster_id/brokers/:broker_id/configs:alter',
    describeRoute({
      summary: 'Batch Alter Broker Configs',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nUpdate or delete a set of broker configuration parameters.',
      tags: ['Configs (v3)'],
      responses: {
        '204': { description: 'No Content' },
        '400': BadRequestErrorResponseResponse,
        '401': UnauthorizedErrorResponseResponse,
        '403': ForbiddenErrorResponseResponse,
        '429': TooManyRequestsErrorResponseResponse,
        '5XX': ServerErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_id: Schema.String,
          broker_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AlterConfigBatchRequestDataSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/brokers/:broker_id/configs/:name',
    describeRoute({
      summary: 'Get Broker Config',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReturn the configuration parameter specified by ``name``.',
      tags: ['Configs (v3)'],
      responses: {
        '200': GetBrokerConfigResponseResponse,
        '400': BadRequestErrorResponseResponse,
        '401': UnauthorizedErrorResponseResponse,
        '403': ForbiddenErrorResponseResponse,
        '429': TooManyRequestsErrorResponseResponse,
        '5XX': ServerErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_id: Schema.String,
          broker_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/clusters/:cluster_id/brokers/:broker_id/configs/:name',
    describeRoute({
      summary: 'Update Broker Config',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nUpdate the configuration parameter specified by ``name``.',
      tags: ['Configs (v3)'],
      responses: {
        '204': { description: 'No Content' },
        '400': BadRequestErrorResponseResponse,
        '401': UnauthorizedErrorResponseResponse,
        '403': ForbiddenErrorResponseResponse,
        '429': TooManyRequestsErrorResponseResponse,
        '5XX': ServerErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_id: Schema.String,
          broker_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          name: Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateConfigRequestDataSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/clusters/:cluster_id/brokers/:broker_id/configs/:name',
    describeRoute({
      summary: 'Reset Broker Config',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReset the configuration parameter specified by ``name`` to its default value.',
      tags: ['Configs (v3)'],
      responses: {
        '204': { description: 'No Content' },
        '400': BadRequestErrorResponseResponse,
        '401': UnauthorizedErrorResponseResponse,
        '403': ForbiddenErrorResponseResponse,
        '429': TooManyRequestsErrorResponseResponse,
        '5XX': ServerErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_id: Schema.String,
          broker_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/brokers/:broker_id/partition-replicas',
    describeRoute({
      summary: 'List Replicas by Broker',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReturn the list of replicas assigned to the specified broker.',
      tags: ['Broker (v3)', 'Replica (v3)'],
      responses: {
        '200': SearchReplicasByBrokerResponseResponse,
        '400': BadRequestErrorResponseResponse,
        '401': UnauthorizedErrorResponseResponse,
        '403': ForbiddenErrorResponseResponse,
        '429': TooManyRequestsErrorResponseResponse,
        '5XX': ServerErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_id: Schema.String,
          broker_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/consumer-groups',
    describeRoute({
      summary: 'List Consumer Groups',
      operationId: 'listKafkaConsumerGroups',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReturn the list of consumer groups that belong to the specified\nKafka cluster.',
      tags: ['Consumer Group (v3)'],
      responses: {
        '200': ListConsumerGroupsResponseResponse,
        '400': BadRequestErrorResponseResponse,
        '401': UnauthorizedErrorResponseResponse,
        '403': ForbiddenErrorResponseResponse,
        '429': TooManyRequestsErrorResponseResponse,
        '5XX': ServerErrorResponseResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ cluster_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/consumer-groups/:consumer_group_id',
    describeRoute({
      summary: 'Get Consumer Group',
      operationId: 'getKafkaConsumerGroup',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReturn the consumer group specified by the ``consumer_group_id``.',
      tags: ['Consumer Group (v3)'],
      responses: {
        '200': GetConsumerGroupResponseResponse,
        '400': BadRequestErrorResponseResponse,
        '401': UnauthorizedErrorResponseResponse,
        '403': ForbiddenErrorResponseResponse,
        '429': TooManyRequestsErrorResponseResponse,
        '5XX': ServerErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ cluster_id: Schema.String, consumer_group_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/consumer-groups/:consumer_group_id/consumers',
    describeRoute({
      summary: 'List Consumers',
      operationId: 'listKafkaConsumers',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReturn a list of consumers that belong to the specified consumer\ngroup.',
      tags: ['Consumer Group (v3)'],
      responses: {
        '200': ListConsumersResponseResponse,
        '400': BadRequestErrorResponseResponse,
        '401': UnauthorizedErrorResponseResponse,
        '403': ForbiddenErrorResponseResponse,
        '429': TooManyRequestsErrorResponseResponse,
        '5XX': ServerErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ cluster_id: Schema.String, consumer_group_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/consumer-groups/:consumer_group_id/lag-summary',
    describeRoute({
      summary: 'Get Consumer Group Lag Summary',
      operationId: 'getKafkaConsumerGroupLagSummary',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy) [![Available in dedicated clusters only](https://img.shields.io/badge/-Available%20in%20dedicated%20clusters%20only-%23bc8540)](https://docs.confluent.io/cloud/current/clusters/cluster-types.html#dedicated-cluster)\n\nReturn the maximum and total lag of the consumers belonging to the\nspecified consumer group.',
      tags: ['Consumer Group (v3)'],
      responses: {
        '200': GetConsumerGroupLagSummaryResponseResponse,
        '400': BadRequestErrorResponseResponse,
        '401': UnauthorizedErrorResponseResponse,
        '403': ForbiddenErrorResponseResponse,
        '429': TooManyRequestsErrorResponseResponse,
        '5XX': ServerErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ cluster_id: Schema.String, consumer_group_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/consumer-groups/:consumer_group_id/lags',
    describeRoute({
      summary: 'List Consumer Lags',
      operationId: 'listKafkaConsumerLags',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy) [![Available in dedicated clusters only](https://img.shields.io/badge/-Available%20in%20dedicated%20clusters%20only-%23bc8540)](https://docs.confluent.io/cloud/current/clusters/cluster-types.html#dedicated-cluster)\n\nReturn a list of consumer lags of the consumers belonging to the\nspecified consumer group.',
      tags: ['Consumer Group (v3)'],
      responses: {
        '200': ListConsumerLagsResponseResponse,
        '400': BadRequestErrorResponseResponse,
        '401': UnauthorizedErrorResponseResponse,
        '403': ForbiddenErrorResponseResponse,
        '429': TooManyRequestsErrorResponseResponse,
        '5XX': ServerErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ cluster_id: Schema.String, consumer_group_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/consumer-groups/:consumer_group_id/lags/:topic_name/partitions/:partition_id',
    describeRoute({
      summary: 'Get Consumer Lag',
      operationId: 'getKafkaConsumerLag',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy) [![Available in dedicated clusters only](https://img.shields.io/badge/-Available%20in%20dedicated%20clusters%20only-%23bc8540)](https://docs.confluent.io/cloud/current/clusters/cluster-types.html#dedicated-cluster)\n\nReturn the consumer lag on a partition with the given `partition_id`.',
      tags: ['Consumer Group (v3)'],
      responses: {
        '200': GetConsumerLagResponseResponse,
        '400': BadRequestErrorResponseResponse,
        '401': UnauthorizedErrorResponseResponse,
        '403': ForbiddenErrorResponseResponse,
        '429': TooManyRequestsErrorResponseResponse,
        '5XX': ServerErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_id: Schema.String,
          consumer_group_id: Schema.String,
          topic_name: Schema.String,
          partition_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/consumer-groups/:consumer_group_id/consumers/:consumer_id',
    describeRoute({
      summary: 'Get Consumer',
      operationId: 'getKafkaConsumer',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReturn the consumer specified by the ``consumer_id``.',
      tags: ['Consumer Group (v3)'],
      responses: {
        '200': GetConsumerResponseResponse,
        '400': BadRequestErrorResponseResponse,
        '401': UnauthorizedErrorResponseResponse,
        '403': ForbiddenErrorResponseResponse,
        '429': TooManyRequestsErrorResponseResponse,
        '5XX': ServerErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_id: Schema.String,
          consumer_group_id: Schema.String,
          consumer_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/consumer-groups/:consumer_group_id/consumers/:consumer_id/assignments',
    describeRoute({
      summary: 'List Consumer Assignments',
      operationId: 'listKafkaConsumerAssignment',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReturn a list of partition assignments for the specified consumer.',
      tags: ['Consumer Group (v3)'],
      responses: {
        '200': ListConsumerAssignmentsResponseResponse,
        '400': BadRequestErrorResponseResponse,
        '401': UnauthorizedErrorResponseResponse,
        '403': ForbiddenErrorResponseResponse,
        '429': TooManyRequestsErrorResponseResponse,
        '5XX': ServerErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_id: Schema.String,
          consumer_group_id: Schema.String,
          consumer_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/consumer-groups/:consumer_group_id/consumers/:consumer_id/assignments/:topic_name/partitions/:partition_id',
    describeRoute({
      summary: 'Get Consumer Assignment',
      operationId: 'getKafkaConsumerAssignment',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReturn information about the assignment for the specified consumer\nto the specified partition.',
      tags: ['Consumer Group (v3)'],
      responses: {
        '200': GetConsumerAssignmentResponseResponse,
        '400': BadRequestErrorResponseResponse,
        '401': UnauthorizedErrorResponseResponse,
        '403': ForbiddenErrorResponseResponse,
        '429': TooManyRequestsErrorResponseResponse,
        '5XX': ServerErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_id: Schema.String,
          consumer_group_id: Schema.String,
          consumer_id: Schema.String,
          topic_name: Schema.String,
          partition_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/topics',
    describeRoute({
      summary: 'List Topics',
      operationId: 'listKafkaTopics',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReturn the list of topics that belong to the specified Kafka cluster.',
      tags: ['Topic (v3)'],
      responses: {
        '200': ListTopicsResponseResponse,
        '400': BadRequestErrorResponseResponse,
        '401': UnauthorizedErrorResponseResponse,
        '403': ForbiddenErrorResponseResponse,
        '429': TooManyRequestsErrorResponseResponse,
        '5XX': ServerErrorResponseResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ cluster_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/clusters/:cluster_id/topics',
    describeRoute({
      summary: 'Create Topic',
      operationId: 'createKafkaTopic',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nCreate a topic.\nAlso supports a dry-run mode that only validates whether the topic creation would succeed\nif the ``validate_only`` request property is explicitly specified and set to true.',
      tags: ['Topic (v3)'],
      responses: {
        '200': CreateTopicResponseResponse,
        '201': CreateTopicResponseResponse,
        '400': BadRequestErrorResponseCreateTopicResponse,
        '401': UnauthorizedErrorResponseResponse,
        '403': ForbiddenErrorResponseResponse,
        '429': TooManyRequestsErrorResponseResponse,
        '5XX': ServerErrorResponseResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ cluster_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(CreateTopicRequestDataSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/topics/:topic_name',
    describeRoute({
      summary: 'Get Topic',
      operationId: 'getKafkaTopic',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReturn the topic with the given `topic_name`.',
      tags: ['Topic (v3)'],
      responses: {
        '200': GetTopicResponseResponse,
        '400': BadRequestErrorResponseResponse,
        '401': UnauthorizedErrorResponseResponse,
        '403': ForbiddenErrorResponseResponse,
        '404': NotFoundErrorResponseResponse,
        '429': TooManyRequestsErrorResponseResponse,
        '5XX': ServerErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ cluster_id: Schema.String, topic_name: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_authorized_operations: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/clusters/:cluster_id/topics/:topic_name',
    describeRoute({
      summary: 'Delete Topic',
      operationId: 'deleteKafkaTopic',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nDelete the topic with the given `topic_name`.',
      tags: ['Topic (v3)'],
      responses: {
        '204': { description: 'No Content' },
        '400': BadRequestErrorResponseResponse,
        '401': UnauthorizedErrorResponseResponse,
        '403': ForbiddenErrorResponseResponse,
        '404': NotFoundErrorResponseResponse,
        '429': TooManyRequestsErrorResponseResponse,
        '5XX': ServerErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ cluster_id: Schema.String, topic_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/clusters/:cluster_id/topics/:topic_name',
    describeRoute({
      summary: 'Update Partition Count',
      operationId: 'updatePartitionCountKafkaTopic',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nIncrease the number of partitions for a topic.  ',
      tags: ['Topic (v3)'],
      responses: {
        '200': GetTopicResponseResponse,
        '400': BadRequestErrorResponseUpdatePartitionCountTopicResponse,
        '401': UnauthorizedErrorResponseResponse,
        '403': ForbiddenErrorResponseResponse,
        '429': TooManyRequestsErrorResponseResponse,
        '5XX': ServerErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ cluster_id: Schema.String, topic_name: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdatePartitionCountRequestDataSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/topics/:topic_name/configs',
    describeRoute({
      summary: 'List Topic Configs',
      operationId: 'listKafkaTopicConfigs',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReturn the list of configuration parameters that belong to the specified topic.',
      tags: ['Configs (v3)'],
      responses: {
        '200': ListTopicConfigsResponseResponse,
        '400': BadRequestErrorResponseResponse,
        '401': UnauthorizedErrorResponseResponse,
        '403': ForbiddenErrorResponseResponse,
        '404': NotFoundErrorResponseResponse,
        '429': TooManyRequestsErrorResponseResponse,
        '5XX': ServerErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ cluster_id: Schema.String, topic_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/clusters/:cluster_id/topics/:topic_name/configs:alter',
    describeRoute({
      summary: 'Batch Alter Topic Configs',
      operationId: 'updateKafkaTopicConfigBatch',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nUpdate or delete a set of topic configuration parameters.\nAlso supports a dry-run mode that only validates whether the operation would succeed if the\n``validate_only`` request property is explicitly specified and set to true.',
      tags: ['Configs (v3)'],
      responses: {
        '204': { description: 'No Content' },
        '400': BadRequestErrorResponseResponse,
        '401': UnauthorizedErrorResponseResponse,
        '403': ForbiddenErrorResponseResponse,
        '404': NotFoundErrorResponseResponse,
        '429': TooManyRequestsErrorResponseResponse,
        '5XX': ServerErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ cluster_id: Schema.String, topic_name: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AlterConfigBatchRequestDataSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/topics/:topic_name/configs/:name',
    describeRoute({
      summary: 'Get Topic Config',
      operationId: 'getKafkaTopicConfig',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReturn the configuration parameter with the given `name`.',
      tags: ['Configs (v3)'],
      responses: {
        '200': GetTopicConfigResponseResponse,
        '400': BadRequestErrorResponseResponse,
        '401': UnauthorizedErrorResponseResponse,
        '403': ForbiddenErrorResponseResponse,
        '404': NotFoundErrorResponseResponse,
        '429': TooManyRequestsErrorResponseResponse,
        '5XX': ServerErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_id: Schema.String,
          topic_name: Schema.String,
          name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/clusters/:cluster_id/topics/:topic_name/configs/:name',
    describeRoute({
      summary: 'Update Topic Config',
      operationId: 'updateKafkaTopicConfig',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nUpdate the configuration parameter with given `name`.',
      tags: ['Configs (v3)'],
      responses: {
        '204': { description: 'No Content' },
        '400': BadRequestErrorResponseResponse,
        '401': UnauthorizedErrorResponseResponse,
        '403': ForbiddenErrorResponseResponse,
        '404': NotFoundErrorResponseResponse,
        '429': TooManyRequestsErrorResponseResponse,
        '5XX': ServerErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_id: Schema.String,
          topic_name: Schema.String,
          name: Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateConfigRequestDataSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/clusters/:cluster_id/topics/:topic_name/configs/:name',
    describeRoute({
      summary: 'Reset Topic Config',
      operationId: 'deleteKafkaTopicConfig',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReset the configuration parameter with given `name` to its default value.',
      tags: ['Configs (v3)'],
      responses: {
        '204': { description: 'No Content' },
        '400': BadRequestErrorResponseResponse,
        '401': UnauthorizedErrorResponseResponse,
        '403': ForbiddenErrorResponseResponse,
        '404': NotFoundErrorResponseResponse,
        '429': TooManyRequestsErrorResponseResponse,
        '5XX': ServerErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_id: Schema.String,
          topic_name: Schema.String,
          name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/topics/:topic_name/partitions/:partition_id/offset',
    describeRoute({
      summary: 'List Partition Offsets',
      operationId: 'listKafkaPartitionOffsets',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReturn the earliest and latest offsets of a partition with the given `partition_id`.',
      tags: ['Partition (v3)'],
      responses: {
        '200': ListPartitionOffsetsResponseResponse,
        '400': BadRequestErrorResponseResponse,
        '401': UnauthorizedErrorResponseResponse,
        '403': ForbiddenErrorResponseResponse,
        '404': NotFoundErrorResponseResponse,
        '429': TooManyRequestsErrorResponseResponse,
        '5XX': ServerErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_id: Schema.String,
          topic_name: Schema.String,
          partition_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ offset_type: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/topics/:topic_name/partitions',
    describeRoute({
      summary: 'List Partitions',
      operationId: 'listKafkaPartitions',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReturn the list of partitions that belong to the specified topic.',
      tags: ['Partition (v3)'],
      responses: {
        '200': ListPartitionsResponseResponse,
        '400': BadRequestErrorResponseResponse,
        '401': UnauthorizedErrorResponseResponse,
        '403': ForbiddenErrorResponseResponse,
        '404': NotFoundErrorResponseResponse,
        '429': TooManyRequestsErrorResponseResponse,
        '5XX': ServerErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ cluster_id: Schema.String, topic_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/topics/:topic_name/partitions/:partition_id',
    describeRoute({
      summary: 'Get Partition',
      operationId: 'getKafkaPartition',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReturn the partition with the given `partition_id`.',
      tags: ['Partition (v3)'],
      responses: {
        '200': GetPartitionResponseResponse,
        '400': BadRequestErrorResponseResponse,
        '401': UnauthorizedErrorResponseResponse,
        '403': ForbiddenErrorResponseResponse,
        '404': NotFoundErrorResponseResponse,
        '429': TooManyRequestsErrorResponseResponse,
        '5XX': ServerErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_id: Schema.String,
          topic_name: Schema.String,
          partition_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/topics/-/partitions/-/reassignment',
    describeRoute({
      summary: 'List All Replica Reassignments',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReturn the list of all ongoing replica reassignments in the given Kafka cluster.',
      tags: ['Partition (v3)'],
      responses: {
        '200': ListAllReassignmentsResponseResponse,
        '400': BadRequestErrorResponseResponse,
        '401': UnauthorizedErrorResponseResponse,
        '403': ForbiddenErrorResponseResponse,
        '404': NotFoundErrorResponseResponse,
        '429': TooManyRequestsErrorResponseResponse,
        '5XX': ServerErrorResponseResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ cluster_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/topics/:topic_name/partitions/-/reassignment',
    describeRoute({
      summary: 'List Replica Reassignments By Topic',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReturn the list of ongoing replica reassignments for the given topic.',
      tags: ['Partition (v3)'],
      responses: {
        '200': SearchReassignmentsByTopicResponseResponse,
        '400': BadRequestErrorResponseResponse,
        '401': UnauthorizedErrorResponseResponse,
        '403': ForbiddenErrorResponseResponse,
        '404': NotFoundErrorResponseResponse,
        '429': TooManyRequestsErrorResponseResponse,
        '5XX': ServerErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ cluster_id: Schema.String, topic_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/topics/:topic_name/partitions/:partition_id/reassignment',
    describeRoute({
      summary: 'Get Replica Reassignments',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReturn the list of ongoing replica reassignments for the given partition.',
      tags: ['Partition (v3)'],
      responses: {
        '200': GetReassignmentResponseResponse,
        '400': BadRequestErrorResponseResponse,
        '401': UnauthorizedErrorResponseResponse,
        '403': ForbiddenErrorResponseResponse,
        '404': NotFoundErrorResponseResponse,
        '429': TooManyRequestsErrorResponseResponse,
        '5XX': ServerErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_id: Schema.String,
          topic_name: Schema.String,
          partition_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/topics/:topic_name/partitions/:partition_id/replicas',
    describeRoute({
      summary: 'List Replicas',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReturn the list of replicas for the specified partition.',
      tags: ['Replica (v3)'],
      responses: {
        '200': ListReplicasResponseResponse,
        '400': BadRequestErrorResponseResponse,
        '401': UnauthorizedErrorResponseResponse,
        '403': ForbiddenErrorResponseResponse,
        '404': NotFoundErrorResponseResponse,
        '429': TooManyRequestsErrorResponseResponse,
        '5XX': ServerErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_id: Schema.String,
          topic_name: Schema.String,
          partition_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/topics/:topic_name/partitions/:partition_id/replicas/:broker_id',
    describeRoute({
      summary: 'Get Replica',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReturn the replica for the specified partition assigned to the specified broker.',
      tags: ['Replica (v3)'],
      responses: {
        '200': GetReplicaResponseResponse,
        '400': BadRequestErrorResponseResponse,
        '401': UnauthorizedErrorResponseResponse,
        '403': ForbiddenErrorResponseResponse,
        '404': NotFoundErrorResponseResponse,
        '429': TooManyRequestsErrorResponseResponse,
        '5XX': ServerErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_id: Schema.String,
          topic_name: Schema.String,
          partition_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          broker_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:cluster_id/topics/-/configs',
    describeRoute({
      summary: 'List All Topic Configs',
      operationId: 'listKafkaAllTopicConfigs',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReturn the list of configuration parameters for all topics hosted by the specified\ncluster.',
      tags: ['Configs (v3)'],
      responses: {
        '200': ListTopicConfigsResponseResponse,
        '400': BadRequestErrorResponseResponse,
        '401': UnauthorizedErrorResponseResponse,
        '403': ForbiddenErrorResponseResponse,
        '429': TooManyRequestsErrorResponseResponse,
        '5XX': ServerErrorResponseResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ cluster_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/clusters/:cluster_id/topics/:topic_name/records',
    describeRoute({
      summary: 'Produce Records',
      operationId: 'produceRecord',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nProduce records to the given topic, returning delivery reports for each\n            record produced. This API can be used in streaming mode by setting "Transfer-Encoding:\n            chunked" header. For as long as the connection is kept open, the server will\n            keep accepting records. Records are streamed to and from the server as Concatenated \n            JSON. For each record sent to the server, the server will\n            asynchronously send back a delivery report, in the same order, each with its own\n            error_code. An error_code of 200 indicates success. The HTTP status code will be HTTP \n            200 OK as long as the connection is successfully established. To identify records\n            that have encountered an error, check the error_code of each delivery report.\n\nNote that the cluster_id is validated only when running in Confluent\nCloud.',
      tags: ['Records (v3)'],
      responses: {
        '200': ProduceResponseResponse,
        '400': BadRequestErrorResponseProduceRecordsResponse,
        '401': UnauthorizedErrorResponseResponse,
        '403': ForbiddenErrorResponseResponse,
        '404': NotFoundErrorResponseResponse,
        '413': RequestEntityTooLargeErrorResponseResponse,
        '415': UnsupportedMediaTypeErrorResponseResponse,
        '422': UnprocessableEntityProduceRecordResponse,
        '429': TooManyRequestsErrorResponseResponse,
        '5XX': ServerErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ cluster_id: Schema.String, topic_name: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ProduceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/clusters/:cluster_id/topics/:topic_name/records:batch',
    describeRoute({
      summary: 'Produce Records Batch',
      operationId: 'produceRecordsBatch',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nProduce a batch of records to the given topic, returning delivery reports for each record produced.\nTo identify records that have encountered an error, check the error_code of each delivery report.',
      tags: ['Records (v3)'],
      responses: {
        '207': ProduceBatchResponseResponse,
        '400': BadRequestErrorResponseProduceRecordsResponse,
        '401': UnauthorizedErrorResponseResponse,
        '403': ForbiddenErrorResponseResponse,
        '404': NotFoundErrorResponseResponse,
        '415': UnsupportedMediaTypeErrorResponseResponse,
        '429': TooManyRequestsErrorResponseResponse,
        '5XX': ServerErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ cluster_id: Schema.String, topic_name: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ProduceBatchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )

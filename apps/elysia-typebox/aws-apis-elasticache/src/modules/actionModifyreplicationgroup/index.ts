import { Elysia, t } from 'elysia'
import {
  BooleanOptionalSchema,
  CloudWatchLogsDestinationDetailsSchema,
  DestinationDetailsSchema,
  DestinationTypeSchema,
  KinesisFirehoseDestinationDetailsSchema,
  LogDeliveryConfigurationRequestSchema,
  LogFormatSchema,
  LogTypeSchema,
  StringSchema,
} from '../../components/schemas'
import { ActionModifyreplicationgroupModel } from './model'

export const actionModifyreplicationgroup = new Elysia()
  .model({
    BooleanOptional: BooleanOptionalSchema,
    CloudWatchLogsDestinationDetails: CloudWatchLogsDestinationDetailsSchema,
    DestinationDetails: DestinationDetailsSchema,
    DestinationType: DestinationTypeSchema,
    KinesisFirehoseDestinationDetails: KinesisFirehoseDestinationDetailsSchema,
    LogDeliveryConfigurationRequest: LogDeliveryConfigurationRequestSchema,
    LogFormat: LogFormatSchema,
    LogType: LogTypeSchema,
    String: StringSchema,
  })
  .get('/#Action=ModifyReplicationGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyreplicationgroupModel.GET_ModifyReplicationGroupQuery,
    headers: ActionModifyreplicationgroupModel.GET_ModifyReplicationGroupHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
      486: t.Void(),
      487: t.Void(),
      488: t.Void(),
      489: t.Void(),
      490: t.Void(),
      491: t.Void(),
      492: t.Void(),
      493: t.Void(),
      494: t.Void(),
      495: t.Void(),
    },
    detail: {
      tags: [],
      description:
        '<p>Modifies the settings for a replication group.</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/scaling-redis-cluster-mode-enabled.html">Scaling for Amazon ElastiCache for Redis (cluster mode enabled)</a> in the ElastiCache User Guide</p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/APIReference/API_ModifyReplicationGroupShardConfiguration.html">ModifyReplicationGroupShardConfiguration</a> in the ElastiCache API Reference</p> </li> </ul> <note> <p>This operation is valid for Redis only.</p> </note>',
      operationId: 'GET_ModifyReplicationGroup',
    },
  })
  .post('/#Action=ModifyReplicationGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyreplicationgroupModel.POST_ModifyReplicationGroupQuery,
    headers: ActionModifyreplicationgroupModel.POST_ModifyReplicationGroupHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
      486: t.Void(),
      487: t.Void(),
      488: t.Void(),
      489: t.Void(),
      490: t.Void(),
      491: t.Void(),
      492: t.Void(),
      493: t.Void(),
      494: t.Void(),
      495: t.Void(),
    },
    detail: {
      tags: [],
      description:
        '<p>Modifies the settings for a replication group.</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/scaling-redis-cluster-mode-enabled.html">Scaling for Amazon ElastiCache for Redis (cluster mode enabled)</a> in the ElastiCache User Guide</p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/APIReference/API_ModifyReplicationGroupShardConfiguration.html">ModifyReplicationGroupShardConfiguration</a> in the ElastiCache API Reference</p> </li> </ul> <note> <p>This operation is valid for Redis only.</p> </note>',
      operationId: 'POST_ModifyReplicationGroup',
    },
  })

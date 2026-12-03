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
  TagSchema,
} from '../../components/schemas'
import { ActionCreatecacheclusterModel } from './model'

export const actionCreatecachecluster = new Elysia()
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
    Tag: TagSchema,
  })
  .get('/#Action=CreateCacheCluster', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatecacheclusterModel.GET_CreateCacheClusterQuery,
    headers: ActionCreatecacheclusterModel.GET_CreateCacheClusterHeaders,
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
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a cluster. All nodes in the cluster run the same protocol-compliant cache engine software, either Memcached or Redis.</p> <p>This operation is not supported for Redis (cluster mode enabled) clusters.</p>',
      operationId: 'GET_CreateCacheCluster',
    },
  })
  .post('/#Action=CreateCacheCluster', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatecacheclusterModel.POST_CreateCacheClusterQuery,
    headers: ActionCreatecacheclusterModel.POST_CreateCacheClusterHeaders,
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
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a cluster. All nodes in the cluster run the same protocol-compliant cache engine software, either Memcached or Redis.</p> <p>This operation is not supported for Redis (cluster mode enabled) clusters.</p>',
      operationId: 'POST_CreateCacheCluster',
    },
  })

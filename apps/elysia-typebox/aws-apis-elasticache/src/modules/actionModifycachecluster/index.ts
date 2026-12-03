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
import { ActionModifycacheclusterModel } from './model'

export const actionModifycachecluster = new Elysia()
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
  .get('/#Action=ModifyCacheCluster', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifycacheclusterModel.GET_ModifyCacheClusterQuery,
    headers: ActionModifycacheclusterModel.GET_ModifyCacheClusterHeaders,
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
    },
    detail: {
      tags: [],
      description:
        'Modifies the settings for a cluster. You can use this operation to change one or more cluster configuration parameters by specifying the parameters and the new values.',
      operationId: 'GET_ModifyCacheCluster',
    },
  })
  .post('/#Action=ModifyCacheCluster', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifycacheclusterModel.POST_ModifyCacheClusterQuery,
    headers: ActionModifycacheclusterModel.POST_ModifyCacheClusterHeaders,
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
    },
    detail: {
      tags: [],
      description:
        'Modifies the settings for a cluster. You can use this operation to change one or more cluster configuration parameters by specifying the parameters and the new values.',
      operationId: 'POST_ModifyCacheCluster',
    },
  })

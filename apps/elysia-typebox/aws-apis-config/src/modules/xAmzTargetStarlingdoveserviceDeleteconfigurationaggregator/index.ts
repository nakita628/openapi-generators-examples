import { Elysia, t } from 'elysia'
import {
  ConfigurationAggregatorNameSchema,
  DeleteConfigurationAggregatorRequestSchema,
  NoSuchConfigurationAggregatorExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetStarlingdoveserviceDeleteconfigurationaggregatorModel } from './model'

export const xAmzTargetStarlingdoveserviceDeleteconfigurationaggregator = new Elysia()
  .model({
    ConfigurationAggregatorName: ConfigurationAggregatorNameSchema,
    DeleteConfigurationAggregatorRequest: DeleteConfigurationAggregatorRequestSchema,
    NoSuchConfigurationAggregatorException: NoSuchConfigurationAggregatorExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=StarlingDoveService.DeleteConfigurationAggregator',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetStarlingdoveserviceDeleteconfigurationaggregatorModel.DeleteConfigurationAggregatorHeaders,
      body: 'DeleteConfigurationAggregatorRequest',
      response: { 200: t.Void(), 480: 'NoSuchConfigurationAggregatorException' },
      detail: {
        tags: [],
        description:
          'Deletes the specified configuration aggregator and the aggregated data associated with the aggregator.',
        operationId: 'DeleteConfigurationAggregator',
      },
    },
  )

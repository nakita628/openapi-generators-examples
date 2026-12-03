import { Elysia, t } from 'elysia'
import {
  InternalExceptionSchema,
  InvalidRequestExceptionSchema,
  ServiceUnavailableExceptionSchema,
} from '../../components/schemas'
import { V2logginglevelTargettypeTargetnameModel } from './model'

export const v2logginglevelTargettypeTargetname = new Elysia()
  .model({
    InternalException: InternalExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
  })
  .delete('/v2LoggingLevel#targetType&targetName', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V2logginglevelTargettypeTargetnameModel.DeleteV2LoggingLevelQuery,
    headers: V2logginglevelTargettypeTargetnameModel.DeleteV2LoggingLevelHeaders,
    response: {
      200: t.Void(),
      480: 'InternalException',
      481: 'InvalidRequestException',
      482: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes a logging level.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeleteV2LoggingLevel</a> action.</p>',
      operationId: 'DeleteV2LoggingLevel',
    },
  })

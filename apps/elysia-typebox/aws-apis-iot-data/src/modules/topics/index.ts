import { Elysia, t } from 'elysia'
import {
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  MethodNotAllowedExceptionSchema,
  ThrottlingExceptionSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { TopicsModel } from './model'

export const topics = new Elysia()
  .model({
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    MethodNotAllowedException: MethodNotAllowedExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .post('/topics/:topic', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: TopicsModel.PublishParams,
    query: TopicsModel.PublishQuery,
    headers: TopicsModel.PublishHeaders,
    body: TopicsModel.PublishBody,
    response: {
      200: t.Void(),
      480: 'InternalFailureException',
      481: 'InvalidRequestException',
      482: 'UnauthorizedException',
      483: 'MethodNotAllowedException',
      484: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        '<p>Publishes an MQTT message.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">Publish</a> action.</p> <p>For more information about MQTT messages, see <a href="http://docs.aws.amazon.com/iot/latest/developerguide/mqtt.html">MQTT Protocol</a> in the IoT Developer Guide.</p> <p>For more information about messaging costs, see <a href="http://aws.amazon.com/iot-core/pricing/#Messaging">Amazon Web Services IoT Core pricing - Messaging</a>.</p>',
      operationId: 'Publish',
    },
  })

import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ContainerServiceLogEventSchema,
  ContainerServiceLogEventListSchema,
  ContainerServiceNameSchema,
  GetContainerLogRequestSchema,
  GetContainerLogResultSchema,
  InvalidInputExceptionSchema,
  IsoDateSchema,
  NotFoundExceptionSchema,
  ServiceExceptionSchema,
  UnauthenticatedExceptionSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetLightsail20161128GetcontainerlogModel } from './model'

export const xAmzTargetLightsail20161128Getcontainerlog = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ContainerServiceLogEvent: ContainerServiceLogEventSchema,
    ContainerServiceLogEventList: ContainerServiceLogEventListSchema,
    ContainerServiceName: ContainerServiceNameSchema,
    GetContainerLogRequest: GetContainerLogRequestSchema,
    GetContainerLogResult: GetContainerLogResultSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    IsoDate: IsoDateSchema,
    NotFoundException: NotFoundExceptionSchema,
    ServiceException: ServiceExceptionSchema,
    UnauthenticatedException: UnauthenticatedExceptionSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=Lightsail_20161128.GetContainerLog', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetLightsail20161128GetcontainerlogModel.GetContainerLogHeaders,
    body: 'GetContainerLogRequest',
    response: {
      200: 'GetContainerLogResult',
      480: 'ServiceException',
      481: 'InvalidInputException',
      482: 'NotFoundException',
      483: 'AccessDeniedException',
      484: 'UnauthenticatedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Returns the log events of a container of your Amazon Lightsail container service.</p> <p>If your container service has more than one node (i.e., a scale greater than 1), then the log events that are returned for the specified container are merged from all nodes on your container service.</p> <note> <p>Container logs are retained for a certain amount of time. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/lightsail.html">Amazon Lightsail endpoints and quotas</a> in the <i>Amazon Web Services General Reference</i>.</p> </note>',
      operationId: 'GetContainerLog',
    },
  })

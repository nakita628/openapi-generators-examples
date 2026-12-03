import { Elysia } from 'elysia'
import {
  CustomerIdSchema,
  CustomerIdListSchema,
  NotifyWorkersFailureCodeSchema,
  NotifyWorkersFailureStatusSchema,
  NotifyWorkersFailureStatusListSchema,
  NotifyWorkersRequestSchema,
  NotifyWorkersResponseSchema,
  RequestErrorSchema,
  ServiceFaultSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetMturkrequesterservicev20170117NotifyworkersModel } from './model'

export const xAmzTargetMturkrequesterservicev20170117Notifyworkers = new Elysia()
  .model({
    CustomerId: CustomerIdSchema,
    CustomerIdList: CustomerIdListSchema,
    NotifyWorkersFailureCode: NotifyWorkersFailureCodeSchema,
    NotifyWorkersFailureStatus: NotifyWorkersFailureStatusSchema,
    NotifyWorkersFailureStatusList: NotifyWorkersFailureStatusListSchema,
    NotifyWorkersRequest: NotifyWorkersRequestSchema,
    NotifyWorkersResponse: NotifyWorkersResponseSchema,
    RequestError: RequestErrorSchema,
    ServiceFault: ServiceFaultSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=MTurkRequesterServiceV20170117.NotifyWorkers', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetMturkrequesterservicev20170117NotifyworkersModel.NotifyWorkersHeaders,
    body: 'NotifyWorkersRequest',
    response: { 200: 'NotifyWorkersResponse', 480: 'ServiceFault', 481: 'RequestError' },
    detail: {
      tags: [],
      description:
        ' The <code>NotifyWorkers</code> operation sends an email to one or more Workers that you specify with the Worker ID. You can specify up to 100 Worker IDs to send the same message with a single call to the NotifyWorkers operation. The NotifyWorkers operation will send a notification email to a Worker only if you have previously approved or rejected work from the Worker. ',
      operationId: 'NotifyWorkers',
    },
  })

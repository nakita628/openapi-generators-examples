import { Elysia } from 'elysia'
import {
  EntityIdSchema,
  RequestErrorSchema,
  ServiceFaultSchema,
  TimestampSchema,
  UpdateExpirationForHITRequestSchema,
  UpdateExpirationForHITResponseSchema,
} from '../../components/schemas'
import { XAmzTargetMturkrequesterservicev20170117UpdateexpirationforhitModel } from './model'

export const xAmzTargetMturkrequesterservicev20170117Updateexpirationforhit = new Elysia()
  .model({
    EntityId: EntityIdSchema,
    RequestError: RequestErrorSchema,
    ServiceFault: ServiceFaultSchema,
    Timestamp: TimestampSchema,
    UpdateExpirationForHITRequest: UpdateExpirationForHITRequestSchema,
    UpdateExpirationForHITResponse: UpdateExpirationForHITResponseSchema,
  })
  .post(
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateExpirationForHIT',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetMturkrequesterservicev20170117UpdateexpirationforhitModel.UpdateExpirationForHITHeaders,
      body: 'UpdateExpirationForHITRequest',
      response: { 200: 'UpdateExpirationForHITResponse', 480: 'ServiceFault', 481: 'RequestError' },
      detail: {
        tags: [],
        description:
          ' The <code>UpdateExpirationForHIT</code> operation allows you update the expiration time of a HIT. If you update it to a time in the past, the HIT will be immediately expired. ',
        operationId: 'UpdateExpirationForHIT',
      },
    },
  )

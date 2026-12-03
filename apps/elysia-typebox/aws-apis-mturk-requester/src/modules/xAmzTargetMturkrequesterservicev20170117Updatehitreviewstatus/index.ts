import { Elysia } from 'elysia'
import {
  BooleanSchema,
  EntityIdSchema,
  RequestErrorSchema,
  ServiceFaultSchema,
  UpdateHITReviewStatusRequestSchema,
  UpdateHITReviewStatusResponseSchema,
} from '../../components/schemas'
import { XAmzTargetMturkrequesterservicev20170117UpdatehitreviewstatusModel } from './model'

export const xAmzTargetMturkrequesterservicev20170117Updatehitreviewstatus = new Elysia()
  .model({
    Boolean: BooleanSchema,
    EntityId: EntityIdSchema,
    RequestError: RequestErrorSchema,
    ServiceFault: ServiceFaultSchema,
    UpdateHITReviewStatusRequest: UpdateHITReviewStatusRequestSchema,
    UpdateHITReviewStatusResponse: UpdateHITReviewStatusResponseSchema,
  })
  .post(
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateHITReviewStatus',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetMturkrequesterservicev20170117UpdatehitreviewstatusModel.UpdateHITReviewStatusHeaders,
      body: 'UpdateHITReviewStatusRequest',
      response: { 200: 'UpdateHITReviewStatusResponse', 480: 'ServiceFault', 481: 'RequestError' },
      detail: {
        tags: [],
        description:
          ' The <code>UpdateHITReviewStatus</code> operation updates the status of a HIT. If the status is Reviewable, this operation can update the status to Reviewing, or it can revert a Reviewing HIT back to the Reviewable status. ',
        operationId: 'UpdateHITReviewStatus',
      },
    },
  )

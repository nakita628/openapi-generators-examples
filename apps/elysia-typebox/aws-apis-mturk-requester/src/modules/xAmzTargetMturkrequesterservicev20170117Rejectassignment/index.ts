import { Elysia } from 'elysia'
import {
  EntityIdSchema,
  RejectAssignmentRequestSchema,
  RejectAssignmentResponseSchema,
  RequestErrorSchema,
  ServiceFaultSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetMturkrequesterservicev20170117RejectassignmentModel } from './model'

export const xAmzTargetMturkrequesterservicev20170117Rejectassignment = new Elysia()
  .model({
    EntityId: EntityIdSchema,
    RejectAssignmentRequest: RejectAssignmentRequestSchema,
    RejectAssignmentResponse: RejectAssignmentResponseSchema,
    RequestError: RequestErrorSchema,
    ServiceFault: ServiceFaultSchema,
    String: StringSchema,
  })
  .post(
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.RejectAssignment',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetMturkrequesterservicev20170117RejectassignmentModel.RejectAssignmentHeaders,
      body: 'RejectAssignmentRequest',
      response: { 200: 'RejectAssignmentResponse', 480: 'ServiceFault', 481: 'RequestError' },
      detail: {
        tags: [],
        description:
          '<p> The <code>RejectAssignment</code> operation rejects the results of a completed assignment. </p> <p> You can include an optional feedback message with the rejection, which the Worker can see in the Status section of the web site. When you include a feedback message with the rejection, it helps the Worker understand why the assignment was rejected, and can improve the quality of the results the Worker submits in the future. </p> <p> Only the Requester who created the HIT can reject an assignment for the HIT. </p>',
        operationId: 'RejectAssignment',
      },
    },
  )

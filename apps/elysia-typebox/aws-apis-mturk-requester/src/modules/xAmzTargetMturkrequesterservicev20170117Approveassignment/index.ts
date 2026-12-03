import { Elysia } from 'elysia'
import {
  ApproveAssignmentRequestSchema,
  ApproveAssignmentResponseSchema,
  BooleanSchema,
  EntityIdSchema,
  RequestErrorSchema,
  ServiceFaultSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetMturkrequesterservicev20170117ApproveassignmentModel } from './model'

export const xAmzTargetMturkrequesterservicev20170117Approveassignment = new Elysia()
  .model({
    ApproveAssignmentRequest: ApproveAssignmentRequestSchema,
    ApproveAssignmentResponse: ApproveAssignmentResponseSchema,
    Boolean: BooleanSchema,
    EntityId: EntityIdSchema,
    RequestError: RequestErrorSchema,
    ServiceFault: ServiceFaultSchema,
    String: StringSchema,
  })
  .post(
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.ApproveAssignment',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetMturkrequesterservicev20170117ApproveassignmentModel.ApproveAssignmentHeaders,
      body: 'ApproveAssignmentRequest',
      response: { 200: 'ApproveAssignmentResponse', 480: 'ServiceFault', 481: 'RequestError' },
      detail: {
        tags: [],
        description:
          "<p> The <code>ApproveAssignment</code> operation approves the results of a completed assignment. </p> <p> Approving an assignment initiates two payments from the Requester's Amazon.com account </p> <ul> <li> <p> The Worker who submitted the results is paid the reward specified in the HIT. </p> </li> <li> <p> Amazon Mechanical Turk fees are debited. </p> </li> </ul> <p> If the Requester's account does not have adequate funds for these payments, the call to ApproveAssignment returns an exception, and the approval is not processed. You can include an optional feedback message with the approval, which the Worker can see in the Status section of the web site. </p> <p> You can also call this operation for assignments that were previous rejected and approve them by explicitly overriding the previous rejection. This only works on rejected assignments that were submitted within the previous 30 days and only if the assignment's related HIT has not been deleted. </p>",
        operationId: 'ApproveAssignment',
      },
    },
  )

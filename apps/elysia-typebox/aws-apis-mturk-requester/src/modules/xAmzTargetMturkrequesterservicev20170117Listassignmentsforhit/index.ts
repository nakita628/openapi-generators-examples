import { Elysia } from 'elysia'
import {
  AssignmentSchema,
  AssignmentListSchema,
  AssignmentStatusSchema,
  AssignmentStatusListSchema,
  CustomerIdSchema,
  EntityIdSchema,
  IntegerSchema,
  ListAssignmentsForHITRequestSchema,
  ListAssignmentsForHITResponseSchema,
  PaginationTokenSchema,
  RequestErrorSchema,
  ResultSizeSchema,
  ServiceFaultSchema,
  StringSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetMturkrequesterservicev20170117ListassignmentsforhitModel } from './model'

export const xAmzTargetMturkrequesterservicev20170117Listassignmentsforhit = new Elysia()
  .model({
    Assignment: AssignmentSchema,
    AssignmentList: AssignmentListSchema,
    AssignmentStatus: AssignmentStatusSchema,
    AssignmentStatusList: AssignmentStatusListSchema,
    CustomerId: CustomerIdSchema,
    EntityId: EntityIdSchema,
    Integer: IntegerSchema,
    ListAssignmentsForHITRequest: ListAssignmentsForHITRequestSchema,
    ListAssignmentsForHITResponse: ListAssignmentsForHITResponseSchema,
    PaginationToken: PaginationTokenSchema,
    RequestError: RequestErrorSchema,
    ResultSize: ResultSizeSchema,
    ServiceFault: ServiceFaultSchema,
    String: StringSchema,
    Timestamp: TimestampSchema,
  })
  .post(
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.ListAssignmentsForHIT',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetMturkrequesterservicev20170117ListassignmentsforhitModel.ListAssignmentsForHITQuery,
      headers:
        XAmzTargetMturkrequesterservicev20170117ListassignmentsforhitModel.ListAssignmentsForHITHeaders,
      body: 'ListAssignmentsForHITRequest',
      response: { 200: 'ListAssignmentsForHITResponse', 480: 'ServiceFault', 481: 'RequestError' },
      detail: {
        tags: [],
        description:
          '<p> The <code>ListAssignmentsForHIT</code> operation retrieves completed assignments for a HIT. You can use this operation to retrieve the results for a HIT. </p> <p> You can get assignments for a HIT at any time, even if the HIT is not yet Reviewable. If a HIT requested multiple assignments, and has received some results but has not yet become Reviewable, you can still retrieve the partial results with this operation. </p> <p> Use the AssignmentStatus parameter to control which set of assignments for a HIT are returned. The ListAssignmentsForHIT operation can return submitted assignments awaiting approval, or it can return assignments that have already been approved or rejected. You can set AssignmentStatus=Approved,Rejected to get assignments that have already been approved and rejected together in one result set. </p> <p> Only the Requester who created the HIT can retrieve the assignments for that HIT. </p> <p> Results are sorted and divided into numbered pages and the operation returns a single page of results. You can use the parameters of the operation to control sorting and pagination. </p>',
        operationId: 'ListAssignmentsForHIT',
      },
    },
  )

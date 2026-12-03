import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ActionTypeSchema,
  ConcurrentModificationExceptionSchema,
  HandshakeSchema,
  HandshakeArnSchema,
  HandshakeFilterSchema,
  HandshakeIdSchema,
  HandshakePartiesSchema,
  HandshakePartySchema,
  HandshakePartyIdSchema,
  HandshakePartyTypeSchema,
  HandshakeResourceSchema,
  HandshakeResourceTypeSchema,
  HandshakeResourceValueSchema,
  HandshakeResourcesSchema,
  HandshakeStateSchema,
  HandshakesSchema,
  InvalidInputExceptionSchema,
  ListHandshakesForAccountRequestSchema,
  ListHandshakesForAccountResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
  ServiceExceptionSchema,
  TimestampSchema,
  TooManyRequestsExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsorganizationsv20161128ListhandshakesforaccountModel } from './model'

export const xAmzTargetAwsorganizationsv20161128Listhandshakesforaccount = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ActionType: ActionTypeSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    Handshake: HandshakeSchema,
    HandshakeArn: HandshakeArnSchema,
    HandshakeFilter: HandshakeFilterSchema,
    HandshakeId: HandshakeIdSchema,
    HandshakeParties: HandshakePartiesSchema,
    HandshakeParty: HandshakePartySchema,
    HandshakePartyId: HandshakePartyIdSchema,
    HandshakePartyType: HandshakePartyTypeSchema,
    HandshakeResource: HandshakeResourceSchema,
    HandshakeResourceType: HandshakeResourceTypeSchema,
    HandshakeResourceValue: HandshakeResourceValueSchema,
    HandshakeResources: HandshakeResourcesSchema,
    HandshakeState: HandshakeStateSchema,
    Handshakes: HandshakesSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ListHandshakesForAccountRequest: ListHandshakesForAccountRequestSchema,
    ListHandshakesForAccountResponse: ListHandshakesForAccountResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    ServiceException: ServiceExceptionSchema,
    Timestamp: TimestampSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSOrganizationsV20161128.ListHandshakesForAccount',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAwsorganizationsv20161128ListhandshakesforaccountModel.ListHandshakesForAccountQuery,
      headers:
        XAmzTargetAwsorganizationsv20161128ListhandshakesforaccountModel.ListHandshakesForAccountHeaders,
      body: 'ListHandshakesForAccountRequest',
      response: {
        200: 'ListHandshakesForAccountResponse',
        480: 'AccessDeniedException',
        481: 'ConcurrentModificationException',
        482: 'InvalidInputException',
        483: 'ServiceException',
        484: 'TooManyRequestsException',
      },
      detail: {
        tags: [],
        description:
          "<p>Lists the current handshakes that are associated with the account of the requesting user.</p> <p>Handshakes that are <code>ACCEPTED</code>, <code>DECLINED</code>, <code>CANCELED</code>, or <code>EXPIRED</code> appear in the results of this API for only 30 days after changing to that state. After that, they're deleted and no longer accessible.</p> <note> <p>Always check the <code>NextToken</code> response parameter for a <code>null</code> value when calling a <code>List*</code> operation. These operations can occasionally return an empty set of results even when there are more results available. The <code>NextToken</code> response parameter value is <code>null</code> <i>only</i> when there are no more results to display.</p> </note> <p>This operation can be called from any account in the organization.</p>",
        operationId: 'ListHandshakesForAccount',
      },
    },
  )

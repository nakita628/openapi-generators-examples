import { Elysia, t } from 'elysia'
import {
  ARNSchema,
  AccessDeniedExceptionSchema,
  AvailableNumberSummarySchema,
  AvailableNumbersListSchema,
  ClaimPhoneNumberResponseSchema,
  ClaimedPhoneNumberSummarySchema,
  DescribePhoneNumberResponseSchema,
  IdempotencyExceptionSchema,
  InternalServiceExceptionSchema,
  InvalidParameterExceptionSchema,
  LargeNextTokenSchema,
  ListPhoneNumbersSummarySchema,
  ListPhoneNumbersSummaryListSchema,
  ListPhoneNumbersV2ResponseSchema,
  PhoneNumberSchema,
  PhoneNumberCountryCodeSchema,
  PhoneNumberDescriptionSchema,
  PhoneNumberIdSchema,
  PhoneNumberStatusSchema,
  PhoneNumberTypeSchema,
  PhoneNumberWorkflowMessageSchema,
  PhoneNumberWorkflowStatusSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  SearchAvailablePhoneNumbersResponseSchema,
  TagMapSchema,
  TagValueSchema,
  ThrottlingExceptionSchema,
  UpdatePhoneNumberResponseSchema,
} from '../../components/schemas'
import { PhoneNumberModel } from './model'

export const phoneNumber = new Elysia()
  .model({
    ARN: ARNSchema,
    AccessDeniedException: AccessDeniedExceptionSchema,
    AvailableNumberSummary: AvailableNumberSummarySchema,
    AvailableNumbersList: AvailableNumbersListSchema,
    ClaimPhoneNumberResponse: ClaimPhoneNumberResponseSchema,
    ClaimedPhoneNumberSummary: ClaimedPhoneNumberSummarySchema,
    DescribePhoneNumberResponse: DescribePhoneNumberResponseSchema,
    IdempotencyException: IdempotencyExceptionSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LargeNextToken: LargeNextTokenSchema,
    ListPhoneNumbersSummary: ListPhoneNumbersSummarySchema,
    ListPhoneNumbersSummaryList: ListPhoneNumbersSummaryListSchema,
    ListPhoneNumbersV2Response: ListPhoneNumbersV2ResponseSchema,
    PhoneNumber: PhoneNumberSchema,
    PhoneNumberCountryCode: PhoneNumberCountryCodeSchema,
    PhoneNumberDescription: PhoneNumberDescriptionSchema,
    PhoneNumberId: PhoneNumberIdSchema,
    PhoneNumberStatus: PhoneNumberStatusSchema,
    PhoneNumberType: PhoneNumberTypeSchema,
    PhoneNumberWorkflowMessage: PhoneNumberWorkflowMessageSchema,
    PhoneNumberWorkflowStatus: PhoneNumberWorkflowStatusSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SearchAvailablePhoneNumbersResponse: SearchAvailablePhoneNumbersResponseSchema,
    TagMap: TagMapSchema,
    TagValue: TagValueSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UpdatePhoneNumberResponse: UpdatePhoneNumberResponseSchema,
  })
  .put('/phone-number/:PhoneNumberId/contact-flow', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: PhoneNumberModel.AssociatePhoneNumberContactFlowParams,
    headers: PhoneNumberModel.AssociatePhoneNumberContactFlowHeaders,
    body: PhoneNumberModel.AssociatePhoneNumberContactFlowBody,
    response: {
      200: t.Void(),
      480: 'InvalidParameterException',
      481: 'ResourceNotFoundException',
      482: 'ThrottlingException',
      483: 'InternalServiceException',
      484: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Associates a flow with a phone number claimed to your Amazon Connect instance.</p> <important> <p>If the number is claimed to a traffic distribution group, and you are calling this API using an instance in the Amazon Web Services Region where the traffic distribution group was created, you can use either a full phone number ARN or UUID value for the <code>PhoneNumberId</code> URI request parameter. However, if the number is claimed to a traffic distribution group and you are calling this API using an instance in the alternate Amazon Web Services Region associated with the traffic distribution group, you must provide a full phone number ARN. If a UUID is provided in this scenario, you will receive a <code>ResourceNotFoundException</code>.</p> </important>',
      operationId: 'AssociatePhoneNumberContactFlow',
    },
  })
  .post('/phone-number/claim', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: PhoneNumberModel.ClaimPhoneNumberHeaders,
    body: PhoneNumberModel.ClaimPhoneNumberBody,
    response: {
      200: 'ClaimPhoneNumberResponse',
      480: 'InvalidParameterException',
      481: 'ResourceNotFoundException',
      482: 'ThrottlingException',
      483: 'InternalServiceException',
      484: 'IdempotencyException',
      485: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Claims an available phone number to your Amazon Connect instance or traffic distribution group. You can call this API only in the same Amazon Web Services Region where the Amazon Connect instance or traffic distribution group was created.</p> <p>For more information about how to use this operation, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/claim-phone-number.html">Claim a phone number in your country</a> and <a href="https://docs.aws.amazon.com/connect/latest/adminguide/claim-phone-numbers-traffic-distribution-groups.html">Claim phone numbers to traffic distribution groups</a> in the <i>Amazon Connect Administrator Guide</i>. </p> <important> <p>You can call the <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_SearchAvailablePhoneNumbers.html">SearchAvailablePhoneNumbers</a> API for available phone numbers that you can claim. Call the <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_DescribePhoneNumber.html">DescribePhoneNumber</a> API to verify the status of a previous <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_ClaimPhoneNumber.html">ClaimPhoneNumber</a> operation.</p> </important>',
      operationId: 'ClaimPhoneNumber',
    },
  })
  .get('/phone-number/:PhoneNumberId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: PhoneNumberModel.DescribePhoneNumberParams,
    headers: PhoneNumberModel.DescribePhoneNumberHeaders,
    response: {
      200: 'DescribePhoneNumberResponse',
      480: 'InvalidParameterException',
      481: 'ResourceNotFoundException',
      482: 'ThrottlingException',
      483: 'InternalServiceException',
      484: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Gets details and status of a phone number that’s claimed to your Amazon Connect instance or traffic distribution group.</p> <important> <p>If the number is claimed to a traffic distribution group, and you are calling in the Amazon Web Services Region where the traffic distribution group was created, you can use either a phone number ARN or UUID value for the <code>PhoneNumberId</code> URI request parameter. However, if the number is claimed to a traffic distribution group and you are calling this API in the alternate Amazon Web Services Region associated with the traffic distribution group, you must provide a full phone number ARN. If a UUID is provided in this scenario, you will receive a <code>ResourceNotFoundException</code>.</p> </important>',
      operationId: 'DescribePhoneNumber',
    },
  })
  .put('/phone-number/:PhoneNumberId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: PhoneNumberModel.UpdatePhoneNumberParams,
    headers: PhoneNumberModel.UpdatePhoneNumberHeaders,
    body: PhoneNumberModel.UpdatePhoneNumberBody,
    response: {
      200: 'UpdatePhoneNumberResponse',
      480: 'InvalidParameterException',
      481: 'ResourceNotFoundException',
      482: 'ThrottlingException',
      483: 'InternalServiceException',
      484: 'ResourceInUseException',
      485: 'IdempotencyException',
      486: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Updates your claimed phone number from its current Amazon Connect instance or traffic distribution group to another Amazon Connect instance or traffic distribution group in the same Amazon Web Services Region.</p> <important> <p>You can call <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_DescribePhoneNumber.html">DescribePhoneNumber</a> API to verify the status of a previous <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_UpdatePhoneNumber.html">UpdatePhoneNumber</a> operation.</p> </important>',
      operationId: 'UpdatePhoneNumber',
    },
  })
  .delete('/phone-number/:PhoneNumberId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: PhoneNumberModel.ReleasePhoneNumberParams,
    query: PhoneNumberModel.ReleasePhoneNumberQuery,
    headers: PhoneNumberModel.ReleasePhoneNumberHeaders,
    response: {
      200: t.Void(),
      480: 'InvalidParameterException',
      481: 'ResourceNotFoundException',
      482: 'ThrottlingException',
      483: 'InternalServiceException',
      484: 'ResourceInUseException',
      485: 'IdempotencyException',
      486: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Releases a phone number previously claimed to an Amazon Connect instance or traffic distribution group. You can call this API only in the Amazon Web Services Region where the number was claimed.</p> <important> <p>To release phone numbers from a traffic distribution group, use the <code>ReleasePhoneNumber</code> API, not the Amazon Connect console.</p> <p>After releasing a phone number, the phone number enters into a cooldown period of 30 days. It cannot be searched for or claimed again until the period has ended. If you accidentally release a phone number, contact Amazon Web Services Support.</p> </important>',
      operationId: 'ReleasePhoneNumber',
    },
  })
  .delete(
    '/phone-number/:PhoneNumberId/contact-flow#instanceId',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: PhoneNumberModel.DisassociatePhoneNumberContactFlowParams,
      query: PhoneNumberModel.DisassociatePhoneNumberContactFlowQuery,
      headers: PhoneNumberModel.DisassociatePhoneNumberContactFlowHeaders,
      response: {
        200: t.Void(),
        480: 'InvalidParameterException',
        481: 'ResourceNotFoundException',
        482: 'ThrottlingException',
        483: 'InternalServiceException',
        484: 'AccessDeniedException',
      },
      detail: {
        tags: [],
        description:
          '<p>Removes the flow association from a phone number claimed to your Amazon Connect instance.</p> <important> <p>If the number is claimed to a traffic distribution group, and you are calling this API using an instance in the Amazon Web Services Region where the traffic distribution group was created, you can use either a full phone number ARN or UUID value for the <code>PhoneNumberId</code> URI request parameter. However, if the number is claimed to a traffic distribution group and you are calling this API using an instance in the alternate Amazon Web Services Region associated with the traffic distribution group, you must provide a full phone number ARN. If a UUID is provided in this scenario, you will receive a <code>ResourceNotFoundException</code>.</p> </important>',
        operationId: 'DisassociatePhoneNumberContactFlow',
      },
    },
  )
  .post('/phone-number/list', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: PhoneNumberModel.ListPhoneNumbersV2Query,
    headers: PhoneNumberModel.ListPhoneNumbersV2Headers,
    body: PhoneNumberModel.ListPhoneNumbersV2Body,
    response: {
      200: 'ListPhoneNumbersV2Response',
      480: 'InvalidParameterException',
      481: 'ResourceNotFoundException',
      482: 'ThrottlingException',
      483: 'InternalServiceException',
      484: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Lists phone numbers claimed to your Amazon Connect instance or traffic distribution group. If the provided <code>TargetArn</code> is a traffic distribution group, you can call this API in both Amazon Web Services Regions associated with traffic distribution group.</p> <p>For more information about phone numbers, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/contact-center-phone-number.html">Set Up Phone Numbers for Your Contact Center</a> in the <i>Amazon Connect Administrator Guide</i>.</p>',
      operationId: 'ListPhoneNumbersV2',
    },
  })
  .post('/phone-number/search-available', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: PhoneNumberModel.SearchAvailablePhoneNumbersQuery,
    headers: PhoneNumberModel.SearchAvailablePhoneNumbersHeaders,
    body: PhoneNumberModel.SearchAvailablePhoneNumbersBody,
    response: {
      200: 'SearchAvailablePhoneNumbersResponse',
      480: 'InvalidParameterException',
      481: 'ThrottlingException',
      482: 'InternalServiceException',
      483: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        'Searches for available phone numbers that you can claim to your Amazon Connect instance or traffic distribution group. If the provided <code>TargetArn</code> is a traffic distribution group, you can call this API in both Amazon Web Services Regions associated with the traffic distribution group.',
      operationId: 'SearchAvailablePhoneNumbers',
    },
  })

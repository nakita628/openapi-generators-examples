import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DataSourceIdSchema,
  DescribePrincipalMappingRequestSchema,
  DescribePrincipalMappingResponseSchema,
  FailureReasonSchema,
  GroupIdSchema,
  GroupOrderingIdSummariesSchema,
  GroupOrderingIdSummarySchema,
  IndexIdSchema,
  InternalServerExceptionSchema,
  PrincipalMappingStatusSchema,
  PrincipalOrderingIdSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwskendrafrontendserviceDescribeprincipalmappingModel } from './model'

export const xAmzTargetAwskendrafrontendserviceDescribeprincipalmapping = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    DataSourceId: DataSourceIdSchema,
    DescribePrincipalMappingRequest: DescribePrincipalMappingRequestSchema,
    DescribePrincipalMappingResponse: DescribePrincipalMappingResponseSchema,
    FailureReason: FailureReasonSchema,
    GroupId: GroupIdSchema,
    GroupOrderingIdSummaries: GroupOrderingIdSummariesSchema,
    GroupOrderingIdSummary: GroupOrderingIdSummarySchema,
    IndexId: IndexIdSchema,
    InternalServerException: InternalServerExceptionSchema,
    PrincipalMappingStatus: PrincipalMappingStatusSchema,
    PrincipalOrderingId: PrincipalOrderingIdSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSKendraFrontendService.DescribePrincipalMapping',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwskendrafrontendserviceDescribeprincipalmappingModel.DescribePrincipalMappingHeaders,
      body: 'DescribePrincipalMappingRequest',
      response: {
        200: 'DescribePrincipalMappingResponse',
        480: 'ValidationException',
        481: 'ResourceNotFoundException',
        482: 'ThrottlingException',
        483: 'AccessDeniedException',
        484: 'InternalServerException',
      },
      detail: {
        tags: [],
        description:
          '<p>Describes the processing of <code>PUT</code> and <code>DELETE</code> actions for mapping users to their groups. This includes information on the status of actions currently processing or yet to be processed, when actions were last updated, when actions were received by Amazon Kendra, the latest action that should process and apply after other actions, and useful error messages if an action could not be processed.</p> <p> <code>DescribePrincipalMapping</code> is currently not supported in the Amazon Web Services GovCloud (US-West) region.</p>',
        operationId: 'DescribePrincipalMapping',
      },
    },
  )

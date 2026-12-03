import { Elysia } from 'elysia'
import {
  ApiErrorSchema,
  CreatedAtSchema,
  ErrorItemSchema,
  ErrorResponseSchema,
  ErrorResponseTypeSchema,
  MetaSchema,
  PaginatedMetaSchema,
  PaginationSchema,
  TimestampSchema,
  UpdatedAtSchema,
  VerificationSchema,
  VerificationIdSchema,
  VerificationStatusSchema,
  VerificationStepSchema,
  VerificationStepIdSchema,
  VerificationStepKeySchema,
  VerificationStepStatusSchema,
  VerificationTypeSchema,
} from '../../components/schemas'
import { VerificationsModel } from './model'

export const verifications = new Elysia()
  .model({
    ApiError: ApiErrorSchema,
    CreatedAt: CreatedAtSchema,
    ErrorItem: ErrorItemSchema,
    ErrorResponse: ErrorResponseSchema,
    ErrorResponseType: ErrorResponseTypeSchema,
    Meta: MetaSchema,
    PaginatedMeta: PaginatedMetaSchema,
    Pagination: PaginationSchema,
    Timestamp: TimestampSchema,
    UpdatedAt: UpdatedAtSchema,
    Verification: VerificationSchema,
    VerificationId: VerificationIdSchema,
    VerificationStatus: VerificationStatusSchema,
    VerificationStep: VerificationStepSchema,
    VerificationStepId: VerificationStepIdSchema,
    VerificationStepKey: VerificationStepKeySchema,
    VerificationStepStatus: VerificationStepStatusSchema,
    VerificationType: VerificationTypeSchema,
  })
  .get('/verifications', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: VerificationsModel.listVerificationsQuery,
    headers: VerificationsModel.listVerificationsHeaders,
    response: { 200: VerificationsModel.listVerificationsResponse200, default: 'ErrorResponse' },
    detail: {
      tags: ['Verifications'],
      summary: 'List verifications',
      description:
        "Returns a paginated list of verifications. Use the query parameters to page through results.\n\nFilter by `verification_type=onboarding` and use the returned verification's `status` to check whether your account is ready for live payments or needs action.",
      operationId: 'list-verifications',
    },
  })
  .get('/verifications/:verification_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: VerificationsModel.getVerificationParams,
    response: { 200: VerificationsModel.getVerificationResponse200, default: 'ErrorResponse' },
    detail: {
      tags: ['Verifications'],
      summary: 'Get a verification',
      description:
        'Returns a verification using its ID.\n\nThe response includes the verification steps.',
      operationId: 'get-verification',
    },
  })

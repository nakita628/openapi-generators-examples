import { Elysia } from 'elysia'
import {
  CaseIdSchema,
  CaseIdNotFoundSchema,
  CaseStatusSchema,
  InternalServerErrorSchema,
  ResolveCaseRequestSchema,
  ResolveCaseResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAwssupport20130415ResolvecaseModel } from './model'

export const xAmzTargetAwssupport20130415Resolvecase = new Elysia()
  .model({
    CaseId: CaseIdSchema,
    CaseIdNotFound: CaseIdNotFoundSchema,
    CaseStatus: CaseStatusSchema,
    InternalServerError: InternalServerErrorSchema,
    ResolveCaseRequest: ResolveCaseRequestSchema,
    ResolveCaseResponse: ResolveCaseResponseSchema,
  })
  .post('/#X-Amz-Target=AWSSupport_20130415.ResolveCase', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwssupport20130415ResolvecaseModel.ResolveCaseHeaders,
    body: 'ResolveCaseRequest',
    response: { 200: 'ResolveCaseResponse', 480: 'InternalServerError', 481: 'CaseIdNotFound' },
    detail: {
      tags: [],
      description:
        '<p>Resolves a support case. This operation takes a <code>caseId</code> and returns the initial and final state of the case.</p> <note> <ul> <li> <p>You must have a Business, Enterprise On-Ramp, or Enterprise Support plan to use the Amazon Web Services Support API. </p> </li> <li> <p>If you call the Amazon Web Services Support API from an account that doesn\'t have a Business, Enterprise On-Ramp, or Enterprise Support plan, the <code>SubscriptionRequiredException</code> error message appears. For information about changing your support plan, see <a href="http://aws.amazon.com/premiumsupport/">Amazon Web Services Support</a>.</p> </li> </ul> </note>',
      operationId: 'ResolveCase',
    },
  })

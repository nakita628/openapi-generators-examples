import { Elysia } from 'elysia'
import {
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  PutVerificationStateOnViolationResponseSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { ViolationsModel } from './model'

export const violations = new Elysia()
  .model({
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    PutVerificationStateOnViolationResponse: PutVerificationStateOnViolationResponseSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post('/violations/verification-state/:violationId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ViolationsModel.PutVerificationStateOnViolationParams,
    headers: ViolationsModel.PutVerificationStateOnViolationHeaders,
    body: ViolationsModel.PutVerificationStateOnViolationBody,
    response: {
      200: 'PutVerificationStateOnViolationResponse',
      480: 'InvalidRequestException',
      481: 'ThrottlingException',
      482: 'InternalFailureException',
    },
    detail: {
      tags: [],
      description:
        'Set a verification state and provide a description of that verification state on a violation (detect alarm).',
      operationId: 'PutVerificationStateOnViolation',
    },
  })

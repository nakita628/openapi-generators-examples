import { t } from 'elysia'
import {
  InvalidInputExceptionInfoSchema,
  KnownExceptionInfoSchema,
  NotFoundKnownExceptionInfoSchema,
  SourceExecuteProblemSchema,
} from './schemas'

export const CloudExecutionProblemResponseResponseSchema = SourceExecuteProblemSchema

export const NotFoundResponseResponseSchema = NotFoundKnownExceptionInfoSchema

export const InvalidInputResponseResponseSchema = InvalidInputExceptionInfoSchema

export const ForbiddenResponseResponseSchema = KnownExceptionInfoSchema

export const ExceptionResponseResponseSchema = KnownExceptionInfoSchema

export const InitiateOauthResponseResponseSchema = t.Void()

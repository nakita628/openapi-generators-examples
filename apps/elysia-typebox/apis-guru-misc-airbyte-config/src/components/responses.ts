import {
  InvalidInputExceptionInfoSchema,
  KnownExceptionInfoSchema,
  NotFoundKnownExceptionInfoSchema,
} from './schemas'

export const ExceptionResponseResponseSchema = KnownExceptionInfoSchema

export const InvalidInputResponseResponseSchema = InvalidInputExceptionInfoSchema

export const NotFoundResponseResponseSchema = NotFoundKnownExceptionInfoSchema

import { t } from 'elysia'
import {
  DateTimeJsonResponseSchema,
  ErrorJsonResponseSchema,
  ListJsonResponseSchema,
} from './schemas'

export const ErrorJsonResponseResponseSchema = ErrorJsonResponseSchema

export const ErrorTextResponseResponseSchema = t.Void()

export const SuccessfulDateTimeJsonResponseResponseSchema = DateTimeJsonResponseSchema

export const SuccessfulDateTimeTextResponseResponseSchema = t.Void()

export const SuccessfulListJsonResponseResponseSchema = ListJsonResponseSchema

export const SuccessfulListTextResponseResponseSchema = t.Void()

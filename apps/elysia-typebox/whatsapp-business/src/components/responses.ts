import { t } from 'elysia'
import {
  BlockUsersDataSchema,
  ErrorResponseSchema,
  GetBlockedUsersDataSchema,
  UnblockUsersDataSchema,
} from './schemas'

export const StandardSuccessHeadersResponseSchema = t.Void()

export const ExtendedSuccessHeadersResponseSchema = t.Void()

export const CachedResponseHeadersResponseSchema = t.Void()

export const AppUsageResponseHeadersResponseSchema = t.Void()

export const GetBlockedUsersResponseResponseSchema = GetBlockedUsersDataSchema

export const BlockUsersResponseResponseSchema = BlockUsersDataSchema

export const UnblockUsersResponseResponseSchema = UnblockUsersDataSchema

export const BadRequestResponseSchema = ErrorResponseSchema

export const UnauthorizedResponseSchema = ErrorResponseSchema

export const ForbiddenResponseSchema = ErrorResponseSchema

export const NotFoundResponseSchema = ErrorResponseSchema

export const TooManyRequestsResponseSchema = ErrorResponseSchema

export const InternalServerErrorResponseSchema = ErrorResponseSchema

export const BadRequest1ResponseSchema = t.Void()

export const Unauthorized1ResponseSchema = t.Void()

export const InternalServerError1ResponseSchema = t.Void()

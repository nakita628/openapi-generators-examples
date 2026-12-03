import { t } from 'elysia'
import {
  BadRequestResponseSchema,
  ConsumerRequestCountsInDateRangeResponseSchema,
  CreateConnectionResponseSchema,
  CreateConsumerResponseSchema,
  CreateSessionResponseSchema,
  DeleteConsumerResponseSchema,
  GetConnectionResponseSchema,
  GetConnectionsResponseSchema,
  GetConsumerResponseSchema,
  GetConsumersResponseSchema,
  GetLogsResponseSchema,
  NotFoundResponseSchema,
  NotImplementedResponseSchema,
  PaymentRequiredResponseSchema,
  UnauthorizedResponseSchema,
  UnexpectedErrorResponseSchema,
  UnprocessableResponseSchema,
  UpdateConnectionResponseSchema,
  UpdateConsumerResponseSchema,
} from './schemas'

export const BadRequestResponseResponseSchema = BadRequestResponseSchema

export const ConsumerRequestCountsInDateRangeResponseResponseSchema =
  ConsumerRequestCountsInDateRangeResponseSchema

export const CreateConnectionResponseResponseSchema = CreateConnectionResponseSchema

export const CreateConsumerResponseResponseSchema = CreateConsumerResponseSchema

export const CreateSessionResponseResponseSchema = CreateSessionResponseSchema

export const CreatedResponseSchema = t.Unknown()

export const DeleteConsumerResponseResponseSchema = DeleteConsumerResponseSchema

export const DeletedResponseSchema = t.Unknown()

export const GetConnectionResponseResponseSchema = GetConnectionResponseSchema

export const GetConnectionsResponseResponseSchema = GetConnectionsResponseSchema

export const GetConsumerResponseResponseSchema = GetConsumerResponseSchema

export const GetConsumersResponseResponseSchema = GetConsumersResponseSchema

export const GetLogsResponseResponseSchema = GetLogsResponseSchema

export const NoContentResponseSchema = t.Unknown()

export const NotFoundResponseResponseSchema = NotFoundResponseSchema

export const NotImplementedResponseResponseSchema = NotImplementedResponseSchema

export const OkResponseSchema = t.Unknown()

export const PaymentRequiredResponseResponseSchema = PaymentRequiredResponseSchema

export const ProxyErrorResponseSchema = t.Unknown()

export const UnauthorizedResponseResponseSchema = UnauthorizedResponseSchema

export const UnexpectedErrorResponseResponseSchema = UnexpectedErrorResponseSchema

export const UnprocessableResponseResponseSchema = UnprocessableResponseSchema

export const UpdateConnectionResponseResponseSchema = UpdateConnectionResponseSchema

export const UpdateConsumerResponseResponseSchema = UpdateConsumerResponseSchema

export const UpdatedResponseSchema = t.Unknown()

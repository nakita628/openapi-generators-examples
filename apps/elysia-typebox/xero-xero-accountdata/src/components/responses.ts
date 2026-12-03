import { t } from 'elysia'
import { GatewayProblemSchema } from './schemas'

export const UnauthorisedResponseSchema = GatewayProblemSchema

export const TooManyRequestsResponseSchema = t.Void()

export const InternalErrorResponseSchema = t.Void()

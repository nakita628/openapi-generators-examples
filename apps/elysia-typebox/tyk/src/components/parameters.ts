import { t } from 'elysia'
import { BooleanQueryParamSchema } from './schemas'

export const AccessTypeParamsSchema = t.UnionEnum(['internal', 'external'], { default: undefined })

export const AllowListParamsSchema = BooleanQueryParamSchema

export const AuthenticationParamsSchema = BooleanQueryParamSchema

export const CustomDomainParamsSchema = t.String()

export const ListenPathParamsSchema = t.String()

export const MockResponseParamsSchema = BooleanQueryParamSchema

export const SearchTextParamsSchema = t.String()

export const UpstreamURLParamsSchema = t.String()

export const ValidateRequestParamsSchema = BooleanQueryParamSchema

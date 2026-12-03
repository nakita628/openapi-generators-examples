import { t } from 'elysia'
import {
  BranchResponseSchema,
  ConnectionURIsOptionalResponseSchema,
  ConnectionURIsResponseSchema,
  DatabasesResponseSchema,
  EndpointsResponseSchema,
  GeneralErrorSchema,
  HealthCheckSchema,
  OperationsResponseSchema,
  PaginationResponseSchema,
  ProjectResponseSchema,
  RolesResponseSchema,
} from './schemas'

export const ListOperationsResponseSchema = t.Intersect([
  OperationsResponseSchema,
  PaginationResponseSchema,
])

export const CreatedProjectResponseSchema = t.Intersect([
  ProjectResponseSchema,
  ConnectionURIsResponseSchema,
  RolesResponseSchema,
  DatabasesResponseSchema,
  OperationsResponseSchema,
  BranchResponseSchema,
  EndpointsResponseSchema,
])

export const CreatedBranchResponseSchema = t.Intersect([
  BranchResponseSchema,
  EndpointsResponseSchema,
  OperationsResponseSchema,
  RolesResponseSchema,
  DatabasesResponseSchema,
  ConnectionURIsOptionalResponseSchema,
])

export const GeneralErrorResponseSchema = GeneralErrorSchema

export const HealthCheckResponseSchema = HealthCheckSchema

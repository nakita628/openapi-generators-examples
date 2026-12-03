import { t } from 'elysia'
import {
  EmployeesFilterSchema,
  EmployeesSortSchema,
  PayrollsFilterSchema,
  TimeOffRequestsFilterSchema,
} from './schemas'

export const ApplicationIdParamsSchema = t.String()

export const CompanyIdParamsSchema = t.String()

export const ConsumerIdParamsSchema = t.String()

export const CursorParamsSchema = t.Union([t.String(), t.Null()])

export const EmployeeIdParamsSchema = t.String()

export const EmployeesFilterParamsSchema = EmployeesFilterSchema

export const EmployeesSortParamsSchema = EmployeesSortSchema

export const FieldsParamsSchema = t.Union([t.String(), t.Null()])

export const IdParamsSchema = t.String()

export const JobIdParamsSchema = t.String()

export const LimitParamsSchema = t.Integer({ minimum: 1, maximum: 200, default: 20 })

export const PayrollIdParamsSchema = t.String()

export const PayrollsFilterParamsSchema = PayrollsFilterSchema

export const RawParamsSchema = t.Boolean({ default: false })

export const ServiceIdParamsSchema = t.String()

export const TimeOffRequestsFilterParamsSchema = TimeOffRequestsFilterSchema

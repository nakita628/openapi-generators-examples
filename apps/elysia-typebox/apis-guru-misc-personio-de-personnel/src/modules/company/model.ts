import { t, type UnwrapSchema } from 'elysia'
import {
  CreateTimeOffPeriodResponseSchema,
  ResponseSchema,
  TimeOffTypeResourceSchema,
} from '../../components/schemas'

export const CompanyModel = {
  getCompanyAttendancesQuery: t.Object({
    start_date: t.Date(),
    end_date: t.Date(),
    updated_from: t.Optional(t.String()),
    updated_to: t.Optional(t.String()),
    employees: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 200 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
  }),
  deleteCompanyAttendancesByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  patchCompanyAttendancesByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  postCompanyEmployeesBody: t.Object({
    'employee[department]': t.Optional(t.String({ description: 'Employee department' })),
    'employee[email]': t.String({ description: 'Employee email' }),
    'employee[first_name]': t.String({ description: 'Employee first name' }),
    'employee[gender]': t.Optional(
      t.UnionEnum(['male', 'female', 'diverse'], {
        description: 'Employee gender',
        default: undefined,
      }),
    ),
    'employee[hire_date]': t.Optional(t.Date({ description: 'Employee hire date' })),
    'employee[last_name]': t.String({ description: 'Employee last name' }),
    'employee[position]': t.Optional(t.String({ description: 'Employee position' })),
    'employee[weekly_hours]': t.Optional(
      t.Numeric({ description: 'Employee weekly working hours' }),
    ),
  }),
  postCompanyEmployeesResponse200: ResponseSchema,
  getCompanyEmployeesByEmployee_idParams: t.Object({
    employee_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getCompanyEmployeesByEmployee_idProfilePictureByWidthParams: t.Object({
    employee_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    width: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getCompanyTimeOffTypesQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 200 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
  }),
  getCompanyTimeOffTypesResponse200: t.Object({
    data: t.Optional(t.Array(TimeOffTypeResourceSchema)),
    success: t.Optional(t.Boolean()),
  }),
  getCompanyTimeOffsQuery: t.Object({
    start_date: t.Optional(t.Date()),
    end_date: t.Optional(t.Date()),
    updated_from: t.Optional(t.String()),
    updated_to: t.Optional(t.String()),
    employees: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 200 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
  }),
  postCompanyTimeOffsResponse201: t.Object({ data: t.Optional(CreateTimeOffPeriodResponseSchema) }),
  getCompanyTimeOffsByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  deleteCompanyTimeOffsByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
} as const

export type CompanyModel = {
  [k in keyof typeof CompanyModel]: UnwrapSchema<(typeof CompanyModel)[k]>
}

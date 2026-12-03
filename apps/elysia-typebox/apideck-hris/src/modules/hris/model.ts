import { t, type UnwrapSchema } from 'elysia'
import {
  EmployeesFilterSchema,
  EmployeesSortSchema,
  PayrollsFilterSchema,
  TimeOffRequestsFilterSchema,
} from '../../components/schemas'

export const HrisModel = {
  companiesAllQuery: t.Object({
    raw: t.Optional(t.Boolean({ default: false })),
    cursor: t.Optional(t.Union([t.String(), t.Null()])),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 200, default: 20 })),
    fields: t.Optional(t.Union([t.String(), t.Null()])),
  }),
  companiesAllHeaders: t.Object({
    'x-apideck-consumer-id': t.String(),
    'x-apideck-app-id': t.String(),
    'x-apideck-service-id': t.Optional(t.String()),
  }),
  companiesAddQuery: t.Object({ raw: t.Optional(t.Boolean({ default: false })) }),
  companiesAddHeaders: t.Object({
    'x-apideck-consumer-id': t.String(),
    'x-apideck-app-id': t.String(),
    'x-apideck-service-id': t.Optional(t.String()),
  }),
  companiesOneParams: t.Object({ id: t.String() }),
  companiesOneQuery: t.Object({
    raw: t.Optional(t.Boolean({ default: false })),
    fields: t.Optional(t.Union([t.String(), t.Null()])),
  }),
  companiesOneHeaders: t.Object({
    'x-apideck-consumer-id': t.String(),
    'x-apideck-app-id': t.String(),
    'x-apideck-service-id': t.Optional(t.String()),
  }),
  companiesDeleteParams: t.Object({ id: t.String() }),
  companiesDeleteQuery: t.Object({ raw: t.Optional(t.Boolean({ default: false })) }),
  companiesDeleteHeaders: t.Object({
    'x-apideck-consumer-id': t.String(),
    'x-apideck-app-id': t.String(),
    'x-apideck-service-id': t.Optional(t.String()),
  }),
  companiesUpdateParams: t.Object({ id: t.String() }),
  companiesUpdateQuery: t.Object({ raw: t.Optional(t.Boolean({ default: false })) }),
  companiesUpdateHeaders: t.Object({
    'x-apideck-consumer-id': t.String(),
    'x-apideck-app-id': t.String(),
    'x-apideck-service-id': t.Optional(t.String()),
  }),
  departmentsAllQuery: t.Object({
    raw: t.Optional(t.Boolean({ default: false })),
    cursor: t.Optional(t.Union([t.String(), t.Null()])),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 200, default: 20 })),
    fields: t.Optional(t.Union([t.String(), t.Null()])),
  }),
  departmentsAllHeaders: t.Object({
    'x-apideck-consumer-id': t.String(),
    'x-apideck-app-id': t.String(),
    'x-apideck-service-id': t.Optional(t.String()),
  }),
  departmentsAddQuery: t.Object({ raw: t.Optional(t.Boolean({ default: false })) }),
  departmentsAddHeaders: t.Object({
    'x-apideck-consumer-id': t.String(),
    'x-apideck-app-id': t.String(),
    'x-apideck-service-id': t.Optional(t.String()),
  }),
  departmentsOneParams: t.Object({ id: t.String() }),
  departmentsOneQuery: t.Object({
    raw: t.Optional(t.Boolean({ default: false })),
    fields: t.Optional(t.Union([t.String(), t.Null()])),
  }),
  departmentsOneHeaders: t.Object({
    'x-apideck-consumer-id': t.String(),
    'x-apideck-app-id': t.String(),
    'x-apideck-service-id': t.Optional(t.String()),
  }),
  departmentsDeleteParams: t.Object({ id: t.String() }),
  departmentsDeleteQuery: t.Object({ raw: t.Optional(t.Boolean({ default: false })) }),
  departmentsDeleteHeaders: t.Object({
    'x-apideck-consumer-id': t.String(),
    'x-apideck-app-id': t.String(),
    'x-apideck-service-id': t.Optional(t.String()),
  }),
  departmentsUpdateParams: t.Object({ id: t.String() }),
  departmentsUpdateQuery: t.Object({ raw: t.Optional(t.Boolean({ default: false })) }),
  departmentsUpdateHeaders: t.Object({
    'x-apideck-consumer-id': t.String(),
    'x-apideck-app-id': t.String(),
    'x-apideck-service-id': t.Optional(t.String()),
  }),
  employeesAllQuery: t.Object({
    raw: t.Optional(t.Boolean({ default: false })),
    cursor: t.Optional(t.Union([t.String(), t.Null()])),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 200, default: 20 })),
    filter: t.Optional(EmployeesFilterSchema),
    sort: t.Optional(EmployeesSortSchema),
    fields: t.Optional(t.Union([t.String(), t.Null()])),
  }),
  employeesAllHeaders: t.Object({
    'x-apideck-consumer-id': t.String(),
    'x-apideck-app-id': t.String(),
    'x-apideck-service-id': t.Optional(t.String()),
  }),
  employeesAddQuery: t.Object({ raw: t.Optional(t.Boolean({ default: false })) }),
  employeesAddHeaders: t.Object({
    'x-apideck-consumer-id': t.String(),
    'x-apideck-app-id': t.String(),
    'x-apideck-service-id': t.Optional(t.String()),
  }),
  employeesOneParams: t.Object({ id: t.String() }),
  employeesOneQuery: t.Object({
    raw: t.Optional(t.Boolean({ default: false })),
    fields: t.Optional(t.Union([t.String(), t.Null()])),
  }),
  employeesOneHeaders: t.Object({
    'x-apideck-consumer-id': t.String(),
    'x-apideck-app-id': t.String(),
    'x-apideck-service-id': t.Optional(t.String()),
  }),
  employeesDeleteParams: t.Object({ id: t.String() }),
  employeesDeleteQuery: t.Object({ raw: t.Optional(t.Boolean({ default: false })) }),
  employeesDeleteHeaders: t.Object({
    'x-apideck-consumer-id': t.String(),
    'x-apideck-app-id': t.String(),
    'x-apideck-service-id': t.Optional(t.String()),
  }),
  employeesUpdateParams: t.Object({ id: t.String() }),
  employeesUpdateQuery: t.Object({ raw: t.Optional(t.Boolean({ default: false })) }),
  employeesUpdateHeaders: t.Object({
    'x-apideck-consumer-id': t.String(),
    'x-apideck-app-id': t.String(),
    'x-apideck-service-id': t.Optional(t.String()),
  }),
  jobsAllParams: t.Object({ employee_id: t.String() }),
  jobsAllQuery: t.Object({
    raw: t.Optional(t.Boolean({ default: false })),
    fields: t.Optional(t.Union([t.String(), t.Null()])),
  }),
  jobsAllHeaders: t.Object({
    'x-apideck-consumer-id': t.String(),
    'x-apideck-app-id': t.String(),
    'x-apideck-service-id': t.Optional(t.String()),
  }),
  jobsOneParams: t.Object({ job_id: t.String(), employee_id: t.String() }),
  jobsOneQuery: t.Object({
    raw: t.Optional(t.Boolean({ default: false })),
    fields: t.Optional(t.Union([t.String(), t.Null()])),
  }),
  jobsOneHeaders: t.Object({
    'x-apideck-consumer-id': t.String(),
    'x-apideck-app-id': t.String(),
    'x-apideck-service-id': t.Optional(t.String()),
  }),
  payrollsAllQuery: t.Object({
    raw: t.Optional(t.Boolean({ default: false })),
    filter: t.Optional(PayrollsFilterSchema),
    fields: t.Optional(t.Union([t.String(), t.Null()])),
  }),
  payrollsAllHeaders: t.Object({
    'x-apideck-consumer-id': t.String(),
    'x-apideck-app-id': t.String(),
    'x-apideck-service-id': t.Optional(t.String()),
  }),
  employeePayrollsAllParams: t.Object({ employee_id: t.String() }),
  employeePayrollsAllQuery: t.Object({
    raw: t.Optional(t.Boolean({ default: false })),
    filter: t.Optional(PayrollsFilterSchema),
    fields: t.Optional(t.Union([t.String(), t.Null()])),
  }),
  employeePayrollsAllHeaders: t.Object({
    'x-apideck-consumer-id': t.String(),
    'x-apideck-app-id': t.String(),
    'x-apideck-service-id': t.Optional(t.String()),
  }),
  employeePayrollsOneParams: t.Object({ payroll_id: t.String(), employee_id: t.String() }),
  employeePayrollsOneQuery: t.Object({
    raw: t.Optional(t.Boolean({ default: false })),
    fields: t.Optional(t.Union([t.String(), t.Null()])),
  }),
  employeePayrollsOneHeaders: t.Object({
    'x-apideck-consumer-id': t.String(),
    'x-apideck-app-id': t.String(),
    'x-apideck-service-id': t.Optional(t.String()),
  }),
  payrollsOneParams: t.Object({ payroll_id: t.String() }),
  payrollsOneQuery: t.Object({
    raw: t.Optional(t.Boolean({ default: false })),
    fields: t.Optional(t.Union([t.String(), t.Null()])),
  }),
  payrollsOneHeaders: t.Object({
    'x-apideck-consumer-id': t.String(),
    'x-apideck-app-id': t.String(),
    'x-apideck-service-id': t.Optional(t.String()),
  }),
  employeeSchedulesAllParams: t.Object({ employee_id: t.String() }),
  employeeSchedulesAllQuery: t.Object({
    raw: t.Optional(t.Boolean({ default: false })),
    fields: t.Optional(t.Union([t.String(), t.Null()])),
  }),
  employeeSchedulesAllHeaders: t.Object({
    'x-apideck-consumer-id': t.String(),
    'x-apideck-app-id': t.String(),
    'x-apideck-service-id': t.Optional(t.String()),
  }),
  timeOffRequestsAllQuery: t.Object({
    raw: t.Optional(t.Boolean({ default: false })),
    cursor: t.Optional(t.Union([t.String(), t.Null()])),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 200, default: 20 })),
    filter: t.Optional(TimeOffRequestsFilterSchema),
    fields: t.Optional(t.Union([t.String(), t.Null()])),
  }),
  timeOffRequestsAllHeaders: t.Object({
    'x-apideck-consumer-id': t.String(),
    'x-apideck-app-id': t.String(),
    'x-apideck-service-id': t.Optional(t.String()),
  }),
  timeOffRequestsAddQuery: t.Object({ raw: t.Optional(t.Boolean({ default: false })) }),
  timeOffRequestsAddHeaders: t.Object({
    'x-apideck-consumer-id': t.String(),
    'x-apideck-app-id': t.String(),
    'x-apideck-service-id': t.Optional(t.String()),
  }),
  timeOffRequestsOneParams: t.Object({ id: t.String() }),
  timeOffRequestsOneQuery: t.Object({
    raw: t.Optional(t.Boolean({ default: false })),
    fields: t.Optional(t.Union([t.String(), t.Null()])),
  }),
  timeOffRequestsOneHeaders: t.Object({
    'x-apideck-consumer-id': t.String(),
    'x-apideck-app-id': t.String(),
    'x-apideck-service-id': t.Optional(t.String()),
  }),
  timeOffRequestsDeleteParams: t.Object({ id: t.String() }),
  timeOffRequestsDeleteQuery: t.Object({ raw: t.Optional(t.Boolean({ default: false })) }),
  timeOffRequestsDeleteHeaders: t.Object({
    'x-apideck-consumer-id': t.String(),
    'x-apideck-app-id': t.String(),
    'x-apideck-service-id': t.Optional(t.String()),
  }),
  timeOffRequestsUpdateParams: t.Object({ id: t.String() }),
  timeOffRequestsUpdateQuery: t.Object({ raw: t.Optional(t.Boolean({ default: false })) }),
  timeOffRequestsUpdateHeaders: t.Object({
    'x-apideck-consumer-id': t.String(),
    'x-apideck-app-id': t.String(),
    'x-apideck-service-id': t.Optional(t.String()),
  }),
} as const

export type HrisModel = { [k in keyof typeof HrisModel]: UnwrapSchema<(typeof HrisModel)[k]> }

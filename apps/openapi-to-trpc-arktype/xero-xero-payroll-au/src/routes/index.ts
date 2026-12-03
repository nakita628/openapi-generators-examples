import { initTRPC } from '@trpc/server'
import { EmployeesRouter } from './employees'
import { LeaveApplicationsRouter } from './leave-applications'
import { PayItemsRouter } from './pay-items'
import { PayrollCalendarsRouter } from './payroll-calendars'
import { PayRunsRouter } from './pay-runs'
import { PayslipRouter } from './payslip'
import { SettingsRouter } from './settings'
import { SuperfundsRouter } from './superfunds'
import { SuperfundProductsRouter } from './superfund-products'
import { TimesheetsRouter } from './timesheets'

const t = initTRPC.create()

export const appRouter = t.router({
  Employees: EmployeesRouter,
  LeaveApplications: LeaveApplicationsRouter,
  PayItems: PayItemsRouter,
  PayrollCalendars: PayrollCalendarsRouter,
  PayRuns: PayRunsRouter,
  Payslip: PayslipRouter,
  Settings: SettingsRouter,
  Superfunds: SuperfundsRouter,
  SuperfundProducts: SuperfundProductsRouter,
  Timesheets: TimesheetsRouter,
})

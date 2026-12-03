import { Elysia } from 'elysia'
import { employees } from './modules/employees'
import { leaveapplications } from './modules/leaveapplications'
import { payitems } from './modules/payitems'
import { payrollcalendars } from './modules/payrollcalendars'
import { payruns } from './modules/payruns'
import { payslip } from './modules/payslip'
import { settings } from './modules/settings'
import { superfunds } from './modules/superfunds'
import { superfundproducts } from './modules/superfundproducts'
import { timesheets } from './modules/timesheets'

export const app = new Elysia()
  .use(employees)
  .use(leaveapplications)
  .use(payitems)
  .use(payrollcalendars)
  .use(payruns)
  .use(payslip)
  .use(settings)
  .use(superfunds)
  .use(superfundproducts)
  .use(timesheets)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

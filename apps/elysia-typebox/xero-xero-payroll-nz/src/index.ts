import { Elysia } from 'elysia'
import { employees } from './modules/employees'
import { deductions } from './modules/deductions'
import { statutorydeductions } from './modules/statutorydeductions'
import { superannuations } from './modules/superannuations'
import { earningsrates } from './modules/earningsrates'
import { leavetypes } from './modules/leavetypes'
import { reimbursements } from './modules/reimbursements'
import { timesheets } from './modules/timesheets'
import { payruncalendars } from './modules/payruncalendars'
import { payruns } from './modules/payruns'
import { payslips } from './modules/payslips'
import { settings } from './modules/settings'

export const app = new Elysia()
  .use(employees)
  .use(deductions)
  .use(statutorydeductions)
  .use(superannuations)
  .use(earningsrates)
  .use(leavetypes)
  .use(reimbursements)
  .use(timesheets)
  .use(payruncalendars)
  .use(payruns)
  .use(payslips)
  .use(settings)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

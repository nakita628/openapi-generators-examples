import { Elysia } from 'elysia'
import { auditCase } from './modules/auditCase'
import { auditCategory } from './modules/auditCategory'
import { auditPrimaryCategory } from './modules/auditPrimaryCategory'
import { calendarDates } from './modules/calendarDates'
import { candidate } from './modules/candidate'
import { candidates } from './modules/candidates'
import { committee } from './modules/committee'
import { committees } from './modules/committees'
import { communicationCosts } from './modules/communicationCosts'
import { efile } from './modules/efile'
import { electionDates } from './modules/electionDates'
import { electioneering } from './modules/electioneering'
import { elections } from './modules/elections'
import { filings } from './modules/filings'
import { legal } from './modules/legal'
import { names } from './modules/names'
import { operationsLog } from './modules/operationsLog'
import { presidential } from './modules/presidential'
import { radAnalyst } from './modules/radAnalyst'
import { reportingDates } from './modules/reportingDates'
import { reports } from './modules/reports'
import { schedules } from './modules/schedules'
import { stateElectionOffice } from './modules/stateElectionOffice'
import { totals } from './modules/totals'

export const app = new Elysia()
  .use(auditCase)
  .use(auditCategory)
  .use(auditPrimaryCategory)
  .use(calendarDates)
  .use(candidate)
  .use(candidates)
  .use(committee)
  .use(committees)
  .use(communicationCosts)
  .use(efile)
  .use(electionDates)
  .use(electioneering)
  .use(elections)
  .use(filings)
  .use(legal)
  .use(names)
  .use(operationsLog)
  .use(presidential)
  .use(radAnalyst)
  .use(reportingDates)
  .use(reports)
  .use(schedules)
  .use(stateElectionOffice)
  .use(totals)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

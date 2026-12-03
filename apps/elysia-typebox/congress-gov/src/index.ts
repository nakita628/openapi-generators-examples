import { Elysia } from 'elysia'
import { bill } from './modules/bill'
import { law } from './modules/law'
import { amendment } from './modules/amendment'
import { summaries } from './modules/summaries'
import { congress } from './modules/congress'
import { member } from './modules/member'
import { houseVote } from './modules/houseVote'
import { committee } from './modules/committee'
import { committeeReport } from './modules/committeeReport'
import { committeePrint } from './modules/committeePrint'
import { committeeMeeting } from './modules/committeeMeeting'
import { hearing } from './modules/hearing'
import { congressionalRecord } from './modules/congressionalRecord'
import { dailyCongressionalRecord } from './modules/dailyCongressionalRecord'
import { boundCongressionalRecord } from './modules/boundCongressionalRecord'
import { houseCommunication } from './modules/houseCommunication'
import { houseRequirement } from './modules/houseRequirement'
import { senateCommunication } from './modules/senateCommunication'
import { nomination } from './modules/nomination'
import { crsreport } from './modules/crsreport'
import { treaty } from './modules/treaty'

export const app = new Elysia()
  .use(bill)
  .use(law)
  .use(amendment)
  .use(summaries)
  .use(congress)
  .use(member)
  .use(houseVote)
  .use(committee)
  .use(committeeReport)
  .use(committeePrint)
  .use(committeeMeeting)
  .use(hearing)
  .use(congressionalRecord)
  .use(dailyCongressionalRecord)
  .use(boundCongressionalRecord)
  .use(houseCommunication)
  .use(houseRequirement)
  .use(senateCommunication)
  .use(nomination)
  .use(crsreport)
  .use(treaty)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

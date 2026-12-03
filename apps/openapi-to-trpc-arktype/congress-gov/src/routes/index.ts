import { initTRPC } from '@trpc/server'
import { billRouter } from './bill'
import { lawRouter } from './law'
import { amendmentRouter } from './amendment'
import { summariesRouter } from './summaries'
import { congressRouter } from './congress'
import { memberRouter } from './member'
import { houseVoteRouter } from './house-vote'
import { committeeRouter } from './committee'
import { committeeReportRouter } from './committee-report'
import { committeePrintRouter } from './committee-print'
import { committeeMeetingRouter } from './committee-meeting'
import { hearingRouter } from './hearing'
import { congressionalRecordRouter } from './congressional-record'
import { dailyCongressionalRecordRouter } from './daily-congressional-record'
import { boundCongressionalRecordRouter } from './bound-congressional-record'
import { houseCommunicationRouter } from './house-communication'
import { houseRequirementRouter } from './house-requirement'
import { senateCommunicationRouter } from './senate-communication'
import { nominationRouter } from './nomination'
import { crsreportRouter } from './crsreport'
import { treatyRouter } from './treaty'

const t = initTRPC.create()

export const appRouter = t.router({
  bill: billRouter,
  law: lawRouter,
  amendment: amendmentRouter,
  summaries: summariesRouter,
  congress: congressRouter,
  member: memberRouter,
  houseVote: houseVoteRouter,
  committee: committeeRouter,
  committeeReport: committeeReportRouter,
  committeePrint: committeePrintRouter,
  committeeMeeting: committeeMeetingRouter,
  hearing: hearingRouter,
  congressionalRecord: congressionalRecordRouter,
  dailyCongressionalRecord: dailyCongressionalRecordRouter,
  boundCongressionalRecord: boundCongressionalRecordRouter,
  houseCommunication: houseCommunicationRouter,
  houseRequirement: houseRequirementRouter,
  senateCommunication: senateCommunicationRouter,
  nomination: nominationRouter,
  crsreport: crsreportRouter,
  treaty: treatyRouter,
})

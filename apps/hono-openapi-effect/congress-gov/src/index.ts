import { Hono } from 'hono'
import {
  amendmentHandler,
  billHandler,
  boundCongressionalRecordHandler,
  committeeHandler,
  committeeMeetingHandler,
  committeePrintHandler,
  committeeReportHandler,
  congressHandler,
  congressionalRecordHandler,
  crsreportHandler,
  dailyCongressionalRecordHandler,
  hearingHandler,
  houseCommunicationHandler,
  houseRequirementHandler,
  houseVoteHandler,
  lawHandler,
  memberHandler,
  nominationHandler,
  senateCommunicationHandler,
  summariesHandler,
  treatyHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', amendmentHandler)
  .route('/', billHandler)
  .route('/', boundCongressionalRecordHandler)
  .route('/', committeeHandler)
  .route('/', committeeMeetingHandler)
  .route('/', committeePrintHandler)
  .route('/', committeeReportHandler)
  .route('/', congressHandler)
  .route('/', congressionalRecordHandler)
  .route('/', crsreportHandler)
  .route('/', dailyCongressionalRecordHandler)
  .route('/', hearingHandler)
  .route('/', houseCommunicationHandler)
  .route('/', houseRequirementHandler)
  .route('/', houseVoteHandler)
  .route('/', lawHandler)
  .route('/', memberHandler)
  .route('/', nominationHandler)
  .route('/', senateCommunicationHandler)
  .route('/', summariesHandler)
  .route('/', treatyHandler)

export default app

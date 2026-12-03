import { Hono } from 'hono'
import {
  rootHandler,
  analyticsHandler,
  audioHandler,
  audioLabelsHandler,
  authHandler,
  cameraHandler,
  cameraNameHandler,
  camerasHandler,
  casesHandler,
  categorizedObjectNamesHandler,
  chatHandler,
  classificationHandler,
  configHandler,
  debugReplayHandler,
  descriptionHandler,
  eventIdsHandler,
  eventsHandler,
  exportHandler,
  exportsHandler,
  facesHandler,
  ffmpegHandler,
  ffprobeHandler,
  genaiHandler,
  go2rtcHandler,
  hardwareHandler,
  jobsHandler,
  keyframeAnalysisHandler,
  labelsHandler,
  loginHandler,
  logoutHandler,
  logsHandler,
  lprHandler,
  mediaHandler,
  metricsHandler,
  noticesHandler,
  notificationsHandler,
  nvinfoHandler,
  onvifHandler,
  plusHandler,
  previewHandler,
  profileHandler,
  profilesHandler,
  recognizedLicensePlatesHandler,
  recordingsHandler,
  reindexHandler,
  reolinkHandler,
  restartHandler,
  reviewHandler,
  reviewIdsHandler,
  reviewsHandler,
  statsHandler,
  subLabelsHandler,
  timelineHandler,
  triggerHandler,
  triggersHandler,
  usersHandler,
  vainfoHandler,
  versionHandler,
  vlmHandler,
  vodHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', rootHandler)
  .route('/', analyticsHandler)
  .route('/', audioHandler)
  .route('/', audioLabelsHandler)
  .route('/', authHandler)
  .route('/', cameraHandler)
  .route('/', camerasHandler)
  .route('/', casesHandler)
  .route('/', categorizedObjectNamesHandler)
  .route('/', chatHandler)
  .route('/', classificationHandler)
  .route('/', configHandler)
  .route('/', debugReplayHandler)
  .route('/', descriptionHandler)
  .route('/', eventIdsHandler)
  .route('/', eventsHandler)
  .route('/', exportHandler)
  .route('/', exportsHandler)
  .route('/', facesHandler)
  .route('/', ffmpegHandler)
  .route('/', ffprobeHandler)
  .route('/', genaiHandler)
  .route('/', go2rtcHandler)
  .route('/', hardwareHandler)
  .route('/', jobsHandler)
  .route('/', keyframeAnalysisHandler)
  .route('/', labelsHandler)
  .route('/', loginHandler)
  .route('/', logoutHandler)
  .route('/', logsHandler)
  .route('/', lprHandler)
  .route('/', mediaHandler)
  .route('/', metricsHandler)
  .route('/', noticesHandler)
  .route('/', notificationsHandler)
  .route('/', nvinfoHandler)
  .route('/', onvifHandler)
  .route('/', plusHandler)
  .route('/', previewHandler)
  .route('/', profileHandler)
  .route('/', profilesHandler)
  .route('/', recognizedLicensePlatesHandler)
  .route('/', recordingsHandler)
  .route('/', reindexHandler)
  .route('/', reolinkHandler)
  .route('/', restartHandler)
  .route('/', reviewHandler)
  .route('/', reviewIdsHandler)
  .route('/', reviewsHandler)
  .route('/', statsHandler)
  .route('/', subLabelsHandler)
  .route('/', timelineHandler)
  .route('/', triggerHandler)
  .route('/', triggersHandler)
  .route('/', usersHandler)
  .route('/', vainfoHandler)
  .route('/', versionHandler)
  .route('/', vlmHandler)
  .route('/', vodHandler)
  .route('/', cameraNameHandler)

export default app

import { Hono } from 'hono'
import {
  vmAddDeviceHandler,
  vmAddDiskHandler,
  vmAddFsHandler,
  vmAddGenericVhostUserHandler,
  vmAddNetHandler,
  vmAddPmemHandler,
  vmAddUserDeviceHandler,
  vmAddVdpaHandler,
  vmAddVsockHandler,
  vmBalloonStatsHandler,
  vmBootHandler,
  vmCancelMigrationHandler,
  vmCoredumpHandler,
  vmCountersHandler,
  vmCreateHandler,
  vmDeleteHandler,
  vmInfoHandler,
  vmNmiHandler,
  vmPauseHandler,
  vmPowerButtonHandler,
  vmRebootHandler,
  vmReceiveMigrationHandler,
  vmRemoveDeviceHandler,
  vmResizeHandler,
  vmResizeDiskHandler,
  vmResizeZoneHandler,
  vmRestoreHandler,
  vmResumeHandler,
  vmSendMigrationHandler,
  vmShutdownHandler,
  vmSnapshotHandler,
  vmmPingHandler,
  vmmShutdownHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', vmAddDeviceHandler)
  .route('/', vmAddDiskHandler)
  .route('/', vmAddFsHandler)
  .route('/', vmAddGenericVhostUserHandler)
  .route('/', vmAddNetHandler)
  .route('/', vmAddPmemHandler)
  .route('/', vmAddUserDeviceHandler)
  .route('/', vmAddVdpaHandler)
  .route('/', vmAddVsockHandler)
  .route('/', vmBalloonStatsHandler)
  .route('/', vmBootHandler)
  .route('/', vmCancelMigrationHandler)
  .route('/', vmCoredumpHandler)
  .route('/', vmCountersHandler)
  .route('/', vmCreateHandler)
  .route('/', vmDeleteHandler)
  .route('/', vmInfoHandler)
  .route('/', vmNmiHandler)
  .route('/', vmPauseHandler)
  .route('/', vmPowerButtonHandler)
  .route('/', vmRebootHandler)
  .route('/', vmReceiveMigrationHandler)
  .route('/', vmRemoveDeviceHandler)
  .route('/', vmResizeHandler)
  .route('/', vmResizeDiskHandler)
  .route('/', vmResizeZoneHandler)
  .route('/', vmRestoreHandler)
  .route('/', vmResumeHandler)
  .route('/', vmSendMigrationHandler)
  .route('/', vmShutdownHandler)
  .route('/', vmSnapshotHandler)
  .route('/', vmmPingHandler)
  .route('/', vmmShutdownHandler)

export default app

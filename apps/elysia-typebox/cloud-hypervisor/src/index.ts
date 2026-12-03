import { Elysia } from 'elysia'
import { vmmPing } from './modules/vmmPing'
import { vmmShutdown } from './modules/vmmShutdown'
import { vmInfo } from './modules/vmInfo'
import { vmCounters } from './modules/vmCounters'
import { vmBalloonStats } from './modules/vmBalloonStats'
import { vmCreate } from './modules/vmCreate'
import { vmDelete } from './modules/vmDelete'
import { vmBoot } from './modules/vmBoot'
import { vmPause } from './modules/vmPause'
import { vmResume } from './modules/vmResume'
import { vmShutdown } from './modules/vmShutdown'
import { vmReboot } from './modules/vmReboot'
import { vmPowerButton } from './modules/vmPowerButton'
import { vmResize } from './modules/vmResize'
import { vmResizeDisk } from './modules/vmResizeDisk'
import { vmResizeZone } from './modules/vmResizeZone'
import { vmAddDevice } from './modules/vmAddDevice'
import { vmRemoveDevice } from './modules/vmRemoveDevice'
import { vmAddDisk } from './modules/vmAddDisk'
import { vmAddFs } from './modules/vmAddFs'
import { vmAddGenericVhostUser } from './modules/vmAddGenericVhostUser'
import { vmAddPmem } from './modules/vmAddPmem'
import { vmAddNet } from './modules/vmAddNet'
import { vmAddVsock } from './modules/vmAddVsock'
import { vmAddVdpa } from './modules/vmAddVdpa'
import { vmAddUserDevice } from './modules/vmAddUserDevice'
import { vmSnapshot } from './modules/vmSnapshot'
import { vmCoredump } from './modules/vmCoredump'
import { vmNmi } from './modules/vmNmi'
import { vmRestore } from './modules/vmRestore'
import { vmReceiveMigration } from './modules/vmReceiveMigration'
import { vmSendMigration } from './modules/vmSendMigration'
import { vmCancelMigration } from './modules/vmCancelMigration'

export const app = new Elysia()
  .use(vmmPing)
  .use(vmmShutdown)
  .use(vmInfo)
  .use(vmCounters)
  .use(vmBalloonStats)
  .use(vmCreate)
  .use(vmDelete)
  .use(vmBoot)
  .use(vmPause)
  .use(vmResume)
  .use(vmShutdown)
  .use(vmReboot)
  .use(vmPowerButton)
  .use(vmResize)
  .use(vmResizeDisk)
  .use(vmResizeZone)
  .use(vmAddDevice)
  .use(vmRemoveDevice)
  .use(vmAddDisk)
  .use(vmAddFs)
  .use(vmAddGenericVhostUser)
  .use(vmAddPmem)
  .use(vmAddNet)
  .use(vmAddVsock)
  .use(vmAddVdpa)
  .use(vmAddUserDevice)
  .use(vmSnapshot)
  .use(vmCoredump)
  .use(vmNmi)
  .use(vmRestore)
  .use(vmReceiveMigration)
  .use(vmSendMigration)
  .use(vmCancelMigration)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

import { Elysia } from 'elysia'
import { batchdeleteworlds } from './modules/batchdeleteworlds'
import { batchdescribesimulationjob } from './modules/batchdescribesimulationjob'
import { canceldeploymentjob } from './modules/canceldeploymentjob'
import { cancelsimulationjob } from './modules/cancelsimulationjob'
import { cancelsimulationjobbatch } from './modules/cancelsimulationjobbatch'
import { cancelworldexportjob } from './modules/cancelworldexportjob'
import { cancelworldgenerationjob } from './modules/cancelworldgenerationjob'
import { createdeploymentjob } from './modules/createdeploymentjob'
import { createfleet } from './modules/createfleet'
import { createrobot } from './modules/createrobot'
import { createrobotapplication } from './modules/createrobotapplication'
import { createrobotapplicationversion } from './modules/createrobotapplicationversion'
import { createsimulationapplication } from './modules/createsimulationapplication'
import { createsimulationapplicationversion } from './modules/createsimulationapplicationversion'
import { createsimulationjob } from './modules/createsimulationjob'
import { createworldexportjob } from './modules/createworldexportjob'
import { createworldgenerationjob } from './modules/createworldgenerationjob'
import { createworldtemplate } from './modules/createworldtemplate'
import { deletefleet } from './modules/deletefleet'
import { deleterobot } from './modules/deleterobot'
import { deleterobotapplication } from './modules/deleterobotapplication'
import { deletesimulationapplication } from './modules/deletesimulationapplication'
import { deleteworldtemplate } from './modules/deleteworldtemplate'
import { deregisterrobot } from './modules/deregisterrobot'
import { describedeploymentjob } from './modules/describedeploymentjob'
import { describefleet } from './modules/describefleet'
import { describerobot } from './modules/describerobot'
import { describerobotapplication } from './modules/describerobotapplication'
import { describesimulationapplication } from './modules/describesimulationapplication'
import { describesimulationjob } from './modules/describesimulationjob'
import { describesimulationjobbatch } from './modules/describesimulationjobbatch'
import { describeworld } from './modules/describeworld'
import { describeworldexportjob } from './modules/describeworldexportjob'
import { describeworldgenerationjob } from './modules/describeworldgenerationjob'
import { describeworldtemplate } from './modules/describeworldtemplate'
import { getworldtemplatebody } from './modules/getworldtemplatebody'
import { listdeploymentjobs } from './modules/listdeploymentjobs'
import { listfleets } from './modules/listfleets'
import { listrobotapplications } from './modules/listrobotapplications'
import { listrobots } from './modules/listrobots'
import { listsimulationapplications } from './modules/listsimulationapplications'
import { listsimulationjobbatches } from './modules/listsimulationjobbatches'
import { listsimulationjobs } from './modules/listsimulationjobs'
import { tags } from './modules/tags'
import { listworldexportjobs } from './modules/listworldexportjobs'
import { listworldgenerationjobs } from './modules/listworldgenerationjobs'
import { listworldtemplates } from './modules/listworldtemplates'
import { listworlds } from './modules/listworlds'
import { registerrobot } from './modules/registerrobot'
import { restartsimulationjob } from './modules/restartsimulationjob'
import { startsimulationjobbatch } from './modules/startsimulationjobbatch'
import { syncdeploymentjob } from './modules/syncdeploymentjob'
import { updaterobotapplication } from './modules/updaterobotapplication'
import { updatesimulationapplication } from './modules/updatesimulationapplication'
import { updateworldtemplate } from './modules/updateworldtemplate'

export const app = new Elysia()
  .use(batchdeleteworlds)
  .use(batchdescribesimulationjob)
  .use(canceldeploymentjob)
  .use(cancelsimulationjob)
  .use(cancelsimulationjobbatch)
  .use(cancelworldexportjob)
  .use(cancelworldgenerationjob)
  .use(createdeploymentjob)
  .use(createfleet)
  .use(createrobot)
  .use(createrobotapplication)
  .use(createrobotapplicationversion)
  .use(createsimulationapplication)
  .use(createsimulationapplicationversion)
  .use(createsimulationjob)
  .use(createworldexportjob)
  .use(createworldgenerationjob)
  .use(createworldtemplate)
  .use(deletefleet)
  .use(deleterobot)
  .use(deleterobotapplication)
  .use(deletesimulationapplication)
  .use(deleteworldtemplate)
  .use(deregisterrobot)
  .use(describedeploymentjob)
  .use(describefleet)
  .use(describerobot)
  .use(describerobotapplication)
  .use(describesimulationapplication)
  .use(describesimulationjob)
  .use(describesimulationjobbatch)
  .use(describeworld)
  .use(describeworldexportjob)
  .use(describeworldgenerationjob)
  .use(describeworldtemplate)
  .use(getworldtemplatebody)
  .use(listdeploymentjobs)
  .use(listfleets)
  .use(listrobotapplications)
  .use(listrobots)
  .use(listsimulationapplications)
  .use(listsimulationjobbatches)
  .use(listsimulationjobs)
  .use(tags)
  .use(listworldexportjobs)
  .use(listworldgenerationjobs)
  .use(listworldtemplates)
  .use(listworlds)
  .use(registerrobot)
  .use(restartsimulationjob)
  .use(startsimulationjobbatch)
  .use(syncdeploymentjob)
  .use(updaterobotapplication)
  .use(updatesimulationapplication)
  .use(updateworldtemplate)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

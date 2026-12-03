import { Elysia } from 'elysia'
import { createreplicationset } from './modules/createreplicationset'
import { createresponseplan } from './modules/createresponseplan'
import { createtimelineevent } from './modules/createtimelineevent'
import { deleteincidentrecord } from './modules/deleteincidentrecord'
import { deletereplicationsetArn } from './modules/deletereplicationsetArn'
import { deleteresourcepolicy } from './modules/deleteresourcepolicy'
import { deleteresponseplan } from './modules/deleteresponseplan'
import { deletetimelineevent } from './modules/deletetimelineevent'
import { getincidentrecordArn } from './modules/getincidentrecordArn'
import { getreplicationsetArn } from './modules/getreplicationsetArn'
import { getresourcepoliciesResourcearn } from './modules/getresourcepoliciesResourcearn'
import { getresponseplanArn } from './modules/getresponseplanArn'
import { gettimelineeventEventidIncidentrecordarn } from './modules/gettimelineeventEventidIncidentrecordarn'
import { listincidentrecords } from './modules/listincidentrecords'
import { listrelateditems } from './modules/listrelateditems'
import { listreplicationsets } from './modules/listreplicationsets'
import { listresponseplans } from './modules/listresponseplans'
import { tags } from './modules/tags'
import { listtimelineevents } from './modules/listtimelineevents'
import { putresourcepolicy } from './modules/putresourcepolicy'
import { startincident } from './modules/startincident'
import { updatedeletionprotection } from './modules/updatedeletionprotection'
import { updateincidentrecord } from './modules/updateincidentrecord'
import { updaterelateditems } from './modules/updaterelateditems'
import { updatereplicationset } from './modules/updatereplicationset'
import { updateresponseplan } from './modules/updateresponseplan'
import { updatetimelineevent } from './modules/updatetimelineevent'

export const app = new Elysia()
  .use(createreplicationset)
  .use(createresponseplan)
  .use(createtimelineevent)
  .use(deleteincidentrecord)
  .use(deletereplicationsetArn)
  .use(deleteresourcepolicy)
  .use(deleteresponseplan)
  .use(deletetimelineevent)
  .use(getincidentrecordArn)
  .use(getreplicationsetArn)
  .use(getresourcepoliciesResourcearn)
  .use(getresponseplanArn)
  .use(gettimelineeventEventidIncidentrecordarn)
  .use(listincidentrecords)
  .use(listrelateditems)
  .use(listreplicationsets)
  .use(listresponseplans)
  .use(tags)
  .use(listtimelineevents)
  .use(putresourcepolicy)
  .use(startincident)
  .use(updatedeletionprotection)
  .use(updateincidentrecord)
  .use(updaterelateditems)
  .use(updatereplicationset)
  .use(updateresponseplan)
  .use(updatetimelineevent)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

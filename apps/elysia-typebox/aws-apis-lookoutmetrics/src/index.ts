import { Elysia } from 'elysia'
import { activateanomalydetector } from './modules/activateanomalydetector'
import { backtestanomalydetector } from './modules/backtestanomalydetector'
import { createalert } from './modules/createalert'
import { createanomalydetector } from './modules/createanomalydetector'
import { createmetricset } from './modules/createmetricset'
import { deactivateanomalydetector } from './modules/deactivateanomalydetector'
import { deletealert } from './modules/deletealert'
import { deleteanomalydetector } from './modules/deleteanomalydetector'
import { describealert } from './modules/describealert'
import { describeanomalydetectionexecutions } from './modules/describeanomalydetectionexecutions'
import { describeanomalydetector } from './modules/describeanomalydetector'
import { describemetricset } from './modules/describemetricset'
import { detectmetricsetconfig } from './modules/detectmetricsetconfig'
import { getanomalygroup } from './modules/getanomalygroup'
import { getdataqualitymetrics } from './modules/getdataqualitymetrics'
import { getfeedback } from './modules/getfeedback'
import { getsampledata } from './modules/getsampledata'
import { listalerts } from './modules/listalerts'
import { listanomalydetectors } from './modules/listanomalydetectors'
import { listanomalygrouprelatedmetrics } from './modules/listanomalygrouprelatedmetrics'
import { listanomalygroupsummaries } from './modules/listanomalygroupsummaries'
import { listanomalygrouptimeseries } from './modules/listanomalygrouptimeseries'
import { listmetricsets } from './modules/listmetricsets'
import { tags } from './modules/tags'
import { putfeedback } from './modules/putfeedback'
import { updatealert } from './modules/updatealert'
import { updateanomalydetector } from './modules/updateanomalydetector'
import { updatemetricset } from './modules/updatemetricset'

export const app = new Elysia()
  .use(activateanomalydetector)
  .use(backtestanomalydetector)
  .use(createalert)
  .use(createanomalydetector)
  .use(createmetricset)
  .use(deactivateanomalydetector)
  .use(deletealert)
  .use(deleteanomalydetector)
  .use(describealert)
  .use(describeanomalydetectionexecutions)
  .use(describeanomalydetector)
  .use(describemetricset)
  .use(detectmetricsetconfig)
  .use(getanomalygroup)
  .use(getdataqualitymetrics)
  .use(getfeedback)
  .use(getsampledata)
  .use(listalerts)
  .use(listanomalydetectors)
  .use(listanomalygrouprelatedmetrics)
  .use(listanomalygroupsummaries)
  .use(listanomalygrouptimeseries)
  .use(listmetricsets)
  .use(tags)
  .use(putfeedback)
  .use(updatealert)
  .use(updateanomalydetector)
  .use(updatemetricset)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

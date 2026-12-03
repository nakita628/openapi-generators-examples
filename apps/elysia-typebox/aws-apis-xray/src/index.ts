import { Elysia } from 'elysia'
import { traces } from './modules/traces'
import { creategroup } from './modules/creategroup'
import { createsamplingrule } from './modules/createsamplingrule'
import { deletegroup } from './modules/deletegroup'
import { deleteresourcepolicy } from './modules/deleteresourcepolicy'
import { deletesamplingrule } from './modules/deletesamplingrule'
import { encryptionconfig } from './modules/encryptionconfig'
import { getgroup } from './modules/getgroup'
import { groups } from './modules/groups'
import { insight } from './modules/insight'
import { insightevents } from './modules/insightevents'
import { insightimpactgraph } from './modules/insightimpactgraph'
import { insightsummaries } from './modules/insightsummaries'
import { getsamplingrules } from './modules/getsamplingrules'
import { samplingstatisticsummaries } from './modules/samplingstatisticsummaries'
import { samplingtargets } from './modules/samplingtargets'
import { servicegraph } from './modules/servicegraph'
import { timeseriesservicestatistics } from './modules/timeseriesservicestatistics'
import { tracegraph } from './modules/tracegraph'
import { tracesummaries } from './modules/tracesummaries'
import { listresourcepolicies } from './modules/listresourcepolicies'
import { listtagsforresource } from './modules/listtagsforresource'
import { putencryptionconfig } from './modules/putencryptionconfig'
import { putresourcepolicy } from './modules/putresourcepolicy'
import { telemetryrecords } from './modules/telemetryrecords'
import { tracesegments } from './modules/tracesegments'
import { tagresource } from './modules/tagresource'
import { untagresource } from './modules/untagresource'
import { updategroup } from './modules/updategroup'
import { updatesamplingrule } from './modules/updatesamplingrule'

export const app = new Elysia()
  .use(traces)
  .use(creategroup)
  .use(createsamplingrule)
  .use(deletegroup)
  .use(deleteresourcepolicy)
  .use(deletesamplingrule)
  .use(encryptionconfig)
  .use(getgroup)
  .use(groups)
  .use(insight)
  .use(insightevents)
  .use(insightimpactgraph)
  .use(insightsummaries)
  .use(getsamplingrules)
  .use(samplingstatisticsummaries)
  .use(samplingtargets)
  .use(servicegraph)
  .use(timeseriesservicestatistics)
  .use(tracegraph)
  .use(tracesummaries)
  .use(listresourcepolicies)
  .use(listtagsforresource)
  .use(putencryptionconfig)
  .use(putresourcepolicy)
  .use(telemetryrecords)
  .use(tracesegments)
  .use(tagresource)
  .use(untagresource)
  .use(updategroup)
  .use(updatesamplingrule)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

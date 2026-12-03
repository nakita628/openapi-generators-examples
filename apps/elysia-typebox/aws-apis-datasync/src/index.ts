import { Elysia } from 'elysia'
import { xAmzTargetFmrsserviceCanceltaskexecution } from './modules/xAmzTargetFmrsserviceCanceltaskexecution'
import { xAmzTargetFmrsserviceCreateagent } from './modules/xAmzTargetFmrsserviceCreateagent'
import { xAmzTargetFmrsserviceCreatelocationefs } from './modules/xAmzTargetFmrsserviceCreatelocationefs'
import { xAmzTargetFmrsserviceCreatelocationfsxlustre } from './modules/xAmzTargetFmrsserviceCreatelocationfsxlustre'
import { xAmzTargetFmrsserviceCreatelocationfsxontap } from './modules/xAmzTargetFmrsserviceCreatelocationfsxontap'
import { xAmzTargetFmrsserviceCreatelocationfsxopenzfs } from './modules/xAmzTargetFmrsserviceCreatelocationfsxopenzfs'
import { xAmzTargetFmrsserviceCreatelocationfsxwindows } from './modules/xAmzTargetFmrsserviceCreatelocationfsxwindows'
import { xAmzTargetFmrsserviceCreatelocationhdfs } from './modules/xAmzTargetFmrsserviceCreatelocationhdfs'
import { xAmzTargetFmrsserviceCreatelocationnfs } from './modules/xAmzTargetFmrsserviceCreatelocationnfs'
import { xAmzTargetFmrsserviceCreatelocationobjectstorage } from './modules/xAmzTargetFmrsserviceCreatelocationobjectstorage'
import { xAmzTargetFmrsserviceCreatelocations3 } from './modules/xAmzTargetFmrsserviceCreatelocations3'
import { xAmzTargetFmrsserviceCreatelocationsmb } from './modules/xAmzTargetFmrsserviceCreatelocationsmb'
import { xAmzTargetFmrsserviceCreatetask } from './modules/xAmzTargetFmrsserviceCreatetask'
import { xAmzTargetFmrsserviceDeleteagent } from './modules/xAmzTargetFmrsserviceDeleteagent'
import { xAmzTargetFmrsserviceDeletelocation } from './modules/xAmzTargetFmrsserviceDeletelocation'
import { xAmzTargetFmrsserviceDeletetask } from './modules/xAmzTargetFmrsserviceDeletetask'
import { xAmzTargetFmrsserviceDescribeagent } from './modules/xAmzTargetFmrsserviceDescribeagent'
import { xAmzTargetFmrsserviceDescribelocationefs } from './modules/xAmzTargetFmrsserviceDescribelocationefs'
import { xAmzTargetFmrsserviceDescribelocationfsxlustre } from './modules/xAmzTargetFmrsserviceDescribelocationfsxlustre'
import { xAmzTargetFmrsserviceDescribelocationfsxontap } from './modules/xAmzTargetFmrsserviceDescribelocationfsxontap'
import { xAmzTargetFmrsserviceDescribelocationfsxopenzfs } from './modules/xAmzTargetFmrsserviceDescribelocationfsxopenzfs'
import { xAmzTargetFmrsserviceDescribelocationfsxwindows } from './modules/xAmzTargetFmrsserviceDescribelocationfsxwindows'
import { xAmzTargetFmrsserviceDescribelocationhdfs } from './modules/xAmzTargetFmrsserviceDescribelocationhdfs'
import { xAmzTargetFmrsserviceDescribelocationnfs } from './modules/xAmzTargetFmrsserviceDescribelocationnfs'
import { xAmzTargetFmrsserviceDescribelocationobjectstorage } from './modules/xAmzTargetFmrsserviceDescribelocationobjectstorage'
import { xAmzTargetFmrsserviceDescribelocations3 } from './modules/xAmzTargetFmrsserviceDescribelocations3'
import { xAmzTargetFmrsserviceDescribelocationsmb } from './modules/xAmzTargetFmrsserviceDescribelocationsmb'
import { xAmzTargetFmrsserviceDescribetask } from './modules/xAmzTargetFmrsserviceDescribetask'
import { xAmzTargetFmrsserviceDescribetaskexecution } from './modules/xAmzTargetFmrsserviceDescribetaskexecution'
import { xAmzTargetFmrsserviceListagents } from './modules/xAmzTargetFmrsserviceListagents'
import { xAmzTargetFmrsserviceListlocations } from './modules/xAmzTargetFmrsserviceListlocations'
import { xAmzTargetFmrsserviceListtagsforresource } from './modules/xAmzTargetFmrsserviceListtagsforresource'
import { xAmzTargetFmrsserviceListtaskexecutions } from './modules/xAmzTargetFmrsserviceListtaskexecutions'
import { xAmzTargetFmrsserviceListtasks } from './modules/xAmzTargetFmrsserviceListtasks'
import { xAmzTargetFmrsserviceStarttaskexecution } from './modules/xAmzTargetFmrsserviceStarttaskexecution'
import { xAmzTargetFmrsserviceTagresource } from './modules/xAmzTargetFmrsserviceTagresource'
import { xAmzTargetFmrsserviceUntagresource } from './modules/xAmzTargetFmrsserviceUntagresource'
import { xAmzTargetFmrsserviceUpdateagent } from './modules/xAmzTargetFmrsserviceUpdateagent'
import { xAmzTargetFmrsserviceUpdatelocationhdfs } from './modules/xAmzTargetFmrsserviceUpdatelocationhdfs'
import { xAmzTargetFmrsserviceUpdatelocationnfs } from './modules/xAmzTargetFmrsserviceUpdatelocationnfs'
import { xAmzTargetFmrsserviceUpdatelocationobjectstorage } from './modules/xAmzTargetFmrsserviceUpdatelocationobjectstorage'
import { xAmzTargetFmrsserviceUpdatelocationsmb } from './modules/xAmzTargetFmrsserviceUpdatelocationsmb'
import { xAmzTargetFmrsserviceUpdatetask } from './modules/xAmzTargetFmrsserviceUpdatetask'
import { xAmzTargetFmrsserviceUpdatetaskexecution } from './modules/xAmzTargetFmrsserviceUpdatetaskexecution'

export const app = new Elysia()
  .use(xAmzTargetFmrsserviceCanceltaskexecution)
  .use(xAmzTargetFmrsserviceCreateagent)
  .use(xAmzTargetFmrsserviceCreatelocationefs)
  .use(xAmzTargetFmrsserviceCreatelocationfsxlustre)
  .use(xAmzTargetFmrsserviceCreatelocationfsxontap)
  .use(xAmzTargetFmrsserviceCreatelocationfsxopenzfs)
  .use(xAmzTargetFmrsserviceCreatelocationfsxwindows)
  .use(xAmzTargetFmrsserviceCreatelocationhdfs)
  .use(xAmzTargetFmrsserviceCreatelocationnfs)
  .use(xAmzTargetFmrsserviceCreatelocationobjectstorage)
  .use(xAmzTargetFmrsserviceCreatelocations3)
  .use(xAmzTargetFmrsserviceCreatelocationsmb)
  .use(xAmzTargetFmrsserviceCreatetask)
  .use(xAmzTargetFmrsserviceDeleteagent)
  .use(xAmzTargetFmrsserviceDeletelocation)
  .use(xAmzTargetFmrsserviceDeletetask)
  .use(xAmzTargetFmrsserviceDescribeagent)
  .use(xAmzTargetFmrsserviceDescribelocationefs)
  .use(xAmzTargetFmrsserviceDescribelocationfsxlustre)
  .use(xAmzTargetFmrsserviceDescribelocationfsxontap)
  .use(xAmzTargetFmrsserviceDescribelocationfsxopenzfs)
  .use(xAmzTargetFmrsserviceDescribelocationfsxwindows)
  .use(xAmzTargetFmrsserviceDescribelocationhdfs)
  .use(xAmzTargetFmrsserviceDescribelocationnfs)
  .use(xAmzTargetFmrsserviceDescribelocationobjectstorage)
  .use(xAmzTargetFmrsserviceDescribelocations3)
  .use(xAmzTargetFmrsserviceDescribelocationsmb)
  .use(xAmzTargetFmrsserviceDescribetask)
  .use(xAmzTargetFmrsserviceDescribetaskexecution)
  .use(xAmzTargetFmrsserviceListagents)
  .use(xAmzTargetFmrsserviceListlocations)
  .use(xAmzTargetFmrsserviceListtagsforresource)
  .use(xAmzTargetFmrsserviceListtaskexecutions)
  .use(xAmzTargetFmrsserviceListtasks)
  .use(xAmzTargetFmrsserviceStarttaskexecution)
  .use(xAmzTargetFmrsserviceTagresource)
  .use(xAmzTargetFmrsserviceUntagresource)
  .use(xAmzTargetFmrsserviceUpdateagent)
  .use(xAmzTargetFmrsserviceUpdatelocationhdfs)
  .use(xAmzTargetFmrsserviceUpdatelocationnfs)
  .use(xAmzTargetFmrsserviceUpdatelocationobjectstorage)
  .use(xAmzTargetFmrsserviceUpdatelocationsmb)
  .use(xAmzTargetFmrsserviceUpdatetask)
  .use(xAmzTargetFmrsserviceUpdatetaskexecution)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

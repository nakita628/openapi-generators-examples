import { Elysia } from 'elysia'
import { xAmzTargetHealthlakeCreatefhirdatastore } from './modules/xAmzTargetHealthlakeCreatefhirdatastore'
import { xAmzTargetHealthlakeDeletefhirdatastore } from './modules/xAmzTargetHealthlakeDeletefhirdatastore'
import { xAmzTargetHealthlakeDescribefhirdatastore } from './modules/xAmzTargetHealthlakeDescribefhirdatastore'
import { xAmzTargetHealthlakeDescribefhirexportjob } from './modules/xAmzTargetHealthlakeDescribefhirexportjob'
import { xAmzTargetHealthlakeDescribefhirimportjob } from './modules/xAmzTargetHealthlakeDescribefhirimportjob'
import { xAmzTargetHealthlakeListfhirdatastores } from './modules/xAmzTargetHealthlakeListfhirdatastores'
import { xAmzTargetHealthlakeListfhirexportjobs } from './modules/xAmzTargetHealthlakeListfhirexportjobs'
import { xAmzTargetHealthlakeListfhirimportjobs } from './modules/xAmzTargetHealthlakeListfhirimportjobs'
import { xAmzTargetHealthlakeListtagsforresource } from './modules/xAmzTargetHealthlakeListtagsforresource'
import { xAmzTargetHealthlakeStartfhirexportjob } from './modules/xAmzTargetHealthlakeStartfhirexportjob'
import { xAmzTargetHealthlakeStartfhirimportjob } from './modules/xAmzTargetHealthlakeStartfhirimportjob'
import { xAmzTargetHealthlakeTagresource } from './modules/xAmzTargetHealthlakeTagresource'
import { xAmzTargetHealthlakeUntagresource } from './modules/xAmzTargetHealthlakeUntagresource'

export const app = new Elysia()
  .use(xAmzTargetHealthlakeCreatefhirdatastore)
  .use(xAmzTargetHealthlakeDeletefhirdatastore)
  .use(xAmzTargetHealthlakeDescribefhirdatastore)
  .use(xAmzTargetHealthlakeDescribefhirexportjob)
  .use(xAmzTargetHealthlakeDescribefhirimportjob)
  .use(xAmzTargetHealthlakeListfhirdatastores)
  .use(xAmzTargetHealthlakeListfhirexportjobs)
  .use(xAmzTargetHealthlakeListfhirimportjobs)
  .use(xAmzTargetHealthlakeListtagsforresource)
  .use(xAmzTargetHealthlakeStartfhirexportjob)
  .use(xAmzTargetHealthlakeStartfhirimportjob)
  .use(xAmzTargetHealthlakeTagresource)
  .use(xAmzTargetHealthlakeUntagresource)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

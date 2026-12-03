import { Elysia } from 'elysia'
import { xAmzTargetCodebuild20161006Batchdeletebuilds } from './modules/xAmzTargetCodebuild20161006Batchdeletebuilds'
import { xAmzTargetCodebuild20161006Batchgetbuildbatches } from './modules/xAmzTargetCodebuild20161006Batchgetbuildbatches'
import { xAmzTargetCodebuild20161006Batchgetbuilds } from './modules/xAmzTargetCodebuild20161006Batchgetbuilds'
import { xAmzTargetCodebuild20161006Batchgetprojects } from './modules/xAmzTargetCodebuild20161006Batchgetprojects'
import { xAmzTargetCodebuild20161006Batchgetreportgroups } from './modules/xAmzTargetCodebuild20161006Batchgetreportgroups'
import { xAmzTargetCodebuild20161006Batchgetreports } from './modules/xAmzTargetCodebuild20161006Batchgetreports'
import { xAmzTargetCodebuild20161006Createproject } from './modules/xAmzTargetCodebuild20161006Createproject'
import { xAmzTargetCodebuild20161006Createreportgroup } from './modules/xAmzTargetCodebuild20161006Createreportgroup'
import { xAmzTargetCodebuild20161006Createwebhook } from './modules/xAmzTargetCodebuild20161006Createwebhook'
import { xAmzTargetCodebuild20161006Deletebuildbatch } from './modules/xAmzTargetCodebuild20161006Deletebuildbatch'
import { xAmzTargetCodebuild20161006Deleteproject } from './modules/xAmzTargetCodebuild20161006Deleteproject'
import { xAmzTargetCodebuild20161006Deletereport } from './modules/xAmzTargetCodebuild20161006Deletereport'
import { xAmzTargetCodebuild20161006Deletereportgroup } from './modules/xAmzTargetCodebuild20161006Deletereportgroup'
import { xAmzTargetCodebuild20161006Deleteresourcepolicy } from './modules/xAmzTargetCodebuild20161006Deleteresourcepolicy'
import { xAmzTargetCodebuild20161006Deletesourcecredentials } from './modules/xAmzTargetCodebuild20161006Deletesourcecredentials'
import { xAmzTargetCodebuild20161006Deletewebhook } from './modules/xAmzTargetCodebuild20161006Deletewebhook'
import { xAmzTargetCodebuild20161006Describecodecoverages } from './modules/xAmzTargetCodebuild20161006Describecodecoverages'
import { xAmzTargetCodebuild20161006Describetestcases } from './modules/xAmzTargetCodebuild20161006Describetestcases'
import { xAmzTargetCodebuild20161006Getreportgrouptrend } from './modules/xAmzTargetCodebuild20161006Getreportgrouptrend'
import { xAmzTargetCodebuild20161006Getresourcepolicy } from './modules/xAmzTargetCodebuild20161006Getresourcepolicy'
import { xAmzTargetCodebuild20161006Importsourcecredentials } from './modules/xAmzTargetCodebuild20161006Importsourcecredentials'
import { xAmzTargetCodebuild20161006Invalidateprojectcache } from './modules/xAmzTargetCodebuild20161006Invalidateprojectcache'
import { xAmzTargetCodebuild20161006Listbuildbatches } from './modules/xAmzTargetCodebuild20161006Listbuildbatches'
import { xAmzTargetCodebuild20161006Listbuildbatchesforproject } from './modules/xAmzTargetCodebuild20161006Listbuildbatchesforproject'
import { xAmzTargetCodebuild20161006Listbuilds } from './modules/xAmzTargetCodebuild20161006Listbuilds'
import { xAmzTargetCodebuild20161006Listbuildsforproject } from './modules/xAmzTargetCodebuild20161006Listbuildsforproject'
import { xAmzTargetCodebuild20161006Listcuratedenvironmentimages } from './modules/xAmzTargetCodebuild20161006Listcuratedenvironmentimages'
import { xAmzTargetCodebuild20161006Listprojects } from './modules/xAmzTargetCodebuild20161006Listprojects'
import { xAmzTargetCodebuild20161006Listreportgroups } from './modules/xAmzTargetCodebuild20161006Listreportgroups'
import { xAmzTargetCodebuild20161006Listreports } from './modules/xAmzTargetCodebuild20161006Listreports'
import { xAmzTargetCodebuild20161006Listreportsforreportgroup } from './modules/xAmzTargetCodebuild20161006Listreportsforreportgroup'
import { xAmzTargetCodebuild20161006Listsharedprojects } from './modules/xAmzTargetCodebuild20161006Listsharedprojects'
import { xAmzTargetCodebuild20161006Listsharedreportgroups } from './modules/xAmzTargetCodebuild20161006Listsharedreportgroups'
import { xAmzTargetCodebuild20161006Listsourcecredentials } from './modules/xAmzTargetCodebuild20161006Listsourcecredentials'
import { xAmzTargetCodebuild20161006Putresourcepolicy } from './modules/xAmzTargetCodebuild20161006Putresourcepolicy'
import { xAmzTargetCodebuild20161006Retrybuild } from './modules/xAmzTargetCodebuild20161006Retrybuild'
import { xAmzTargetCodebuild20161006Retrybuildbatch } from './modules/xAmzTargetCodebuild20161006Retrybuildbatch'
import { xAmzTargetCodebuild20161006Startbuild } from './modules/xAmzTargetCodebuild20161006Startbuild'
import { xAmzTargetCodebuild20161006Startbuildbatch } from './modules/xAmzTargetCodebuild20161006Startbuildbatch'
import { xAmzTargetCodebuild20161006Stopbuild } from './modules/xAmzTargetCodebuild20161006Stopbuild'
import { xAmzTargetCodebuild20161006Stopbuildbatch } from './modules/xAmzTargetCodebuild20161006Stopbuildbatch'
import { xAmzTargetCodebuild20161006Updateproject } from './modules/xAmzTargetCodebuild20161006Updateproject'
import { xAmzTargetCodebuild20161006Updateprojectvisibility } from './modules/xAmzTargetCodebuild20161006Updateprojectvisibility'
import { xAmzTargetCodebuild20161006Updatereportgroup } from './modules/xAmzTargetCodebuild20161006Updatereportgroup'
import { xAmzTargetCodebuild20161006Updatewebhook } from './modules/xAmzTargetCodebuild20161006Updatewebhook'

export const app = new Elysia()
  .use(xAmzTargetCodebuild20161006Batchdeletebuilds)
  .use(xAmzTargetCodebuild20161006Batchgetbuildbatches)
  .use(xAmzTargetCodebuild20161006Batchgetbuilds)
  .use(xAmzTargetCodebuild20161006Batchgetprojects)
  .use(xAmzTargetCodebuild20161006Batchgetreportgroups)
  .use(xAmzTargetCodebuild20161006Batchgetreports)
  .use(xAmzTargetCodebuild20161006Createproject)
  .use(xAmzTargetCodebuild20161006Createreportgroup)
  .use(xAmzTargetCodebuild20161006Createwebhook)
  .use(xAmzTargetCodebuild20161006Deletebuildbatch)
  .use(xAmzTargetCodebuild20161006Deleteproject)
  .use(xAmzTargetCodebuild20161006Deletereport)
  .use(xAmzTargetCodebuild20161006Deletereportgroup)
  .use(xAmzTargetCodebuild20161006Deleteresourcepolicy)
  .use(xAmzTargetCodebuild20161006Deletesourcecredentials)
  .use(xAmzTargetCodebuild20161006Deletewebhook)
  .use(xAmzTargetCodebuild20161006Describecodecoverages)
  .use(xAmzTargetCodebuild20161006Describetestcases)
  .use(xAmzTargetCodebuild20161006Getreportgrouptrend)
  .use(xAmzTargetCodebuild20161006Getresourcepolicy)
  .use(xAmzTargetCodebuild20161006Importsourcecredentials)
  .use(xAmzTargetCodebuild20161006Invalidateprojectcache)
  .use(xAmzTargetCodebuild20161006Listbuildbatches)
  .use(xAmzTargetCodebuild20161006Listbuildbatchesforproject)
  .use(xAmzTargetCodebuild20161006Listbuilds)
  .use(xAmzTargetCodebuild20161006Listbuildsforproject)
  .use(xAmzTargetCodebuild20161006Listcuratedenvironmentimages)
  .use(xAmzTargetCodebuild20161006Listprojects)
  .use(xAmzTargetCodebuild20161006Listreportgroups)
  .use(xAmzTargetCodebuild20161006Listreports)
  .use(xAmzTargetCodebuild20161006Listreportsforreportgroup)
  .use(xAmzTargetCodebuild20161006Listsharedprojects)
  .use(xAmzTargetCodebuild20161006Listsharedreportgroups)
  .use(xAmzTargetCodebuild20161006Listsourcecredentials)
  .use(xAmzTargetCodebuild20161006Putresourcepolicy)
  .use(xAmzTargetCodebuild20161006Retrybuild)
  .use(xAmzTargetCodebuild20161006Retrybuildbatch)
  .use(xAmzTargetCodebuild20161006Startbuild)
  .use(xAmzTargetCodebuild20161006Startbuildbatch)
  .use(xAmzTargetCodebuild20161006Stopbuild)
  .use(xAmzTargetCodebuild20161006Stopbuildbatch)
  .use(xAmzTargetCodebuild20161006Updateproject)
  .use(xAmzTargetCodebuild20161006Updateprojectvisibility)
  .use(xAmzTargetCodebuild20161006Updatereportgroup)
  .use(xAmzTargetCodebuild20161006Updatewebhook)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

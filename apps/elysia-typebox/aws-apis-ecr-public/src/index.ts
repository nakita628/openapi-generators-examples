import { Elysia } from 'elysia'
import { xAmzTargetSpencerfrontendserviceBatchchecklayeravailability } from './modules/xAmzTargetSpencerfrontendserviceBatchchecklayeravailability'
import { xAmzTargetSpencerfrontendserviceBatchdeleteimage } from './modules/xAmzTargetSpencerfrontendserviceBatchdeleteimage'
import { xAmzTargetSpencerfrontendserviceCompletelayerupload } from './modules/xAmzTargetSpencerfrontendserviceCompletelayerupload'
import { xAmzTargetSpencerfrontendserviceCreaterepository } from './modules/xAmzTargetSpencerfrontendserviceCreaterepository'
import { xAmzTargetSpencerfrontendserviceDeleterepository } from './modules/xAmzTargetSpencerfrontendserviceDeleterepository'
import { xAmzTargetSpencerfrontendserviceDeleterepositorypolicy } from './modules/xAmzTargetSpencerfrontendserviceDeleterepositorypolicy'
import { xAmzTargetSpencerfrontendserviceDescribeimagetags } from './modules/xAmzTargetSpencerfrontendserviceDescribeimagetags'
import { xAmzTargetSpencerfrontendserviceDescribeimages } from './modules/xAmzTargetSpencerfrontendserviceDescribeimages'
import { xAmzTargetSpencerfrontendserviceDescriberegistries } from './modules/xAmzTargetSpencerfrontendserviceDescriberegistries'
import { xAmzTargetSpencerfrontendserviceDescriberepositories } from './modules/xAmzTargetSpencerfrontendserviceDescriberepositories'
import { xAmzTargetSpencerfrontendserviceGetauthorizationtoken } from './modules/xAmzTargetSpencerfrontendserviceGetauthorizationtoken'
import { xAmzTargetSpencerfrontendserviceGetregistrycatalogdata } from './modules/xAmzTargetSpencerfrontendserviceGetregistrycatalogdata'
import { xAmzTargetSpencerfrontendserviceGetrepositorycatalogdata } from './modules/xAmzTargetSpencerfrontendserviceGetrepositorycatalogdata'
import { xAmzTargetSpencerfrontendserviceGetrepositorypolicy } from './modules/xAmzTargetSpencerfrontendserviceGetrepositorypolicy'
import { xAmzTargetSpencerfrontendserviceInitiatelayerupload } from './modules/xAmzTargetSpencerfrontendserviceInitiatelayerupload'
import { xAmzTargetSpencerfrontendserviceListtagsforresource } from './modules/xAmzTargetSpencerfrontendserviceListtagsforresource'
import { xAmzTargetSpencerfrontendservicePutimage } from './modules/xAmzTargetSpencerfrontendservicePutimage'
import { xAmzTargetSpencerfrontendservicePutregistrycatalogdata } from './modules/xAmzTargetSpencerfrontendservicePutregistrycatalogdata'
import { xAmzTargetSpencerfrontendservicePutrepositorycatalogdata } from './modules/xAmzTargetSpencerfrontendservicePutrepositorycatalogdata'
import { xAmzTargetSpencerfrontendserviceSetrepositorypolicy } from './modules/xAmzTargetSpencerfrontendserviceSetrepositorypolicy'
import { xAmzTargetSpencerfrontendserviceTagresource } from './modules/xAmzTargetSpencerfrontendserviceTagresource'
import { xAmzTargetSpencerfrontendserviceUntagresource } from './modules/xAmzTargetSpencerfrontendserviceUntagresource'
import { xAmzTargetSpencerfrontendserviceUploadlayerpart } from './modules/xAmzTargetSpencerfrontendserviceUploadlayerpart'

export const app = new Elysia()
  .use(xAmzTargetSpencerfrontendserviceBatchchecklayeravailability)
  .use(xAmzTargetSpencerfrontendserviceBatchdeleteimage)
  .use(xAmzTargetSpencerfrontendserviceCompletelayerupload)
  .use(xAmzTargetSpencerfrontendserviceCreaterepository)
  .use(xAmzTargetSpencerfrontendserviceDeleterepository)
  .use(xAmzTargetSpencerfrontendserviceDeleterepositorypolicy)
  .use(xAmzTargetSpencerfrontendserviceDescribeimagetags)
  .use(xAmzTargetSpencerfrontendserviceDescribeimages)
  .use(xAmzTargetSpencerfrontendserviceDescriberegistries)
  .use(xAmzTargetSpencerfrontendserviceDescriberepositories)
  .use(xAmzTargetSpencerfrontendserviceGetauthorizationtoken)
  .use(xAmzTargetSpencerfrontendserviceGetregistrycatalogdata)
  .use(xAmzTargetSpencerfrontendserviceGetrepositorycatalogdata)
  .use(xAmzTargetSpencerfrontendserviceGetrepositorypolicy)
  .use(xAmzTargetSpencerfrontendserviceInitiatelayerupload)
  .use(xAmzTargetSpencerfrontendserviceListtagsforresource)
  .use(xAmzTargetSpencerfrontendservicePutimage)
  .use(xAmzTargetSpencerfrontendservicePutregistrycatalogdata)
  .use(xAmzTargetSpencerfrontendservicePutrepositorycatalogdata)
  .use(xAmzTargetSpencerfrontendserviceSetrepositorypolicy)
  .use(xAmzTargetSpencerfrontendserviceTagresource)
  .use(xAmzTargetSpencerfrontendserviceUntagresource)
  .use(xAmzTargetSpencerfrontendserviceUploadlayerpart)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

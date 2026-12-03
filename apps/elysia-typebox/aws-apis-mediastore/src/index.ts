import { Elysia } from 'elysia'
import { xAmzTargetMediastore20170901Createcontainer } from './modules/xAmzTargetMediastore20170901Createcontainer'
import { xAmzTargetMediastore20170901Deletecontainer } from './modules/xAmzTargetMediastore20170901Deletecontainer'
import { xAmzTargetMediastore20170901Deletecontainerpolicy } from './modules/xAmzTargetMediastore20170901Deletecontainerpolicy'
import { xAmzTargetMediastore20170901Deletecorspolicy } from './modules/xAmzTargetMediastore20170901Deletecorspolicy'
import { xAmzTargetMediastore20170901Deletelifecyclepolicy } from './modules/xAmzTargetMediastore20170901Deletelifecyclepolicy'
import { xAmzTargetMediastore20170901Deletemetricpolicy } from './modules/xAmzTargetMediastore20170901Deletemetricpolicy'
import { xAmzTargetMediastore20170901Describecontainer } from './modules/xAmzTargetMediastore20170901Describecontainer'
import { xAmzTargetMediastore20170901Getcontainerpolicy } from './modules/xAmzTargetMediastore20170901Getcontainerpolicy'
import { xAmzTargetMediastore20170901Getcorspolicy } from './modules/xAmzTargetMediastore20170901Getcorspolicy'
import { xAmzTargetMediastore20170901Getlifecyclepolicy } from './modules/xAmzTargetMediastore20170901Getlifecyclepolicy'
import { xAmzTargetMediastore20170901Getmetricpolicy } from './modules/xAmzTargetMediastore20170901Getmetricpolicy'
import { xAmzTargetMediastore20170901Listcontainers } from './modules/xAmzTargetMediastore20170901Listcontainers'
import { xAmzTargetMediastore20170901Listtagsforresource } from './modules/xAmzTargetMediastore20170901Listtagsforresource'
import { xAmzTargetMediastore20170901Putcontainerpolicy } from './modules/xAmzTargetMediastore20170901Putcontainerpolicy'
import { xAmzTargetMediastore20170901Putcorspolicy } from './modules/xAmzTargetMediastore20170901Putcorspolicy'
import { xAmzTargetMediastore20170901Putlifecyclepolicy } from './modules/xAmzTargetMediastore20170901Putlifecyclepolicy'
import { xAmzTargetMediastore20170901Putmetricpolicy } from './modules/xAmzTargetMediastore20170901Putmetricpolicy'
import { xAmzTargetMediastore20170901Startaccesslogging } from './modules/xAmzTargetMediastore20170901Startaccesslogging'
import { xAmzTargetMediastore20170901Stopaccesslogging } from './modules/xAmzTargetMediastore20170901Stopaccesslogging'
import { xAmzTargetMediastore20170901Tagresource } from './modules/xAmzTargetMediastore20170901Tagresource'
import { xAmzTargetMediastore20170901Untagresource } from './modules/xAmzTargetMediastore20170901Untagresource'

export const app = new Elysia()
  .use(xAmzTargetMediastore20170901Createcontainer)
  .use(xAmzTargetMediastore20170901Deletecontainer)
  .use(xAmzTargetMediastore20170901Deletecontainerpolicy)
  .use(xAmzTargetMediastore20170901Deletecorspolicy)
  .use(xAmzTargetMediastore20170901Deletelifecyclepolicy)
  .use(xAmzTargetMediastore20170901Deletemetricpolicy)
  .use(xAmzTargetMediastore20170901Describecontainer)
  .use(xAmzTargetMediastore20170901Getcontainerpolicy)
  .use(xAmzTargetMediastore20170901Getcorspolicy)
  .use(xAmzTargetMediastore20170901Getlifecyclepolicy)
  .use(xAmzTargetMediastore20170901Getmetricpolicy)
  .use(xAmzTargetMediastore20170901Listcontainers)
  .use(xAmzTargetMediastore20170901Listtagsforresource)
  .use(xAmzTargetMediastore20170901Putcontainerpolicy)
  .use(xAmzTargetMediastore20170901Putcorspolicy)
  .use(xAmzTargetMediastore20170901Putlifecyclepolicy)
  .use(xAmzTargetMediastore20170901Putmetricpolicy)
  .use(xAmzTargetMediastore20170901Startaccesslogging)
  .use(xAmzTargetMediastore20170901Stopaccesslogging)
  .use(xAmzTargetMediastore20170901Tagresource)
  .use(xAmzTargetMediastore20170901Untagresource)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

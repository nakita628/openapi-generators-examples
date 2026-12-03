import { Elysia } from 'elysia'
import { xAmzTargetRoute53autonamingV20170314Createhttpnamespace } from './modules/xAmzTargetRoute53autonamingV20170314Createhttpnamespace'
import { xAmzTargetRoute53autonamingV20170314Createprivatednsnamespace } from './modules/xAmzTargetRoute53autonamingV20170314Createprivatednsnamespace'
import { xAmzTargetRoute53autonamingV20170314Createpublicdnsnamespace } from './modules/xAmzTargetRoute53autonamingV20170314Createpublicdnsnamespace'
import { xAmzTargetRoute53autonamingV20170314Createservice } from './modules/xAmzTargetRoute53autonamingV20170314Createservice'
import { xAmzTargetRoute53autonamingV20170314Deletenamespace } from './modules/xAmzTargetRoute53autonamingV20170314Deletenamespace'
import { xAmzTargetRoute53autonamingV20170314Deleteservice } from './modules/xAmzTargetRoute53autonamingV20170314Deleteservice'
import { xAmzTargetRoute53autonamingV20170314Deregisterinstance } from './modules/xAmzTargetRoute53autonamingV20170314Deregisterinstance'
import { xAmzTargetRoute53autonamingV20170314Discoverinstances } from './modules/xAmzTargetRoute53autonamingV20170314Discoverinstances'
import { xAmzTargetRoute53autonamingV20170314Getinstance } from './modules/xAmzTargetRoute53autonamingV20170314Getinstance'
import { xAmzTargetRoute53autonamingV20170314Getinstanceshealthstatus } from './modules/xAmzTargetRoute53autonamingV20170314Getinstanceshealthstatus'
import { xAmzTargetRoute53autonamingV20170314Getnamespace } from './modules/xAmzTargetRoute53autonamingV20170314Getnamespace'
import { xAmzTargetRoute53autonamingV20170314Getoperation } from './modules/xAmzTargetRoute53autonamingV20170314Getoperation'
import { xAmzTargetRoute53autonamingV20170314Getservice } from './modules/xAmzTargetRoute53autonamingV20170314Getservice'
import { xAmzTargetRoute53autonamingV20170314Listinstances } from './modules/xAmzTargetRoute53autonamingV20170314Listinstances'
import { xAmzTargetRoute53autonamingV20170314Listnamespaces } from './modules/xAmzTargetRoute53autonamingV20170314Listnamespaces'
import { xAmzTargetRoute53autonamingV20170314Listoperations } from './modules/xAmzTargetRoute53autonamingV20170314Listoperations'
import { xAmzTargetRoute53autonamingV20170314Listservices } from './modules/xAmzTargetRoute53autonamingV20170314Listservices'
import { xAmzTargetRoute53autonamingV20170314Listtagsforresource } from './modules/xAmzTargetRoute53autonamingV20170314Listtagsforresource'
import { xAmzTargetRoute53autonamingV20170314Registerinstance } from './modules/xAmzTargetRoute53autonamingV20170314Registerinstance'
import { xAmzTargetRoute53autonamingV20170314Tagresource } from './modules/xAmzTargetRoute53autonamingV20170314Tagresource'
import { xAmzTargetRoute53autonamingV20170314Untagresource } from './modules/xAmzTargetRoute53autonamingV20170314Untagresource'
import { xAmzTargetRoute53autonamingV20170314Updatehttpnamespace } from './modules/xAmzTargetRoute53autonamingV20170314Updatehttpnamespace'
import { xAmzTargetRoute53autonamingV20170314Updateinstancecustomhealthstatus } from './modules/xAmzTargetRoute53autonamingV20170314Updateinstancecustomhealthstatus'
import { xAmzTargetRoute53autonamingV20170314Updateprivatednsnamespace } from './modules/xAmzTargetRoute53autonamingV20170314Updateprivatednsnamespace'
import { xAmzTargetRoute53autonamingV20170314Updatepublicdnsnamespace } from './modules/xAmzTargetRoute53autonamingV20170314Updatepublicdnsnamespace'
import { xAmzTargetRoute53autonamingV20170314Updateservice } from './modules/xAmzTargetRoute53autonamingV20170314Updateservice'

export const app = new Elysia()
  .use(xAmzTargetRoute53autonamingV20170314Createhttpnamespace)
  .use(xAmzTargetRoute53autonamingV20170314Createprivatednsnamespace)
  .use(xAmzTargetRoute53autonamingV20170314Createpublicdnsnamespace)
  .use(xAmzTargetRoute53autonamingV20170314Createservice)
  .use(xAmzTargetRoute53autonamingV20170314Deletenamespace)
  .use(xAmzTargetRoute53autonamingV20170314Deleteservice)
  .use(xAmzTargetRoute53autonamingV20170314Deregisterinstance)
  .use(xAmzTargetRoute53autonamingV20170314Discoverinstances)
  .use(xAmzTargetRoute53autonamingV20170314Getinstance)
  .use(xAmzTargetRoute53autonamingV20170314Getinstanceshealthstatus)
  .use(xAmzTargetRoute53autonamingV20170314Getnamespace)
  .use(xAmzTargetRoute53autonamingV20170314Getoperation)
  .use(xAmzTargetRoute53autonamingV20170314Getservice)
  .use(xAmzTargetRoute53autonamingV20170314Listinstances)
  .use(xAmzTargetRoute53autonamingV20170314Listnamespaces)
  .use(xAmzTargetRoute53autonamingV20170314Listoperations)
  .use(xAmzTargetRoute53autonamingV20170314Listservices)
  .use(xAmzTargetRoute53autonamingV20170314Listtagsforresource)
  .use(xAmzTargetRoute53autonamingV20170314Registerinstance)
  .use(xAmzTargetRoute53autonamingV20170314Tagresource)
  .use(xAmzTargetRoute53autonamingV20170314Untagresource)
  .use(xAmzTargetRoute53autonamingV20170314Updatehttpnamespace)
  .use(xAmzTargetRoute53autonamingV20170314Updateinstancecustomhealthstatus)
  .use(xAmzTargetRoute53autonamingV20170314Updateprivatednsnamespace)
  .use(xAmzTargetRoute53autonamingV20170314Updatepublicdnsnamespace)
  .use(xAmzTargetRoute53autonamingV20170314Updateservice)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

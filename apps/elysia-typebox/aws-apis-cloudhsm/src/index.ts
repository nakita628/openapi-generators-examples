import { Elysia } from 'elysia'
import { xAmzTargetCloudhsmfrontendserviceAddtagstoresource } from './modules/xAmzTargetCloudhsmfrontendserviceAddtagstoresource'
import { xAmzTargetCloudhsmfrontendserviceCreatehapg } from './modules/xAmzTargetCloudhsmfrontendserviceCreatehapg'
import { xAmzTargetCloudhsmfrontendserviceCreatehsm } from './modules/xAmzTargetCloudhsmfrontendserviceCreatehsm'
import { xAmzTargetCloudhsmfrontendserviceCreatelunaclient } from './modules/xAmzTargetCloudhsmfrontendserviceCreatelunaclient'
import { xAmzTargetCloudhsmfrontendserviceDeletehapg } from './modules/xAmzTargetCloudhsmfrontendserviceDeletehapg'
import { xAmzTargetCloudhsmfrontendserviceDeletehsm } from './modules/xAmzTargetCloudhsmfrontendserviceDeletehsm'
import { xAmzTargetCloudhsmfrontendserviceDeletelunaclient } from './modules/xAmzTargetCloudhsmfrontendserviceDeletelunaclient'
import { xAmzTargetCloudhsmfrontendserviceDescribehapg } from './modules/xAmzTargetCloudhsmfrontendserviceDescribehapg'
import { xAmzTargetCloudhsmfrontendserviceDescribehsm } from './modules/xAmzTargetCloudhsmfrontendserviceDescribehsm'
import { xAmzTargetCloudhsmfrontendserviceDescribelunaclient } from './modules/xAmzTargetCloudhsmfrontendserviceDescribelunaclient'
import { xAmzTargetCloudhsmfrontendserviceGetconfig } from './modules/xAmzTargetCloudhsmfrontendserviceGetconfig'
import { xAmzTargetCloudhsmfrontendserviceListavailablezones } from './modules/xAmzTargetCloudhsmfrontendserviceListavailablezones'
import { xAmzTargetCloudhsmfrontendserviceListhapgs } from './modules/xAmzTargetCloudhsmfrontendserviceListhapgs'
import { xAmzTargetCloudhsmfrontendserviceListhsms } from './modules/xAmzTargetCloudhsmfrontendserviceListhsms'
import { xAmzTargetCloudhsmfrontendserviceListlunaclients } from './modules/xAmzTargetCloudhsmfrontendserviceListlunaclients'
import { xAmzTargetCloudhsmfrontendserviceListtagsforresource } from './modules/xAmzTargetCloudhsmfrontendserviceListtagsforresource'
import { xAmzTargetCloudhsmfrontendserviceModifyhapg } from './modules/xAmzTargetCloudhsmfrontendserviceModifyhapg'
import { xAmzTargetCloudhsmfrontendserviceModifyhsm } from './modules/xAmzTargetCloudhsmfrontendserviceModifyhsm'
import { xAmzTargetCloudhsmfrontendserviceModifylunaclient } from './modules/xAmzTargetCloudhsmfrontendserviceModifylunaclient'
import { xAmzTargetCloudhsmfrontendserviceRemovetagsfromresource } from './modules/xAmzTargetCloudhsmfrontendserviceRemovetagsfromresource'

export const app = new Elysia()
  .use(xAmzTargetCloudhsmfrontendserviceAddtagstoresource)
  .use(xAmzTargetCloudhsmfrontendserviceCreatehapg)
  .use(xAmzTargetCloudhsmfrontendserviceCreatehsm)
  .use(xAmzTargetCloudhsmfrontendserviceCreatelunaclient)
  .use(xAmzTargetCloudhsmfrontendserviceDeletehapg)
  .use(xAmzTargetCloudhsmfrontendserviceDeletehsm)
  .use(xAmzTargetCloudhsmfrontendserviceDeletelunaclient)
  .use(xAmzTargetCloudhsmfrontendserviceDescribehapg)
  .use(xAmzTargetCloudhsmfrontendserviceDescribehsm)
  .use(xAmzTargetCloudhsmfrontendserviceDescribelunaclient)
  .use(xAmzTargetCloudhsmfrontendserviceGetconfig)
  .use(xAmzTargetCloudhsmfrontendserviceListavailablezones)
  .use(xAmzTargetCloudhsmfrontendserviceListhapgs)
  .use(xAmzTargetCloudhsmfrontendserviceListhsms)
  .use(xAmzTargetCloudhsmfrontendserviceListlunaclients)
  .use(xAmzTargetCloudhsmfrontendserviceListtagsforresource)
  .use(xAmzTargetCloudhsmfrontendserviceModifyhapg)
  .use(xAmzTargetCloudhsmfrontendserviceModifyhsm)
  .use(xAmzTargetCloudhsmfrontendserviceModifylunaclient)
  .use(xAmzTargetCloudhsmfrontendserviceRemovetagsfromresource)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

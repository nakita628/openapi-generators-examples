import { Elysia } from 'elysia'
import { xAmzTargetMacieserviceAssociatememberaccount } from './modules/xAmzTargetMacieserviceAssociatememberaccount'
import { xAmzTargetMacieserviceAssociates3resources } from './modules/xAmzTargetMacieserviceAssociates3resources'
import { xAmzTargetMacieserviceDisassociatememberaccount } from './modules/xAmzTargetMacieserviceDisassociatememberaccount'
import { xAmzTargetMacieserviceDisassociates3resources } from './modules/xAmzTargetMacieserviceDisassociates3resources'
import { xAmzTargetMacieserviceListmemberaccounts } from './modules/xAmzTargetMacieserviceListmemberaccounts'
import { xAmzTargetMacieserviceLists3resources } from './modules/xAmzTargetMacieserviceLists3resources'
import { xAmzTargetMacieserviceUpdates3resources } from './modules/xAmzTargetMacieserviceUpdates3resources'

export const app = new Elysia()
  .use(xAmzTargetMacieserviceAssociatememberaccount)
  .use(xAmzTargetMacieserviceAssociates3resources)
  .use(xAmzTargetMacieserviceDisassociatememberaccount)
  .use(xAmzTargetMacieserviceDisassociates3resources)
  .use(xAmzTargetMacieserviceListmemberaccounts)
  .use(xAmzTargetMacieserviceLists3resources)
  .use(xAmzTargetMacieserviceUpdates3resources)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

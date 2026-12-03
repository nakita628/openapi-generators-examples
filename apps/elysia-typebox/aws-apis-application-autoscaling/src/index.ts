import { Elysia } from 'elysia'
import { xAmzTargetAnyscalefrontendserviceDeletescalingpolicy } from './modules/xAmzTargetAnyscalefrontendserviceDeletescalingpolicy'
import { xAmzTargetAnyscalefrontendserviceDeletescheduledaction } from './modules/xAmzTargetAnyscalefrontendserviceDeletescheduledaction'
import { xAmzTargetAnyscalefrontendserviceDeregisterscalabletarget } from './modules/xAmzTargetAnyscalefrontendserviceDeregisterscalabletarget'
import { xAmzTargetAnyscalefrontendserviceDescribescalabletargets } from './modules/xAmzTargetAnyscalefrontendserviceDescribescalabletargets'
import { xAmzTargetAnyscalefrontendserviceDescribescalingactivities } from './modules/xAmzTargetAnyscalefrontendserviceDescribescalingactivities'
import { xAmzTargetAnyscalefrontendserviceDescribescalingpolicies } from './modules/xAmzTargetAnyscalefrontendserviceDescribescalingpolicies'
import { xAmzTargetAnyscalefrontendserviceDescribescheduledactions } from './modules/xAmzTargetAnyscalefrontendserviceDescribescheduledactions'
import { xAmzTargetAnyscalefrontendserviceListtagsforresource } from './modules/xAmzTargetAnyscalefrontendserviceListtagsforresource'
import { xAmzTargetAnyscalefrontendservicePutscalingpolicy } from './modules/xAmzTargetAnyscalefrontendservicePutscalingpolicy'
import { xAmzTargetAnyscalefrontendservicePutscheduledaction } from './modules/xAmzTargetAnyscalefrontendservicePutscheduledaction'
import { xAmzTargetAnyscalefrontendserviceRegisterscalabletarget } from './modules/xAmzTargetAnyscalefrontendserviceRegisterscalabletarget'
import { xAmzTargetAnyscalefrontendserviceTagresource } from './modules/xAmzTargetAnyscalefrontendserviceTagresource'
import { xAmzTargetAnyscalefrontendserviceUntagresource } from './modules/xAmzTargetAnyscalefrontendserviceUntagresource'

export const app = new Elysia()
  .use(xAmzTargetAnyscalefrontendserviceDeletescalingpolicy)
  .use(xAmzTargetAnyscalefrontendserviceDeletescheduledaction)
  .use(xAmzTargetAnyscalefrontendserviceDeregisterscalabletarget)
  .use(xAmzTargetAnyscalefrontendserviceDescribescalabletargets)
  .use(xAmzTargetAnyscalefrontendserviceDescribescalingactivities)
  .use(xAmzTargetAnyscalefrontendserviceDescribescalingpolicies)
  .use(xAmzTargetAnyscalefrontendserviceDescribescheduledactions)
  .use(xAmzTargetAnyscalefrontendserviceListtagsforresource)
  .use(xAmzTargetAnyscalefrontendservicePutscalingpolicy)
  .use(xAmzTargetAnyscalefrontendservicePutscheduledaction)
  .use(xAmzTargetAnyscalefrontendserviceRegisterscalabletarget)
  .use(xAmzTargetAnyscalefrontendserviceTagresource)
  .use(xAmzTargetAnyscalefrontendserviceUntagresource)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

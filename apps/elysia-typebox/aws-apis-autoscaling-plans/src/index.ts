import { Elysia } from 'elysia'
import { xAmzTargetAnyscalescalingplannerfrontendserviceCreatescalingplan } from './modules/xAmzTargetAnyscalescalingplannerfrontendserviceCreatescalingplan'
import { xAmzTargetAnyscalescalingplannerfrontendserviceDeletescalingplan } from './modules/xAmzTargetAnyscalescalingplannerfrontendserviceDeletescalingplan'
import { xAmzTargetAnyscalescalingplannerfrontendserviceDescribescalingplanresources } from './modules/xAmzTargetAnyscalescalingplannerfrontendserviceDescribescalingplanresources'
import { xAmzTargetAnyscalescalingplannerfrontendserviceDescribescalingplans } from './modules/xAmzTargetAnyscalescalingplannerfrontendserviceDescribescalingplans'
import { xAmzTargetAnyscalescalingplannerfrontendserviceGetscalingplanresourceforecastdata } from './modules/xAmzTargetAnyscalescalingplannerfrontendserviceGetscalingplanresourceforecastdata'
import { xAmzTargetAnyscalescalingplannerfrontendserviceUpdatescalingplan } from './modules/xAmzTargetAnyscalescalingplannerfrontendserviceUpdatescalingplan'

export const app = new Elysia()
  .use(xAmzTargetAnyscalescalingplannerfrontendserviceCreatescalingplan)
  .use(xAmzTargetAnyscalescalingplannerfrontendserviceDeletescalingplan)
  .use(xAmzTargetAnyscalescalingplannerfrontendserviceDescribescalingplanresources)
  .use(xAmzTargetAnyscalescalingplannerfrontendserviceDescribescalingplans)
  .use(xAmzTargetAnyscalescalingplannerfrontendserviceGetscalingplanresourceforecastdata)
  .use(xAmzTargetAnyscalescalingplannerfrontendserviceUpdatescalingplan)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

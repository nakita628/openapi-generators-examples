import { Elysia } from 'elysia'
import { xAmzTargetAwsmpentitlementserviceGetentitlements } from './modules/xAmzTargetAwsmpentitlementserviceGetentitlements'

export const app = new Elysia().use(xAmzTargetAwsmpentitlementserviceGetentitlements)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

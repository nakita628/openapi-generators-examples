import { Elysia } from 'elysia'
import { xAmzTargetAwsmpmeteringserviceBatchmeterusage } from './modules/xAmzTargetAwsmpmeteringserviceBatchmeterusage'
import { xAmzTargetAwsmpmeteringserviceMeterusage } from './modules/xAmzTargetAwsmpmeteringserviceMeterusage'
import { xAmzTargetAwsmpmeteringserviceRegisterusage } from './modules/xAmzTargetAwsmpmeteringserviceRegisterusage'
import { xAmzTargetAwsmpmeteringserviceResolvecustomer } from './modules/xAmzTargetAwsmpmeteringserviceResolvecustomer'

export const app = new Elysia()
  .use(xAmzTargetAwsmpmeteringserviceBatchmeterusage)
  .use(xAmzTargetAwsmpmeteringserviceMeterusage)
  .use(xAmzTargetAwsmpmeteringserviceRegisterusage)
  .use(xAmzTargetAwsmpmeteringserviceResolvecustomer)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

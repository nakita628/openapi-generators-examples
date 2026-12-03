import { Elysia } from 'elysia'
import { xAmzTargetAwsorigamiservicegatewayserviceDeletereportdefinition } from './modules/xAmzTargetAwsorigamiservicegatewayserviceDeletereportdefinition'
import { xAmzTargetAwsorigamiservicegatewayserviceDescribereportdefinitions } from './modules/xAmzTargetAwsorigamiservicegatewayserviceDescribereportdefinitions'
import { xAmzTargetAwsorigamiservicegatewayserviceModifyreportdefinition } from './modules/xAmzTargetAwsorigamiservicegatewayserviceModifyreportdefinition'
import { xAmzTargetAwsorigamiservicegatewayservicePutreportdefinition } from './modules/xAmzTargetAwsorigamiservicegatewayservicePutreportdefinition'

export const app = new Elysia()
  .use(xAmzTargetAwsorigamiservicegatewayserviceDeletereportdefinition)
  .use(xAmzTargetAwsorigamiservicegatewayserviceDescribereportdefinitions)
  .use(xAmzTargetAwsorigamiservicegatewayserviceModifyreportdefinition)
  .use(xAmzTargetAwsorigamiservicegatewayservicePutreportdefinition)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

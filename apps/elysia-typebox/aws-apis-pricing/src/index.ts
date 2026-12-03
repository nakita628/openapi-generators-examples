import { Elysia } from 'elysia'
import { xAmzTargetAwspricelistserviceDescribeservices } from './modules/xAmzTargetAwspricelistserviceDescribeservices'
import { xAmzTargetAwspricelistserviceGetattributevalues } from './modules/xAmzTargetAwspricelistserviceGetattributevalues'
import { xAmzTargetAwspricelistserviceGetpricelistfileurl } from './modules/xAmzTargetAwspricelistserviceGetpricelistfileurl'
import { xAmzTargetAwspricelistserviceGetproducts } from './modules/xAmzTargetAwspricelistserviceGetproducts'
import { xAmzTargetAwspricelistserviceListpricelists } from './modules/xAmzTargetAwspricelistserviceListpricelists'

export const app = new Elysia()
  .use(xAmzTargetAwspricelistserviceDescribeservices)
  .use(xAmzTargetAwspricelistserviceGetattributevalues)
  .use(xAmzTargetAwspricelistserviceGetpricelistfileurl)
  .use(xAmzTargetAwspricelistserviceGetproducts)
  .use(xAmzTargetAwspricelistserviceListpricelists)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

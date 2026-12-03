import { Elysia } from 'elysia'
import { xAmzTargetPerformanceinsightsv20180227Describedimensionkeys } from './modules/xAmzTargetPerformanceinsightsv20180227Describedimensionkeys'
import { xAmzTargetPerformanceinsightsv20180227Getdimensionkeydetails } from './modules/xAmzTargetPerformanceinsightsv20180227Getdimensionkeydetails'
import { xAmzTargetPerformanceinsightsv20180227Getresourcemetadata } from './modules/xAmzTargetPerformanceinsightsv20180227Getresourcemetadata'
import { xAmzTargetPerformanceinsightsv20180227Getresourcemetrics } from './modules/xAmzTargetPerformanceinsightsv20180227Getresourcemetrics'
import { xAmzTargetPerformanceinsightsv20180227Listavailableresourcedimensions } from './modules/xAmzTargetPerformanceinsightsv20180227Listavailableresourcedimensions'
import { xAmzTargetPerformanceinsightsv20180227Listavailableresourcemetrics } from './modules/xAmzTargetPerformanceinsightsv20180227Listavailableresourcemetrics'

export const app = new Elysia()
  .use(xAmzTargetPerformanceinsightsv20180227Describedimensionkeys)
  .use(xAmzTargetPerformanceinsightsv20180227Getdimensionkeydetails)
  .use(xAmzTargetPerformanceinsightsv20180227Getresourcemetadata)
  .use(xAmzTargetPerformanceinsightsv20180227Getresourcemetrics)
  .use(xAmzTargetPerformanceinsightsv20180227Listavailableresourcedimensions)
  .use(xAmzTargetPerformanceinsightsv20180227Listavailableresourcemetrics)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

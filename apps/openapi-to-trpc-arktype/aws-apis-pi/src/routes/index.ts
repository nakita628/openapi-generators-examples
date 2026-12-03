import { initTRPC } from '@trpc/server'
import { XAmzTargetPerformanceInsightsv20180227DescribeDimensionKeysRouter } from './x-amz-target-performance-insightsv20180227-describe-dimension-keys'
import { XAmzTargetPerformanceInsightsv20180227GetDimensionKeyDetailsRouter } from './x-amz-target-performance-insightsv20180227-get-dimension-key-details'
import { XAmzTargetPerformanceInsightsv20180227GetResourceMetadataRouter } from './x-amz-target-performance-insightsv20180227-get-resource-metadata'
import { XAmzTargetPerformanceInsightsv20180227GetResourceMetricsRouter } from './x-amz-target-performance-insightsv20180227-get-resource-metrics'
import { XAmzTargetPerformanceInsightsv20180227ListAvailableResourceDimensionsRouter } from './x-amz-target-performance-insightsv20180227-list-available-resource-dimensions'
import { XAmzTargetPerformanceInsightsv20180227ListAvailableResourceMetricsRouter } from './x-amz-target-performance-insightsv20180227-list-available-resource-metrics'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetPerformanceInsightsv20180227DescribeDimensionKeys:
    XAmzTargetPerformanceInsightsv20180227DescribeDimensionKeysRouter,
  XAmzTargetPerformanceInsightsv20180227GetDimensionKeyDetails:
    XAmzTargetPerformanceInsightsv20180227GetDimensionKeyDetailsRouter,
  XAmzTargetPerformanceInsightsv20180227GetResourceMetadata:
    XAmzTargetPerformanceInsightsv20180227GetResourceMetadataRouter,
  XAmzTargetPerformanceInsightsv20180227GetResourceMetrics:
    XAmzTargetPerformanceInsightsv20180227GetResourceMetricsRouter,
  XAmzTargetPerformanceInsightsv20180227ListAvailableResourceDimensions:
    XAmzTargetPerformanceInsightsv20180227ListAvailableResourceDimensionsRouter,
  XAmzTargetPerformanceInsightsv20180227ListAvailableResourceMetrics:
    XAmzTargetPerformanceInsightsv20180227ListAvailableResourceMetricsRouter,
})

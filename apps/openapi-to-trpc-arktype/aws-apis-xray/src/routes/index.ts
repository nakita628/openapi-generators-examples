import { initTRPC } from '@trpc/server'
import { TracesRouter } from './traces'
import { CreateGroupRouter } from './create-group'
import { CreateSamplingRuleRouter } from './create-sampling-rule'
import { DeleteGroupRouter } from './delete-group'
import { DeleteResourcePolicyRouter } from './delete-resource-policy'
import { DeleteSamplingRuleRouter } from './delete-sampling-rule'
import { EncryptionConfigRouter } from './encryption-config'
import { GetGroupRouter } from './get-group'
import { GroupsRouter } from './groups'
import { InsightRouter } from './insight'
import { InsightEventsRouter } from './insight-events'
import { InsightImpactGraphRouter } from './insight-impact-graph'
import { InsightSummariesRouter } from './insight-summaries'
import { GetSamplingRulesRouter } from './get-sampling-rules'
import { SamplingStatisticSummariesRouter } from './sampling-statistic-summaries'
import { SamplingTargetsRouter } from './sampling-targets'
import { ServiceGraphRouter } from './service-graph'
import { TimeSeriesServiceStatisticsRouter } from './time-series-service-statistics'
import { TraceGraphRouter } from './trace-graph'
import { TraceSummariesRouter } from './trace-summaries'
import { ListResourcePoliciesRouter } from './list-resource-policies'
import { ListTagsForResourceRouter } from './list-tags-for-resource'
import { PutEncryptionConfigRouter } from './put-encryption-config'
import { PutResourcePolicyRouter } from './put-resource-policy'
import { TelemetryRecordsRouter } from './telemetry-records'
import { TraceSegmentsRouter } from './trace-segments'
import { TagResourceRouter } from './tag-resource'
import { UntagResourceRouter } from './untag-resource'
import { UpdateGroupRouter } from './update-group'
import { UpdateSamplingRuleRouter } from './update-sampling-rule'

const t = initTRPC.create()

export const appRouter = t.router({
  Traces: TracesRouter,
  CreateGroup: CreateGroupRouter,
  CreateSamplingRule: CreateSamplingRuleRouter,
  DeleteGroup: DeleteGroupRouter,
  DeleteResourcePolicy: DeleteResourcePolicyRouter,
  DeleteSamplingRule: DeleteSamplingRuleRouter,
  EncryptionConfig: EncryptionConfigRouter,
  GetGroup: GetGroupRouter,
  Groups: GroupsRouter,
  Insight: InsightRouter,
  InsightEvents: InsightEventsRouter,
  InsightImpactGraph: InsightImpactGraphRouter,
  InsightSummaries: InsightSummariesRouter,
  GetSamplingRules: GetSamplingRulesRouter,
  SamplingStatisticSummaries: SamplingStatisticSummariesRouter,
  SamplingTargets: SamplingTargetsRouter,
  ServiceGraph: ServiceGraphRouter,
  TimeSeriesServiceStatistics: TimeSeriesServiceStatisticsRouter,
  TraceGraph: TraceGraphRouter,
  TraceSummaries: TraceSummariesRouter,
  ListResourcePolicies: ListResourcePoliciesRouter,
  ListTagsForResource: ListTagsForResourceRouter,
  PutEncryptionConfig: PutEncryptionConfigRouter,
  PutResourcePolicy: PutResourcePolicyRouter,
  TelemetryRecords: TelemetryRecordsRouter,
  TraceSegments: TraceSegmentsRouter,
  TagResource: TagResourceRouter,
  UntagResource: UntagResourceRouter,
  UpdateGroup: UpdateGroupRouter,
  UpdateSamplingRule: UpdateSamplingRuleRouter,
})

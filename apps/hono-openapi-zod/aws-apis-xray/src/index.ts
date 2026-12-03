import { Hono } from 'hono'
import {
  createGroupHandler,
  createSamplingRuleHandler,
  deleteGroupHandler,
  deleteResourcePolicyHandler,
  deleteSamplingRuleHandler,
  encryptionConfigHandler,
  getGroupHandler,
  getSamplingRulesHandler,
  groupsHandler,
  insightHandler,
  insightEventsHandler,
  insightImpactGraphHandler,
  insightSummariesHandler,
  listResourcePoliciesHandler,
  listTagsForResourceHandler,
  putEncryptionConfigHandler,
  putResourcePolicyHandler,
  samplingStatisticSummariesHandler,
  samplingTargetsHandler,
  serviceGraphHandler,
  tagResourceHandler,
  telemetryRecordsHandler,
  timeSeriesServiceStatisticsHandler,
  traceGraphHandler,
  traceSegmentsHandler,
  traceSummariesHandler,
  tracesHandler,
  untagResourceHandler,
  updateGroupHandler,
  updateSamplingRuleHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', createGroupHandler)
  .route('/', createSamplingRuleHandler)
  .route('/', deleteGroupHandler)
  .route('/', deleteResourcePolicyHandler)
  .route('/', deleteSamplingRuleHandler)
  .route('/', encryptionConfigHandler)
  .route('/', getGroupHandler)
  .route('/', getSamplingRulesHandler)
  .route('/', groupsHandler)
  .route('/', insightHandler)
  .route('/', insightEventsHandler)
  .route('/', insightImpactGraphHandler)
  .route('/', insightSummariesHandler)
  .route('/', listResourcePoliciesHandler)
  .route('/', listTagsForResourceHandler)
  .route('/', putEncryptionConfigHandler)
  .route('/', putResourcePolicyHandler)
  .route('/', samplingStatisticSummariesHandler)
  .route('/', samplingTargetsHandler)
  .route('/', serviceGraphHandler)
  .route('/', tagResourceHandler)
  .route('/', telemetryRecordsHandler)
  .route('/', timeSeriesServiceStatisticsHandler)
  .route('/', traceGraphHandler)
  .route('/', traceSegmentsHandler)
  .route('/', traceSummariesHandler)
  .route('/', tracesHandler)
  .route('/', untagResourceHandler)
  .route('/', updateGroupHandler)
  .route('/', updateSamplingRuleHandler)

export default app

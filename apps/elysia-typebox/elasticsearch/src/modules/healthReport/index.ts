import { Elysia } from 'elysia'
import {
  GlobalHealthReportBaseIndicatorSchema,
  GlobalHealthReportDataStreamLifecycleDetailsSchema,
  GlobalHealthReportDataStreamLifecycleIndicatorSchema,
  GlobalHealthReportDiagnosisSchema,
  GlobalHealthReportDiagnosisAffectedResourcesSchema,
  GlobalHealthReportDiskIndicatorSchema,
  GlobalHealthReportDiskIndicatorDetailsSchema,
  GlobalHealthReportDlmFrozenTransitionOverdueIndexSchema,
  GlobalHealthReportDlmFrozenTransitionStateSchema,
  GlobalHealthReportDlmFrozenTransitionsIndicatorSchema,
  GlobalHealthReportDlmFrozenTransitionsIndicatorDetailsSchema,
  GlobalHealthReportFileSettingsIndicatorSchema,
  GlobalHealthReportFileSettingsIndicatorDetailsSchema,
  GlobalHealthReportIlmIndicatorSchema,
  GlobalHealthReportIlmIndicatorDetailsSchema,
  GlobalHealthReportImpactSchema,
  GlobalHealthReportImpactAreaSchema,
  GlobalHealthReportIndicatorHealthStatusSchema,
  GlobalHealthReportIndicatorNodeSchema,
  GlobalHealthReportIndicatorsSchema,
  GlobalHealthReportMasterIsStableIndicatorSchema,
  GlobalHealthReportMasterIsStableIndicatorClusterFormationNodeSchema,
  GlobalHealthReportMasterIsStableIndicatorDetailsSchema,
  GlobalHealthReportMasterIsStableIndicatorExceptionFetchingHistorySchema,
  GlobalHealthReportProjectEncryptionKeyDetailsSchema,
  GlobalHealthReportProjectEncryptionKeyIndicatorSchema,
  GlobalHealthReportRepositoryIntegrityIndicatorSchema,
  GlobalHealthReportRepositoryIntegrityIndicatorDetailsSchema,
  GlobalHealthReportShardsAvailabilityIndicatorSchema,
  GlobalHealthReportShardsAvailabilityIndicatorDetailsSchema,
  GlobalHealthReportShardsCapacityIndicatorSchema,
  GlobalHealthReportShardsCapacityIndicatorDetailsSchema,
  GlobalHealthReportShardsCapacityIndicatorTierDetailSchema,
  GlobalHealthReportSlmIndicatorSchema,
  GlobalHealthReportSlmIndicatorDetailsSchema,
  GlobalHealthReportSlmIndicatorUnhealthyPoliciesSchema,
  GlobalHealthReportStagnatingBackingIndicesSchema,
  TypesIndexNameSchema,
  TypesIndicesSchema,
  TypesLifecycleOperationModeSchema,
} from '../../components/schemas'
import { HealthReportModel } from './model'

export const healthReport = new Elysia()
  .model({
    GlobalHealthReportBaseIndicator: GlobalHealthReportBaseIndicatorSchema,
    GlobalHealthReportDataStreamLifecycleDetails:
      GlobalHealthReportDataStreamLifecycleDetailsSchema,
    GlobalHealthReportDataStreamLifecycleIndicator:
      GlobalHealthReportDataStreamLifecycleIndicatorSchema,
    GlobalHealthReportDiagnosis: GlobalHealthReportDiagnosisSchema,
    GlobalHealthReportDiagnosisAffectedResources:
      GlobalHealthReportDiagnosisAffectedResourcesSchema,
    GlobalHealthReportDiskIndicator: GlobalHealthReportDiskIndicatorSchema,
    GlobalHealthReportDiskIndicatorDetails: GlobalHealthReportDiskIndicatorDetailsSchema,
    GlobalHealthReportDlmFrozenTransitionOverdueIndex:
      GlobalHealthReportDlmFrozenTransitionOverdueIndexSchema,
    GlobalHealthReportDlmFrozenTransitionState: GlobalHealthReportDlmFrozenTransitionStateSchema,
    GlobalHealthReportDlmFrozenTransitionsIndicator:
      GlobalHealthReportDlmFrozenTransitionsIndicatorSchema,
    GlobalHealthReportDlmFrozenTransitionsIndicatorDetails:
      GlobalHealthReportDlmFrozenTransitionsIndicatorDetailsSchema,
    GlobalHealthReportFileSettingsIndicator: GlobalHealthReportFileSettingsIndicatorSchema,
    GlobalHealthReportFileSettingsIndicatorDetails:
      GlobalHealthReportFileSettingsIndicatorDetailsSchema,
    GlobalHealthReportIlmIndicator: GlobalHealthReportIlmIndicatorSchema,
    GlobalHealthReportIlmIndicatorDetails: GlobalHealthReportIlmIndicatorDetailsSchema,
    GlobalHealthReportImpact: GlobalHealthReportImpactSchema,
    GlobalHealthReportImpactArea: GlobalHealthReportImpactAreaSchema,
    GlobalHealthReportIndicatorHealthStatus: GlobalHealthReportIndicatorHealthStatusSchema,
    GlobalHealthReportIndicatorNode: GlobalHealthReportIndicatorNodeSchema,
    GlobalHealthReportIndicators: GlobalHealthReportIndicatorsSchema,
    GlobalHealthReportMasterIsStableIndicator: GlobalHealthReportMasterIsStableIndicatorSchema,
    GlobalHealthReportMasterIsStableIndicatorClusterFormationNode:
      GlobalHealthReportMasterIsStableIndicatorClusterFormationNodeSchema,
    GlobalHealthReportMasterIsStableIndicatorDetails:
      GlobalHealthReportMasterIsStableIndicatorDetailsSchema,
    GlobalHealthReportMasterIsStableIndicatorExceptionFetchingHistory:
      GlobalHealthReportMasterIsStableIndicatorExceptionFetchingHistorySchema,
    GlobalHealthReportProjectEncryptionKeyDetails:
      GlobalHealthReportProjectEncryptionKeyDetailsSchema,
    GlobalHealthReportProjectEncryptionKeyIndicator:
      GlobalHealthReportProjectEncryptionKeyIndicatorSchema,
    GlobalHealthReportRepositoryIntegrityIndicator:
      GlobalHealthReportRepositoryIntegrityIndicatorSchema,
    GlobalHealthReportRepositoryIntegrityIndicatorDetails:
      GlobalHealthReportRepositoryIntegrityIndicatorDetailsSchema,
    GlobalHealthReportShardsAvailabilityIndicator:
      GlobalHealthReportShardsAvailabilityIndicatorSchema,
    GlobalHealthReportShardsAvailabilityIndicatorDetails:
      GlobalHealthReportShardsAvailabilityIndicatorDetailsSchema,
    GlobalHealthReportShardsCapacityIndicator: GlobalHealthReportShardsCapacityIndicatorSchema,
    GlobalHealthReportShardsCapacityIndicatorDetails:
      GlobalHealthReportShardsCapacityIndicatorDetailsSchema,
    GlobalHealthReportShardsCapacityIndicatorTierDetail:
      GlobalHealthReportShardsCapacityIndicatorTierDetailSchema,
    GlobalHealthReportSlmIndicator: GlobalHealthReportSlmIndicatorSchema,
    GlobalHealthReportSlmIndicatorDetails: GlobalHealthReportSlmIndicatorDetailsSchema,
    GlobalHealthReportSlmIndicatorUnhealthyPolicies:
      GlobalHealthReportSlmIndicatorUnhealthyPoliciesSchema,
    GlobalHealthReportStagnatingBackingIndices: GlobalHealthReportStagnatingBackingIndicesSchema,
    TypesIndexName: TypesIndexNameSchema,
    TypesIndices: TypesIndicesSchema,
    TypesLifecycleOperationMode: TypesLifecycleOperationModeSchema,
  })
  .get('/_health_report', ({ query }) => { throw new Error('Not implemented') }, {
    query: HealthReportModel.healthReportQuery,
    response: { 200: HealthReportModel.healthReportResponse200 },
    detail: {
      tags: ['health_report'],
      summary: 'Get the cluster health',
      description:
        'Get a report with the health status of an Elasticsearch cluster.\nThe report contains a list of indicators that compose Elasticsearch functionality.\n\nEach indicator has a health status of: green, unknown, yellow or red.\nThe indicator will provide an explanation and metadata describing the reason for its current health status.\n\nThe cluster’s status is controlled by the worst indicator status.\n\nIn the event that an indicator’s status is non-green, a list of impacts may be present in the indicator result which detail the functionalities that are negatively affected by the health issue.\nEach impact carries with it a severity level, an area of the system that is affected, and a simple description of the impact on the system.\n\nSome health indicators can determine the root cause of a health problem and prescribe a set of steps that can be performed in order to improve the health of the system.\nThe root cause and remediation steps are encapsulated in a diagnosis.\nA diagnosis contains a cause detailing a root cause analysis, an action containing a brief description of the steps to take to fix the problem, the list of affected resources (if applicable), and a detailed step-by-step troubleshooting guide to fix the diagnosed problem.\n\nNOTE: The health indicators perform root cause analysis of non-green health statuses. This can be computationally expensive when called frequently.\nWhen setting up automated polling of the API for health status, set verbose to false to disable the more expensive analysis logic.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
      operationId: 'health-report',
    },
  })
  .get('/_health_report/:feature', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: HealthReportModel.healthReport1Params,
    query: HealthReportModel.healthReport1Query,
    response: { 200: HealthReportModel.healthReport1Response200 },
    detail: {
      tags: ['health_report'],
      summary: 'Get the cluster health',
      description:
        'Get a report with the health status of an Elasticsearch cluster.\nThe report contains a list of indicators that compose Elasticsearch functionality.\n\nEach indicator has a health status of: green, unknown, yellow or red.\nThe indicator will provide an explanation and metadata describing the reason for its current health status.\n\nThe cluster’s status is controlled by the worst indicator status.\n\nIn the event that an indicator’s status is non-green, a list of impacts may be present in the indicator result which detail the functionalities that are negatively affected by the health issue.\nEach impact carries with it a severity level, an area of the system that is affected, and a simple description of the impact on the system.\n\nSome health indicators can determine the root cause of a health problem and prescribe a set of steps that can be performed in order to improve the health of the system.\nThe root cause and remediation steps are encapsulated in a diagnosis.\nA diagnosis contains a cause detailing a root cause analysis, an action containing a brief description of the steps to take to fix the problem, the list of affected resources (if applicable), and a detailed step-by-step troubleshooting guide to fix the diagnosed problem.\n\nNOTE: The health indicators perform root cause analysis of non-green health statuses. This can be computationally expensive when called frequently.\nWhen setting up automated polling of the API for health status, set verbose to false to disable the more expensive analysis logic.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
      operationId: 'health-report-1',
    },
  })

import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BaseCollectionPaginationCountResponseSchema,
  MicrosoftGraphAlertCollectionResponseSchema,
  MicrosoftGraphAlertSchema,
  MicrosoftGraphAttackSimulationRootSchema,
  MicrosoftGraphGroupSchema,
  MicrosoftGraphSecureScoreCollectionResponseSchema,
  MicrosoftGraphSecureScoreControlProfileCollectionResponseSchema,
  MicrosoftGraphSecureScoreControlProfileSchema,
  MicrosoftGraphSecureScoreSchema,
  MicrosoftGraphSecurityAdditionalDataOptionsSchema,
  MicrosoftGraphSecurityAlertCollectionResponseSchema,
  MicrosoftGraphSecurityAlertSchema,
  MicrosoftGraphSecurityCaseOperationCollectionResponseSchema,
  MicrosoftGraphSecurityCaseOperationSchema,
  MicrosoftGraphSecurityCasesRootSchema,
  MicrosoftGraphSecurityDataSourceCollectionResponseSchema,
  MicrosoftGraphSecurityDataSourceSchema,
  MicrosoftGraphSecurityEdiscoveryAddToReviewSetOperationSchema,
  MicrosoftGraphSecurityEdiscoveryCaseCollectionResponseSchema,
  MicrosoftGraphSecurityEdiscoveryCaseSchema,
  MicrosoftGraphSecurityEdiscoveryCaseSettingsSchema,
  MicrosoftGraphSecurityEdiscoveryCustodianCollectionResponseSchema,
  MicrosoftGraphSecurityEdiscoveryCustodianSchema,
  MicrosoftGraphSecurityEdiscoveryEstimateOperationSchema,
  MicrosoftGraphSecurityEdiscoveryIndexOperationSchema,
  MicrosoftGraphSecurityEdiscoveryNoncustodialDataSourceCollectionResponseSchema,
  MicrosoftGraphSecurityEdiscoveryNoncustodialDataSourceSchema,
  MicrosoftGraphSecurityEdiscoveryReviewSetCollectionResponseSchema,
  MicrosoftGraphSecurityEdiscoveryReviewSetQueryCollectionResponseSchema,
  MicrosoftGraphSecurityEdiscoveryReviewSetQuerySchema,
  MicrosoftGraphSecurityEdiscoveryReviewSetSchema,
  MicrosoftGraphSecurityEdiscoveryReviewTagCollectionResponseSchema,
  MicrosoftGraphSecurityEdiscoveryReviewTagSchema,
  MicrosoftGraphSecurityEdiscoverySearchCollectionResponseSchema,
  MicrosoftGraphSecurityEdiscoverySearchSchema,
  MicrosoftGraphSecurityHuntingQueryResultsSchema,
  MicrosoftGraphSecurityIncidentCollectionResponseSchema,
  MicrosoftGraphSecurityIncidentSchema,
  MicrosoftGraphSecurityPurgeAreasSchema,
  MicrosoftGraphSecurityPurgeTypeSchema,
  MicrosoftGraphSecuritySchema,
  MicrosoftGraphSecuritySiteSourceCollectionResponseSchema,
  MicrosoftGraphSecuritySiteSourceSchema,
  MicrosoftGraphSecurityUnifiedGroupSourceCollectionResponseSchema,
  MicrosoftGraphSecurityUnifiedGroupSourceSchema,
  MicrosoftGraphSecurityUserSourceCollectionResponseSchema,
  MicrosoftGraphSecurityUserSourceSchema,
  MicrosoftGraphSimulationAutomationCollectionResponseSchema,
  MicrosoftGraphSimulationAutomationRunCollectionResponseSchema,
  MicrosoftGraphSimulationAutomationRunSchema,
  MicrosoftGraphSimulationAutomationSchema,
  MicrosoftGraphSimulationCollectionResponseSchema,
  MicrosoftGraphSimulationSchema,
  MicrosoftGraphSiteSchema,
} from '../components'

const t = initTRPC.create()

export const securityRouter = t.router({
  getSecurity: t.procedure
    .input(
      type({
        '$select?': type(
          "'id' | 'cases' | 'alerts_v2' | 'incidents' | 'attackSimulation' | 'alerts' | 'secureScoreControlProfiles' | 'secureScores'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'cases' | 'alerts_v2' | 'incidents' | 'attackSimulation' | 'alerts' | 'secureScoreControlProfiles' | 'secureScores'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphSecuritySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSecurity: t.procedure
    .input(MicrosoftGraphSecuritySchema)
    .output(MicrosoftGraphSecuritySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityAlerts: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'activityGroupName',
            'activityGroupName desc',
            'alertDetections',
            'alertDetections desc',
            'assignedTo',
            'assignedTo desc',
            'azureSubscriptionId',
            'azureSubscriptionId desc',
            'azureTenantId',
            'azureTenantId desc',
            'category',
            'category desc',
            'closedDateTime',
            'closedDateTime desc',
            'cloudAppStates',
            'cloudAppStates desc',
            'comments',
            'comments desc',
            'confidence',
            'confidence desc',
            'createdDateTime',
            'createdDateTime desc',
            'description',
            'description desc',
            'detectionIds',
            'detectionIds desc',
            'eventDateTime',
            'eventDateTime desc',
            'feedback',
            'feedback desc',
            'fileStates',
            'fileStates desc',
            'historyStates',
            'historyStates desc',
            'hostStates',
            'hostStates desc',
            'incidentIds',
            'incidentIds desc',
            'investigationSecurityStates',
            'investigationSecurityStates desc',
            'lastEventDateTime',
            'lastEventDateTime desc',
            'lastModifiedDateTime',
            'lastModifiedDateTime desc',
            'malwareStates',
            'malwareStates desc',
            'messageSecurityStates',
            'messageSecurityStates desc',
            'networkConnections',
            'networkConnections desc',
            'processes',
            'processes desc',
            'recommendedActions',
            'recommendedActions desc',
            'registryKeyStates',
            'registryKeyStates desc',
            'securityResources',
            'securityResources desc',
            'severity',
            'severity desc',
            'sourceMaterials',
            'sourceMaterials desc',
            'status',
            'status desc',
            'tags',
            'tags desc',
            'title',
            'title desc',
            'triggers',
            'triggers desc',
            'uriClickSecurityStates',
            'uriClickSecurityStates desc',
            'userStates',
            'userStates desc',
            'vendorInformation',
            'vendorInformation desc',
            'vulnerabilityStates',
            'vulnerabilityStates desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          type.enumerated(
            'id',
            'activityGroupName',
            'alertDetections',
            'assignedTo',
            'azureSubscriptionId',
            'azureTenantId',
            'category',
            'closedDateTime',
            'cloudAppStates',
            'comments',
            'confidence',
            'createdDateTime',
            'description',
            'detectionIds',
            'eventDateTime',
            'feedback',
            'fileStates',
            'historyStates',
            'hostStates',
            'incidentIds',
            'investigationSecurityStates',
            'lastEventDateTime',
            'lastModifiedDateTime',
            'malwareStates',
            'messageSecurityStates',
            'networkConnections',
            'processes',
            'recommendedActions',
            'registryKeyStates',
            'securityResources',
            'severity',
            'sourceMaterials',
            'status',
            'tags',
            'title',
            'triggers',
            'uriClickSecurityStates',
            'userStates',
            'vendorInformation',
            'vulnerabilityStates',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphAlertCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityAlerts: t.procedure
    .input(MicrosoftGraphAlertSchema)
    .output(MicrosoftGraphAlertSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityAlertsCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityAlertsAlertId: t.procedure
    .input(
      type({
        'alert-id': 'string',
        '$select?': type(
          type.enumerated(
            'id',
            'activityGroupName',
            'alertDetections',
            'assignedTo',
            'azureSubscriptionId',
            'azureTenantId',
            'category',
            'closedDateTime',
            'cloudAppStates',
            'comments',
            'confidence',
            'createdDateTime',
            'description',
            'detectionIds',
            'eventDateTime',
            'feedback',
            'fileStates',
            'historyStates',
            'hostStates',
            'incidentIds',
            'investigationSecurityStates',
            'lastEventDateTime',
            'lastModifiedDateTime',
            'malwareStates',
            'messageSecurityStates',
            'networkConnections',
            'processes',
            'recommendedActions',
            'registryKeyStates',
            'securityResources',
            'severity',
            'sourceMaterials',
            'status',
            'tags',
            'title',
            'triggers',
            'uriClickSecurityStates',
            'userStates',
            'vendorInformation',
            'vulnerabilityStates',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphAlertSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSecurityAlertsAlertId: t.procedure
    .input(type({ 'alert-id': 'string', body: MicrosoftGraphAlertSchema }))
    .output(MicrosoftGraphAlertSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityAlertsV2: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'actorDisplayName',
            'actorDisplayName desc',
            'alertWebUrl',
            'alertWebUrl desc',
            'assignedTo',
            'assignedTo desc',
            'category',
            'category desc',
            'classification',
            'classification desc',
            'comments',
            'comments desc',
            'createdDateTime',
            'createdDateTime desc',
            'description',
            'description desc',
            'detectionSource',
            'detectionSource desc',
            'detectorId',
            'detectorId desc',
            'determination',
            'determination desc',
            'evidence',
            'evidence desc',
            'firstActivityDateTime',
            'firstActivityDateTime desc',
            'incidentId',
            'incidentId desc',
            'incidentWebUrl',
            'incidentWebUrl desc',
            'lastActivityDateTime',
            'lastActivityDateTime desc',
            'lastUpdateDateTime',
            'lastUpdateDateTime desc',
            'mitreTechniques',
            'mitreTechniques desc',
            'providerAlertId',
            'providerAlertId desc',
            'recommendedActions',
            'recommendedActions desc',
            'resolvedDateTime',
            'resolvedDateTime desc',
            'serviceSource',
            'serviceSource desc',
            'severity',
            'severity desc',
            'status',
            'status desc',
            'tenantId',
            'tenantId desc',
            'threatDisplayName',
            'threatDisplayName desc',
            'threatFamilyName',
            'threatFamilyName desc',
            'title',
            'title desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          type.enumerated(
            'id',
            'actorDisplayName',
            'alertWebUrl',
            'assignedTo',
            'category',
            'classification',
            'comments',
            'createdDateTime',
            'description',
            'detectionSource',
            'detectorId',
            'determination',
            'evidence',
            'firstActivityDateTime',
            'incidentId',
            'incidentWebUrl',
            'lastActivityDateTime',
            'lastUpdateDateTime',
            'mitreTechniques',
            'providerAlertId',
            'recommendedActions',
            'resolvedDateTime',
            'serviceSource',
            'severity',
            'status',
            'tenantId',
            'threatDisplayName',
            'threatFamilyName',
            'title',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphSecurityAlertCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityAlertsV2: t.procedure
    .input(MicrosoftGraphSecurityAlertSchema)
    .output(MicrosoftGraphSecurityAlertSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityAlertsV2Count: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityAlertsV2AlertId: t.procedure
    .input(
      type({
        'alert-id': 'string',
        '$select?': type(
          type.enumerated(
            'id',
            'actorDisplayName',
            'alertWebUrl',
            'assignedTo',
            'category',
            'classification',
            'comments',
            'createdDateTime',
            'description',
            'detectionSource',
            'detectorId',
            'determination',
            'evidence',
            'firstActivityDateTime',
            'incidentId',
            'incidentWebUrl',
            'lastActivityDateTime',
            'lastUpdateDateTime',
            'mitreTechniques',
            'providerAlertId',
            'recommendedActions',
            'resolvedDateTime',
            'serviceSource',
            'severity',
            'status',
            'tenantId',
            'threatDisplayName',
            'threatFamilyName',
            'title',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphSecurityAlertSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecurityAlertsV2AlertId: t.procedure.input(type({ 'alert-id': 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchSecurityAlertsV2AlertId: t.procedure
    .input(type({ 'alert-id': 'string', body: MicrosoftGraphSecurityAlertSchema }))
    .output(MicrosoftGraphSecurityAlertSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityAttackSimulation: t.procedure
    .input(
      type({
        '$select?': type("'id' | 'simulationAutomations' | 'simulations'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'simulationAutomations' | 'simulations'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphAttackSimulationRootSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecurityAttackSimulation: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchSecurityAttackSimulation: t.procedure
    .input(MicrosoftGraphAttackSimulationRootSchema)
    .output(MicrosoftGraphAttackSimulationRootSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityAttackSimulationSimulationAutomations: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'createdBy',
            'createdBy desc',
            'createdDateTime',
            'createdDateTime desc',
            'description',
            'description desc',
            'displayName',
            'displayName desc',
            'lastModifiedBy',
            'lastModifiedBy desc',
            'lastModifiedDateTime',
            'lastModifiedDateTime desc',
            'lastRunDateTime',
            'lastRunDateTime desc',
            'nextRunDateTime',
            'nextRunDateTime desc',
            'status',
            'status desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'createdBy' | 'createdDateTime' | 'description' | 'displayName' | 'lastModifiedBy' | 'lastModifiedDateTime' | 'lastRunDateTime' | 'nextRunDateTime' | 'status' | 'runs'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'runs'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphSimulationAutomationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityAttackSimulationSimulationAutomations: t.procedure
    .input(MicrosoftGraphSimulationAutomationSchema)
    .output(MicrosoftGraphSimulationAutomationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityAttackSimulationSimulationAutomationsCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityAttackSimulationSimulationAutomationsSimulationAutomationId: t.procedure
    .input(
      type({
        'simulationAutomation-id': 'string',
        '$select?': type(
          "'id' | 'createdBy' | 'createdDateTime' | 'description' | 'displayName' | 'lastModifiedBy' | 'lastModifiedDateTime' | 'lastRunDateTime' | 'nextRunDateTime' | 'status' | 'runs'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'runs'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphSimulationAutomationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecurityAttackSimulationSimulationAutomationsSimulationAutomationId: t.procedure
    .input(type({ 'simulationAutomation-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSecurityAttackSimulationSimulationAutomationsSimulationAutomationId: t.procedure
    .input(
      type({ 'simulationAutomation-id': 'string', body: MicrosoftGraphSimulationAutomationSchema }),
    )
    .output(MicrosoftGraphSimulationAutomationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityAttackSimulationSimulationAutomationsSimulationAutomationIdRuns: t.procedure
    .input(
      type({
        'simulationAutomation-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'endDateTime' | 'endDateTime desc' | 'simulationId' | 'simulationId desc' | 'startDateTime' | 'startDateTime desc' | 'status' | 'status desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'endDateTime' | 'simulationId' | 'startDateTime' | 'status'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphSimulationAutomationRunCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityAttackSimulationSimulationAutomationsSimulationAutomationIdRuns: t.procedure
    .input(
      type({
        'simulationAutomation-id': 'string',
        body: MicrosoftGraphSimulationAutomationRunSchema,
      }),
    )
    .output(MicrosoftGraphSimulationAutomationRunSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityAttackSimulationSimulationAutomationsSimulationAutomationIdRunsCount: t.procedure
    .input(
      type({ 'simulationAutomation-id': 'string', '$search?': 'string', '$filter?': 'string' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityAttackSimulationSimulationAutomationsSimulationAutomationIdRunsSimulationAutomationRunId:
    t.procedure
      .input(
        type({
          'simulationAutomation-id': 'string',
          'simulationAutomationRun-id': 'string',
          '$select?': type("'id' | 'endDateTime' | 'simulationId' | 'startDateTime' | 'status'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphSimulationAutomationRunSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteSecurityAttackSimulationSimulationAutomationsSimulationAutomationIdRunsSimulationAutomationRunId:
    t.procedure
      .input(type({ 'simulationAutomation-id': 'string', 'simulationAutomationRun-id': 'string' }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchSecurityAttackSimulationSimulationAutomationsSimulationAutomationIdRunsSimulationAutomationRunId:
    t.procedure
      .input(
        type({
          'simulationAutomation-id': 'string',
          'simulationAutomationRun-id': 'string',
          body: MicrosoftGraphSimulationAutomationRunSchema,
        }),
      )
      .output(MicrosoftGraphSimulationAutomationRunSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityAttackSimulationSimulations: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'attackTechnique',
            'attackTechnique desc',
            'attackType',
            'attackType desc',
            'automationId',
            'automationId desc',
            'completionDateTime',
            'completionDateTime desc',
            'createdBy',
            'createdBy desc',
            'createdDateTime',
            'createdDateTime desc',
            'description',
            'description desc',
            'displayName',
            'displayName desc',
            'isAutomated',
            'isAutomated desc',
            'lastModifiedBy',
            'lastModifiedBy desc',
            'lastModifiedDateTime',
            'lastModifiedDateTime desc',
            'launchDateTime',
            'launchDateTime desc',
            'payloadDeliveryPlatform',
            'payloadDeliveryPlatform desc',
            'report',
            'report desc',
            'status',
            'status desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'attackTechnique' | 'attackType' | 'automationId' | 'completionDateTime' | 'createdBy' | 'createdDateTime' | 'description' | 'displayName' | 'isAutomated' | 'lastModifiedBy' | 'lastModifiedDateTime' | 'launchDateTime' | 'payloadDeliveryPlatform' | 'report' | 'status'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphSimulationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityAttackSimulationSimulations: t.procedure
    .input(MicrosoftGraphSimulationSchema)
    .output(MicrosoftGraphSimulationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityAttackSimulationSimulationsCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityAttackSimulationSimulationsSimulationId: t.procedure
    .input(
      type({
        'simulation-id': 'string',
        '$select?': type(
          "'id' | 'attackTechnique' | 'attackType' | 'automationId' | 'completionDateTime' | 'createdBy' | 'createdDateTime' | 'description' | 'displayName' | 'isAutomated' | 'lastModifiedBy' | 'lastModifiedDateTime' | 'launchDateTime' | 'payloadDeliveryPlatform' | 'report' | 'status'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphSimulationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecurityAttackSimulationSimulationsSimulationId: t.procedure
    .input(type({ 'simulation-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSecurityAttackSimulationSimulationsSimulationId: t.procedure
    .input(type({ 'simulation-id': 'string', body: MicrosoftGraphSimulationSchema }))
    .output(MicrosoftGraphSimulationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityCases: t.procedure
    .input(
      type({
        '$select?': type("'id' | 'ediscoveryCases'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'ediscoveryCases'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphSecurityCasesRootSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecurityCases: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchSecurityCases: t.procedure
    .input(MicrosoftGraphSecurityCasesRootSchema)
    .output(MicrosoftGraphSecurityCasesRootSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityCasesEdiscoveryCases: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'createdDateTime',
            'createdDateTime desc',
            'description',
            'description desc',
            'displayName',
            'displayName desc',
            'lastModifiedBy',
            'lastModifiedBy desc',
            'lastModifiedDateTime',
            'lastModifiedDateTime desc',
            'status',
            'status desc',
            'closedBy',
            'closedBy desc',
            'closedDateTime',
            'closedDateTime desc',
            'externalId',
            'externalId desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          type.enumerated(
            'id',
            'createdDateTime',
            'description',
            'displayName',
            'lastModifiedBy',
            'lastModifiedDateTime',
            'status',
            'closedBy',
            'closedDateTime',
            'externalId',
            'custodians',
            'noncustodialDataSources',
            'operations',
            'reviewSets',
            'searches',
            'settings',
            'tags',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'custodians' | 'noncustodialDataSources' | 'operations' | 'reviewSets' | 'searches' | 'settings' | 'tags'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphSecurityEdiscoveryCaseCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityCasesEdiscoveryCases: t.procedure
    .input(MicrosoftGraphSecurityEdiscoveryCaseSchema)
    .output(MicrosoftGraphSecurityEdiscoveryCaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityCasesEdiscoveryCasesCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseId: t.procedure
    .input(
      type({
        'ediscoveryCase-id': 'string',
        '$select?': type(
          type.enumerated(
            'id',
            'createdDateTime',
            'description',
            'displayName',
            'lastModifiedBy',
            'lastModifiedDateTime',
            'status',
            'closedBy',
            'closedDateTime',
            'externalId',
            'custodians',
            'noncustodialDataSources',
            'operations',
            'reviewSets',
            'searches',
            'settings',
            'tags',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'custodians' | 'noncustodialDataSources' | 'operations' | 'reviewSets' | 'searches' | 'settings' | 'tags'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphSecurityEdiscoveryCaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseId: t.procedure
    .input(type({ 'ediscoveryCase-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSecurityCasesEdiscoveryCasesEdiscoveryCaseId: t.procedure
    .input(
      type({ 'ediscoveryCase-id': 'string', body: MicrosoftGraphSecurityEdiscoveryCaseSchema }),
    )
    .output(MicrosoftGraphSecurityEdiscoveryCaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodians: t.procedure
    .input(
      type({
        'ediscoveryCase-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'createdDateTime',
            'createdDateTime desc',
            'displayName',
            'displayName desc',
            'holdStatus',
            'holdStatus desc',
            'lastModifiedDateTime',
            'lastModifiedDateTime desc',
            'releasedDateTime',
            'releasedDateTime desc',
            'status',
            'status desc',
            'acknowledgedDateTime',
            'acknowledgedDateTime desc',
            'email',
            'email desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'createdDateTime' | 'displayName' | 'holdStatus' | 'lastModifiedDateTime' | 'releasedDateTime' | 'status' | 'acknowledgedDateTime' | 'email' | 'lastIndexOperation' | 'siteSources' | 'unifiedGroupSources' | 'userSources'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'lastIndexOperation' | 'siteSources' | 'unifiedGroupSources' | 'userSources'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphSecurityEdiscoveryCustodianCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodians: t.procedure
    .input(
      type({
        'ediscoveryCase-id': 'string',
        body: MicrosoftGraphSecurityEdiscoveryCustodianSchema,
      }),
    )
    .output(MicrosoftGraphSecurityEdiscoveryCustodianSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansCount: t.procedure
    .input(type({ 'ediscoveryCase-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansMicrosoftGraphSecurityApplyHold:
    t.procedure
      .input(type({ 'ediscoveryCase-id': 'string', 'ids?': type('string | null').array() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansMicrosoftGraphSecurityRemoveHold:
    t.procedure
      .input(type({ 'ediscoveryCase-id': 'string', 'ids?': type('string | null').array() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianId: t.procedure
    .input(
      type({
        'ediscoveryCase-id': 'string',
        'ediscoveryCustodian-id': 'string',
        '$select?': type(
          "'id' | 'createdDateTime' | 'displayName' | 'holdStatus' | 'lastModifiedDateTime' | 'releasedDateTime' | 'status' | 'acknowledgedDateTime' | 'email' | 'lastIndexOperation' | 'siteSources' | 'unifiedGroupSources' | 'userSources'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'lastIndexOperation' | 'siteSources' | 'unifiedGroupSources' | 'userSources'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphSecurityEdiscoveryCustodianSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianId: t.procedure
    .input(type({ 'ediscoveryCase-id': 'string', 'ediscoveryCustodian-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianId: t.procedure
    .input(
      type({
        'ediscoveryCase-id': 'string',
        'ediscoveryCustodian-id': 'string',
        body: MicrosoftGraphSecurityEdiscoveryCustodianSchema,
      }),
    )
    .output(MicrosoftGraphSecurityEdiscoveryCustodianSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdLastIndexOperation:
    t.procedure
      .input(
        type({
          'ediscoveryCase-id': 'string',
          'ediscoveryCustodian-id': 'string',
          '$select?': type(
            "'id' | 'action' | 'completedDateTime' | 'createdBy' | 'createdDateTime' | 'percentProgress' | 'resultInfo' | 'status'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphSecurityEdiscoveryIndexOperationSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdMicrosoftGraphSecurityActivate:
    t.procedure
      .input(type({ 'ediscoveryCase-id': 'string', 'ediscoveryCustodian-id': 'string' }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdMicrosoftGraphSecurityApplyHold:
    t.procedure
      .input(type({ 'ediscoveryCase-id': 'string', 'ediscoveryCustodian-id': 'string' }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdMicrosoftGraphSecurityRelease:
    t.procedure
      .input(type({ 'ediscoveryCase-id': 'string', 'ediscoveryCustodian-id': 'string' }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdMicrosoftGraphSecurityRemoveHold:
    t.procedure
      .input(type({ 'ediscoveryCase-id': 'string', 'ediscoveryCustodian-id': 'string' }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdMicrosoftGraphSecurityUpdateIndex:
    t.procedure
      .input(type({ 'ediscoveryCase-id': 'string', 'ediscoveryCustodian-id': 'string' }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdSiteSources:
    t.procedure
      .input(
        type({
          'ediscoveryCase-id': 'string',
          'ediscoveryCustodian-id': 'string',
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
          '$orderby?': type(
            "'id' | 'id desc' | 'createdBy' | 'createdBy desc' | 'createdDateTime' | 'createdDateTime desc' | 'displayName' | 'displayName desc' | 'holdStatus' | 'holdStatus desc'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$select?': type(
            "'id' | 'createdBy' | 'createdDateTime' | 'displayName' | 'holdStatus' | 'site'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'site'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphSecuritySiteSourceCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdSiteSources:
    t.procedure
      .input(
        type({
          'ediscoveryCase-id': 'string',
          'ediscoveryCustodian-id': 'string',
          body: MicrosoftGraphSecuritySiteSourceSchema,
        }),
      )
      .output(MicrosoftGraphSecuritySiteSourceSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdSiteSourcesCount:
    t.procedure
      .input(
        type({
          'ediscoveryCase-id': 'string',
          'ediscoveryCustodian-id': 'string',
          '$search?': 'string',
          '$filter?': 'string',
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdSiteSourcesSiteSourceId:
    t.procedure
      .input(
        type({
          'ediscoveryCase-id': 'string',
          'ediscoveryCustodian-id': 'string',
          'siteSource-id': 'string',
          '$select?': type(
            "'id' | 'createdBy' | 'createdDateTime' | 'displayName' | 'holdStatus' | 'site'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'site'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphSecuritySiteSourceSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdSiteSourcesSiteSourceId:
    t.procedure
      .input(
        type({
          'ediscoveryCase-id': 'string',
          'ediscoveryCustodian-id': 'string',
          'siteSource-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdSiteSourcesSiteSourceId:
    t.procedure
      .input(
        type({
          'ediscoveryCase-id': 'string',
          'ediscoveryCustodian-id': 'string',
          'siteSource-id': 'string',
          body: MicrosoftGraphSecuritySiteSourceSchema,
        }),
      )
      .output(MicrosoftGraphSecuritySiteSourceSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdSiteSourcesSiteSourceIdSite:
    t.procedure
      .input(
        type({
          'ediscoveryCase-id': 'string',
          'ediscoveryCustodian-id': 'string',
          'siteSource-id': 'string',
          '$select?': type(
            type.enumerated(
              'id',
              'createdBy',
              'createdDateTime',
              'description',
              'eTag',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'name',
              'parentReference',
              'webUrl',
              'displayName',
              'error',
              'root',
              'sharepointIds',
              'siteCollection',
              'createdByUser',
              'lastModifiedByUser',
              'analytics',
              'columns',
              'contentTypes',
              'drive',
              'drives',
              'externalColumns',
              'items',
              'lists',
              'operations',
              'permissions',
              'sites',
              'termStore',
              'termStores',
              'onenote',
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type(
            type.enumerated(
              '*',
              'createdByUser',
              'lastModifiedByUser',
              'analytics',
              'columns',
              'contentTypes',
              'drive',
              'drives',
              'externalColumns',
              'items',
              'lists',
              'operations',
              'permissions',
              'sites',
              'termStore',
              'termStores',
              'onenote',
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphSiteSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUnifiedGroupSources:
    t.procedure
      .input(
        type({
          'ediscoveryCase-id': 'string',
          'ediscoveryCustodian-id': 'string',
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
          '$orderby?': type(
            "'id' | 'id desc' | 'createdBy' | 'createdBy desc' | 'createdDateTime' | 'createdDateTime desc' | 'displayName' | 'displayName desc' | 'holdStatus' | 'holdStatus desc' | 'includedSources' | 'includedSources desc'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$select?': type(
            "'id' | 'createdBy' | 'createdDateTime' | 'displayName' | 'holdStatus' | 'includedSources' | 'group'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'group'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphSecurityUnifiedGroupSourceCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUnifiedGroupSources:
    t.procedure
      .input(
        type({
          'ediscoveryCase-id': 'string',
          'ediscoveryCustodian-id': 'string',
          body: MicrosoftGraphSecurityUnifiedGroupSourceSchema,
        }),
      )
      .output(MicrosoftGraphSecurityUnifiedGroupSourceSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUnifiedGroupSourcesCount:
    t.procedure
      .input(
        type({
          'ediscoveryCase-id': 'string',
          'ediscoveryCustodian-id': 'string',
          '$search?': 'string',
          '$filter?': 'string',
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUnifiedGroupSourcesUnifiedGroupSourceId:
    t.procedure
      .input(
        type({
          'ediscoveryCase-id': 'string',
          'ediscoveryCustodian-id': 'string',
          'unifiedGroupSource-id': 'string',
          '$select?': type(
            "'id' | 'createdBy' | 'createdDateTime' | 'displayName' | 'holdStatus' | 'includedSources' | 'group'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'group'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphSecurityUnifiedGroupSourceSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUnifiedGroupSourcesUnifiedGroupSourceId:
    t.procedure
      .input(
        type({
          'ediscoveryCase-id': 'string',
          'ediscoveryCustodian-id': 'string',
          'unifiedGroupSource-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUnifiedGroupSourcesUnifiedGroupSourceId:
    t.procedure
      .input(
        type({
          'ediscoveryCase-id': 'string',
          'ediscoveryCustodian-id': 'string',
          'unifiedGroupSource-id': 'string',
          body: MicrosoftGraphSecurityUnifiedGroupSourceSchema,
        }),
      )
      .output(MicrosoftGraphSecurityUnifiedGroupSourceSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUnifiedGroupSourcesUnifiedGroupSourceIdGroup:
    t.procedure
      .input(
        type({
          'ediscoveryCase-id': 'string',
          'ediscoveryCustodian-id': 'string',
          'unifiedGroupSource-id': 'string',
          '$select?': type(
            type.enumerated(
              'id',
              'deletedDateTime',
              'assignedLabels',
              'assignedLicenses',
              'classification',
              'createdDateTime',
              'description',
              'displayName',
              'expirationDateTime',
              'groupTypes',
              'hasMembersWithLicenseErrors',
              'isAssignableToRole',
              'licenseProcessingState',
              'mail',
              'mailEnabled',
              'mailNickname',
              'membershipRule',
              'membershipRuleProcessingState',
              'onPremisesDomainName',
              'onPremisesLastSyncDateTime',
              'onPremisesNetBiosName',
              'onPremisesProvisioningErrors',
              'onPremisesSamAccountName',
              'onPremisesSecurityIdentifier',
              'onPremisesSyncEnabled',
              'preferredDataLocation',
              'preferredLanguage',
              'proxyAddresses',
              'renewedDateTime',
              'securityEnabled',
              'securityIdentifier',
              'theme',
              'visibility',
              'allowExternalSenders',
              'autoSubscribeNewMembers',
              'hideFromAddressLists',
              'hideFromOutlookClients',
              'isSubscribedByMail',
              'unseenCount',
              'isArchived',
              'appRoleAssignments',
              'createdOnBehalfOf',
              'memberOf',
              'members',
              'membersWithLicenseErrors',
              'owners',
              'permissionGrants',
              'settings',
              'transitiveMemberOf',
              'transitiveMembers',
              'acceptedSenders',
              'calendar',
              'calendarView',
              'conversations',
              'events',
              'rejectedSenders',
              'threads',
              'drive',
              'drives',
              'sites',
              'extensions',
              'groupLifecyclePolicies',
              'planner',
              'onenote',
              'photo',
              'photos',
              'team',
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type(
            type.enumerated(
              '*',
              'appRoleAssignments',
              'createdOnBehalfOf',
              'memberOf',
              'members',
              'membersWithLicenseErrors',
              'owners',
              'permissionGrants',
              'settings',
              'transitiveMemberOf',
              'transitiveMembers',
              'acceptedSenders',
              'calendar',
              'calendarView',
              'conversations',
              'events',
              'rejectedSenders',
              'threads',
              'drive',
              'drives',
              'sites',
              'extensions',
              'groupLifecyclePolicies',
              'planner',
              'onenote',
              'photo',
              'photos',
              'team',
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphGroupSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUserSources:
    t.procedure
      .input(
        type({
          'ediscoveryCase-id': 'string',
          'ediscoveryCustodian-id': 'string',
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
          '$orderby?': type(
            "'id' | 'id desc' | 'createdBy' | 'createdBy desc' | 'createdDateTime' | 'createdDateTime desc' | 'displayName' | 'displayName desc' | 'holdStatus' | 'holdStatus desc' | 'email' | 'email desc' | 'includedSources' | 'includedSources desc' | 'siteWebUrl' | 'siteWebUrl desc'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$select?': type(
            "'id' | 'createdBy' | 'createdDateTime' | 'displayName' | 'holdStatus' | 'email' | 'includedSources' | 'siteWebUrl'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphSecurityUserSourceCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUserSources:
    t.procedure
      .input(
        type({
          'ediscoveryCase-id': 'string',
          'ediscoveryCustodian-id': 'string',
          body: MicrosoftGraphSecurityUserSourceSchema,
        }),
      )
      .output(MicrosoftGraphSecurityUserSourceSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUserSourcesCount:
    t.procedure
      .input(
        type({
          'ediscoveryCase-id': 'string',
          'ediscoveryCustodian-id': 'string',
          '$search?': 'string',
          '$filter?': 'string',
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUserSourcesUserSourceId:
    t.procedure
      .input(
        type({
          'ediscoveryCase-id': 'string',
          'ediscoveryCustodian-id': 'string',
          'userSource-id': 'string',
          '$select?': type(
            "'id' | 'createdBy' | 'createdDateTime' | 'displayName' | 'holdStatus' | 'email' | 'includedSources' | 'siteWebUrl'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphSecurityUserSourceSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUserSourcesUserSourceId:
    t.procedure
      .input(
        type({
          'ediscoveryCase-id': 'string',
          'ediscoveryCustodian-id': 'string',
          'userSource-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUserSourcesUserSourceId:
    t.procedure
      .input(
        type({
          'ediscoveryCase-id': 'string',
          'ediscoveryCustodian-id': 'string',
          'userSource-id': 'string',
          body: MicrosoftGraphSecurityUserSourceSchema,
        }),
      )
      .output(MicrosoftGraphSecurityUserSourceSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdMicrosoftGraphSecurityClose: t.procedure
    .input(type({ 'ediscoveryCase-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdMicrosoftGraphSecurityReopen: t.procedure
    .input(type({ 'ediscoveryCase-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSources: t.procedure
    .input(
      type({
        'ediscoveryCase-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'createdDateTime' | 'createdDateTime desc' | 'displayName' | 'displayName desc' | 'holdStatus' | 'holdStatus desc' | 'lastModifiedDateTime' | 'lastModifiedDateTime desc' | 'releasedDateTime' | 'releasedDateTime desc' | 'status' | 'status desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'createdDateTime' | 'displayName' | 'holdStatus' | 'lastModifiedDateTime' | 'releasedDateTime' | 'status' | 'dataSource' | 'lastIndexOperation'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'dataSource' | 'lastIndexOperation'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphSecurityEdiscoveryNoncustodialDataSourceCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSources: t.procedure
    .input(
      type({
        'ediscoveryCase-id': 'string',
        body: MicrosoftGraphSecurityEdiscoveryNoncustodialDataSourceSchema,
      }),
    )
    .output(MicrosoftGraphSecurityEdiscoveryNoncustodialDataSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesCount: t.procedure
    .input(type({ 'ediscoveryCase-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesMicrosoftGraphSecurityApplyHold:
    t.procedure
      .input(type({ 'ediscoveryCase-id': 'string', 'ids?': type('string | null').array() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesMicrosoftGraphSecurityRemoveHold:
    t.procedure
      .input(type({ 'ediscoveryCase-id': 'string', 'ids?': type('string | null').array() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesEdiscoveryNoncustodialDataSourceId:
    t.procedure
      .input(
        type({
          'ediscoveryCase-id': 'string',
          'ediscoveryNoncustodialDataSource-id': 'string',
          '$select?': type(
            "'id' | 'createdDateTime' | 'displayName' | 'holdStatus' | 'lastModifiedDateTime' | 'releasedDateTime' | 'status' | 'dataSource' | 'lastIndexOperation'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'dataSource' | 'lastIndexOperation'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphSecurityEdiscoveryNoncustodialDataSourceSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesEdiscoveryNoncustodialDataSourceId:
    t.procedure
      .input(
        type({ 'ediscoveryCase-id': 'string', 'ediscoveryNoncustodialDataSource-id': 'string' }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesEdiscoveryNoncustodialDataSourceId:
    t.procedure
      .input(
        type({
          'ediscoveryCase-id': 'string',
          'ediscoveryNoncustodialDataSource-id': 'string',
          body: MicrosoftGraphSecurityEdiscoveryNoncustodialDataSourceSchema,
        }),
      )
      .output(MicrosoftGraphSecurityEdiscoveryNoncustodialDataSourceSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesEdiscoveryNoncustodialDataSourceIdDataSource:
    t.procedure
      .input(
        type({
          'ediscoveryCase-id': 'string',
          'ediscoveryNoncustodialDataSource-id': 'string',
          '$select?': type("'id' | 'createdBy' | 'createdDateTime' | 'displayName' | 'holdStatus'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphSecurityDataSourceSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesEdiscoveryNoncustodialDataSourceIdDataSource:
    t.procedure
      .input(
        type({ 'ediscoveryCase-id': 'string', 'ediscoveryNoncustodialDataSource-id': 'string' }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesEdiscoveryNoncustodialDataSourceIdDataSource:
    t.procedure
      .input(
        type({
          'ediscoveryCase-id': 'string',
          'ediscoveryNoncustodialDataSource-id': 'string',
          body: MicrosoftGraphSecurityDataSourceSchema,
        }),
      )
      .output(MicrosoftGraphSecurityDataSourceSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesEdiscoveryNoncustodialDataSourceIdLastIndexOperation:
    t.procedure
      .input(
        type({
          'ediscoveryCase-id': 'string',
          'ediscoveryNoncustodialDataSource-id': 'string',
          '$select?': type(
            "'id' | 'action' | 'completedDateTime' | 'createdBy' | 'createdDateTime' | 'percentProgress' | 'resultInfo' | 'status'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphSecurityEdiscoveryIndexOperationSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesEdiscoveryNoncustodialDataSourceIdMicrosoftGraphSecurityApplyHold:
    t.procedure
      .input(
        type({ 'ediscoveryCase-id': 'string', 'ediscoveryNoncustodialDataSource-id': 'string' }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesEdiscoveryNoncustodialDataSourceIdMicrosoftGraphSecurityRelease:
    t.procedure
      .input(
        type({ 'ediscoveryCase-id': 'string', 'ediscoveryNoncustodialDataSource-id': 'string' }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesEdiscoveryNoncustodialDataSourceIdMicrosoftGraphSecurityRemoveHold:
    t.procedure
      .input(
        type({ 'ediscoveryCase-id': 'string', 'ediscoveryNoncustodialDataSource-id': 'string' }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesEdiscoveryNoncustodialDataSourceIdMicrosoftGraphSecurityUpdateIndex:
    t.procedure
      .input(
        type({ 'ediscoveryCase-id': 'string', 'ediscoveryNoncustodialDataSource-id': 'string' }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdOperations: t.procedure
    .input(
      type({
        'ediscoveryCase-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'action' | 'action desc' | 'completedDateTime' | 'completedDateTime desc' | 'createdBy' | 'createdBy desc' | 'createdDateTime' | 'createdDateTime desc' | 'percentProgress' | 'percentProgress desc' | 'resultInfo' | 'resultInfo desc' | 'status' | 'status desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'action' | 'completedDateTime' | 'createdBy' | 'createdDateTime' | 'percentProgress' | 'resultInfo' | 'status'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphSecurityCaseOperationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdOperations: t.procedure
    .input(type({ 'ediscoveryCase-id': 'string', body: MicrosoftGraphSecurityCaseOperationSchema }))
    .output(MicrosoftGraphSecurityCaseOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdOperationsCount: t.procedure
    .input(type({ 'ediscoveryCase-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdOperationsCaseOperationId: t.procedure
    .input(
      type({
        'ediscoveryCase-id': 'string',
        'caseOperation-id': 'string',
        '$select?': type(
          "'id' | 'action' | 'completedDateTime' | 'createdBy' | 'createdDateTime' | 'percentProgress' | 'resultInfo' | 'status'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphSecurityCaseOperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdOperationsCaseOperationId: t.procedure
    .input(type({ 'ediscoveryCase-id': 'string', 'caseOperation-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdOperationsCaseOperationId: t.procedure
    .input(
      type({
        'ediscoveryCase-id': 'string',
        'caseOperation-id': 'string',
        body: MicrosoftGraphSecurityCaseOperationSchema,
      }),
    )
    .output(MicrosoftGraphSecurityCaseOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSets: t.procedure
    .input(
      type({
        'ediscoveryCase-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'createdBy' | 'createdBy desc' | 'createdDateTime' | 'createdDateTime desc' | 'displayName' | 'displayName desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'createdBy' | 'createdDateTime' | 'displayName' | 'queries'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'queries'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphSecurityEdiscoveryReviewSetCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSets: t.procedure
    .input(
      type({
        'ediscoveryCase-id': 'string',
        body: MicrosoftGraphSecurityEdiscoveryReviewSetSchema,
      }),
    )
    .output(MicrosoftGraphSecurityEdiscoveryReviewSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSetsCount: t.procedure
    .input(type({ 'ediscoveryCase-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSetsEdiscoveryReviewSetId: t.procedure
    .input(
      type({
        'ediscoveryCase-id': 'string',
        'ediscoveryReviewSet-id': 'string',
        '$select?': type("'id' | 'createdBy' | 'createdDateTime' | 'displayName' | 'queries'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'queries'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphSecurityEdiscoveryReviewSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSetsEdiscoveryReviewSetId: t.procedure
    .input(type({ 'ediscoveryCase-id': 'string', 'ediscoveryReviewSet-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSetsEdiscoveryReviewSetId: t.procedure
    .input(
      type({
        'ediscoveryCase-id': 'string',
        'ediscoveryReviewSet-id': 'string',
        body: MicrosoftGraphSecurityEdiscoveryReviewSetSchema,
      }),
    )
    .output(MicrosoftGraphSecurityEdiscoveryReviewSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSetsEdiscoveryReviewSetIdMicrosoftGraphSecurityAddToReviewSet:
    t.procedure
      .input(
        type({
          'ediscoveryCase-id': 'string',
          'ediscoveryReviewSet-id': 'string',
          'additionalDataOptions?': type(MicrosoftGraphSecurityAdditionalDataOptionsSchema).or(
            type(type({})).or('null'),
          ),
          'search?': type(MicrosoftGraphSecurityEdiscoverySearchSchema).or(
            type(type({})).or('null'),
          ),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSetsEdiscoveryReviewSetIdQueries: t.procedure
    .input(
      type({
        'ediscoveryCase-id': 'string',
        'ediscoveryReviewSet-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'contentQuery' | 'contentQuery desc' | 'createdBy' | 'createdBy desc' | 'createdDateTime' | 'createdDateTime desc' | 'description' | 'description desc' | 'displayName' | 'displayName desc' | 'lastModifiedBy' | 'lastModifiedBy desc' | 'lastModifiedDateTime' | 'lastModifiedDateTime desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'contentQuery' | 'createdBy' | 'createdDateTime' | 'description' | 'displayName' | 'lastModifiedBy' | 'lastModifiedDateTime'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphSecurityEdiscoveryReviewSetQueryCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSetsEdiscoveryReviewSetIdQueries:
    t.procedure
      .input(
        type({
          'ediscoveryCase-id': 'string',
          'ediscoveryReviewSet-id': 'string',
          body: MicrosoftGraphSecurityEdiscoveryReviewSetQuerySchema,
        }),
      )
      .output(MicrosoftGraphSecurityEdiscoveryReviewSetQuerySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSetsEdiscoveryReviewSetIdQueriesCount:
    t.procedure
      .input(
        type({
          'ediscoveryCase-id': 'string',
          'ediscoveryReviewSet-id': 'string',
          '$search?': 'string',
          '$filter?': 'string',
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSetsEdiscoveryReviewSetIdQueriesEdiscoveryReviewSetQueryId:
    t.procedure
      .input(
        type({
          'ediscoveryCase-id': 'string',
          'ediscoveryReviewSet-id': 'string',
          'ediscoveryReviewSetQuery-id': 'string',
          '$select?': type(
            "'id' | 'contentQuery' | 'createdBy' | 'createdDateTime' | 'description' | 'displayName' | 'lastModifiedBy' | 'lastModifiedDateTime'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphSecurityEdiscoveryReviewSetQuerySchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSetsEdiscoveryReviewSetIdQueriesEdiscoveryReviewSetQueryId:
    t.procedure
      .input(
        type({
          'ediscoveryCase-id': 'string',
          'ediscoveryReviewSet-id': 'string',
          'ediscoveryReviewSetQuery-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSetsEdiscoveryReviewSetIdQueriesEdiscoveryReviewSetQueryId:
    t.procedure
      .input(
        type({
          'ediscoveryCase-id': 'string',
          'ediscoveryReviewSet-id': 'string',
          'ediscoveryReviewSetQuery-id': 'string',
          body: MicrosoftGraphSecurityEdiscoveryReviewSetQuerySchema,
        }),
      )
      .output(MicrosoftGraphSecurityEdiscoveryReviewSetQuerySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSetsEdiscoveryReviewSetIdQueriesEdiscoveryReviewSetQueryIdMicrosoftGraphSecurityApplyTags:
    t.procedure
      .input(
        type({
          'ediscoveryCase-id': 'string',
          'ediscoveryReviewSet-id': 'string',
          'ediscoveryReviewSetQuery-id': 'string',
          'tagsToAdd?': type(
            type(MicrosoftGraphSecurityEdiscoveryReviewTagSchema).or(type(type({})).or('null')),
          ).array(),
          'tagsToRemove?': type(
            type(MicrosoftGraphSecurityEdiscoveryReviewTagSchema).or(type(type({})).or('null')),
          ).array(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearches: t.procedure
    .input(
      type({
        'ediscoveryCase-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'contentQuery',
            'contentQuery desc',
            'createdBy',
            'createdBy desc',
            'createdDateTime',
            'createdDateTime desc',
            'description',
            'description desc',
            'displayName',
            'displayName desc',
            'lastModifiedBy',
            'lastModifiedBy desc',
            'lastModifiedDateTime',
            'lastModifiedDateTime desc',
            'dataSourceScopes',
            'dataSourceScopes desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'contentQuery' | 'createdBy' | 'createdDateTime' | 'description' | 'displayName' | 'lastModifiedBy' | 'lastModifiedDateTime' | 'dataSourceScopes' | 'additionalSources' | 'addToReviewSetOperation' | 'custodianSources' | 'lastEstimateStatisticsOperation' | 'noncustodialSources'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'additionalSources' | 'addToReviewSetOperation' | 'custodianSources' | 'lastEstimateStatisticsOperation' | 'noncustodialSources'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphSecurityEdiscoverySearchCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearches: t.procedure
    .input(
      type({ 'ediscoveryCase-id': 'string', body: MicrosoftGraphSecurityEdiscoverySearchSchema }),
    )
    .output(MicrosoftGraphSecurityEdiscoverySearchSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesCount: t.procedure
    .input(type({ 'ediscoveryCase-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchId: t.procedure
    .input(
      type({
        'ediscoveryCase-id': 'string',
        'ediscoverySearch-id': 'string',
        '$select?': type(
          "'id' | 'contentQuery' | 'createdBy' | 'createdDateTime' | 'description' | 'displayName' | 'lastModifiedBy' | 'lastModifiedDateTime' | 'dataSourceScopes' | 'additionalSources' | 'addToReviewSetOperation' | 'custodianSources' | 'lastEstimateStatisticsOperation' | 'noncustodialSources'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'additionalSources' | 'addToReviewSetOperation' | 'custodianSources' | 'lastEstimateStatisticsOperation' | 'noncustodialSources'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphSecurityEdiscoverySearchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchId: t.procedure
    .input(type({ 'ediscoveryCase-id': 'string', 'ediscoverySearch-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchId: t.procedure
    .input(
      type({
        'ediscoveryCase-id': 'string',
        'ediscoverySearch-id': 'string',
        body: MicrosoftGraphSecurityEdiscoverySearchSchema,
      }),
    )
    .output(MicrosoftGraphSecurityEdiscoverySearchSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdAddToReviewSetOperation:
    t.procedure
      .input(
        type({
          'ediscoveryCase-id': 'string',
          'ediscoverySearch-id': 'string',
          '$select?': type(
            "'id' | 'action' | 'completedDateTime' | 'createdBy' | 'createdDateTime' | 'percentProgress' | 'resultInfo' | 'status' | 'reviewSet' | 'search'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'reviewSet' | 'search'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphSecurityEdiscoveryAddToReviewSetOperationSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdAdditionalSources:
    t.procedure
      .input(
        type({
          'ediscoveryCase-id': 'string',
          'ediscoverySearch-id': 'string',
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
          '$orderby?': type(
            "'id' | 'id desc' | 'createdBy' | 'createdBy desc' | 'createdDateTime' | 'createdDateTime desc' | 'displayName' | 'displayName desc' | 'holdStatus' | 'holdStatus desc'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$select?': type("'id' | 'createdBy' | 'createdDateTime' | 'displayName' | 'holdStatus'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphSecurityDataSourceCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdAdditionalSources:
    t.procedure
      .input(
        type({
          'ediscoveryCase-id': 'string',
          'ediscoverySearch-id': 'string',
          body: MicrosoftGraphSecurityDataSourceSchema,
        }),
      )
      .output(MicrosoftGraphSecurityDataSourceSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdAdditionalSourcesCount:
    t.procedure
      .input(
        type({
          'ediscoveryCase-id': 'string',
          'ediscoverySearch-id': 'string',
          '$search?': 'string',
          '$filter?': 'string',
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdAdditionalSourcesDataSourceId:
    t.procedure
      .input(
        type({
          'ediscoveryCase-id': 'string',
          'ediscoverySearch-id': 'string',
          'dataSource-id': 'string',
          '$select?': type("'id' | 'createdBy' | 'createdDateTime' | 'displayName' | 'holdStatus'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphSecurityDataSourceSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdAdditionalSourcesDataSourceId:
    t.procedure
      .input(
        type({
          'ediscoveryCase-id': 'string',
          'ediscoverySearch-id': 'string',
          'dataSource-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdAdditionalSourcesDataSourceId:
    t.procedure
      .input(
        type({
          'ediscoveryCase-id': 'string',
          'ediscoverySearch-id': 'string',
          'dataSource-id': 'string',
          body: MicrosoftGraphSecurityDataSourceSchema,
        }),
      )
      .output(MicrosoftGraphSecurityDataSourceSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdCustodianSources:
    t.procedure
      .input(
        type({
          'ediscoveryCase-id': 'string',
          'ediscoverySearch-id': 'string',
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
          '$orderby?': type(
            "'id' | 'id desc' | 'createdBy' | 'createdBy desc' | 'createdDateTime' | 'createdDateTime desc' | 'displayName' | 'displayName desc' | 'holdStatus' | 'holdStatus desc'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$select?': type("'id' | 'createdBy' | 'createdDateTime' | 'displayName' | 'holdStatus'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphSecurityDataSourceCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdCustodianSourcesCount:
    t.procedure
      .input(
        type({
          'ediscoveryCase-id': 'string',
          'ediscoverySearch-id': 'string',
          '$search?': 'string',
          '$filter?': 'string',
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdCustodianSourcesDataSourceId:
    t.procedure
      .input(
        type({
          'ediscoveryCase-id': 'string',
          'ediscoverySearch-id': 'string',
          'dataSource-id': 'string',
          '$select?': type("'id' | 'createdBy' | 'createdDateTime' | 'displayName' | 'holdStatus'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphSecurityDataSourceSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdLastEstimateStatisticsOperation:
    t.procedure
      .input(
        type({
          'ediscoveryCase-id': 'string',
          'ediscoverySearch-id': 'string',
          '$select?': type(
            "'id' | 'action' | 'completedDateTime' | 'createdBy' | 'createdDateTime' | 'percentProgress' | 'resultInfo' | 'status' | 'indexedItemCount' | 'indexedItemsSize' | 'mailboxCount' | 'siteCount' | 'unindexedItemCount' | 'unindexedItemsSize' | 'search'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'search'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphSecurityEdiscoveryEstimateOperationSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdMicrosoftGraphSecurityEstimateStatistics:
    t.procedure
      .input(type({ 'ediscoveryCase-id': 'string', 'ediscoverySearch-id': 'string' }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdMicrosoftGraphSecurityPurgeData:
    t.procedure
      .input(
        type({
          'ediscoveryCase-id': 'string',
          'ediscoverySearch-id': 'string',
          'purgeAreas?': type(MicrosoftGraphSecurityPurgeAreasSchema).or(type(type({})).or('null')),
          'purgeType?': type(MicrosoftGraphSecurityPurgeTypeSchema).or(type(type({})).or('null')),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdNoncustodialSources:
    t.procedure
      .input(
        type({
          'ediscoveryCase-id': 'string',
          'ediscoverySearch-id': 'string',
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
          '$orderby?': type(
            "'id' | 'id desc' | 'createdDateTime' | 'createdDateTime desc' | 'displayName' | 'displayName desc' | 'holdStatus' | 'holdStatus desc' | 'lastModifiedDateTime' | 'lastModifiedDateTime desc' | 'releasedDateTime' | 'releasedDateTime desc' | 'status' | 'status desc'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$select?': type(
            "'id' | 'createdDateTime' | 'displayName' | 'holdStatus' | 'lastModifiedDateTime' | 'releasedDateTime' | 'status' | 'dataSource' | 'lastIndexOperation'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'dataSource' | 'lastIndexOperation'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphSecurityEdiscoveryNoncustodialDataSourceCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdNoncustodialSourcesCount:
    t.procedure
      .input(
        type({
          'ediscoveryCase-id': 'string',
          'ediscoverySearch-id': 'string',
          '$search?': 'string',
          '$filter?': 'string',
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdNoncustodialSourcesEdiscoveryNoncustodialDataSourceId:
    t.procedure
      .input(
        type({
          'ediscoveryCase-id': 'string',
          'ediscoverySearch-id': 'string',
          'ediscoveryNoncustodialDataSource-id': 'string',
          '$select?': type(
            "'id' | 'createdDateTime' | 'displayName' | 'holdStatus' | 'lastModifiedDateTime' | 'releasedDateTime' | 'status' | 'dataSource' | 'lastIndexOperation'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'dataSource' | 'lastIndexOperation'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphSecurityEdiscoveryNoncustodialDataSourceSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSettings: t.procedure
    .input(
      type({
        'ediscoveryCase-id': 'string',
        '$select?': type("'id' | 'ocr' | 'redundancyDetection' | 'topicModeling'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphSecurityEdiscoveryCaseSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSettings: t.procedure
    .input(type({ 'ediscoveryCase-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSettings: t.procedure
    .input(
      type({
        'ediscoveryCase-id': 'string',
        body: MicrosoftGraphSecurityEdiscoveryCaseSettingsSchema,
      }),
    )
    .output(MicrosoftGraphSecurityEdiscoveryCaseSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSettingsMicrosoftGraphSecurityResetToDefault:
    t.procedure.input(type({ 'ediscoveryCase-id': 'string' })).mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdTags: t.procedure
    .input(
      type({
        'ediscoveryCase-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'createdBy' | 'createdBy desc' | 'description' | 'description desc' | 'displayName' | 'displayName desc' | 'lastModifiedDateTime' | 'lastModifiedDateTime desc' | 'childSelectability' | 'childSelectability desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'createdBy' | 'description' | 'displayName' | 'lastModifiedDateTime' | 'childSelectability' | 'childTags' | 'parent'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'childTags' | 'parent'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphSecurityEdiscoveryReviewTagCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdTags: t.procedure
    .input(
      type({
        'ediscoveryCase-id': 'string',
        body: MicrosoftGraphSecurityEdiscoveryReviewTagSchema,
      }),
    )
    .output(MicrosoftGraphSecurityEdiscoveryReviewTagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdTagsCount: t.procedure
    .input(type({ 'ediscoveryCase-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdTagsMicrosoftGraphSecurityAsHierarchy: t.procedure
    .input(
      type({
        'ediscoveryCase-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$select?': type(
          "'id' | 'createdBy' | 'description' | 'displayName' | 'lastModifiedDateTime' | 'childSelectability' | 'childTags' | 'parent'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$orderby?': type(
          "'id' | 'id desc' | 'createdBy' | 'createdBy desc' | 'description' | 'description desc' | 'displayName' | 'displayName desc' | 'lastModifiedDateTime' | 'lastModifiedDateTime desc' | 'childSelectability' | 'childSelectability desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(
      type(BaseCollectionPaginationCountResponseSchema).and(
        type({
          'value?': type(
            type(MicrosoftGraphSecurityEdiscoveryReviewTagSchema).or(type(type({})).or('null')),
          ).array(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdTagsEdiscoveryReviewTagId: t.procedure
    .input(
      type({
        'ediscoveryCase-id': 'string',
        'ediscoveryReviewTag-id': 'string',
        '$select?': type(
          "'id' | 'createdBy' | 'description' | 'displayName' | 'lastModifiedDateTime' | 'childSelectability' | 'childTags' | 'parent'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'childTags' | 'parent'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphSecurityEdiscoveryReviewTagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdTagsEdiscoveryReviewTagId: t.procedure
    .input(type({ 'ediscoveryCase-id': 'string', 'ediscoveryReviewTag-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdTagsEdiscoveryReviewTagId: t.procedure
    .input(
      type({
        'ediscoveryCase-id': 'string',
        'ediscoveryReviewTag-id': 'string',
        body: MicrosoftGraphSecurityEdiscoveryReviewTagSchema,
      }),
    )
    .output(MicrosoftGraphSecurityEdiscoveryReviewTagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdTagsEdiscoveryReviewTagIdChildTags: t.procedure
    .input(
      type({
        'ediscoveryCase-id': 'string',
        'ediscoveryReviewTag-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'createdBy' | 'createdBy desc' | 'description' | 'description desc' | 'displayName' | 'displayName desc' | 'lastModifiedDateTime' | 'lastModifiedDateTime desc' | 'childSelectability' | 'childSelectability desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'createdBy' | 'description' | 'displayName' | 'lastModifiedDateTime' | 'childSelectability' | 'childTags' | 'parent'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'childTags' | 'parent'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphSecurityEdiscoveryReviewTagCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdTagsEdiscoveryReviewTagIdChildTagsCount:
    t.procedure
      .input(
        type({
          'ediscoveryCase-id': 'string',
          'ediscoveryReviewTag-id': 'string',
          '$search?': 'string',
          '$filter?': 'string',
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdTagsEdiscoveryReviewTagIdChildTagsEdiscoveryReviewTagId1:
    t.procedure
      .input(
        type({
          'ediscoveryCase-id': 'string',
          'ediscoveryReviewTag-id': 'string',
          'ediscoveryReviewTag-id1': 'string',
          '$select?': type(
            "'id' | 'createdBy' | 'description' | 'displayName' | 'lastModifiedDateTime' | 'childSelectability' | 'childTags' | 'parent'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'childTags' | 'parent'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphSecurityEdiscoveryReviewTagSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdTagsEdiscoveryReviewTagIdParent: t.procedure
    .input(
      type({
        'ediscoveryCase-id': 'string',
        'ediscoveryReviewTag-id': 'string',
        '$select?': type(
          "'id' | 'createdBy' | 'description' | 'displayName' | 'lastModifiedDateTime' | 'childSelectability' | 'childTags' | 'parent'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'childTags' | 'parent'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphSecurityEdiscoveryReviewTagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityIncidents: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'assignedTo',
            'assignedTo desc',
            'classification',
            'classification desc',
            'comments',
            'comments desc',
            'createdDateTime',
            'createdDateTime desc',
            'customTags',
            'customTags desc',
            'determination',
            'determination desc',
            'displayName',
            'displayName desc',
            'incidentWebUrl',
            'incidentWebUrl desc',
            'lastUpdateDateTime',
            'lastUpdateDateTime desc',
            'redirectIncidentId',
            'redirectIncidentId desc',
            'severity',
            'severity desc',
            'status',
            'status desc',
            'tenantId',
            'tenantId desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'assignedTo' | 'classification' | 'comments' | 'createdDateTime' | 'customTags' | 'determination' | 'displayName' | 'incidentWebUrl' | 'lastUpdateDateTime' | 'redirectIncidentId' | 'severity' | 'status' | 'tenantId' | 'alerts'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'alerts'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphSecurityIncidentCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityIncidents: t.procedure
    .input(MicrosoftGraphSecurityIncidentSchema)
    .output(MicrosoftGraphSecurityIncidentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityIncidentsCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityIncidentsIncidentId: t.procedure
    .input(
      type({
        'incident-id': 'string',
        '$select?': type(
          "'id' | 'assignedTo' | 'classification' | 'comments' | 'createdDateTime' | 'customTags' | 'determination' | 'displayName' | 'incidentWebUrl' | 'lastUpdateDateTime' | 'redirectIncidentId' | 'severity' | 'status' | 'tenantId' | 'alerts'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'alerts'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphSecurityIncidentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecurityIncidentsIncidentId: t.procedure
    .input(type({ 'incident-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSecurityIncidentsIncidentId: t.procedure
    .input(type({ 'incident-id': 'string', body: MicrosoftGraphSecurityIncidentSchema }))
    .output(MicrosoftGraphSecurityIncidentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityIncidentsIncidentIdAlerts: t.procedure
    .input(
      type({
        'incident-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'actorDisplayName',
            'actorDisplayName desc',
            'alertWebUrl',
            'alertWebUrl desc',
            'assignedTo',
            'assignedTo desc',
            'category',
            'category desc',
            'classification',
            'classification desc',
            'comments',
            'comments desc',
            'createdDateTime',
            'createdDateTime desc',
            'description',
            'description desc',
            'detectionSource',
            'detectionSource desc',
            'detectorId',
            'detectorId desc',
            'determination',
            'determination desc',
            'evidence',
            'evidence desc',
            'firstActivityDateTime',
            'firstActivityDateTime desc',
            'incidentId',
            'incidentId desc',
            'incidentWebUrl',
            'incidentWebUrl desc',
            'lastActivityDateTime',
            'lastActivityDateTime desc',
            'lastUpdateDateTime',
            'lastUpdateDateTime desc',
            'mitreTechniques',
            'mitreTechniques desc',
            'providerAlertId',
            'providerAlertId desc',
            'recommendedActions',
            'recommendedActions desc',
            'resolvedDateTime',
            'resolvedDateTime desc',
            'serviceSource',
            'serviceSource desc',
            'severity',
            'severity desc',
            'status',
            'status desc',
            'tenantId',
            'tenantId desc',
            'threatDisplayName',
            'threatDisplayName desc',
            'threatFamilyName',
            'threatFamilyName desc',
            'title',
            'title desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          type.enumerated(
            'id',
            'actorDisplayName',
            'alertWebUrl',
            'assignedTo',
            'category',
            'classification',
            'comments',
            'createdDateTime',
            'description',
            'detectionSource',
            'detectorId',
            'determination',
            'evidence',
            'firstActivityDateTime',
            'incidentId',
            'incidentWebUrl',
            'lastActivityDateTime',
            'lastUpdateDateTime',
            'mitreTechniques',
            'providerAlertId',
            'recommendedActions',
            'resolvedDateTime',
            'serviceSource',
            'severity',
            'status',
            'tenantId',
            'threatDisplayName',
            'threatFamilyName',
            'title',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphSecurityAlertCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityIncidentsIncidentIdAlertsCount: t.procedure
    .input(type({ 'incident-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityIncidentsIncidentIdAlertsAlertId: t.procedure
    .input(
      type({
        'incident-id': 'string',
        'alert-id': 'string',
        '$select?': type(
          type.enumerated(
            'id',
            'actorDisplayName',
            'alertWebUrl',
            'assignedTo',
            'category',
            'classification',
            'comments',
            'createdDateTime',
            'description',
            'detectionSource',
            'detectorId',
            'determination',
            'evidence',
            'firstActivityDateTime',
            'incidentId',
            'incidentWebUrl',
            'lastActivityDateTime',
            'lastUpdateDateTime',
            'mitreTechniques',
            'providerAlertId',
            'recommendedActions',
            'resolvedDateTime',
            'serviceSource',
            'severity',
            'status',
            'tenantId',
            'threatDisplayName',
            'threatFamilyName',
            'title',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphSecurityAlertSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityMicrosoftGraphSecurityRunHuntingQuery: t.procedure
    .input(type({ 'query?': 'string | null' }))
    .output(type(MicrosoftGraphSecurityHuntingQueryResultsSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecuritySecureScoreControlProfiles: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'actionType',
            'actionType desc',
            'actionUrl',
            'actionUrl desc',
            'azureTenantId',
            'azureTenantId desc',
            'complianceInformation',
            'complianceInformation desc',
            'controlCategory',
            'controlCategory desc',
            'controlStateUpdates',
            'controlStateUpdates desc',
            'deprecated',
            'deprecated desc',
            'implementationCost',
            'implementationCost desc',
            'lastModifiedDateTime',
            'lastModifiedDateTime desc',
            'maxScore',
            'maxScore desc',
            'rank',
            'rank desc',
            'remediation',
            'remediation desc',
            'remediationImpact',
            'remediationImpact desc',
            'service',
            'service desc',
            'threats',
            'threats desc',
            'tier',
            'tier desc',
            'title',
            'title desc',
            'userImpact',
            'userImpact desc',
            'vendorInformation',
            'vendorInformation desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          type.enumerated(
            'id',
            'actionType',
            'actionUrl',
            'azureTenantId',
            'complianceInformation',
            'controlCategory',
            'controlStateUpdates',
            'deprecated',
            'implementationCost',
            'lastModifiedDateTime',
            'maxScore',
            'rank',
            'remediation',
            'remediationImpact',
            'service',
            'threats',
            'tier',
            'title',
            'userImpact',
            'vendorInformation',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphSecureScoreControlProfileCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecuritySecureScoreControlProfiles: t.procedure
    .input(MicrosoftGraphSecureScoreControlProfileSchema)
    .output(MicrosoftGraphSecureScoreControlProfileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecuritySecureScoreControlProfilesCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecuritySecureScoreControlProfilesSecureScoreControlProfileId: t.procedure
    .input(
      type({
        'secureScoreControlProfile-id': 'string',
        '$select?': type(
          type.enumerated(
            'id',
            'actionType',
            'actionUrl',
            'azureTenantId',
            'complianceInformation',
            'controlCategory',
            'controlStateUpdates',
            'deprecated',
            'implementationCost',
            'lastModifiedDateTime',
            'maxScore',
            'rank',
            'remediation',
            'remediationImpact',
            'service',
            'threats',
            'tier',
            'title',
            'userImpact',
            'vendorInformation',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphSecureScoreControlProfileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecuritySecureScoreControlProfilesSecureScoreControlProfileId: t.procedure
    .input(type({ 'secureScoreControlProfile-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSecuritySecureScoreControlProfilesSecureScoreControlProfileId: t.procedure
    .input(
      type({
        'secureScoreControlProfile-id': 'string',
        body: MicrosoftGraphSecureScoreControlProfileSchema,
      }),
    )
    .output(MicrosoftGraphSecureScoreControlProfileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecuritySecureScores: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'activeUserCount',
            'activeUserCount desc',
            'averageComparativeScores',
            'averageComparativeScores desc',
            'azureTenantId',
            'azureTenantId desc',
            'controlScores',
            'controlScores desc',
            'createdDateTime',
            'createdDateTime desc',
            'currentScore',
            'currentScore desc',
            'enabledServices',
            'enabledServices desc',
            'licensedUserCount',
            'licensedUserCount desc',
            'maxScore',
            'maxScore desc',
            'vendorInformation',
            'vendorInformation desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'activeUserCount' | 'averageComparativeScores' | 'azureTenantId' | 'controlScores' | 'createdDateTime' | 'currentScore' | 'enabledServices' | 'licensedUserCount' | 'maxScore' | 'vendorInformation'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphSecureScoreCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecuritySecureScores: t.procedure
    .input(MicrosoftGraphSecureScoreSchema)
    .output(MicrosoftGraphSecureScoreSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecuritySecureScoresCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecuritySecureScoresSecureScoreId: t.procedure
    .input(
      type({
        'secureScore-id': 'string',
        '$select?': type(
          "'id' | 'activeUserCount' | 'averageComparativeScores' | 'azureTenantId' | 'controlScores' | 'createdDateTime' | 'currentScore' | 'enabledServices' | 'licensedUserCount' | 'maxScore' | 'vendorInformation'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphSecureScoreSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecuritySecureScoresSecureScoreId: t.procedure
    .input(type({ 'secureScore-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSecuritySecureScoresSecureScoreId: t.procedure
    .input(type({ 'secureScore-id': 'string', body: MicrosoftGraphSecureScoreSchema }))
    .output(MicrosoftGraphSecureScoreSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

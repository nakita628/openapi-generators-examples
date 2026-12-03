import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  MicrosoftGraphAuditLogRootSchema,
  MicrosoftGraphDirectoryAuditCollectionResponseSchema,
  MicrosoftGraphDirectoryAuditSchema,
  MicrosoftGraphProvisioningObjectSummaryCollectionResponseSchema,
  MicrosoftGraphProvisioningObjectSummarySchema,
  MicrosoftGraphSignInCollectionResponseSchema,
  MicrosoftGraphSignInSchema,
} from '../components'

const t = initTRPC.create()

export const auditLogsRouter = t.router({
  getAuditLogs: t.procedure
    .input(
      type({
        '$select?': type("'id' | 'directoryAudits' | 'provisioning' | 'signIns'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'directoryAudits' | 'provisioning' | 'signIns'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphAuditLogRootSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAuditLogs: t.procedure
    .input(MicrosoftGraphAuditLogRootSchema)
    .output(MicrosoftGraphAuditLogRootSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuditLogsDirectoryAudits: t.procedure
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
            'activityDateTime',
            'activityDateTime desc',
            'activityDisplayName',
            'activityDisplayName desc',
            'additionalDetails',
            'additionalDetails desc',
            'category',
            'category desc',
            'correlationId',
            'correlationId desc',
            'initiatedBy',
            'initiatedBy desc',
            'loggedByService',
            'loggedByService desc',
            'operationType',
            'operationType desc',
            'result',
            'result desc',
            'resultReason',
            'resultReason desc',
            'targetResources',
            'targetResources desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'activityDateTime' | 'activityDisplayName' | 'additionalDetails' | 'category' | 'correlationId' | 'initiatedBy' | 'loggedByService' | 'operationType' | 'result' | 'resultReason' | 'targetResources'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphDirectoryAuditCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuditLogsDirectoryAudits: t.procedure
    .input(MicrosoftGraphDirectoryAuditSchema)
    .output(MicrosoftGraphDirectoryAuditSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuditLogsDirectoryAuditsCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuditLogsDirectoryAuditsDirectoryAuditId: t.procedure
    .input(
      type({
        'directoryAudit-id': 'string',
        '$select?': type(
          "'id' | 'activityDateTime' | 'activityDisplayName' | 'additionalDetails' | 'category' | 'correlationId' | 'initiatedBy' | 'loggedByService' | 'operationType' | 'result' | 'resultReason' | 'targetResources'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphDirectoryAuditSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuditLogsDirectoryAuditsDirectoryAuditId: t.procedure
    .input(type({ 'directoryAudit-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAuditLogsDirectoryAuditsDirectoryAuditId: t.procedure
    .input(type({ 'directoryAudit-id': 'string', body: MicrosoftGraphDirectoryAuditSchema }))
    .output(MicrosoftGraphDirectoryAuditSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuditLogsProvisioning: t.procedure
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
            'activityDateTime',
            'activityDateTime desc',
            'changeId',
            'changeId desc',
            'cycleId',
            'cycleId desc',
            'durationInMilliseconds',
            'durationInMilliseconds desc',
            'initiatedBy',
            'initiatedBy desc',
            'jobId',
            'jobId desc',
            'modifiedProperties',
            'modifiedProperties desc',
            'provisioningAction',
            'provisioningAction desc',
            'provisioningStatusInfo',
            'provisioningStatusInfo desc',
            'provisioningSteps',
            'provisioningSteps desc',
            'servicePrincipal',
            'servicePrincipal desc',
            'sourceIdentity',
            'sourceIdentity desc',
            'sourceSystem',
            'sourceSystem desc',
            'targetIdentity',
            'targetIdentity desc',
            'targetSystem',
            'targetSystem desc',
            'tenantId',
            'tenantId desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          type.enumerated(
            'id',
            'activityDateTime',
            'changeId',
            'cycleId',
            'durationInMilliseconds',
            'initiatedBy',
            'jobId',
            'modifiedProperties',
            'provisioningAction',
            'provisioningStatusInfo',
            'provisioningSteps',
            'servicePrincipal',
            'sourceIdentity',
            'sourceSystem',
            'targetIdentity',
            'targetSystem',
            'tenantId',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphProvisioningObjectSummaryCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuditLogsProvisioning: t.procedure
    .input(MicrosoftGraphProvisioningObjectSummarySchema)
    .output(MicrosoftGraphProvisioningObjectSummarySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuditLogsProvisioningCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuditLogsProvisioningProvisioningObjectSummaryId: t.procedure
    .input(
      type({
        'provisioningObjectSummary-id': 'string',
        '$select?': type(
          type.enumerated(
            'id',
            'activityDateTime',
            'changeId',
            'cycleId',
            'durationInMilliseconds',
            'initiatedBy',
            'jobId',
            'modifiedProperties',
            'provisioningAction',
            'provisioningStatusInfo',
            'provisioningSteps',
            'servicePrincipal',
            'sourceIdentity',
            'sourceSystem',
            'targetIdentity',
            'targetSystem',
            'tenantId',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphProvisioningObjectSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuditLogsProvisioningProvisioningObjectSummaryId: t.procedure
    .input(type({ 'provisioningObjectSummary-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAuditLogsProvisioningProvisioningObjectSummaryId: t.procedure
    .input(
      type({
        'provisioningObjectSummary-id': 'string',
        body: MicrosoftGraphProvisioningObjectSummarySchema,
      }),
    )
    .output(MicrosoftGraphProvisioningObjectSummarySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuditLogsSignIns: t.procedure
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
            'appDisplayName',
            'appDisplayName desc',
            'appId',
            'appId desc',
            'appliedConditionalAccessPolicies',
            'appliedConditionalAccessPolicies desc',
            'clientAppUsed',
            'clientAppUsed desc',
            'conditionalAccessStatus',
            'conditionalAccessStatus desc',
            'correlationId',
            'correlationId desc',
            'createdDateTime',
            'createdDateTime desc',
            'deviceDetail',
            'deviceDetail desc',
            'ipAddress',
            'ipAddress desc',
            'isInteractive',
            'isInteractive desc',
            'location',
            'location desc',
            'resourceDisplayName',
            'resourceDisplayName desc',
            'resourceId',
            'resourceId desc',
            'riskDetail',
            'riskDetail desc',
            'riskEventTypes',
            'riskEventTypes desc',
            'riskEventTypes_v2',
            'riskEventTypes_v2 desc',
            'riskLevelAggregated',
            'riskLevelAggregated desc',
            'riskLevelDuringSignIn',
            'riskLevelDuringSignIn desc',
            'riskState',
            'riskState desc',
            'status',
            'status desc',
            'userDisplayName',
            'userDisplayName desc',
            'userId',
            'userId desc',
            'userPrincipalName',
            'userPrincipalName desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          type.enumerated(
            'id',
            'appDisplayName',
            'appId',
            'appliedConditionalAccessPolicies',
            'clientAppUsed',
            'conditionalAccessStatus',
            'correlationId',
            'createdDateTime',
            'deviceDetail',
            'ipAddress',
            'isInteractive',
            'location',
            'resourceDisplayName',
            'resourceId',
            'riskDetail',
            'riskEventTypes',
            'riskEventTypes_v2',
            'riskLevelAggregated',
            'riskLevelDuringSignIn',
            'riskState',
            'status',
            'userDisplayName',
            'userId',
            'userPrincipalName',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphSignInCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuditLogsSignIns: t.procedure
    .input(MicrosoftGraphSignInSchema)
    .output(MicrosoftGraphSignInSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuditLogsSignInsCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuditLogsSignInsSignInId: t.procedure
    .input(
      type({
        'signIn-id': 'string',
        '$select?': type(
          type.enumerated(
            'id',
            'appDisplayName',
            'appId',
            'appliedConditionalAccessPolicies',
            'clientAppUsed',
            'conditionalAccessStatus',
            'correlationId',
            'createdDateTime',
            'deviceDetail',
            'ipAddress',
            'isInteractive',
            'location',
            'resourceDisplayName',
            'resourceId',
            'riskDetail',
            'riskEventTypes',
            'riskEventTypes_v2',
            'riskLevelAggregated',
            'riskLevelDuringSignIn',
            'riskState',
            'status',
            'userDisplayName',
            'userId',
            'userPrincipalName',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphSignInSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuditLogsSignInsSignInId: t.procedure
    .input(type({ 'signIn-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAuditLogsSignInsSignInId: t.procedure
    .input(type({ 'signIn-id': 'string', body: MicrosoftGraphSignInSchema }))
    .output(MicrosoftGraphSignInSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

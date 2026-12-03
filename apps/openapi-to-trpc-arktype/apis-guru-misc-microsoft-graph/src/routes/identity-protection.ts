import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  MicrosoftGraphIdentityProtectionRootSchema,
  MicrosoftGraphRiskDetectionCollectionResponseSchema,
  MicrosoftGraphRiskDetectionSchema,
  MicrosoftGraphRiskyServicePrincipalCollectionResponseSchema,
  MicrosoftGraphRiskyServicePrincipalHistoryItemCollectionResponseSchema,
  MicrosoftGraphRiskyServicePrincipalHistoryItemSchema,
  MicrosoftGraphRiskyServicePrincipalSchema,
  MicrosoftGraphRiskyUserCollectionResponseSchema,
  MicrosoftGraphRiskyUserHistoryItemCollectionResponseSchema,
  MicrosoftGraphRiskyUserHistoryItemSchema,
  MicrosoftGraphRiskyUserSchema,
  MicrosoftGraphServicePrincipalRiskDetectionCollectionResponseSchema,
  MicrosoftGraphServicePrincipalRiskDetectionSchema,
} from '../components'

const t = initTRPC.create()

export const identityProtectionRouter = t.router({
  getIdentityProtection: t.procedure
    .input(
      type({
        '$select?': type(
          "'riskDetections' | 'riskyServicePrincipals' | 'riskyUsers' | 'servicePrincipalRiskDetections'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'riskDetections' | 'riskyServicePrincipals' | 'riskyUsers' | 'servicePrincipalRiskDetections'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphIdentityProtectionRootSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityProtection: t.procedure
    .input(MicrosoftGraphIdentityProtectionRootSchema)
    .output(MicrosoftGraphIdentityProtectionRootSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityProtectionRiskDetections: t.procedure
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
            'activity',
            'activity desc',
            'activityDateTime',
            'activityDateTime desc',
            'additionalInfo',
            'additionalInfo desc',
            'correlationId',
            'correlationId desc',
            'detectedDateTime',
            'detectedDateTime desc',
            'detectionTimingType',
            'detectionTimingType desc',
            'ipAddress',
            'ipAddress desc',
            'lastUpdatedDateTime',
            'lastUpdatedDateTime desc',
            'location',
            'location desc',
            'requestId',
            'requestId desc',
            'riskDetail',
            'riskDetail desc',
            'riskEventType',
            'riskEventType desc',
            'riskLevel',
            'riskLevel desc',
            'riskState',
            'riskState desc',
            'source',
            'source desc',
            'tokenIssuerType',
            'tokenIssuerType desc',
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
            'activity',
            'activityDateTime',
            'additionalInfo',
            'correlationId',
            'detectedDateTime',
            'detectionTimingType',
            'ipAddress',
            'lastUpdatedDateTime',
            'location',
            'requestId',
            'riskDetail',
            'riskEventType',
            'riskLevel',
            'riskState',
            'source',
            'tokenIssuerType',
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
    .output(MicrosoftGraphRiskDetectionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityProtectionRiskDetections: t.procedure
    .input(MicrosoftGraphRiskDetectionSchema)
    .output(MicrosoftGraphRiskDetectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityProtectionRiskDetectionsCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityProtectionRiskDetectionsRiskDetectionId: t.procedure
    .input(
      type({
        'riskDetection-id': 'string',
        '$select?': type(
          type.enumerated(
            'id',
            'activity',
            'activityDateTime',
            'additionalInfo',
            'correlationId',
            'detectedDateTime',
            'detectionTimingType',
            'ipAddress',
            'lastUpdatedDateTime',
            'location',
            'requestId',
            'riskDetail',
            'riskEventType',
            'riskLevel',
            'riskState',
            'source',
            'tokenIssuerType',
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
    .output(MicrosoftGraphRiskDetectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityProtectionRiskDetectionsRiskDetectionId: t.procedure
    .input(type({ 'riskDetection-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityProtectionRiskDetectionsRiskDetectionId: t.procedure
    .input(type({ 'riskDetection-id': 'string', body: MicrosoftGraphRiskDetectionSchema }))
    .output(MicrosoftGraphRiskDetectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityProtectionRiskyServicePrincipals: t.procedure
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
            'appId',
            'appId desc',
            'displayName',
            'displayName desc',
            'isEnabled',
            'isEnabled desc',
            'isProcessing',
            'isProcessing desc',
            'riskDetail',
            'riskDetail desc',
            'riskLastUpdatedDateTime',
            'riskLastUpdatedDateTime desc',
            'riskLevel',
            'riskLevel desc',
            'riskState',
            'riskState desc',
            'servicePrincipalType',
            'servicePrincipalType desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'appId' | 'displayName' | 'isEnabled' | 'isProcessing' | 'riskDetail' | 'riskLastUpdatedDateTime' | 'riskLevel' | 'riskState' | 'servicePrincipalType' | 'history'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'history'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphRiskyServicePrincipalCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityProtectionRiskyServicePrincipals: t.procedure
    .input(MicrosoftGraphRiskyServicePrincipalSchema)
    .output(MicrosoftGraphRiskyServicePrincipalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityProtectionRiskyServicePrincipalsCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityProtectionRiskyServicePrincipalsMicrosoftGraphConfirmCompromised: t.procedure
    .input(type({ 'servicePrincipalIds?': type('string | null').array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityProtectionRiskyServicePrincipalsMicrosoftGraphDismiss: t.procedure
    .input(type({ 'servicePrincipalIds?': type('string | null').array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityProtectionRiskyServicePrincipalsRiskyServicePrincipalId: t.procedure
    .input(
      type({
        'riskyServicePrincipal-id': 'string',
        '$select?': type(
          "'id' | 'appId' | 'displayName' | 'isEnabled' | 'isProcessing' | 'riskDetail' | 'riskLastUpdatedDateTime' | 'riskLevel' | 'riskState' | 'servicePrincipalType' | 'history'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'history'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphRiskyServicePrincipalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityProtectionRiskyServicePrincipalsRiskyServicePrincipalId: t.procedure
    .input(type({ 'riskyServicePrincipal-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityProtectionRiskyServicePrincipalsRiskyServicePrincipalId: t.procedure
    .input(
      type({
        'riskyServicePrincipal-id': 'string',
        body: MicrosoftGraphRiskyServicePrincipalSchema,
      }),
    )
    .output(MicrosoftGraphRiskyServicePrincipalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityProtectionRiskyServicePrincipalsRiskyServicePrincipalIdHistory: t.procedure
    .input(
      type({
        'riskyServicePrincipal-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'appId',
            'appId desc',
            'displayName',
            'displayName desc',
            'isEnabled',
            'isEnabled desc',
            'isProcessing',
            'isProcessing desc',
            'riskDetail',
            'riskDetail desc',
            'riskLastUpdatedDateTime',
            'riskLastUpdatedDateTime desc',
            'riskLevel',
            'riskLevel desc',
            'riskState',
            'riskState desc',
            'servicePrincipalType',
            'servicePrincipalType desc',
            'activity',
            'activity desc',
            'initiatedBy',
            'initiatedBy desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'appId' | 'displayName' | 'isEnabled' | 'isProcessing' | 'riskDetail' | 'riskLastUpdatedDateTime' | 'riskLevel' | 'riskState' | 'servicePrincipalType' | 'activity' | 'initiatedBy' | 'history'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'history'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphRiskyServicePrincipalHistoryItemCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityProtectionRiskyServicePrincipalsRiskyServicePrincipalIdHistory: t.procedure
    .input(
      type({
        'riskyServicePrincipal-id': 'string',
        body: MicrosoftGraphRiskyServicePrincipalHistoryItemSchema,
      }),
    )
    .output(MicrosoftGraphRiskyServicePrincipalHistoryItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityProtectionRiskyServicePrincipalsRiskyServicePrincipalIdHistoryCount: t.procedure
    .input(
      type({ 'riskyServicePrincipal-id': 'string', '$search?': 'string', '$filter?': 'string' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityProtectionRiskyServicePrincipalsRiskyServicePrincipalIdHistoryRiskyServicePrincipalHistoryItemId:
    t.procedure
      .input(
        type({
          'riskyServicePrincipal-id': 'string',
          'riskyServicePrincipalHistoryItem-id': 'string',
          '$select?': type(
            "'id' | 'appId' | 'displayName' | 'isEnabled' | 'isProcessing' | 'riskDetail' | 'riskLastUpdatedDateTime' | 'riskLevel' | 'riskState' | 'servicePrincipalType' | 'activity' | 'initiatedBy' | 'history'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'history'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphRiskyServicePrincipalHistoryItemSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityProtectionRiskyServicePrincipalsRiskyServicePrincipalIdHistoryRiskyServicePrincipalHistoryItemId:
    t.procedure
      .input(
        type({
          'riskyServicePrincipal-id': 'string',
          'riskyServicePrincipalHistoryItem-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityProtectionRiskyServicePrincipalsRiskyServicePrincipalIdHistoryRiskyServicePrincipalHistoryItemId:
    t.procedure
      .input(
        type({
          'riskyServicePrincipal-id': 'string',
          'riskyServicePrincipalHistoryItem-id': 'string',
          body: MicrosoftGraphRiskyServicePrincipalHistoryItemSchema,
        }),
      )
      .output(MicrosoftGraphRiskyServicePrincipalHistoryItemSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityProtectionRiskyUsers: t.procedure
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
            'isDeleted',
            'isDeleted desc',
            'isProcessing',
            'isProcessing desc',
            'riskDetail',
            'riskDetail desc',
            'riskLastUpdatedDateTime',
            'riskLastUpdatedDateTime desc',
            'riskLevel',
            'riskLevel desc',
            'riskState',
            'riskState desc',
            'userDisplayName',
            'userDisplayName desc',
            'userPrincipalName',
            'userPrincipalName desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'isDeleted' | 'isProcessing' | 'riskDetail' | 'riskLastUpdatedDateTime' | 'riskLevel' | 'riskState' | 'userDisplayName' | 'userPrincipalName' | 'history'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'history'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphRiskyUserCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityProtectionRiskyUsers: t.procedure
    .input(MicrosoftGraphRiskyUserSchema)
    .output(MicrosoftGraphRiskyUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityProtectionRiskyUsersCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityProtectionRiskyUsersMicrosoftGraphConfirmCompromised: t.procedure
    .input(type({ 'userIds?': type('string | null').array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityProtectionRiskyUsersMicrosoftGraphDismiss: t.procedure
    .input(type({ 'userIds?': type('string | null').array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityProtectionRiskyUsersRiskyUserId: t.procedure
    .input(
      type({
        'riskyUser-id': 'string',
        '$select?': type(
          "'id' | 'isDeleted' | 'isProcessing' | 'riskDetail' | 'riskLastUpdatedDateTime' | 'riskLevel' | 'riskState' | 'userDisplayName' | 'userPrincipalName' | 'history'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'history'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphRiskyUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityProtectionRiskyUsersRiskyUserId: t.procedure
    .input(type({ 'riskyUser-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityProtectionRiskyUsersRiskyUserId: t.procedure
    .input(type({ 'riskyUser-id': 'string', body: MicrosoftGraphRiskyUserSchema }))
    .output(MicrosoftGraphRiskyUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityProtectionRiskyUsersRiskyUserIdHistory: t.procedure
    .input(
      type({
        'riskyUser-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'isDeleted',
            'isDeleted desc',
            'isProcessing',
            'isProcessing desc',
            'riskDetail',
            'riskDetail desc',
            'riskLastUpdatedDateTime',
            'riskLastUpdatedDateTime desc',
            'riskLevel',
            'riskLevel desc',
            'riskState',
            'riskState desc',
            'userDisplayName',
            'userDisplayName desc',
            'userPrincipalName',
            'userPrincipalName desc',
            'activity',
            'activity desc',
            'initiatedBy',
            'initiatedBy desc',
            'userId',
            'userId desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'isDeleted' | 'isProcessing' | 'riskDetail' | 'riskLastUpdatedDateTime' | 'riskLevel' | 'riskState' | 'userDisplayName' | 'userPrincipalName' | 'activity' | 'initiatedBy' | 'userId' | 'history'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'history'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphRiskyUserHistoryItemCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityProtectionRiskyUsersRiskyUserIdHistory: t.procedure
    .input(type({ 'riskyUser-id': 'string', body: MicrosoftGraphRiskyUserHistoryItemSchema }))
    .output(MicrosoftGraphRiskyUserHistoryItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityProtectionRiskyUsersRiskyUserIdHistoryCount: t.procedure
    .input(type({ 'riskyUser-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityProtectionRiskyUsersRiskyUserIdHistoryRiskyUserHistoryItemId: t.procedure
    .input(
      type({
        'riskyUser-id': 'string',
        'riskyUserHistoryItem-id': 'string',
        '$select?': type(
          "'id' | 'isDeleted' | 'isProcessing' | 'riskDetail' | 'riskLastUpdatedDateTime' | 'riskLevel' | 'riskState' | 'userDisplayName' | 'userPrincipalName' | 'activity' | 'initiatedBy' | 'userId' | 'history'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'history'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphRiskyUserHistoryItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityProtectionRiskyUsersRiskyUserIdHistoryRiskyUserHistoryItemId: t.procedure
    .input(type({ 'riskyUser-id': 'string', 'riskyUserHistoryItem-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityProtectionRiskyUsersRiskyUserIdHistoryRiskyUserHistoryItemId: t.procedure
    .input(
      type({
        'riskyUser-id': 'string',
        'riskyUserHistoryItem-id': 'string',
        body: MicrosoftGraphRiskyUserHistoryItemSchema,
      }),
    )
    .output(MicrosoftGraphRiskyUserHistoryItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityProtectionServicePrincipalRiskDetections: t.procedure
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
            'activity',
            'activity desc',
            'activityDateTime',
            'activityDateTime desc',
            'additionalInfo',
            'additionalInfo desc',
            'appId',
            'appId desc',
            'correlationId',
            'correlationId desc',
            'detectedDateTime',
            'detectedDateTime desc',
            'detectionTimingType',
            'detectionTimingType desc',
            'ipAddress',
            'ipAddress desc',
            'keyIds',
            'keyIds desc',
            'lastUpdatedDateTime',
            'lastUpdatedDateTime desc',
            'location',
            'location desc',
            'requestId',
            'requestId desc',
            'riskDetail',
            'riskDetail desc',
            'riskEventType',
            'riskEventType desc',
            'riskLevel',
            'riskLevel desc',
            'riskState',
            'riskState desc',
            'servicePrincipalDisplayName',
            'servicePrincipalDisplayName desc',
            'servicePrincipalId',
            'servicePrincipalId desc',
            'source',
            'source desc',
            'tokenIssuerType',
            'tokenIssuerType desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          type.enumerated(
            'id',
            'activity',
            'activityDateTime',
            'additionalInfo',
            'appId',
            'correlationId',
            'detectedDateTime',
            'detectionTimingType',
            'ipAddress',
            'keyIds',
            'lastUpdatedDateTime',
            'location',
            'requestId',
            'riskDetail',
            'riskEventType',
            'riskLevel',
            'riskState',
            'servicePrincipalDisplayName',
            'servicePrincipalId',
            'source',
            'tokenIssuerType',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphServicePrincipalRiskDetectionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityProtectionServicePrincipalRiskDetections: t.procedure
    .input(MicrosoftGraphServicePrincipalRiskDetectionSchema)
    .output(MicrosoftGraphServicePrincipalRiskDetectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityProtectionServicePrincipalRiskDetectionsCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityProtectionServicePrincipalRiskDetectionsServicePrincipalRiskDetectionId: t.procedure
    .input(
      type({
        'servicePrincipalRiskDetection-id': 'string',
        '$select?': type(
          type.enumerated(
            'id',
            'activity',
            'activityDateTime',
            'additionalInfo',
            'appId',
            'correlationId',
            'detectedDateTime',
            'detectionTimingType',
            'ipAddress',
            'keyIds',
            'lastUpdatedDateTime',
            'location',
            'requestId',
            'riskDetail',
            'riskEventType',
            'riskLevel',
            'riskState',
            'servicePrincipalDisplayName',
            'servicePrincipalId',
            'source',
            'tokenIssuerType',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphServicePrincipalRiskDetectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityProtectionServicePrincipalRiskDetectionsServicePrincipalRiskDetectionId: t.procedure
    .input(type({ 'servicePrincipalRiskDetection-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityProtectionServicePrincipalRiskDetectionsServicePrincipalRiskDetectionId: t.procedure
    .input(
      type({
        'servicePrincipalRiskDetection-id': 'string',
        body: MicrosoftGraphServicePrincipalRiskDetectionSchema,
      }),
    )
    .output(MicrosoftGraphServicePrincipalRiskDetectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

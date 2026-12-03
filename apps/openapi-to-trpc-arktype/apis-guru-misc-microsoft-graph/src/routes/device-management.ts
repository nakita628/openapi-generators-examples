import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BaseCollectionPaginationCountResponseSchema,
  MicrosoftGraphApplePushNotificationCertificateSchema,
  MicrosoftGraphAuditEventCollectionResponseSchema,
  MicrosoftGraphAuditEventSchema,
  MicrosoftGraphComplianceManagementPartnerCollectionResponseSchema,
  MicrosoftGraphComplianceManagementPartnerSchema,
  MicrosoftGraphDetectedAppCollectionResponseSchema,
  MicrosoftGraphDetectedAppSchema,
  MicrosoftGraphDeviceAndAppManagementRoleAssignmentCollectionResponseSchema,
  MicrosoftGraphDeviceAndAppManagementRoleAssignmentSchema,
  MicrosoftGraphDeviceCategoryCollectionResponseSchema,
  MicrosoftGraphDeviceCategorySchema,
  MicrosoftGraphDeviceComplianceActionItemCollectionResponseSchema,
  MicrosoftGraphDeviceComplianceActionItemSchema,
  MicrosoftGraphDeviceComplianceDeviceOverviewSchema,
  MicrosoftGraphDeviceComplianceDeviceStatusCollectionResponseSchema,
  MicrosoftGraphDeviceComplianceDeviceStatusSchema,
  MicrosoftGraphDeviceCompliancePolicyAssignmentCollectionResponseSchema,
  MicrosoftGraphDeviceCompliancePolicyAssignmentSchema,
  MicrosoftGraphDeviceCompliancePolicyCollectionResponseSchema,
  MicrosoftGraphDeviceCompliancePolicyDeviceStateSummarySchema,
  MicrosoftGraphDeviceCompliancePolicySchema,
  MicrosoftGraphDeviceCompliancePolicySettingStateSummaryCollectionResponseSchema,
  MicrosoftGraphDeviceCompliancePolicySettingStateSummarySchema,
  MicrosoftGraphDeviceCompliancePolicyStateCollectionResponseSchema,
  MicrosoftGraphDeviceCompliancePolicyStateSchema,
  MicrosoftGraphDeviceComplianceScheduledActionForRuleCollectionResponseSchema,
  MicrosoftGraphDeviceComplianceScheduledActionForRuleSchema,
  MicrosoftGraphDeviceComplianceSettingStateCollectionResponseSchema,
  MicrosoftGraphDeviceComplianceSettingStateSchema,
  MicrosoftGraphDeviceComplianceUserOverviewSchema,
  MicrosoftGraphDeviceComplianceUserStatusCollectionResponseSchema,
  MicrosoftGraphDeviceComplianceUserStatusSchema,
  MicrosoftGraphDeviceConfigurationAssignmentCollectionResponseSchema,
  MicrosoftGraphDeviceConfigurationAssignmentSchema,
  MicrosoftGraphDeviceConfigurationCollectionResponseSchema,
  MicrosoftGraphDeviceConfigurationDeviceOverviewSchema,
  MicrosoftGraphDeviceConfigurationDeviceStateSummarySchema,
  MicrosoftGraphDeviceConfigurationDeviceStatusCollectionResponseSchema,
  MicrosoftGraphDeviceConfigurationDeviceStatusSchema,
  MicrosoftGraphDeviceConfigurationSchema,
  MicrosoftGraphDeviceConfigurationStateCollectionResponseSchema,
  MicrosoftGraphDeviceConfigurationStateSchema,
  MicrosoftGraphDeviceConfigurationUserOverviewSchema,
  MicrosoftGraphDeviceConfigurationUserStatusCollectionResponseSchema,
  MicrosoftGraphDeviceConfigurationUserStatusSchema,
  MicrosoftGraphDeviceEnrollmentConfigurationCollectionResponseSchema,
  MicrosoftGraphDeviceEnrollmentConfigurationSchema,
  MicrosoftGraphDeviceManagementExchangeConnectorCollectionResponseSchema,
  MicrosoftGraphDeviceManagementExchangeConnectorSchema,
  MicrosoftGraphDeviceManagementExchangeConnectorSyncTypeSchema,
  MicrosoftGraphDeviceManagementExportJobCollectionResponseSchema,
  MicrosoftGraphDeviceManagementExportJobSchema,
  MicrosoftGraphDeviceManagementPartnerCollectionResponseSchema,
  MicrosoftGraphDeviceManagementPartnerSchema,
  MicrosoftGraphDeviceManagementReportsSchema,
  MicrosoftGraphDeviceManagementSchema,
  MicrosoftGraphDeviceManagementTroubleshootingEventCollectionResponseSchema,
  MicrosoftGraphDeviceManagementTroubleshootingEventSchema,
  MicrosoftGraphEnrollmentConfigurationAssignmentCollectionResponseSchema,
  MicrosoftGraphEnrollmentConfigurationAssignmentSchema,
  MicrosoftGraphImportedWindowsAutopilotDeviceIdentityCollectionResponseSchema,
  MicrosoftGraphImportedWindowsAutopilotDeviceIdentitySchema,
  MicrosoftGraphIosUpdateDeviceStatusCollectionResponseSchema,
  MicrosoftGraphIosUpdateDeviceStatusSchema,
  MicrosoftGraphLocalizedNotificationMessageCollectionResponseSchema,
  MicrosoftGraphLocalizedNotificationMessageSchema,
  MicrosoftGraphManagedDeviceCollectionResponseSchema,
  MicrosoftGraphManagedDeviceOverviewSchema,
  MicrosoftGraphManagedDeviceSchema,
  MicrosoftGraphMobileThreatDefenseConnectorCollectionResponseSchema,
  MicrosoftGraphMobileThreatDefenseConnectorSchema,
  MicrosoftGraphNotificationMessageTemplateCollectionResponseSchema,
  MicrosoftGraphNotificationMessageTemplateSchema,
  MicrosoftGraphOnPremisesConditionalAccessSettingsSchema,
  MicrosoftGraphRemoteAssistancePartnerCollectionResponseSchema,
  MicrosoftGraphRemoteAssistancePartnerSchema,
  MicrosoftGraphResourceOperationCollectionResponseSchema,
  MicrosoftGraphResourceOperationSchema,
  MicrosoftGraphRoleAssignmentCollectionResponseSchema,
  MicrosoftGraphRoleAssignmentSchema,
  MicrosoftGraphRoleDefinitionCollectionResponseSchema,
  MicrosoftGraphRoleDefinitionSchema,
  MicrosoftGraphRolePermissionSchema,
  MicrosoftGraphSettingStateDeviceSummaryCollectionResponseSchema,
  MicrosoftGraphSettingStateDeviceSummarySchema,
  MicrosoftGraphSoftwareUpdateStatusSummarySchema,
  MicrosoftGraphTelecomExpenseManagementPartnerCollectionResponseSchema,
  MicrosoftGraphTelecomExpenseManagementPartnerSchema,
  MicrosoftGraphTermsAndConditionsAcceptanceStatusCollectionResponseSchema,
  MicrosoftGraphTermsAndConditionsAcceptanceStatusSchema,
  MicrosoftGraphTermsAndConditionsAssignmentCollectionResponseSchema,
  MicrosoftGraphTermsAndConditionsAssignmentSchema,
  MicrosoftGraphTermsAndConditionsCollectionResponseSchema,
  MicrosoftGraphTermsAndConditionsSchema,
  MicrosoftGraphUpdateWindowsDeviceAccountActionParameterSchema,
  MicrosoftGraphUserCollectionResponseSchema,
  MicrosoftGraphWindowsAutopilotDeviceIdentityCollectionResponseSchema,
  MicrosoftGraphWindowsAutopilotDeviceIdentitySchema,
  MicrosoftGraphWindowsInformationProtectionAppLearningSummaryCollectionResponseSchema,
  MicrosoftGraphWindowsInformationProtectionAppLearningSummarySchema,
  MicrosoftGraphWindowsInformationProtectionNetworkLearningSummaryCollectionResponseSchema,
  MicrosoftGraphWindowsInformationProtectionNetworkLearningSummarySchema,
} from '../components'

const t = initTRPC.create()

export const deviceManagementRouter = t.router({
  getDeviceManagement: t.procedure
    .input(
      type({
        '$select?': type(
          type.enumerated(
            'id',
            'intuneAccountId',
            'settings',
            'intuneBrand',
            'subscriptionState',
            'termsAndConditions',
            'auditEvents',
            'deviceCompliancePolicies',
            'deviceCompliancePolicyDeviceStateSummary',
            'deviceCompliancePolicySettingStateSummaries',
            'deviceConfigurationDeviceStateSummaries',
            'deviceConfigurations',
            'iosUpdateStatuses',
            'softwareUpdateStatusSummary',
            'complianceManagementPartners',
            'conditionalAccessSettings',
            'deviceCategories',
            'deviceEnrollmentConfigurations',
            'deviceManagementPartners',
            'exchangeConnectors',
            'mobileThreatDefenseConnectors',
            'applePushNotificationCertificate',
            'detectedApps',
            'managedDeviceOverview',
            'managedDevices',
            'importedWindowsAutopilotDeviceIdentities',
            'windowsAutopilotDeviceIdentities',
            'notificationMessageTemplates',
            'resourceOperations',
            'roleAssignments',
            'roleDefinitions',
            'remoteAssistancePartners',
            'reports',
            'telecomExpenseManagementPartners',
            'troubleshootingEvents',
            'windowsInformationProtectionAppLearningSummaries',
            'windowsInformationProtectionNetworkLearningSummaries',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          type.enumerated(
            '*',
            'termsAndConditions',
            'auditEvents',
            'deviceCompliancePolicies',
            'deviceCompliancePolicyDeviceStateSummary',
            'deviceCompliancePolicySettingStateSummaries',
            'deviceConfigurationDeviceStateSummaries',
            'deviceConfigurations',
            'iosUpdateStatuses',
            'softwareUpdateStatusSummary',
            'complianceManagementPartners',
            'conditionalAccessSettings',
            'deviceCategories',
            'deviceEnrollmentConfigurations',
            'deviceManagementPartners',
            'exchangeConnectors',
            'mobileThreatDefenseConnectors',
            'applePushNotificationCertificate',
            'detectedApps',
            'managedDeviceOverview',
            'managedDevices',
            'importedWindowsAutopilotDeviceIdentities',
            'windowsAutopilotDeviceIdentities',
            'notificationMessageTemplates',
            'resourceOperations',
            'roleAssignments',
            'roleDefinitions',
            'remoteAssistancePartners',
            'reports',
            'telecomExpenseManagementPartners',
            'troubleshootingEvents',
            'windowsInformationProtectionAppLearningSummaries',
            'windowsInformationProtectionNetworkLearningSummaries',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphDeviceManagementSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagement: t.procedure
    .input(MicrosoftGraphDeviceManagementSchema)
    .output(MicrosoftGraphDeviceManagementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementApplePushNotificationCertificate: t.procedure
    .input(
      type({
        '$select?': type(
          "'id' | 'appleIdentifier' | 'certificate' | 'certificateSerialNumber' | 'certificateUploadFailureReason' | 'certificateUploadStatus' | 'expirationDateTime' | 'lastModifiedDateTime' | 'topicIdentifier'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphApplePushNotificationCertificateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementApplePushNotificationCertificate: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDeviceManagementApplePushNotificationCertificate: t.procedure
    .input(MicrosoftGraphApplePushNotificationCertificateSchema)
    .output(MicrosoftGraphApplePushNotificationCertificateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementApplePushNotificationCertificateMicrosoftGraphDownloadApplePushNotificationCertificateSigningRequest:
    t.procedure.output(type({ 'value?': 'string | null' })).query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementAuditEvents: t.procedure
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
            'activityOperationType',
            'activityOperationType desc',
            'activityResult',
            'activityResult desc',
            'activityType',
            'activityType desc',
            'actor',
            'actor desc',
            'category',
            'category desc',
            'componentName',
            'componentName desc',
            'correlationId',
            'correlationId desc',
            'displayName',
            'displayName desc',
            'resources',
            'resources desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'activity' | 'activityDateTime' | 'activityOperationType' | 'activityResult' | 'activityType' | 'actor' | 'category' | 'componentName' | 'correlationId' | 'displayName' | 'resources'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphAuditEventCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementAuditEvents: t.procedure
    .input(MicrosoftGraphAuditEventSchema)
    .output(MicrosoftGraphAuditEventSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementAuditEventsCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementAuditEventsMicrosoftGraphGetAuditActivityTypesCategoryCategory: t.procedure
    .input(
      type({
        category: 'string | null',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
      }),
    )
    .output(
      type(BaseCollectionPaginationCountResponseSchema).and(
        type({ 'value?': type('string | null').array() }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementAuditEventsMicrosoftGraphGetAuditCategories: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
      }),
    )
    .output(
      type(BaseCollectionPaginationCountResponseSchema).and(
        type({ 'value?': type('string | null').array() }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementAuditEventsAuditEventId: t.procedure
    .input(
      type({
        'auditEvent-id': 'string',
        '$select?': type(
          "'id' | 'activity' | 'activityDateTime' | 'activityOperationType' | 'activityResult' | 'activityType' | 'actor' | 'category' | 'componentName' | 'correlationId' | 'displayName' | 'resources'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphAuditEventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementAuditEventsAuditEventId: t.procedure
    .input(type({ 'auditEvent-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementAuditEventsAuditEventId: t.procedure
    .input(type({ 'auditEvent-id': 'string', body: MicrosoftGraphAuditEventSchema }))
    .output(MicrosoftGraphAuditEventSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementComplianceManagementPartners: t.procedure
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
            'androidEnrollmentAssignments',
            'androidEnrollmentAssignments desc',
            'androidOnboarded',
            'androidOnboarded desc',
            'displayName',
            'displayName desc',
            'iosEnrollmentAssignments',
            'iosEnrollmentAssignments desc',
            'iosOnboarded',
            'iosOnboarded desc',
            'lastHeartbeatDateTime',
            'lastHeartbeatDateTime desc',
            'macOsEnrollmentAssignments',
            'macOsEnrollmentAssignments desc',
            'macOsOnboarded',
            'macOsOnboarded desc',
            'partnerState',
            'partnerState desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'androidEnrollmentAssignments' | 'androidOnboarded' | 'displayName' | 'iosEnrollmentAssignments' | 'iosOnboarded' | 'lastHeartbeatDateTime' | 'macOsEnrollmentAssignments' | 'macOsOnboarded' | 'partnerState'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphComplianceManagementPartnerCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementComplianceManagementPartners: t.procedure
    .input(MicrosoftGraphComplianceManagementPartnerSchema)
    .output(MicrosoftGraphComplianceManagementPartnerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementComplianceManagementPartnersCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementComplianceManagementPartnersComplianceManagementPartnerId: t.procedure
    .input(
      type({
        'complianceManagementPartner-id': 'string',
        '$select?': type(
          "'id' | 'androidEnrollmentAssignments' | 'androidOnboarded' | 'displayName' | 'iosEnrollmentAssignments' | 'iosOnboarded' | 'lastHeartbeatDateTime' | 'macOsEnrollmentAssignments' | 'macOsOnboarded' | 'partnerState'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphComplianceManagementPartnerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementComplianceManagementPartnersComplianceManagementPartnerId: t.procedure
    .input(type({ 'complianceManagementPartner-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementComplianceManagementPartnersComplianceManagementPartnerId: t.procedure
    .input(
      type({
        'complianceManagementPartner-id': 'string',
        body: MicrosoftGraphComplianceManagementPartnerSchema,
      }),
    )
    .output(MicrosoftGraphComplianceManagementPartnerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementConditionalAccessSettings: t.procedure
    .input(
      type({
        '$select?': type(
          "'id' | 'enabled' | 'excludedGroups' | 'includedGroups' | 'overrideDefaultRule'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphOnPremisesConditionalAccessSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementConditionalAccessSettings: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDeviceManagementConditionalAccessSettings: t.procedure
    .input(MicrosoftGraphOnPremisesConditionalAccessSettingsSchema)
    .output(MicrosoftGraphOnPremisesConditionalAccessSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDetectedApps: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'deviceCount' | 'deviceCount desc' | 'displayName' | 'displayName desc' | 'platform' | 'platform desc' | 'publisher' | 'publisher desc' | 'sizeInByte' | 'sizeInByte desc' | 'version' | 'version desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'deviceCount' | 'displayName' | 'platform' | 'publisher' | 'sizeInByte' | 'version' | 'managedDevices'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'managedDevices'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphDetectedAppCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementDetectedApps: t.procedure
    .input(MicrosoftGraphDetectedAppSchema)
    .output(MicrosoftGraphDetectedAppSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDetectedAppsCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDetectedAppsDetectedAppId: t.procedure
    .input(
      type({
        'detectedApp-id': 'string',
        '$select?': type(
          "'id' | 'deviceCount' | 'displayName' | 'platform' | 'publisher' | 'sizeInByte' | 'version' | 'managedDevices'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'managedDevices'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphDetectedAppSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementDetectedAppsDetectedAppId: t.procedure
    .input(type({ 'detectedApp-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementDetectedAppsDetectedAppId: t.procedure
    .input(type({ 'detectedApp-id': 'string', body: MicrosoftGraphDetectedAppSchema }))
    .output(MicrosoftGraphDetectedAppSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDetectedAppsDetectedAppIdManagedDevices: t.procedure
    .input(
      type({
        'detectedApp-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'activationLockBypassCode',
            'activationLockBypassCode desc',
            'androidSecurityPatchLevel',
            'androidSecurityPatchLevel desc',
            'azureADDeviceId',
            'azureADDeviceId desc',
            'azureADRegistered',
            'azureADRegistered desc',
            'complianceGracePeriodExpirationDateTime',
            'complianceGracePeriodExpirationDateTime desc',
            'complianceState',
            'complianceState desc',
            'configurationManagerClientEnabledFeatures',
            'configurationManagerClientEnabledFeatures desc',
            'deviceActionResults',
            'deviceActionResults desc',
            'deviceCategoryDisplayName',
            'deviceCategoryDisplayName desc',
            'deviceEnrollmentType',
            'deviceEnrollmentType desc',
            'deviceHealthAttestationState',
            'deviceHealthAttestationState desc',
            'deviceName',
            'deviceName desc',
            'deviceRegistrationState',
            'deviceRegistrationState desc',
            'easActivated',
            'easActivated desc',
            'easActivationDateTime',
            'easActivationDateTime desc',
            'easDeviceId',
            'easDeviceId desc',
            'emailAddress',
            'emailAddress desc',
            'enrolledDateTime',
            'enrolledDateTime desc',
            'ethernetMacAddress',
            'ethernetMacAddress desc',
            'exchangeAccessState',
            'exchangeAccessState desc',
            'exchangeAccessStateReason',
            'exchangeAccessStateReason desc',
            'exchangeLastSuccessfulSyncDateTime',
            'exchangeLastSuccessfulSyncDateTime desc',
            'freeStorageSpaceInBytes',
            'freeStorageSpaceInBytes desc',
            'iccid',
            'iccid desc',
            'imei',
            'imei desc',
            'isEncrypted',
            'isEncrypted desc',
            'isSupervised',
            'isSupervised desc',
            'jailBroken',
            'jailBroken desc',
            'lastSyncDateTime',
            'lastSyncDateTime desc',
            'managedDeviceName',
            'managedDeviceName desc',
            'managedDeviceOwnerType',
            'managedDeviceOwnerType desc',
            'managementAgent',
            'managementAgent desc',
            'managementCertificateExpirationDate',
            'managementCertificateExpirationDate desc',
            'manufacturer',
            'manufacturer desc',
            'meid',
            'meid desc',
            'model',
            'model desc',
            'notes',
            'notes desc',
            'operatingSystem',
            'operatingSystem desc',
            'osVersion',
            'osVersion desc',
            'partnerReportedThreatState',
            'partnerReportedThreatState desc',
            'phoneNumber',
            'phoneNumber desc',
            'physicalMemoryInBytes',
            'physicalMemoryInBytes desc',
            'remoteAssistanceSessionErrorDetails',
            'remoteAssistanceSessionErrorDetails desc',
            'remoteAssistanceSessionUrl',
            'remoteAssistanceSessionUrl desc',
            'requireUserEnrollmentApproval',
            'requireUserEnrollmentApproval desc',
            'serialNumber',
            'serialNumber desc',
            'subscriberCarrier',
            'subscriberCarrier desc',
            'totalStorageSpaceInBytes',
            'totalStorageSpaceInBytes desc',
            'udid',
            'udid desc',
            'userDisplayName',
            'userDisplayName desc',
            'userId',
            'userId desc',
            'userPrincipalName',
            'userPrincipalName desc',
            'wiFiMacAddress',
            'wiFiMacAddress desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          type.enumerated(
            'id',
            'activationLockBypassCode',
            'androidSecurityPatchLevel',
            'azureADDeviceId',
            'azureADRegistered',
            'complianceGracePeriodExpirationDateTime',
            'complianceState',
            'configurationManagerClientEnabledFeatures',
            'deviceActionResults',
            'deviceCategoryDisplayName',
            'deviceEnrollmentType',
            'deviceHealthAttestationState',
            'deviceName',
            'deviceRegistrationState',
            'easActivated',
            'easActivationDateTime',
            'easDeviceId',
            'emailAddress',
            'enrolledDateTime',
            'ethernetMacAddress',
            'exchangeAccessState',
            'exchangeAccessStateReason',
            'exchangeLastSuccessfulSyncDateTime',
            'freeStorageSpaceInBytes',
            'iccid',
            'imei',
            'isEncrypted',
            'isSupervised',
            'jailBroken',
            'lastSyncDateTime',
            'managedDeviceName',
            'managedDeviceOwnerType',
            'managementAgent',
            'managementCertificateExpirationDate',
            'manufacturer',
            'meid',
            'model',
            'notes',
            'operatingSystem',
            'osVersion',
            'partnerReportedThreatState',
            'phoneNumber',
            'physicalMemoryInBytes',
            'remoteAssistanceSessionErrorDetails',
            'remoteAssistanceSessionUrl',
            'requireUserEnrollmentApproval',
            'serialNumber',
            'subscriberCarrier',
            'totalStorageSpaceInBytes',
            'udid',
            'userDisplayName',
            'userId',
            'userPrincipalName',
            'wiFiMacAddress',
            'deviceCompliancePolicyStates',
            'deviceConfigurationStates',
            'deviceCategory',
            'users',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'deviceCompliancePolicyStates' | 'deviceConfigurationStates' | 'deviceCategory' | 'users'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphManagedDeviceCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDetectedAppsDetectedAppIdManagedDevicesCount: t.procedure
    .input(type({ 'detectedApp-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDetectedAppsDetectedAppIdManagedDevicesManagedDeviceId: t.procedure
    .input(
      type({
        'detectedApp-id': 'string',
        'managedDevice-id': 'string',
        '$select?': type(
          type.enumerated(
            'id',
            'activationLockBypassCode',
            'androidSecurityPatchLevel',
            'azureADDeviceId',
            'azureADRegistered',
            'complianceGracePeriodExpirationDateTime',
            'complianceState',
            'configurationManagerClientEnabledFeatures',
            'deviceActionResults',
            'deviceCategoryDisplayName',
            'deviceEnrollmentType',
            'deviceHealthAttestationState',
            'deviceName',
            'deviceRegistrationState',
            'easActivated',
            'easActivationDateTime',
            'easDeviceId',
            'emailAddress',
            'enrolledDateTime',
            'ethernetMacAddress',
            'exchangeAccessState',
            'exchangeAccessStateReason',
            'exchangeLastSuccessfulSyncDateTime',
            'freeStorageSpaceInBytes',
            'iccid',
            'imei',
            'isEncrypted',
            'isSupervised',
            'jailBroken',
            'lastSyncDateTime',
            'managedDeviceName',
            'managedDeviceOwnerType',
            'managementAgent',
            'managementCertificateExpirationDate',
            'manufacturer',
            'meid',
            'model',
            'notes',
            'operatingSystem',
            'osVersion',
            'partnerReportedThreatState',
            'phoneNumber',
            'physicalMemoryInBytes',
            'remoteAssistanceSessionErrorDetails',
            'remoteAssistanceSessionUrl',
            'requireUserEnrollmentApproval',
            'serialNumber',
            'subscriberCarrier',
            'totalStorageSpaceInBytes',
            'udid',
            'userDisplayName',
            'userId',
            'userPrincipalName',
            'wiFiMacAddress',
            'deviceCompliancePolicyStates',
            'deviceConfigurationStates',
            'deviceCategory',
            'users',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'deviceCompliancePolicyStates' | 'deviceConfigurationStates' | 'deviceCategory' | 'users'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphManagedDeviceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceCategories: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'description' | 'description desc' | 'displayName' | 'displayName desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'description' | 'displayName'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphDeviceCategoryCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementDeviceCategories: t.procedure
    .input(MicrosoftGraphDeviceCategorySchema)
    .output(MicrosoftGraphDeviceCategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceCategoriesCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceCategoriesDeviceCategoryId: t.procedure
    .input(
      type({
        'deviceCategory-id': 'string',
        '$select?': type("'id' | 'description' | 'displayName'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphDeviceCategorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementDeviceCategoriesDeviceCategoryId: t.procedure
    .input(type({ 'deviceCategory-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementDeviceCategoriesDeviceCategoryId: t.procedure
    .input(type({ 'deviceCategory-id': 'string', body: MicrosoftGraphDeviceCategorySchema }))
    .output(MicrosoftGraphDeviceCategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceCompliancePolicies: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'createdDateTime' | 'createdDateTime desc' | 'description' | 'description desc' | 'displayName' | 'displayName desc' | 'lastModifiedDateTime' | 'lastModifiedDateTime desc' | 'version' | 'version desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'createdDateTime' | 'description' | 'displayName' | 'lastModifiedDateTime' | 'version' | 'assignments' | 'deviceSettingStateSummaries' | 'deviceStatuses' | 'deviceStatusOverview' | 'scheduledActionsForRule' | 'userStatuses' | 'userStatusOverview'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'assignments' | 'deviceSettingStateSummaries' | 'deviceStatuses' | 'deviceStatusOverview' | 'scheduledActionsForRule' | 'userStatuses' | 'userStatusOverview'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphDeviceCompliancePolicyCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementDeviceCompliancePolicies: t.procedure
    .input(MicrosoftGraphDeviceCompliancePolicySchema)
    .output(MicrosoftGraphDeviceCompliancePolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceCompliancePoliciesCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyId: t.procedure
    .input(
      type({
        'deviceCompliancePolicy-id': 'string',
        '$select?': type(
          "'id' | 'createdDateTime' | 'description' | 'displayName' | 'lastModifiedDateTime' | 'version' | 'assignments' | 'deviceSettingStateSummaries' | 'deviceStatuses' | 'deviceStatusOverview' | 'scheduledActionsForRule' | 'userStatuses' | 'userStatusOverview'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'assignments' | 'deviceSettingStateSummaries' | 'deviceStatuses' | 'deviceStatusOverview' | 'scheduledActionsForRule' | 'userStatuses' | 'userStatusOverview'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphDeviceCompliancePolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyId: t.procedure
    .input(type({ 'deviceCompliancePolicy-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyId: t.procedure
    .input(
      type({
        'deviceCompliancePolicy-id': 'string',
        body: MicrosoftGraphDeviceCompliancePolicySchema,
      }),
    )
    .output(MicrosoftGraphDeviceCompliancePolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdAssignments: t.procedure
    .input(
      type({
        'deviceCompliancePolicy-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type("'id' | 'id desc' | 'target' | 'target desc'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'target'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphDeviceCompliancePolicyAssignmentCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdAssignments: t.procedure
    .input(
      type({
        'deviceCompliancePolicy-id': 'string',
        body: MicrosoftGraphDeviceCompliancePolicyAssignmentSchema,
      }),
    )
    .output(MicrosoftGraphDeviceCompliancePolicyAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdAssignmentsCount: t.procedure
    .input(
      type({ 'deviceCompliancePolicy-id': 'string', '$search?': 'string', '$filter?': 'string' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdAssignmentsDeviceCompliancePolicyAssignmentId:
    t.procedure
      .input(
        type({
          'deviceCompliancePolicy-id': 'string',
          'deviceCompliancePolicyAssignment-id': 'string',
          '$select?': type("'id' | 'target'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphDeviceCompliancePolicyAssignmentSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdAssignmentsDeviceCompliancePolicyAssignmentId:
    t.procedure
      .input(
        type({
          'deviceCompliancePolicy-id': 'string',
          'deviceCompliancePolicyAssignment-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdAssignmentsDeviceCompliancePolicyAssignmentId:
    t.procedure
      .input(
        type({
          'deviceCompliancePolicy-id': 'string',
          'deviceCompliancePolicyAssignment-id': 'string',
          body: MicrosoftGraphDeviceCompliancePolicyAssignmentSchema,
        }),
      )
      .output(MicrosoftGraphDeviceCompliancePolicyAssignmentSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdDeviceSettingStateSummaries:
    t.procedure
      .input(
        type({
          'deviceCompliancePolicy-id': 'string',
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
          '$orderby?': type(
            type.enumerated(
              'id',
              'id desc',
              'compliantDeviceCount',
              'compliantDeviceCount desc',
              'conflictDeviceCount',
              'conflictDeviceCount desc',
              'errorDeviceCount',
              'errorDeviceCount desc',
              'instancePath',
              'instancePath desc',
              'nonCompliantDeviceCount',
              'nonCompliantDeviceCount desc',
              'notApplicableDeviceCount',
              'notApplicableDeviceCount desc',
              'remediatedDeviceCount',
              'remediatedDeviceCount desc',
              'settingName',
              'settingName desc',
              'unknownDeviceCount',
              'unknownDeviceCount desc',
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$select?': type(
            "'id' | 'compliantDeviceCount' | 'conflictDeviceCount' | 'errorDeviceCount' | 'instancePath' | 'nonCompliantDeviceCount' | 'notApplicableDeviceCount' | 'remediatedDeviceCount' | 'settingName' | 'unknownDeviceCount'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphSettingStateDeviceSummaryCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdDeviceSettingStateSummaries:
    t.procedure
      .input(
        type({
          'deviceCompliancePolicy-id': 'string',
          body: MicrosoftGraphSettingStateDeviceSummarySchema,
        }),
      )
      .output(MicrosoftGraphSettingStateDeviceSummarySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdDeviceSettingStateSummariesCount:
    t.procedure
      .input(
        type({ 'deviceCompliancePolicy-id': 'string', '$search?': 'string', '$filter?': 'string' }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdDeviceSettingStateSummariesSettingStateDeviceSummaryId:
    t.procedure
      .input(
        type({
          'deviceCompliancePolicy-id': 'string',
          'settingStateDeviceSummary-id': 'string',
          '$select?': type(
            "'id' | 'compliantDeviceCount' | 'conflictDeviceCount' | 'errorDeviceCount' | 'instancePath' | 'nonCompliantDeviceCount' | 'notApplicableDeviceCount' | 'remediatedDeviceCount' | 'settingName' | 'unknownDeviceCount'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphSettingStateDeviceSummarySchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdDeviceSettingStateSummariesSettingStateDeviceSummaryId:
    t.procedure
      .input(
        type({ 'deviceCompliancePolicy-id': 'string', 'settingStateDeviceSummary-id': 'string' }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdDeviceSettingStateSummariesSettingStateDeviceSummaryId:
    t.procedure
      .input(
        type({
          'deviceCompliancePolicy-id': 'string',
          'settingStateDeviceSummary-id': 'string',
          body: MicrosoftGraphSettingStateDeviceSummarySchema,
        }),
      )
      .output(MicrosoftGraphSettingStateDeviceSummarySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdDeviceStatusOverview:
    t.procedure
      .input(
        type({
          'deviceCompliancePolicy-id': 'string',
          '$select?': type(
            "'id' | 'configurationVersion' | 'errorCount' | 'failedCount' | 'lastUpdateDateTime' | 'notApplicableCount' | 'pendingCount' | 'successCount'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphDeviceComplianceDeviceOverviewSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdDeviceStatusOverview:
    t.procedure.input(type({ 'deviceCompliancePolicy-id': 'string' })).mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdDeviceStatusOverview:
    t.procedure
      .input(
        type({
          'deviceCompliancePolicy-id': 'string',
          body: MicrosoftGraphDeviceComplianceDeviceOverviewSchema,
        }),
      )
      .output(MicrosoftGraphDeviceComplianceDeviceOverviewSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdDeviceStatuses: t.procedure
    .input(
      type({
        'deviceCompliancePolicy-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'complianceGracePeriodExpirationDateTime' | 'complianceGracePeriodExpirationDateTime desc' | 'deviceDisplayName' | 'deviceDisplayName desc' | 'deviceModel' | 'deviceModel desc' | 'lastReportedDateTime' | 'lastReportedDateTime desc' | 'status' | 'status desc' | 'userName' | 'userName desc' | 'userPrincipalName' | 'userPrincipalName desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'complianceGracePeriodExpirationDateTime' | 'deviceDisplayName' | 'deviceModel' | 'lastReportedDateTime' | 'status' | 'userName' | 'userPrincipalName'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphDeviceComplianceDeviceStatusCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdDeviceStatuses: t.procedure
    .input(
      type({
        'deviceCompliancePolicy-id': 'string',
        body: MicrosoftGraphDeviceComplianceDeviceStatusSchema,
      }),
    )
    .output(MicrosoftGraphDeviceComplianceDeviceStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdDeviceStatusesCount:
    t.procedure
      .input(
        type({ 'deviceCompliancePolicy-id': 'string', '$search?': 'string', '$filter?': 'string' }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdDeviceStatusesDeviceComplianceDeviceStatusId:
    t.procedure
      .input(
        type({
          'deviceCompliancePolicy-id': 'string',
          'deviceComplianceDeviceStatus-id': 'string',
          '$select?': type(
            "'id' | 'complianceGracePeriodExpirationDateTime' | 'deviceDisplayName' | 'deviceModel' | 'lastReportedDateTime' | 'status' | 'userName' | 'userPrincipalName'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphDeviceComplianceDeviceStatusSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdDeviceStatusesDeviceComplianceDeviceStatusId:
    t.procedure
      .input(
        type({
          'deviceCompliancePolicy-id': 'string',
          'deviceComplianceDeviceStatus-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdDeviceStatusesDeviceComplianceDeviceStatusId:
    t.procedure
      .input(
        type({
          'deviceCompliancePolicy-id': 'string',
          'deviceComplianceDeviceStatus-id': 'string',
          body: MicrosoftGraphDeviceComplianceDeviceStatusSchema,
        }),
      )
      .output(MicrosoftGraphDeviceComplianceDeviceStatusSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdMicrosoftGraphAssign:
    t.procedure
      .input(
        type({
          'deviceCompliancePolicy-id': 'string',
          'assignments?': type(
            type(MicrosoftGraphDeviceCompliancePolicyAssignmentSchema).or(
              type(type({})).or('null'),
            ),
          ).array(),
        }),
      )
      .output(
        type(BaseCollectionPaginationCountResponseSchema).and(
          type({
            'value?': type(
              type(MicrosoftGraphDeviceCompliancePolicyAssignmentSchema).or(
                type(type({})).or('null'),
              ),
            ).array(),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdMicrosoftGraphScheduleActionsForRules:
    t.procedure
      .input(
        type({
          'deviceCompliancePolicy-id': 'string',
          'deviceComplianceScheduledActionForRules?': type(
            type(MicrosoftGraphDeviceComplianceScheduledActionForRuleSchema).or(
              type(type({})).or('null'),
            ),
          ).array(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdScheduledActionsForRule:
    t.procedure
      .input(
        type({
          'deviceCompliancePolicy-id': 'string',
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
          '$orderby?': type("'id' | 'id desc' | 'ruleName' | 'ruleName desc'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$select?': type("'id' | 'ruleName' | 'scheduledActionConfigurations'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'scheduledActionConfigurations'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphDeviceComplianceScheduledActionForRuleCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdScheduledActionsForRule:
    t.procedure
      .input(
        type({
          'deviceCompliancePolicy-id': 'string',
          body: MicrosoftGraphDeviceComplianceScheduledActionForRuleSchema,
        }),
      )
      .output(MicrosoftGraphDeviceComplianceScheduledActionForRuleSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdScheduledActionsForRuleCount:
    t.procedure
      .input(
        type({ 'deviceCompliancePolicy-id': 'string', '$search?': 'string', '$filter?': 'string' }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdScheduledActionsForRuleDeviceComplianceScheduledActionForRuleId:
    t.procedure
      .input(
        type({
          'deviceCompliancePolicy-id': 'string',
          'deviceComplianceScheduledActionForRule-id': 'string',
          '$select?': type("'id' | 'ruleName' | 'scheduledActionConfigurations'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'scheduledActionConfigurations'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphDeviceComplianceScheduledActionForRuleSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdScheduledActionsForRuleDeviceComplianceScheduledActionForRuleId:
    t.procedure
      .input(
        type({
          'deviceCompliancePolicy-id': 'string',
          'deviceComplianceScheduledActionForRule-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdScheduledActionsForRuleDeviceComplianceScheduledActionForRuleId:
    t.procedure
      .input(
        type({
          'deviceCompliancePolicy-id': 'string',
          'deviceComplianceScheduledActionForRule-id': 'string',
          body: MicrosoftGraphDeviceComplianceScheduledActionForRuleSchema,
        }),
      )
      .output(MicrosoftGraphDeviceComplianceScheduledActionForRuleSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdScheduledActionsForRuleDeviceComplianceScheduledActionForRuleIdScheduledActionConfigurations:
    t.procedure
      .input(
        type({
          'deviceCompliancePolicy-id': 'string',
          'deviceComplianceScheduledActionForRule-id': 'string',
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
          '$orderby?': type(
            "'id' | 'id desc' | 'actionType' | 'actionType desc' | 'gracePeriodHours' | 'gracePeriodHours desc' | 'notificationMessageCCList' | 'notificationMessageCCList desc' | 'notificationTemplateId' | 'notificationTemplateId desc'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$select?': type(
            "'id' | 'actionType' | 'gracePeriodHours' | 'notificationMessageCCList' | 'notificationTemplateId'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphDeviceComplianceActionItemCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdScheduledActionsForRuleDeviceComplianceScheduledActionForRuleIdScheduledActionConfigurations:
    t.procedure
      .input(
        type({
          'deviceCompliancePolicy-id': 'string',
          'deviceComplianceScheduledActionForRule-id': 'string',
          body: MicrosoftGraphDeviceComplianceActionItemSchema,
        }),
      )
      .output(MicrosoftGraphDeviceComplianceActionItemSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdScheduledActionsForRuleDeviceComplianceScheduledActionForRuleIdScheduledActionConfigurationsCount:
    t.procedure
      .input(
        type({
          'deviceCompliancePolicy-id': 'string',
          'deviceComplianceScheduledActionForRule-id': 'string',
          '$search?': 'string',
          '$filter?': 'string',
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdScheduledActionsForRuleDeviceComplianceScheduledActionForRuleIdScheduledActionConfigurationsDeviceComplianceActionItemId:
    t.procedure
      .input(
        type({
          'deviceCompliancePolicy-id': 'string',
          'deviceComplianceScheduledActionForRule-id': 'string',
          'deviceComplianceActionItem-id': 'string',
          '$select?': type(
            "'id' | 'actionType' | 'gracePeriodHours' | 'notificationMessageCCList' | 'notificationTemplateId'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphDeviceComplianceActionItemSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdScheduledActionsForRuleDeviceComplianceScheduledActionForRuleIdScheduledActionConfigurationsDeviceComplianceActionItemId:
    t.procedure
      .input(
        type({
          'deviceCompliancePolicy-id': 'string',
          'deviceComplianceScheduledActionForRule-id': 'string',
          'deviceComplianceActionItem-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdScheduledActionsForRuleDeviceComplianceScheduledActionForRuleIdScheduledActionConfigurationsDeviceComplianceActionItemId:
    t.procedure
      .input(
        type({
          'deviceCompliancePolicy-id': 'string',
          'deviceComplianceScheduledActionForRule-id': 'string',
          'deviceComplianceActionItem-id': 'string',
          body: MicrosoftGraphDeviceComplianceActionItemSchema,
        }),
      )
      .output(MicrosoftGraphDeviceComplianceActionItemSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdUserStatusOverview: t.procedure
    .input(
      type({
        'deviceCompliancePolicy-id': 'string',
        '$select?': type(
          "'id' | 'configurationVersion' | 'errorCount' | 'failedCount' | 'lastUpdateDateTime' | 'notApplicableCount' | 'pendingCount' | 'successCount'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphDeviceComplianceUserOverviewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdUserStatusOverview:
    t.procedure.input(type({ 'deviceCompliancePolicy-id': 'string' })).mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdUserStatusOverview:
    t.procedure
      .input(
        type({
          'deviceCompliancePolicy-id': 'string',
          body: MicrosoftGraphDeviceComplianceUserOverviewSchema,
        }),
      )
      .output(MicrosoftGraphDeviceComplianceUserOverviewSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdUserStatuses: t.procedure
    .input(
      type({
        'deviceCompliancePolicy-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'devicesCount' | 'devicesCount desc' | 'lastReportedDateTime' | 'lastReportedDateTime desc' | 'status' | 'status desc' | 'userDisplayName' | 'userDisplayName desc' | 'userPrincipalName' | 'userPrincipalName desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'devicesCount' | 'lastReportedDateTime' | 'status' | 'userDisplayName' | 'userPrincipalName'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphDeviceComplianceUserStatusCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdUserStatuses: t.procedure
    .input(
      type({
        'deviceCompliancePolicy-id': 'string',
        body: MicrosoftGraphDeviceComplianceUserStatusSchema,
      }),
    )
    .output(MicrosoftGraphDeviceComplianceUserStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdUserStatusesCount: t.procedure
    .input(
      type({ 'deviceCompliancePolicy-id': 'string', '$search?': 'string', '$filter?': 'string' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdUserStatusesDeviceComplianceUserStatusId:
    t.procedure
      .input(
        type({
          'deviceCompliancePolicy-id': 'string',
          'deviceComplianceUserStatus-id': 'string',
          '$select?': type(
            "'id' | 'devicesCount' | 'lastReportedDateTime' | 'status' | 'userDisplayName' | 'userPrincipalName'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphDeviceComplianceUserStatusSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdUserStatusesDeviceComplianceUserStatusId:
    t.procedure
      .input(
        type({ 'deviceCompliancePolicy-id': 'string', 'deviceComplianceUserStatus-id': 'string' }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdUserStatusesDeviceComplianceUserStatusId:
    t.procedure
      .input(
        type({
          'deviceCompliancePolicy-id': 'string',
          'deviceComplianceUserStatus-id': 'string',
          body: MicrosoftGraphDeviceComplianceUserStatusSchema,
        }),
      )
      .output(MicrosoftGraphDeviceComplianceUserStatusSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceCompliancePolicyDeviceStateSummary: t.procedure
    .input(
      type({
        '$select?': type(
          "'id' | 'compliantDeviceCount' | 'configManagerCount' | 'conflictDeviceCount' | 'errorDeviceCount' | 'inGracePeriodCount' | 'nonCompliantDeviceCount' | 'notApplicableDeviceCount' | 'remediatedDeviceCount' | 'unknownDeviceCount'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphDeviceCompliancePolicyDeviceStateSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementDeviceCompliancePolicyDeviceStateSummary: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDeviceManagementDeviceCompliancePolicyDeviceStateSummary: t.procedure
    .input(MicrosoftGraphDeviceCompliancePolicyDeviceStateSummarySchema)
    .output(MicrosoftGraphDeviceCompliancePolicyDeviceStateSummarySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceCompliancePolicySettingStateSummaries: t.procedure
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
            'compliantDeviceCount',
            'compliantDeviceCount desc',
            'conflictDeviceCount',
            'conflictDeviceCount desc',
            'errorDeviceCount',
            'errorDeviceCount desc',
            'nonCompliantDeviceCount',
            'nonCompliantDeviceCount desc',
            'notApplicableDeviceCount',
            'notApplicableDeviceCount desc',
            'platformType',
            'platformType desc',
            'remediatedDeviceCount',
            'remediatedDeviceCount desc',
            'setting',
            'setting desc',
            'settingName',
            'settingName desc',
            'unknownDeviceCount',
            'unknownDeviceCount desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'compliantDeviceCount' | 'conflictDeviceCount' | 'errorDeviceCount' | 'nonCompliantDeviceCount' | 'notApplicableDeviceCount' | 'platformType' | 'remediatedDeviceCount' | 'setting' | 'settingName' | 'unknownDeviceCount' | 'deviceComplianceSettingStates'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'deviceComplianceSettingStates'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphDeviceCompliancePolicySettingStateSummaryCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementDeviceCompliancePolicySettingStateSummaries: t.procedure
    .input(MicrosoftGraphDeviceCompliancePolicySettingStateSummarySchema)
    .output(MicrosoftGraphDeviceCompliancePolicySettingStateSummarySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceCompliancePolicySettingStateSummariesCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceCompliancePolicySettingStateSummariesDeviceCompliancePolicySettingStateSummaryId:
    t.procedure
      .input(
        type({
          'deviceCompliancePolicySettingStateSummary-id': 'string',
          '$select?': type(
            "'id' | 'compliantDeviceCount' | 'conflictDeviceCount' | 'errorDeviceCount' | 'nonCompliantDeviceCount' | 'notApplicableDeviceCount' | 'platformType' | 'remediatedDeviceCount' | 'setting' | 'settingName' | 'unknownDeviceCount' | 'deviceComplianceSettingStates'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'deviceComplianceSettingStates'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphDeviceCompliancePolicySettingStateSummarySchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementDeviceCompliancePolicySettingStateSummariesDeviceCompliancePolicySettingStateSummaryId:
    t.procedure
      .input(type({ 'deviceCompliancePolicySettingStateSummary-id': 'string' }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementDeviceCompliancePolicySettingStateSummariesDeviceCompliancePolicySettingStateSummaryId:
    t.procedure
      .input(
        type({
          'deviceCompliancePolicySettingStateSummary-id': 'string',
          body: MicrosoftGraphDeviceCompliancePolicySettingStateSummarySchema,
        }),
      )
      .output(MicrosoftGraphDeviceCompliancePolicySettingStateSummarySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceCompliancePolicySettingStateSummariesDeviceCompliancePolicySettingStateSummaryIdDeviceComplianceSettingStates:
    t.procedure
      .input(
        type({
          'deviceCompliancePolicySettingStateSummary-id': 'string',
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
          '$orderby?': type(
            type.enumerated(
              'id',
              'id desc',
              'complianceGracePeriodExpirationDateTime',
              'complianceGracePeriodExpirationDateTime desc',
              'deviceId',
              'deviceId desc',
              'deviceModel',
              'deviceModel desc',
              'deviceName',
              'deviceName desc',
              'setting',
              'setting desc',
              'settingName',
              'settingName desc',
              'state',
              'state desc',
              'userEmail',
              'userEmail desc',
              'userId',
              'userId desc',
              'userName',
              'userName desc',
              'userPrincipalName',
              'userPrincipalName desc',
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$select?': type(
            "'id' | 'complianceGracePeriodExpirationDateTime' | 'deviceId' | 'deviceModel' | 'deviceName' | 'setting' | 'settingName' | 'state' | 'userEmail' | 'userId' | 'userName' | 'userPrincipalName'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphDeviceComplianceSettingStateCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceManagementDeviceCompliancePolicySettingStateSummariesDeviceCompliancePolicySettingStateSummaryIdDeviceComplianceSettingStates:
    t.procedure
      .input(
        type({
          'deviceCompliancePolicySettingStateSummary-id': 'string',
          body: MicrosoftGraphDeviceComplianceSettingStateSchema,
        }),
      )
      .output(MicrosoftGraphDeviceComplianceSettingStateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceCompliancePolicySettingStateSummariesDeviceCompliancePolicySettingStateSummaryIdDeviceComplianceSettingStatesCount:
    t.procedure
      .input(
        type({
          'deviceCompliancePolicySettingStateSummary-id': 'string',
          '$search?': 'string',
          '$filter?': 'string',
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceCompliancePolicySettingStateSummariesDeviceCompliancePolicySettingStateSummaryIdDeviceComplianceSettingStatesDeviceComplianceSettingStateId:
    t.procedure
      .input(
        type({
          'deviceCompliancePolicySettingStateSummary-id': 'string',
          'deviceComplianceSettingState-id': 'string',
          '$select?': type(
            "'id' | 'complianceGracePeriodExpirationDateTime' | 'deviceId' | 'deviceModel' | 'deviceName' | 'setting' | 'settingName' | 'state' | 'userEmail' | 'userId' | 'userName' | 'userPrincipalName'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphDeviceComplianceSettingStateSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementDeviceCompliancePolicySettingStateSummariesDeviceCompliancePolicySettingStateSummaryIdDeviceComplianceSettingStatesDeviceComplianceSettingStateId:
    t.procedure
      .input(
        type({
          'deviceCompliancePolicySettingStateSummary-id': 'string',
          'deviceComplianceSettingState-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementDeviceCompliancePolicySettingStateSummariesDeviceCompliancePolicySettingStateSummaryIdDeviceComplianceSettingStatesDeviceComplianceSettingStateId:
    t.procedure
      .input(
        type({
          'deviceCompliancePolicySettingStateSummary-id': 'string',
          'deviceComplianceSettingState-id': 'string',
          body: MicrosoftGraphDeviceComplianceSettingStateSchema,
        }),
      )
      .output(MicrosoftGraphDeviceComplianceSettingStateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceConfigurationDeviceStateSummaries: t.procedure
    .input(
      type({
        '$select?': type(
          "'id' | 'compliantDeviceCount' | 'conflictDeviceCount' | 'errorDeviceCount' | 'nonCompliantDeviceCount' | 'notApplicableDeviceCount' | 'remediatedDeviceCount' | 'unknownDeviceCount'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphDeviceConfigurationDeviceStateSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementDeviceConfigurationDeviceStateSummaries: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDeviceManagementDeviceConfigurationDeviceStateSummaries: t.procedure
    .input(MicrosoftGraphDeviceConfigurationDeviceStateSummarySchema)
    .output(MicrosoftGraphDeviceConfigurationDeviceStateSummarySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceConfigurations: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'createdDateTime' | 'createdDateTime desc' | 'description' | 'description desc' | 'displayName' | 'displayName desc' | 'lastModifiedDateTime' | 'lastModifiedDateTime desc' | 'version' | 'version desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'createdDateTime' | 'description' | 'displayName' | 'lastModifiedDateTime' | 'version' | 'assignments' | 'deviceSettingStateSummaries' | 'deviceStatuses' | 'deviceStatusOverview' | 'userStatuses' | 'userStatusOverview'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'assignments' | 'deviceSettingStateSummaries' | 'deviceStatuses' | 'deviceStatusOverview' | 'userStatuses' | 'userStatusOverview'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphDeviceConfigurationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementDeviceConfigurations: t.procedure
    .input(MicrosoftGraphDeviceConfigurationSchema)
    .output(MicrosoftGraphDeviceConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceConfigurationsCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceConfigurationsDeviceConfigurationId: t.procedure
    .input(
      type({
        'deviceConfiguration-id': 'string',
        '$select?': type(
          "'id' | 'createdDateTime' | 'description' | 'displayName' | 'lastModifiedDateTime' | 'version' | 'assignments' | 'deviceSettingStateSummaries' | 'deviceStatuses' | 'deviceStatusOverview' | 'userStatuses' | 'userStatusOverview'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'assignments' | 'deviceSettingStateSummaries' | 'deviceStatuses' | 'deviceStatusOverview' | 'userStatuses' | 'userStatusOverview'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphDeviceConfigurationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementDeviceConfigurationsDeviceConfigurationId: t.procedure
    .input(type({ 'deviceConfiguration-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementDeviceConfigurationsDeviceConfigurationId: t.procedure
    .input(
      type({ 'deviceConfiguration-id': 'string', body: MicrosoftGraphDeviceConfigurationSchema }),
    )
    .output(MicrosoftGraphDeviceConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceConfigurationsDeviceConfigurationIdAssignments: t.procedure
    .input(
      type({
        'deviceConfiguration-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type("'id' | 'id desc' | 'target' | 'target desc'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'target'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphDeviceConfigurationAssignmentCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementDeviceConfigurationsDeviceConfigurationIdAssignments: t.procedure
    .input(
      type({
        'deviceConfiguration-id': 'string',
        body: MicrosoftGraphDeviceConfigurationAssignmentSchema,
      }),
    )
    .output(MicrosoftGraphDeviceConfigurationAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceConfigurationsDeviceConfigurationIdAssignmentsCount: t.procedure
    .input(type({ 'deviceConfiguration-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceConfigurationsDeviceConfigurationIdAssignmentsDeviceConfigurationAssignmentId:
    t.procedure
      .input(
        type({
          'deviceConfiguration-id': 'string',
          'deviceConfigurationAssignment-id': 'string',
          '$select?': type("'id' | 'target'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphDeviceConfigurationAssignmentSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementDeviceConfigurationsDeviceConfigurationIdAssignmentsDeviceConfigurationAssignmentId:
    t.procedure
      .input(
        type({ 'deviceConfiguration-id': 'string', 'deviceConfigurationAssignment-id': 'string' }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementDeviceConfigurationsDeviceConfigurationIdAssignmentsDeviceConfigurationAssignmentId:
    t.procedure
      .input(
        type({
          'deviceConfiguration-id': 'string',
          'deviceConfigurationAssignment-id': 'string',
          body: MicrosoftGraphDeviceConfigurationAssignmentSchema,
        }),
      )
      .output(MicrosoftGraphDeviceConfigurationAssignmentSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceConfigurationsDeviceConfigurationIdDeviceSettingStateSummaries:
    t.procedure
      .input(
        type({
          'deviceConfiguration-id': 'string',
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
          '$orderby?': type(
            type.enumerated(
              'id',
              'id desc',
              'compliantDeviceCount',
              'compliantDeviceCount desc',
              'conflictDeviceCount',
              'conflictDeviceCount desc',
              'errorDeviceCount',
              'errorDeviceCount desc',
              'instancePath',
              'instancePath desc',
              'nonCompliantDeviceCount',
              'nonCompliantDeviceCount desc',
              'notApplicableDeviceCount',
              'notApplicableDeviceCount desc',
              'remediatedDeviceCount',
              'remediatedDeviceCount desc',
              'settingName',
              'settingName desc',
              'unknownDeviceCount',
              'unknownDeviceCount desc',
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$select?': type(
            "'id' | 'compliantDeviceCount' | 'conflictDeviceCount' | 'errorDeviceCount' | 'instancePath' | 'nonCompliantDeviceCount' | 'notApplicableDeviceCount' | 'remediatedDeviceCount' | 'settingName' | 'unknownDeviceCount'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphSettingStateDeviceSummaryCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceManagementDeviceConfigurationsDeviceConfigurationIdDeviceSettingStateSummaries:
    t.procedure
      .input(
        type({
          'deviceConfiguration-id': 'string',
          body: MicrosoftGraphSettingStateDeviceSummarySchema,
        }),
      )
      .output(MicrosoftGraphSettingStateDeviceSummarySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceConfigurationsDeviceConfigurationIdDeviceSettingStateSummariesCount:
    t.procedure
      .input(
        type({ 'deviceConfiguration-id': 'string', '$search?': 'string', '$filter?': 'string' }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceConfigurationsDeviceConfigurationIdDeviceSettingStateSummariesSettingStateDeviceSummaryId:
    t.procedure
      .input(
        type({
          'deviceConfiguration-id': 'string',
          'settingStateDeviceSummary-id': 'string',
          '$select?': type(
            "'id' | 'compliantDeviceCount' | 'conflictDeviceCount' | 'errorDeviceCount' | 'instancePath' | 'nonCompliantDeviceCount' | 'notApplicableDeviceCount' | 'remediatedDeviceCount' | 'settingName' | 'unknownDeviceCount'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphSettingStateDeviceSummarySchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementDeviceConfigurationsDeviceConfigurationIdDeviceSettingStateSummariesSettingStateDeviceSummaryId:
    t.procedure
      .input(type({ 'deviceConfiguration-id': 'string', 'settingStateDeviceSummary-id': 'string' }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementDeviceConfigurationsDeviceConfigurationIdDeviceSettingStateSummariesSettingStateDeviceSummaryId:
    t.procedure
      .input(
        type({
          'deviceConfiguration-id': 'string',
          'settingStateDeviceSummary-id': 'string',
          body: MicrosoftGraphSettingStateDeviceSummarySchema,
        }),
      )
      .output(MicrosoftGraphSettingStateDeviceSummarySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceConfigurationsDeviceConfigurationIdDeviceStatusOverview: t.procedure
    .input(
      type({
        'deviceConfiguration-id': 'string',
        '$select?': type(
          "'id' | 'configurationVersion' | 'errorCount' | 'failedCount' | 'lastUpdateDateTime' | 'notApplicableCount' | 'pendingCount' | 'successCount'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphDeviceConfigurationDeviceOverviewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementDeviceConfigurationsDeviceConfigurationIdDeviceStatusOverview: t.procedure
    .input(type({ 'deviceConfiguration-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementDeviceConfigurationsDeviceConfigurationIdDeviceStatusOverview: t.procedure
    .input(
      type({
        'deviceConfiguration-id': 'string',
        body: MicrosoftGraphDeviceConfigurationDeviceOverviewSchema,
      }),
    )
    .output(MicrosoftGraphDeviceConfigurationDeviceOverviewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceConfigurationsDeviceConfigurationIdDeviceStatuses: t.procedure
    .input(
      type({
        'deviceConfiguration-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'complianceGracePeriodExpirationDateTime' | 'complianceGracePeriodExpirationDateTime desc' | 'deviceDisplayName' | 'deviceDisplayName desc' | 'deviceModel' | 'deviceModel desc' | 'lastReportedDateTime' | 'lastReportedDateTime desc' | 'status' | 'status desc' | 'userName' | 'userName desc' | 'userPrincipalName' | 'userPrincipalName desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'complianceGracePeriodExpirationDateTime' | 'deviceDisplayName' | 'deviceModel' | 'lastReportedDateTime' | 'status' | 'userName' | 'userPrincipalName'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphDeviceConfigurationDeviceStatusCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementDeviceConfigurationsDeviceConfigurationIdDeviceStatuses: t.procedure
    .input(
      type({
        'deviceConfiguration-id': 'string',
        body: MicrosoftGraphDeviceConfigurationDeviceStatusSchema,
      }),
    )
    .output(MicrosoftGraphDeviceConfigurationDeviceStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceConfigurationsDeviceConfigurationIdDeviceStatusesCount: t.procedure
    .input(type({ 'deviceConfiguration-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceConfigurationsDeviceConfigurationIdDeviceStatusesDeviceConfigurationDeviceStatusId:
    t.procedure
      .input(
        type({
          'deviceConfiguration-id': 'string',
          'deviceConfigurationDeviceStatus-id': 'string',
          '$select?': type(
            "'id' | 'complianceGracePeriodExpirationDateTime' | 'deviceDisplayName' | 'deviceModel' | 'lastReportedDateTime' | 'status' | 'userName' | 'userPrincipalName'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphDeviceConfigurationDeviceStatusSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementDeviceConfigurationsDeviceConfigurationIdDeviceStatusesDeviceConfigurationDeviceStatusId:
    t.procedure
      .input(
        type({
          'deviceConfiguration-id': 'string',
          'deviceConfigurationDeviceStatus-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementDeviceConfigurationsDeviceConfigurationIdDeviceStatusesDeviceConfigurationDeviceStatusId:
    t.procedure
      .input(
        type({
          'deviceConfiguration-id': 'string',
          'deviceConfigurationDeviceStatus-id': 'string',
          body: MicrosoftGraphDeviceConfigurationDeviceStatusSchema,
        }),
      )
      .output(MicrosoftGraphDeviceConfigurationDeviceStatusSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceManagementDeviceConfigurationsDeviceConfigurationIdMicrosoftGraphAssign: t.procedure
    .input(
      type({
        'deviceConfiguration-id': 'string',
        'assignments?': type(
          type(MicrosoftGraphDeviceConfigurationAssignmentSchema).or(type(type({})).or('null')),
        ).array(),
      }),
    )
    .output(
      type(BaseCollectionPaginationCountResponseSchema).and(
        type({
          'value?': type(
            type(MicrosoftGraphDeviceConfigurationAssignmentSchema).or(type(type({})).or('null')),
          ).array(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceConfigurationsDeviceConfigurationIdMicrosoftGraphGetOmaSettingPlainTextValueSecretReferenceValueIdSecretReferenceValueId:
    t.procedure
      .input(type({ 'deviceConfiguration-id': 'string', secretReferenceValueId: 'string | null' }))
      .output(type({ 'value?': 'string | null' }))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceConfigurationsDeviceConfigurationIdUserStatusOverview: t.procedure
    .input(
      type({
        'deviceConfiguration-id': 'string',
        '$select?': type(
          "'id' | 'configurationVersion' | 'errorCount' | 'failedCount' | 'lastUpdateDateTime' | 'notApplicableCount' | 'pendingCount' | 'successCount'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphDeviceConfigurationUserOverviewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementDeviceConfigurationsDeviceConfigurationIdUserStatusOverview: t.procedure
    .input(type({ 'deviceConfiguration-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementDeviceConfigurationsDeviceConfigurationIdUserStatusOverview: t.procedure
    .input(
      type({
        'deviceConfiguration-id': 'string',
        body: MicrosoftGraphDeviceConfigurationUserOverviewSchema,
      }),
    )
    .output(MicrosoftGraphDeviceConfigurationUserOverviewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceConfigurationsDeviceConfigurationIdUserStatuses: t.procedure
    .input(
      type({
        'deviceConfiguration-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'devicesCount' | 'devicesCount desc' | 'lastReportedDateTime' | 'lastReportedDateTime desc' | 'status' | 'status desc' | 'userDisplayName' | 'userDisplayName desc' | 'userPrincipalName' | 'userPrincipalName desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'devicesCount' | 'lastReportedDateTime' | 'status' | 'userDisplayName' | 'userPrincipalName'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphDeviceConfigurationUserStatusCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementDeviceConfigurationsDeviceConfigurationIdUserStatuses: t.procedure
    .input(
      type({
        'deviceConfiguration-id': 'string',
        body: MicrosoftGraphDeviceConfigurationUserStatusSchema,
      }),
    )
    .output(MicrosoftGraphDeviceConfigurationUserStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceConfigurationsDeviceConfigurationIdUserStatusesCount: t.procedure
    .input(type({ 'deviceConfiguration-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceConfigurationsDeviceConfigurationIdUserStatusesDeviceConfigurationUserStatusId:
    t.procedure
      .input(
        type({
          'deviceConfiguration-id': 'string',
          'deviceConfigurationUserStatus-id': 'string',
          '$select?': type(
            "'id' | 'devicesCount' | 'lastReportedDateTime' | 'status' | 'userDisplayName' | 'userPrincipalName'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphDeviceConfigurationUserStatusSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementDeviceConfigurationsDeviceConfigurationIdUserStatusesDeviceConfigurationUserStatusId:
    t.procedure
      .input(
        type({ 'deviceConfiguration-id': 'string', 'deviceConfigurationUserStatus-id': 'string' }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementDeviceConfigurationsDeviceConfigurationIdUserStatusesDeviceConfigurationUserStatusId:
    t.procedure
      .input(
        type({
          'deviceConfiguration-id': 'string',
          'deviceConfigurationUserStatus-id': 'string',
          body: MicrosoftGraphDeviceConfigurationUserStatusSchema,
        }),
      )
      .output(MicrosoftGraphDeviceConfigurationUserStatusSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceEnrollmentConfigurations: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'createdDateTime' | 'createdDateTime desc' | 'description' | 'description desc' | 'displayName' | 'displayName desc' | 'lastModifiedDateTime' | 'lastModifiedDateTime desc' | 'priority' | 'priority desc' | 'version' | 'version desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'createdDateTime' | 'description' | 'displayName' | 'lastModifiedDateTime' | 'priority' | 'version' | 'assignments'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'assignments'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphDeviceEnrollmentConfigurationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementDeviceEnrollmentConfigurations: t.procedure
    .input(MicrosoftGraphDeviceEnrollmentConfigurationSchema)
    .output(MicrosoftGraphDeviceEnrollmentConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceEnrollmentConfigurationsCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceEnrollmentConfigurationsDeviceEnrollmentConfigurationId: t.procedure
    .input(
      type({
        'deviceEnrollmentConfiguration-id': 'string',
        '$select?': type(
          "'id' | 'createdDateTime' | 'description' | 'displayName' | 'lastModifiedDateTime' | 'priority' | 'version' | 'assignments'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'assignments'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphDeviceEnrollmentConfigurationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementDeviceEnrollmentConfigurationsDeviceEnrollmentConfigurationId: t.procedure
    .input(type({ 'deviceEnrollmentConfiguration-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementDeviceEnrollmentConfigurationsDeviceEnrollmentConfigurationId: t.procedure
    .input(
      type({
        'deviceEnrollmentConfiguration-id': 'string',
        body: MicrosoftGraphDeviceEnrollmentConfigurationSchema,
      }),
    )
    .output(MicrosoftGraphDeviceEnrollmentConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceEnrollmentConfigurationsDeviceEnrollmentConfigurationIdAssignments:
    t.procedure
      .input(
        type({
          'deviceEnrollmentConfiguration-id': 'string',
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
          '$orderby?': type("'id' | 'id desc' | 'target' | 'target desc'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$select?': type("'id' | 'target'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphEnrollmentConfigurationAssignmentCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceManagementDeviceEnrollmentConfigurationsDeviceEnrollmentConfigurationIdAssignments:
    t.procedure
      .input(
        type({
          'deviceEnrollmentConfiguration-id': 'string',
          body: MicrosoftGraphEnrollmentConfigurationAssignmentSchema,
        }),
      )
      .output(MicrosoftGraphEnrollmentConfigurationAssignmentSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceEnrollmentConfigurationsDeviceEnrollmentConfigurationIdAssignmentsCount:
    t.procedure
      .input(
        type({
          'deviceEnrollmentConfiguration-id': 'string',
          '$search?': 'string',
          '$filter?': 'string',
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceEnrollmentConfigurationsDeviceEnrollmentConfigurationIdAssignmentsEnrollmentConfigurationAssignmentId:
    t.procedure
      .input(
        type({
          'deviceEnrollmentConfiguration-id': 'string',
          'enrollmentConfigurationAssignment-id': 'string',
          '$select?': type("'id' | 'target'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphEnrollmentConfigurationAssignmentSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementDeviceEnrollmentConfigurationsDeviceEnrollmentConfigurationIdAssignmentsEnrollmentConfigurationAssignmentId:
    t.procedure
      .input(
        type({
          'deviceEnrollmentConfiguration-id': 'string',
          'enrollmentConfigurationAssignment-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementDeviceEnrollmentConfigurationsDeviceEnrollmentConfigurationIdAssignmentsEnrollmentConfigurationAssignmentId:
    t.procedure
      .input(
        type({
          'deviceEnrollmentConfiguration-id': 'string',
          'enrollmentConfigurationAssignment-id': 'string',
          body: MicrosoftGraphEnrollmentConfigurationAssignmentSchema,
        }),
      )
      .output(MicrosoftGraphEnrollmentConfigurationAssignmentSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceManagementDeviceEnrollmentConfigurationsDeviceEnrollmentConfigurationIdMicrosoftGraphAssign:
    t.procedure
      .input(
        type({
          'deviceEnrollmentConfiguration-id': 'string',
          'enrollmentConfigurationAssignments?': type(
            type(MicrosoftGraphEnrollmentConfigurationAssignmentSchema).or(
              type(type({})).or('null'),
            ),
          ).array(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceManagementDeviceEnrollmentConfigurationsDeviceEnrollmentConfigurationIdMicrosoftGraphSetPriority:
    t.procedure
      .input(
        type({
          'deviceEnrollmentConfiguration-id': 'string',
          'priority?':
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -2147483648 & number.integer <= 2147483647',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceManagementPartners: t.procedure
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
            'displayName',
            'displayName desc',
            'groupsRequiringPartnerEnrollment',
            'groupsRequiringPartnerEnrollment desc',
            'isConfigured',
            'isConfigured desc',
            'lastHeartbeatDateTime',
            'lastHeartbeatDateTime desc',
            'partnerAppType',
            'partnerAppType desc',
            'partnerState',
            'partnerState desc',
            'singleTenantAppId',
            'singleTenantAppId desc',
            'whenPartnerDevicesWillBeMarkedAsNonCompliantDateTime',
            'whenPartnerDevicesWillBeMarkedAsNonCompliantDateTime desc',
            'whenPartnerDevicesWillBeRemovedDateTime',
            'whenPartnerDevicesWillBeRemovedDateTime desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'displayName' | 'groupsRequiringPartnerEnrollment' | 'isConfigured' | 'lastHeartbeatDateTime' | 'partnerAppType' | 'partnerState' | 'singleTenantAppId' | 'whenPartnerDevicesWillBeMarkedAsNonCompliantDateTime' | 'whenPartnerDevicesWillBeRemovedDateTime'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphDeviceManagementPartnerCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementDeviceManagementPartners: t.procedure
    .input(MicrosoftGraphDeviceManagementPartnerSchema)
    .output(MicrosoftGraphDeviceManagementPartnerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceManagementPartnersCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceManagementPartnersDeviceManagementPartnerId: t.procedure
    .input(
      type({
        'deviceManagementPartner-id': 'string',
        '$select?': type(
          "'id' | 'displayName' | 'groupsRequiringPartnerEnrollment' | 'isConfigured' | 'lastHeartbeatDateTime' | 'partnerAppType' | 'partnerState' | 'singleTenantAppId' | 'whenPartnerDevicesWillBeMarkedAsNonCompliantDateTime' | 'whenPartnerDevicesWillBeRemovedDateTime'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphDeviceManagementPartnerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementDeviceManagementPartnersDeviceManagementPartnerId: t.procedure
    .input(type({ 'deviceManagementPartner-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementDeviceManagementPartnersDeviceManagementPartnerId: t.procedure
    .input(
      type({
        'deviceManagementPartner-id': 'string',
        body: MicrosoftGraphDeviceManagementPartnerSchema,
      }),
    )
    .output(MicrosoftGraphDeviceManagementPartnerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementDeviceManagementPartnersDeviceManagementPartnerIdMicrosoftGraphTerminate:
    t.procedure.input(type({ 'deviceManagementPartner-id': 'string' })).mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementExchangeConnectors: t.procedure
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
            'connectorServerName',
            'connectorServerName desc',
            'exchangeAlias',
            'exchangeAlias desc',
            'exchangeConnectorType',
            'exchangeConnectorType desc',
            'exchangeOrganization',
            'exchangeOrganization desc',
            'lastSyncDateTime',
            'lastSyncDateTime desc',
            'primarySmtpAddress',
            'primarySmtpAddress desc',
            'serverName',
            'serverName desc',
            'status',
            'status desc',
            'version',
            'version desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'connectorServerName' | 'exchangeAlias' | 'exchangeConnectorType' | 'exchangeOrganization' | 'lastSyncDateTime' | 'primarySmtpAddress' | 'serverName' | 'status' | 'version'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphDeviceManagementExchangeConnectorCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementExchangeConnectors: t.procedure
    .input(MicrosoftGraphDeviceManagementExchangeConnectorSchema)
    .output(MicrosoftGraphDeviceManagementExchangeConnectorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementExchangeConnectorsCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementExchangeConnectorsDeviceManagementExchangeConnectorId: t.procedure
    .input(
      type({
        'deviceManagementExchangeConnector-id': 'string',
        '$select?': type(
          "'id' | 'connectorServerName' | 'exchangeAlias' | 'exchangeConnectorType' | 'exchangeOrganization' | 'lastSyncDateTime' | 'primarySmtpAddress' | 'serverName' | 'status' | 'version'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphDeviceManagementExchangeConnectorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementExchangeConnectorsDeviceManagementExchangeConnectorId: t.procedure
    .input(type({ 'deviceManagementExchangeConnector-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementExchangeConnectorsDeviceManagementExchangeConnectorId: t.procedure
    .input(
      type({
        'deviceManagementExchangeConnector-id': 'string',
        body: MicrosoftGraphDeviceManagementExchangeConnectorSchema,
      }),
    )
    .output(MicrosoftGraphDeviceManagementExchangeConnectorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementExchangeConnectorsDeviceManagementExchangeConnectorIdMicrosoftGraphSync:
    t.procedure
      .input(
        type({
          'deviceManagementExchangeConnector-id': 'string',
          'syncType?': MicrosoftGraphDeviceManagementExchangeConnectorSyncTypeSchema,
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementImportedWindowsAutopilotDeviceIdentities: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'assignedUserPrincipalName' | 'assignedUserPrincipalName desc' | 'groupTag' | 'groupTag desc' | 'hardwareIdentifier' | 'hardwareIdentifier desc' | 'importId' | 'importId desc' | 'productKey' | 'productKey desc' | 'serialNumber' | 'serialNumber desc' | 'state' | 'state desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'assignedUserPrincipalName' | 'groupTag' | 'hardwareIdentifier' | 'importId' | 'productKey' | 'serialNumber' | 'state'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphImportedWindowsAutopilotDeviceIdentityCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementImportedWindowsAutopilotDeviceIdentities: t.procedure
    .input(MicrosoftGraphImportedWindowsAutopilotDeviceIdentitySchema)
    .output(MicrosoftGraphImportedWindowsAutopilotDeviceIdentitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementImportedWindowsAutopilotDeviceIdentitiesCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementImportedWindowsAutopilotDeviceIdentitiesMicrosoftGraphImport: t.procedure
    .input(
      type({
        'importedWindowsAutopilotDeviceIdentities?': type(
          type(MicrosoftGraphImportedWindowsAutopilotDeviceIdentitySchema).or(
            type(type({})).or('null'),
          ),
        ).array(),
      }),
    )
    .output(
      type(BaseCollectionPaginationCountResponseSchema).and(
        type({
          'value?': type(
            type(MicrosoftGraphImportedWindowsAutopilotDeviceIdentitySchema).or(
              type(type({})).or('null'),
            ),
          ).array(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementImportedWindowsAutopilotDeviceIdentitiesImportedWindowsAutopilotDeviceIdentityId:
    t.procedure
      .input(
        type({
          'importedWindowsAutopilotDeviceIdentity-id': 'string',
          '$select?': type(
            "'id' | 'assignedUserPrincipalName' | 'groupTag' | 'hardwareIdentifier' | 'importId' | 'productKey' | 'serialNumber' | 'state'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphImportedWindowsAutopilotDeviceIdentitySchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementImportedWindowsAutopilotDeviceIdentitiesImportedWindowsAutopilotDeviceIdentityId:
    t.procedure
      .input(type({ 'importedWindowsAutopilotDeviceIdentity-id': 'string' }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementImportedWindowsAutopilotDeviceIdentitiesImportedWindowsAutopilotDeviceIdentityId:
    t.procedure
      .input(
        type({
          'importedWindowsAutopilotDeviceIdentity-id': 'string',
          body: MicrosoftGraphImportedWindowsAutopilotDeviceIdentitySchema,
        }),
      )
      .output(MicrosoftGraphImportedWindowsAutopilotDeviceIdentitySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementIosUpdateStatuses: t.procedure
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
            'complianceGracePeriodExpirationDateTime',
            'complianceGracePeriodExpirationDateTime desc',
            'deviceDisplayName',
            'deviceDisplayName desc',
            'deviceId',
            'deviceId desc',
            'deviceModel',
            'deviceModel desc',
            'installStatus',
            'installStatus desc',
            'lastReportedDateTime',
            'lastReportedDateTime desc',
            'osVersion',
            'osVersion desc',
            'status',
            'status desc',
            'userId',
            'userId desc',
            'userName',
            'userName desc',
            'userPrincipalName',
            'userPrincipalName desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'complianceGracePeriodExpirationDateTime' | 'deviceDisplayName' | 'deviceId' | 'deviceModel' | 'installStatus' | 'lastReportedDateTime' | 'osVersion' | 'status' | 'userId' | 'userName' | 'userPrincipalName'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphIosUpdateDeviceStatusCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementIosUpdateStatuses: t.procedure
    .input(MicrosoftGraphIosUpdateDeviceStatusSchema)
    .output(MicrosoftGraphIosUpdateDeviceStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementIosUpdateStatusesCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementIosUpdateStatusesIosUpdateDeviceStatusId: t.procedure
    .input(
      type({
        'iosUpdateDeviceStatus-id': 'string',
        '$select?': type(
          "'id' | 'complianceGracePeriodExpirationDateTime' | 'deviceDisplayName' | 'deviceId' | 'deviceModel' | 'installStatus' | 'lastReportedDateTime' | 'osVersion' | 'status' | 'userId' | 'userName' | 'userPrincipalName'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphIosUpdateDeviceStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementIosUpdateStatusesIosUpdateDeviceStatusId: t.procedure
    .input(type({ 'iosUpdateDeviceStatus-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementIosUpdateStatusesIosUpdateDeviceStatusId: t.procedure
    .input(
      type({
        'iosUpdateDeviceStatus-id': 'string',
        body: MicrosoftGraphIosUpdateDeviceStatusSchema,
      }),
    )
    .output(MicrosoftGraphIosUpdateDeviceStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementManagedDeviceOverview: t.procedure
    .input(
      type({
        '$select?': type(
          "'id' | 'deviceExchangeAccessStateSummary' | 'deviceOperatingSystemSummary' | 'dualEnrolledDeviceCount' | 'enrolledDeviceCount' | 'mdmEnrolledCount'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphManagedDeviceOverviewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementManagedDevices: t.procedure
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
            'activationLockBypassCode',
            'activationLockBypassCode desc',
            'androidSecurityPatchLevel',
            'androidSecurityPatchLevel desc',
            'azureADDeviceId',
            'azureADDeviceId desc',
            'azureADRegistered',
            'azureADRegistered desc',
            'complianceGracePeriodExpirationDateTime',
            'complianceGracePeriodExpirationDateTime desc',
            'complianceState',
            'complianceState desc',
            'configurationManagerClientEnabledFeatures',
            'configurationManagerClientEnabledFeatures desc',
            'deviceActionResults',
            'deviceActionResults desc',
            'deviceCategoryDisplayName',
            'deviceCategoryDisplayName desc',
            'deviceEnrollmentType',
            'deviceEnrollmentType desc',
            'deviceHealthAttestationState',
            'deviceHealthAttestationState desc',
            'deviceName',
            'deviceName desc',
            'deviceRegistrationState',
            'deviceRegistrationState desc',
            'easActivated',
            'easActivated desc',
            'easActivationDateTime',
            'easActivationDateTime desc',
            'easDeviceId',
            'easDeviceId desc',
            'emailAddress',
            'emailAddress desc',
            'enrolledDateTime',
            'enrolledDateTime desc',
            'ethernetMacAddress',
            'ethernetMacAddress desc',
            'exchangeAccessState',
            'exchangeAccessState desc',
            'exchangeAccessStateReason',
            'exchangeAccessStateReason desc',
            'exchangeLastSuccessfulSyncDateTime',
            'exchangeLastSuccessfulSyncDateTime desc',
            'freeStorageSpaceInBytes',
            'freeStorageSpaceInBytes desc',
            'iccid',
            'iccid desc',
            'imei',
            'imei desc',
            'isEncrypted',
            'isEncrypted desc',
            'isSupervised',
            'isSupervised desc',
            'jailBroken',
            'jailBroken desc',
            'lastSyncDateTime',
            'lastSyncDateTime desc',
            'managedDeviceName',
            'managedDeviceName desc',
            'managedDeviceOwnerType',
            'managedDeviceOwnerType desc',
            'managementAgent',
            'managementAgent desc',
            'managementCertificateExpirationDate',
            'managementCertificateExpirationDate desc',
            'manufacturer',
            'manufacturer desc',
            'meid',
            'meid desc',
            'model',
            'model desc',
            'notes',
            'notes desc',
            'operatingSystem',
            'operatingSystem desc',
            'osVersion',
            'osVersion desc',
            'partnerReportedThreatState',
            'partnerReportedThreatState desc',
            'phoneNumber',
            'phoneNumber desc',
            'physicalMemoryInBytes',
            'physicalMemoryInBytes desc',
            'remoteAssistanceSessionErrorDetails',
            'remoteAssistanceSessionErrorDetails desc',
            'remoteAssistanceSessionUrl',
            'remoteAssistanceSessionUrl desc',
            'requireUserEnrollmentApproval',
            'requireUserEnrollmentApproval desc',
            'serialNumber',
            'serialNumber desc',
            'subscriberCarrier',
            'subscriberCarrier desc',
            'totalStorageSpaceInBytes',
            'totalStorageSpaceInBytes desc',
            'udid',
            'udid desc',
            'userDisplayName',
            'userDisplayName desc',
            'userId',
            'userId desc',
            'userPrincipalName',
            'userPrincipalName desc',
            'wiFiMacAddress',
            'wiFiMacAddress desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          type.enumerated(
            'id',
            'activationLockBypassCode',
            'androidSecurityPatchLevel',
            'azureADDeviceId',
            'azureADRegistered',
            'complianceGracePeriodExpirationDateTime',
            'complianceState',
            'configurationManagerClientEnabledFeatures',
            'deviceActionResults',
            'deviceCategoryDisplayName',
            'deviceEnrollmentType',
            'deviceHealthAttestationState',
            'deviceName',
            'deviceRegistrationState',
            'easActivated',
            'easActivationDateTime',
            'easDeviceId',
            'emailAddress',
            'enrolledDateTime',
            'ethernetMacAddress',
            'exchangeAccessState',
            'exchangeAccessStateReason',
            'exchangeLastSuccessfulSyncDateTime',
            'freeStorageSpaceInBytes',
            'iccid',
            'imei',
            'isEncrypted',
            'isSupervised',
            'jailBroken',
            'lastSyncDateTime',
            'managedDeviceName',
            'managedDeviceOwnerType',
            'managementAgent',
            'managementCertificateExpirationDate',
            'manufacturer',
            'meid',
            'model',
            'notes',
            'operatingSystem',
            'osVersion',
            'partnerReportedThreatState',
            'phoneNumber',
            'physicalMemoryInBytes',
            'remoteAssistanceSessionErrorDetails',
            'remoteAssistanceSessionUrl',
            'requireUserEnrollmentApproval',
            'serialNumber',
            'subscriberCarrier',
            'totalStorageSpaceInBytes',
            'udid',
            'userDisplayName',
            'userId',
            'userPrincipalName',
            'wiFiMacAddress',
            'deviceCompliancePolicyStates',
            'deviceConfigurationStates',
            'deviceCategory',
            'users',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'deviceCompliancePolicyStates' | 'deviceConfigurationStates' | 'deviceCategory' | 'users'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphManagedDeviceCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementManagedDevices: t.procedure
    .input(MicrosoftGraphManagedDeviceSchema)
    .output(MicrosoftGraphManagedDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementManagedDevicesCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementManagedDevicesManagedDeviceId: t.procedure
    .input(
      type({
        'managedDevice-id': 'string',
        '$select?': type(
          type.enumerated(
            'id',
            'activationLockBypassCode',
            'androidSecurityPatchLevel',
            'azureADDeviceId',
            'azureADRegistered',
            'complianceGracePeriodExpirationDateTime',
            'complianceState',
            'configurationManagerClientEnabledFeatures',
            'deviceActionResults',
            'deviceCategoryDisplayName',
            'deviceEnrollmentType',
            'deviceHealthAttestationState',
            'deviceName',
            'deviceRegistrationState',
            'easActivated',
            'easActivationDateTime',
            'easDeviceId',
            'emailAddress',
            'enrolledDateTime',
            'ethernetMacAddress',
            'exchangeAccessState',
            'exchangeAccessStateReason',
            'exchangeLastSuccessfulSyncDateTime',
            'freeStorageSpaceInBytes',
            'iccid',
            'imei',
            'isEncrypted',
            'isSupervised',
            'jailBroken',
            'lastSyncDateTime',
            'managedDeviceName',
            'managedDeviceOwnerType',
            'managementAgent',
            'managementCertificateExpirationDate',
            'manufacturer',
            'meid',
            'model',
            'notes',
            'operatingSystem',
            'osVersion',
            'partnerReportedThreatState',
            'phoneNumber',
            'physicalMemoryInBytes',
            'remoteAssistanceSessionErrorDetails',
            'remoteAssistanceSessionUrl',
            'requireUserEnrollmentApproval',
            'serialNumber',
            'subscriberCarrier',
            'totalStorageSpaceInBytes',
            'udid',
            'userDisplayName',
            'userId',
            'userPrincipalName',
            'wiFiMacAddress',
            'deviceCompliancePolicyStates',
            'deviceConfigurationStates',
            'deviceCategory',
            'users',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'deviceCompliancePolicyStates' | 'deviceConfigurationStates' | 'deviceCategory' | 'users'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphManagedDeviceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementManagedDevicesManagedDeviceId: t.procedure
    .input(type({ 'managedDevice-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementManagedDevicesManagedDeviceId: t.procedure
    .input(type({ 'managedDevice-id': 'string', body: MicrosoftGraphManagedDeviceSchema }))
    .output(MicrosoftGraphManagedDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementManagedDevicesManagedDeviceIdDeviceCategory: t.procedure
    .input(
      type({
        'managedDevice-id': 'string',
        '$select?': type("'id' | 'description' | 'displayName'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphDeviceCategorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementManagedDevicesManagedDeviceIdDeviceCategory: t.procedure
    .input(type({ 'managedDevice-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementManagedDevicesManagedDeviceIdDeviceCategory: t.procedure
    .input(type({ 'managedDevice-id': 'string', body: MicrosoftGraphDeviceCategorySchema }))
    .output(MicrosoftGraphDeviceCategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementManagedDevicesManagedDeviceIdDeviceCompliancePolicyStates: t.procedure
    .input(
      type({
        'managedDevice-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'displayName' | 'displayName desc' | 'platformType' | 'platformType desc' | 'settingCount' | 'settingCount desc' | 'settingStates' | 'settingStates desc' | 'state' | 'state desc' | 'version' | 'version desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'displayName' | 'platformType' | 'settingCount' | 'settingStates' | 'state' | 'version'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphDeviceCompliancePolicyStateCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementManagedDevicesManagedDeviceIdDeviceCompliancePolicyStates: t.procedure
    .input(
      type({ 'managedDevice-id': 'string', body: MicrosoftGraphDeviceCompliancePolicyStateSchema }),
    )
    .output(MicrosoftGraphDeviceCompliancePolicyStateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementManagedDevicesManagedDeviceIdDeviceCompliancePolicyStatesCount: t.procedure
    .input(type({ 'managedDevice-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementManagedDevicesManagedDeviceIdDeviceCompliancePolicyStatesDeviceCompliancePolicyStateId:
    t.procedure
      .input(
        type({
          'managedDevice-id': 'string',
          'deviceCompliancePolicyState-id': 'string',
          '$select?': type(
            "'id' | 'displayName' | 'platformType' | 'settingCount' | 'settingStates' | 'state' | 'version'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphDeviceCompliancePolicyStateSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementManagedDevicesManagedDeviceIdDeviceCompliancePolicyStatesDeviceCompliancePolicyStateId:
    t.procedure
      .input(type({ 'managedDevice-id': 'string', 'deviceCompliancePolicyState-id': 'string' }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementManagedDevicesManagedDeviceIdDeviceCompliancePolicyStatesDeviceCompliancePolicyStateId:
    t.procedure
      .input(
        type({
          'managedDevice-id': 'string',
          'deviceCompliancePolicyState-id': 'string',
          body: MicrosoftGraphDeviceCompliancePolicyStateSchema,
        }),
      )
      .output(MicrosoftGraphDeviceCompliancePolicyStateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementManagedDevicesManagedDeviceIdDeviceConfigurationStates: t.procedure
    .input(
      type({
        'managedDevice-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'displayName' | 'displayName desc' | 'platformType' | 'platformType desc' | 'settingCount' | 'settingCount desc' | 'settingStates' | 'settingStates desc' | 'state' | 'state desc' | 'version' | 'version desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'displayName' | 'platformType' | 'settingCount' | 'settingStates' | 'state' | 'version'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphDeviceConfigurationStateCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementManagedDevicesManagedDeviceIdDeviceConfigurationStates: t.procedure
    .input(
      type({ 'managedDevice-id': 'string', body: MicrosoftGraphDeviceConfigurationStateSchema }),
    )
    .output(MicrosoftGraphDeviceConfigurationStateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementManagedDevicesManagedDeviceIdDeviceConfigurationStatesCount: t.procedure
    .input(type({ 'managedDevice-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementManagedDevicesManagedDeviceIdDeviceConfigurationStatesDeviceConfigurationStateId:
    t.procedure
      .input(
        type({
          'managedDevice-id': 'string',
          'deviceConfigurationState-id': 'string',
          '$select?': type(
            "'id' | 'displayName' | 'platformType' | 'settingCount' | 'settingStates' | 'state' | 'version'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphDeviceConfigurationStateSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementManagedDevicesManagedDeviceIdDeviceConfigurationStatesDeviceConfigurationStateId:
    t.procedure
      .input(type({ 'managedDevice-id': 'string', 'deviceConfigurationState-id': 'string' }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementManagedDevicesManagedDeviceIdDeviceConfigurationStatesDeviceConfigurationStateId:
    t.procedure
      .input(
        type({
          'managedDevice-id': 'string',
          'deviceConfigurationState-id': 'string',
          body: MicrosoftGraphDeviceConfigurationStateSchema,
        }),
      )
      .output(MicrosoftGraphDeviceConfigurationStateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphBypassActivationLock: t.procedure
    .input(type({ 'managedDevice-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphCleanWindowsDevice: t.procedure
    .input(type({ 'managedDevice-id': 'string', 'keepUserData?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphDeleteUserFromSharedAppleDevice:
    t.procedure
      .input(type({ 'managedDevice-id': 'string', 'userPrincipalName?': 'string | null' }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphDisableLostMode: t.procedure
    .input(type({ 'managedDevice-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphLocateDevice: t.procedure
    .input(type({ 'managedDevice-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphLogoutSharedAppleDeviceActiveUser:
    t.procedure.input(type({ 'managedDevice-id': 'string' })).mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphRebootNow: t.procedure
    .input(type({ 'managedDevice-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphRecoverPasscode: t.procedure
    .input(type({ 'managedDevice-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphRemoteLock: t.procedure
    .input(type({ 'managedDevice-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphRequestRemoteAssistance:
    t.procedure.input(type({ 'managedDevice-id': 'string' })).mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphResetPasscode: t.procedure
    .input(type({ 'managedDevice-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphRetire: t.procedure
    .input(type({ 'managedDevice-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphShutDown: t.procedure
    .input(type({ 'managedDevice-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphSyncDevice: t.procedure
    .input(type({ 'managedDevice-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphUpdateWindowsDeviceAccount:
    t.procedure
      .input(
        type({
          'managedDevice-id': 'string',
          'updateWindowsDeviceAccountActionParameter?': type(
            MicrosoftGraphUpdateWindowsDeviceAccountActionParameterSchema,
          ).or(type(type({})).or('null')),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphWindowsDefenderScan: t.procedure
    .input(type({ 'managedDevice-id': 'string', 'quickScan?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphWindowsDefenderUpdateSignatures:
    t.procedure.input(type({ 'managedDevice-id': 'string' })).mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphWipe: t.procedure
    .input(
      type({
        'managedDevice-id': 'string',
        'keepEnrollmentData?': 'boolean | null',
        'keepUserData?': 'boolean | null',
        'macOsUnlockCode?': 'string | null',
        'persistEsimDataPlan?': 'boolean | null',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementManagedDevicesManagedDeviceIdUsers: t.procedure
    .input(
      type({
        'managedDevice-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'deletedDateTime',
            'deletedDateTime desc',
            'accountEnabled',
            'accountEnabled desc',
            'ageGroup',
            'ageGroup desc',
            'assignedLicenses',
            'assignedLicenses desc',
            'assignedPlans',
            'assignedPlans desc',
            'authorizationInfo',
            'authorizationInfo desc',
            'businessPhones',
            'businessPhones desc',
            'city',
            'city desc',
            'companyName',
            'companyName desc',
            'consentProvidedForMinor',
            'consentProvidedForMinor desc',
            'country',
            'country desc',
            'createdDateTime',
            'createdDateTime desc',
            'creationType',
            'creationType desc',
            'department',
            'department desc',
            'displayName',
            'displayName desc',
            'employeeHireDate',
            'employeeHireDate desc',
            'employeeId',
            'employeeId desc',
            'employeeLeaveDateTime',
            'employeeLeaveDateTime desc',
            'employeeOrgData',
            'employeeOrgData desc',
            'employeeType',
            'employeeType desc',
            'externalUserState',
            'externalUserState desc',
            'externalUserStateChangeDateTime',
            'externalUserStateChangeDateTime desc',
            'faxNumber',
            'faxNumber desc',
            'givenName',
            'givenName desc',
            'identities',
            'identities desc',
            'imAddresses',
            'imAddresses desc',
            'isResourceAccount',
            'isResourceAccount desc',
            'jobTitle',
            'jobTitle desc',
            'lastPasswordChangeDateTime',
            'lastPasswordChangeDateTime desc',
            'legalAgeGroupClassification',
            'legalAgeGroupClassification desc',
            'licenseAssignmentStates',
            'licenseAssignmentStates desc',
            'mail',
            'mail desc',
            'mailNickname',
            'mailNickname desc',
            'mobilePhone',
            'mobilePhone desc',
            'officeLocation',
            'officeLocation desc',
            'onPremisesDistinguishedName',
            'onPremisesDistinguishedName desc',
            'onPremisesDomainName',
            'onPremisesDomainName desc',
            'onPremisesExtensionAttributes',
            'onPremisesExtensionAttributes desc',
            'onPremisesImmutableId',
            'onPremisesImmutableId desc',
            'onPremisesLastSyncDateTime',
            'onPremisesLastSyncDateTime desc',
            'onPremisesProvisioningErrors',
            'onPremisesProvisioningErrors desc',
            'onPremisesSamAccountName',
            'onPremisesSamAccountName desc',
            'onPremisesSecurityIdentifier',
            'onPremisesSecurityIdentifier desc',
            'onPremisesSyncEnabled',
            'onPremisesSyncEnabled desc',
            'onPremisesUserPrincipalName',
            'onPremisesUserPrincipalName desc',
            'otherMails',
            'otherMails desc',
            'passwordPolicies',
            'passwordPolicies desc',
            'passwordProfile',
            'passwordProfile desc',
            'postalCode',
            'postalCode desc',
            'preferredDataLocation',
            'preferredDataLocation desc',
            'preferredLanguage',
            'preferredLanguage desc',
            'provisionedPlans',
            'provisionedPlans desc',
            'proxyAddresses',
            'proxyAddresses desc',
            'securityIdentifier',
            'securityIdentifier desc',
            'showInAddressList',
            'showInAddressList desc',
            'signInSessionsValidFromDateTime',
            'signInSessionsValidFromDateTime desc',
            'state',
            'state desc',
            'streetAddress',
            'streetAddress desc',
            'surname',
            'surname desc',
            'usageLocation',
            'usageLocation desc',
            'userPrincipalName',
            'userPrincipalName desc',
            'userType',
            'userType desc',
            'mailboxSettings',
            'mailboxSettings desc',
            'deviceEnrollmentLimit',
            'deviceEnrollmentLimit desc',
            'aboutMe',
            'aboutMe desc',
            'birthday',
            'birthday desc',
            'hireDate',
            'hireDate desc',
            'interests',
            'interests desc',
            'mySite',
            'mySite desc',
            'pastProjects',
            'pastProjects desc',
            'preferredName',
            'preferredName desc',
            'responsibilities',
            'responsibilities desc',
            'schools',
            'schools desc',
            'skills',
            'skills desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          type.enumerated(
            'id',
            'deletedDateTime',
            'accountEnabled',
            'ageGroup',
            'assignedLicenses',
            'assignedPlans',
            'authorizationInfo',
            'businessPhones',
            'city',
            'companyName',
            'consentProvidedForMinor',
            'country',
            'createdDateTime',
            'creationType',
            'department',
            'displayName',
            'employeeHireDate',
            'employeeId',
            'employeeLeaveDateTime',
            'employeeOrgData',
            'employeeType',
            'externalUserState',
            'externalUserStateChangeDateTime',
            'faxNumber',
            'givenName',
            'identities',
            'imAddresses',
            'isResourceAccount',
            'jobTitle',
            'lastPasswordChangeDateTime',
            'legalAgeGroupClassification',
            'licenseAssignmentStates',
            'mail',
            'mailNickname',
            'mobilePhone',
            'officeLocation',
            'onPremisesDistinguishedName',
            'onPremisesDomainName',
            'onPremisesExtensionAttributes',
            'onPremisesImmutableId',
            'onPremisesLastSyncDateTime',
            'onPremisesProvisioningErrors',
            'onPremisesSamAccountName',
            'onPremisesSecurityIdentifier',
            'onPremisesSyncEnabled',
            'onPremisesUserPrincipalName',
            'otherMails',
            'passwordPolicies',
            'passwordProfile',
            'postalCode',
            'preferredDataLocation',
            'preferredLanguage',
            'provisionedPlans',
            'proxyAddresses',
            'securityIdentifier',
            'showInAddressList',
            'signInSessionsValidFromDateTime',
            'state',
            'streetAddress',
            'surname',
            'usageLocation',
            'userPrincipalName',
            'userType',
            'mailboxSettings',
            'deviceEnrollmentLimit',
            'aboutMe',
            'birthday',
            'hireDate',
            'interests',
            'mySite',
            'pastProjects',
            'preferredName',
            'responsibilities',
            'schools',
            'skills',
            'appRoleAssignments',
            'createdObjects',
            'directReports',
            'licenseDetails',
            'manager',
            'memberOf',
            'oauth2PermissionGrants',
            'ownedDevices',
            'ownedObjects',
            'registeredDevices',
            'scopedRoleMemberOf',
            'transitiveMemberOf',
            'calendar',
            'calendarGroups',
            'calendars',
            'calendarView',
            'contactFolders',
            'contacts',
            'events',
            'inferenceClassification',
            'mailFolders',
            'messages',
            'outlook',
            'people',
            'drive',
            'drives',
            'followedSites',
            'extensions',
            'agreementAcceptances',
            'managedDevices',
            'managedAppRegistrations',
            'deviceManagementTroubleshootingEvents',
            'planner',
            'insights',
            'settings',
            'onenote',
            'photo',
            'photos',
            'activities',
            'onlineMeetings',
            'presence',
            'authentication',
            'chats',
            'joinedTeams',
            'teamwork',
            'todo',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          type.enumerated(
            '*',
            'appRoleAssignments',
            'createdObjects',
            'directReports',
            'licenseDetails',
            'manager',
            'memberOf',
            'oauth2PermissionGrants',
            'ownedDevices',
            'ownedObjects',
            'registeredDevices',
            'scopedRoleMemberOf',
            'transitiveMemberOf',
            'calendar',
            'calendarGroups',
            'calendars',
            'calendarView',
            'contactFolders',
            'contacts',
            'events',
            'inferenceClassification',
            'mailFolders',
            'messages',
            'outlook',
            'people',
            'drive',
            'drives',
            'followedSites',
            'extensions',
            'agreementAcceptances',
            'managedDevices',
            'managedAppRegistrations',
            'deviceManagementTroubleshootingEvents',
            'planner',
            'insights',
            'settings',
            'onenote',
            'photo',
            'photos',
            'activities',
            'onlineMeetings',
            'presence',
            'authentication',
            'chats',
            'joinedTeams',
            'teamwork',
            'todo',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphUserCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementMicrosoftGraphGetEffectivePermissionsScopeScope: t.procedure
    .input(
      type({
        scope: 'string | null',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
      }),
    )
    .output(
      type(BaseCollectionPaginationCountResponseSchema).and(
        type({
          'value?': type(
            type(MicrosoftGraphRolePermissionSchema).or(type(type({})).or('null')),
          ).array(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementMicrosoftGraphVerifyWindowsEnrollmentAutoDiscoveryDomainNameDomainName:
    t.procedure
      .input(type({ domainName: 'string | null' }))
      .output(type({ 'value?': 'boolean' }))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementMobileThreatDefenseConnectors: t.procedure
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
            'allowPartnerToCollectIOSApplicationMetadata',
            'allowPartnerToCollectIOSApplicationMetadata desc',
            'allowPartnerToCollectIOSPersonalApplicationMetadata',
            'allowPartnerToCollectIOSPersonalApplicationMetadata desc',
            'androidDeviceBlockedOnMissingPartnerData',
            'androidDeviceBlockedOnMissingPartnerData desc',
            'androidEnabled',
            'androidEnabled desc',
            'androidMobileApplicationManagementEnabled',
            'androidMobileApplicationManagementEnabled desc',
            'iosDeviceBlockedOnMissingPartnerData',
            'iosDeviceBlockedOnMissingPartnerData desc',
            'iosEnabled',
            'iosEnabled desc',
            'iosMobileApplicationManagementEnabled',
            'iosMobileApplicationManagementEnabled desc',
            'lastHeartbeatDateTime',
            'lastHeartbeatDateTime desc',
            'microsoftDefenderForEndpointAttachEnabled',
            'microsoftDefenderForEndpointAttachEnabled desc',
            'partnerState',
            'partnerState desc',
            'partnerUnresponsivenessThresholdInDays',
            'partnerUnresponsivenessThresholdInDays desc',
            'partnerUnsupportedOsVersionBlocked',
            'partnerUnsupportedOsVersionBlocked desc',
            'windowsDeviceBlockedOnMissingPartnerData',
            'windowsDeviceBlockedOnMissingPartnerData desc',
            'windowsEnabled',
            'windowsEnabled desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'allowPartnerToCollectIOSApplicationMetadata' | 'allowPartnerToCollectIOSPersonalApplicationMetadata' | 'androidDeviceBlockedOnMissingPartnerData' | 'androidEnabled' | 'androidMobileApplicationManagementEnabled' | 'iosDeviceBlockedOnMissingPartnerData' | 'iosEnabled' | 'iosMobileApplicationManagementEnabled' | 'lastHeartbeatDateTime' | 'microsoftDefenderForEndpointAttachEnabled' | 'partnerState' | 'partnerUnresponsivenessThresholdInDays' | 'partnerUnsupportedOsVersionBlocked' | 'windowsDeviceBlockedOnMissingPartnerData' | 'windowsEnabled'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphMobileThreatDefenseConnectorCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementMobileThreatDefenseConnectors: t.procedure
    .input(MicrosoftGraphMobileThreatDefenseConnectorSchema)
    .output(MicrosoftGraphMobileThreatDefenseConnectorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementMobileThreatDefenseConnectorsCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementMobileThreatDefenseConnectorsMobileThreatDefenseConnectorId: t.procedure
    .input(
      type({
        'mobileThreatDefenseConnector-id': 'string',
        '$select?': type(
          "'id' | 'allowPartnerToCollectIOSApplicationMetadata' | 'allowPartnerToCollectIOSPersonalApplicationMetadata' | 'androidDeviceBlockedOnMissingPartnerData' | 'androidEnabled' | 'androidMobileApplicationManagementEnabled' | 'iosDeviceBlockedOnMissingPartnerData' | 'iosEnabled' | 'iosMobileApplicationManagementEnabled' | 'lastHeartbeatDateTime' | 'microsoftDefenderForEndpointAttachEnabled' | 'partnerState' | 'partnerUnresponsivenessThresholdInDays' | 'partnerUnsupportedOsVersionBlocked' | 'windowsDeviceBlockedOnMissingPartnerData' | 'windowsEnabled'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphMobileThreatDefenseConnectorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementMobileThreatDefenseConnectorsMobileThreatDefenseConnectorId: t.procedure
    .input(type({ 'mobileThreatDefenseConnector-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementMobileThreatDefenseConnectorsMobileThreatDefenseConnectorId: t.procedure
    .input(
      type({
        'mobileThreatDefenseConnector-id': 'string',
        body: MicrosoftGraphMobileThreatDefenseConnectorSchema,
      }),
    )
    .output(MicrosoftGraphMobileThreatDefenseConnectorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementNotificationMessageTemplates: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'brandingOptions' | 'brandingOptions desc' | 'defaultLocale' | 'defaultLocale desc' | 'displayName' | 'displayName desc' | 'lastModifiedDateTime' | 'lastModifiedDateTime desc' | 'roleScopeTagIds' | 'roleScopeTagIds desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'brandingOptions' | 'defaultLocale' | 'displayName' | 'lastModifiedDateTime' | 'roleScopeTagIds' | 'localizedNotificationMessages'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'localizedNotificationMessages'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphNotificationMessageTemplateCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementNotificationMessageTemplates: t.procedure
    .input(MicrosoftGraphNotificationMessageTemplateSchema)
    .output(MicrosoftGraphNotificationMessageTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementNotificationMessageTemplatesCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementNotificationMessageTemplatesNotificationMessageTemplateId: t.procedure
    .input(
      type({
        'notificationMessageTemplate-id': 'string',
        '$select?': type(
          "'id' | 'brandingOptions' | 'defaultLocale' | 'displayName' | 'lastModifiedDateTime' | 'roleScopeTagIds' | 'localizedNotificationMessages'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'localizedNotificationMessages'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphNotificationMessageTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementNotificationMessageTemplatesNotificationMessageTemplateId: t.procedure
    .input(type({ 'notificationMessageTemplate-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementNotificationMessageTemplatesNotificationMessageTemplateId: t.procedure
    .input(
      type({
        'notificationMessageTemplate-id': 'string',
        body: MicrosoftGraphNotificationMessageTemplateSchema,
      }),
    )
    .output(MicrosoftGraphNotificationMessageTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementNotificationMessageTemplatesNotificationMessageTemplateIdLocalizedNotificationMessages:
    t.procedure
      .input(
        type({
          'notificationMessageTemplate-id': 'string',
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
          '$orderby?': type(
            "'id' | 'id desc' | 'isDefault' | 'isDefault desc' | 'lastModifiedDateTime' | 'lastModifiedDateTime desc' | 'locale' | 'locale desc' | 'messageTemplate' | 'messageTemplate desc' | 'subject' | 'subject desc'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$select?': type(
            "'id' | 'isDefault' | 'lastModifiedDateTime' | 'locale' | 'messageTemplate' | 'subject'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphLocalizedNotificationMessageCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceManagementNotificationMessageTemplatesNotificationMessageTemplateIdLocalizedNotificationMessages:
    t.procedure
      .input(
        type({
          'notificationMessageTemplate-id': 'string',
          body: MicrosoftGraphLocalizedNotificationMessageSchema,
        }),
      )
      .output(MicrosoftGraphLocalizedNotificationMessageSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementNotificationMessageTemplatesNotificationMessageTemplateIdLocalizedNotificationMessagesCount:
    t.procedure
      .input(
        type({
          'notificationMessageTemplate-id': 'string',
          '$search?': 'string',
          '$filter?': 'string',
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementNotificationMessageTemplatesNotificationMessageTemplateIdLocalizedNotificationMessagesLocalizedNotificationMessageId:
    t.procedure
      .input(
        type({
          'notificationMessageTemplate-id': 'string',
          'localizedNotificationMessage-id': 'string',
          '$select?': type(
            "'id' | 'isDefault' | 'lastModifiedDateTime' | 'locale' | 'messageTemplate' | 'subject'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphLocalizedNotificationMessageSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementNotificationMessageTemplatesNotificationMessageTemplateIdLocalizedNotificationMessagesLocalizedNotificationMessageId:
    t.procedure
      .input(
        type({
          'notificationMessageTemplate-id': 'string',
          'localizedNotificationMessage-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementNotificationMessageTemplatesNotificationMessageTemplateIdLocalizedNotificationMessagesLocalizedNotificationMessageId:
    t.procedure
      .input(
        type({
          'notificationMessageTemplate-id': 'string',
          'localizedNotificationMessage-id': 'string',
          body: MicrosoftGraphLocalizedNotificationMessageSchema,
        }),
      )
      .output(MicrosoftGraphLocalizedNotificationMessageSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceManagementNotificationMessageTemplatesNotificationMessageTemplateIdMicrosoftGraphSendTestMessage:
    t.procedure.input(type({ 'notificationMessageTemplate-id': 'string' })).mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementRemoteAssistancePartners: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'displayName' | 'displayName desc' | 'lastConnectionDateTime' | 'lastConnectionDateTime desc' | 'onboardingStatus' | 'onboardingStatus desc' | 'onboardingUrl' | 'onboardingUrl desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'displayName' | 'lastConnectionDateTime' | 'onboardingStatus' | 'onboardingUrl'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphRemoteAssistancePartnerCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementRemoteAssistancePartners: t.procedure
    .input(MicrosoftGraphRemoteAssistancePartnerSchema)
    .output(MicrosoftGraphRemoteAssistancePartnerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementRemoteAssistancePartnersCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementRemoteAssistancePartnersRemoteAssistancePartnerId: t.procedure
    .input(
      type({
        'remoteAssistancePartner-id': 'string',
        '$select?': type(
          "'id' | 'displayName' | 'lastConnectionDateTime' | 'onboardingStatus' | 'onboardingUrl'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphRemoteAssistancePartnerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementRemoteAssistancePartnersRemoteAssistancePartnerId: t.procedure
    .input(type({ 'remoteAssistancePartner-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementRemoteAssistancePartnersRemoteAssistancePartnerId: t.procedure
    .input(
      type({
        'remoteAssistancePartner-id': 'string',
        body: MicrosoftGraphRemoteAssistancePartnerSchema,
      }),
    )
    .output(MicrosoftGraphRemoteAssistancePartnerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementRemoteAssistancePartnersRemoteAssistancePartnerIdMicrosoftGraphBeginOnboarding:
    t.procedure.input(type({ 'remoteAssistancePartner-id': 'string' })).mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementRemoteAssistancePartnersRemoteAssistancePartnerIdMicrosoftGraphDisconnect:
    t.procedure.input(type({ 'remoteAssistancePartner-id': 'string' })).mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementReports: t.procedure
    .input(
      type({
        '$select?': type("'id' | 'exportJobs'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'exportJobs'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphDeviceManagementReportsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementReports: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDeviceManagementReports: t.procedure
    .input(MicrosoftGraphDeviceManagementReportsSchema)
    .output(MicrosoftGraphDeviceManagementReportsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementReportsExportJobs: t.procedure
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
            'expirationDateTime',
            'expirationDateTime desc',
            'filter',
            'filter desc',
            'format',
            'format desc',
            'localizationType',
            'localizationType desc',
            'reportName',
            'reportName desc',
            'requestDateTime',
            'requestDateTime desc',
            'select',
            'select desc',
            'snapshotId',
            'snapshotId desc',
            'status',
            'status desc',
            'url',
            'url desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'expirationDateTime' | 'filter' | 'format' | 'localizationType' | 'reportName' | 'requestDateTime' | 'select' | 'snapshotId' | 'status' | 'url'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphDeviceManagementExportJobCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementReportsExportJobs: t.procedure
    .input(MicrosoftGraphDeviceManagementExportJobSchema)
    .output(MicrosoftGraphDeviceManagementExportJobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementReportsExportJobsCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementReportsExportJobsDeviceManagementExportJobId: t.procedure
    .input(
      type({
        'deviceManagementExportJob-id': 'string',
        '$select?': type(
          "'id' | 'expirationDateTime' | 'filter' | 'format' | 'localizationType' | 'reportName' | 'requestDateTime' | 'select' | 'snapshotId' | 'status' | 'url'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphDeviceManagementExportJobSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementReportsExportJobsDeviceManagementExportJobId: t.procedure
    .input(type({ 'deviceManagementExportJob-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementReportsExportJobsDeviceManagementExportJobId: t.procedure
    .input(
      type({
        'deviceManagementExportJob-id': 'string',
        body: MicrosoftGraphDeviceManagementExportJobSchema,
      }),
    )
    .output(MicrosoftGraphDeviceManagementExportJobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementReportsMicrosoftGraphGetCachedReport: t.procedure
    .input(
      type({
        'groupBy?': type('string | null').array(),
        'id?': 'string | null',
        'orderBy?': type('string | null').array(),
        'search?': 'string | null',
        'select?': type('string | null').array(),
        'skip?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        'top?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -2147483648 & number.integer <= 2147483647 | null',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementReportsMicrosoftGraphGetCompliancePolicyNonComplianceReport: t.procedure
    .input(
      type({
        'filter?': 'string | null',
        'groupBy?': type('string | null').array(),
        'name?': 'string | null',
        'orderBy?': type('string | null').array(),
        'search?': 'string | null',
        'select?': type('string | null').array(),
        'sessionId?': 'string | null',
        'skip?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        'top?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -2147483648 & number.integer <= 2147483647 | null',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementReportsMicrosoftGraphGetCompliancePolicyNonComplianceSummaryReport:
    t.procedure
      .input(
        type({
          'filter?': 'string | null',
          'groupBy?': type('string | null').array(),
          'name?': 'string | null',
          'orderBy?': type('string | null').array(),
          'search?': 'string | null',
          'select?': type('string | null').array(),
          'sessionId?': 'string | null',
          'skip?':
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -2147483648 & number.integer <= 2147483647 | null',
          'top?':
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceManagementReportsMicrosoftGraphGetComplianceSettingNonComplianceReport: t.procedure
    .input(
      type({
        'filter?': 'string | null',
        'groupBy?': type('string | null').array(),
        'name?': 'string | null',
        'orderBy?': type('string | null').array(),
        'search?': 'string | null',
        'select?': type('string | null').array(),
        'sessionId?': 'string | null',
        'skip?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        'top?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -2147483648 & number.integer <= 2147483647 | null',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementReportsMicrosoftGraphGetConfigurationPolicyNonComplianceReport: t.procedure
    .input(
      type({
        'filter?': 'string | null',
        'groupBy?': type('string | null').array(),
        'name?': 'string | null',
        'orderBy?': type('string | null').array(),
        'search?': 'string | null',
        'select?': type('string | null').array(),
        'sessionId?': 'string | null',
        'skip?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        'top?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -2147483648 & number.integer <= 2147483647 | null',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementReportsMicrosoftGraphGetConfigurationPolicyNonComplianceSummaryReport:
    t.procedure
      .input(
        type({
          'filter?': 'string | null',
          'groupBy?': type('string | null').array(),
          'name?': 'string | null',
          'orderBy?': type('string | null').array(),
          'search?': 'string | null',
          'select?': type('string | null').array(),
          'sessionId?': 'string | null',
          'skip?':
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -2147483648 & number.integer <= 2147483647 | null',
          'top?':
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceManagementReportsMicrosoftGraphGetConfigurationSettingNonComplianceReport: t.procedure
    .input(
      type({
        'filter?': 'string | null',
        'groupBy?': type('string | null').array(),
        'name?': 'string | null',
        'orderBy?': type('string | null').array(),
        'search?': 'string | null',
        'select?': type('string | null').array(),
        'sessionId?': 'string | null',
        'skip?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        'top?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -2147483648 & number.integer <= 2147483647 | null',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementReportsMicrosoftGraphGetDeviceManagementIntentPerSettingContributingProfiles:
    t.procedure
      .input(
        type({
          'filter?': 'string | null',
          'groupBy?': type('string | null').array(),
          'name?': 'string | null',
          'orderBy?': type('string | null').array(),
          'search?': 'string | null',
          'select?': type('string | null').array(),
          'sessionId?': 'string | null',
          'skip?':
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -2147483648 & number.integer <= 2147483647 | null',
          'top?':
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceManagementReportsMicrosoftGraphGetDeviceManagementIntentSettingsReport: t.procedure
    .input(
      type({
        'filter?': 'string | null',
        'groupBy?': type('string | null').array(),
        'name?': 'string | null',
        'orderBy?': type('string | null').array(),
        'search?': 'string | null',
        'select?': type('string | null').array(),
        'sessionId?': 'string | null',
        'skip?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        'top?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -2147483648 & number.integer <= 2147483647 | null',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementReportsMicrosoftGraphGetDeviceNonComplianceReport: t.procedure
    .input(
      type({
        'filter?': 'string | null',
        'groupBy?': type('string | null').array(),
        'name?': 'string | null',
        'orderBy?': type('string | null').array(),
        'search?': 'string | null',
        'select?': type('string | null').array(),
        'sessionId?': 'string | null',
        'skip?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        'top?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -2147483648 & number.integer <= 2147483647 | null',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementReportsMicrosoftGraphGetDevicesWithoutCompliancePolicyReport: t.procedure
    .input(
      type({
        'filter?': 'string | null',
        'groupBy?': type('string | null').array(),
        'name?': 'string | null',
        'orderBy?': type('string | null').array(),
        'search?': 'string | null',
        'select?': type('string | null').array(),
        'sessionId?': 'string | null',
        'skip?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        'top?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -2147483648 & number.integer <= 2147483647 | null',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementReportsMicrosoftGraphGetHistoricalReport: t.procedure
    .input(
      type({
        'filter?': 'string | null',
        'groupBy?': type('string | null').array(),
        'name?': 'string | null',
        'orderBy?': type('string | null').array(),
        'search?': 'string | null',
        'select?': type('string | null').array(),
        'skip?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        'top?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -2147483648 & number.integer <= 2147483647 | null',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementReportsMicrosoftGraphGetNoncompliantDevicesAndSettingsReport: t.procedure
    .input(
      type({
        'filter?': 'string | null',
        'groupBy?': type('string | null').array(),
        'name?': 'string | null',
        'orderBy?': type('string | null').array(),
        'search?': 'string | null',
        'select?': type('string | null').array(),
        'sessionId?': 'string | null',
        'skip?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        'top?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -2147483648 & number.integer <= 2147483647 | null',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementReportsMicrosoftGraphGetPolicyNonComplianceMetadata: t.procedure
    .input(
      type({
        'filter?': 'string | null',
        'groupBy?': type('string | null').array(),
        'name?': 'string | null',
        'orderBy?': type('string | null').array(),
        'search?': 'string | null',
        'select?': type('string | null').array(),
        'sessionId?': 'string | null',
        'skip?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        'top?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -2147483648 & number.integer <= 2147483647 | null',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementReportsMicrosoftGraphGetPolicyNonComplianceReport: t.procedure
    .input(
      type({
        'filter?': 'string | null',
        'groupBy?': type('string | null').array(),
        'name?': 'string | null',
        'orderBy?': type('string | null').array(),
        'search?': 'string | null',
        'select?': type('string | null').array(),
        'sessionId?': 'string | null',
        'skip?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        'top?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -2147483648 & number.integer <= 2147483647 | null',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementReportsMicrosoftGraphGetPolicyNonComplianceSummaryReport: t.procedure
    .input(
      type({
        'filter?': 'string | null',
        'groupBy?': type('string | null').array(),
        'name?': 'string | null',
        'orderBy?': type('string | null').array(),
        'search?': 'string | null',
        'select?': type('string | null').array(),
        'sessionId?': 'string | null',
        'skip?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        'top?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -2147483648 & number.integer <= 2147483647 | null',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementReportsMicrosoftGraphGetReportFilters: t.procedure
    .input(
      type({
        'filter?': 'string | null',
        'groupBy?': type('string | null').array(),
        'name?': 'string | null',
        'orderBy?': type('string | null').array(),
        'search?': 'string | null',
        'select?': type('string | null').array(),
        'sessionId?': 'string | null',
        'skip?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        'top?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -2147483648 & number.integer <= 2147483647 | null',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementReportsMicrosoftGraphGetSettingNonComplianceReport: t.procedure
    .input(
      type({
        'filter?': 'string | null',
        'groupBy?': type('string | null').array(),
        'name?': 'string | null',
        'orderBy?': type('string | null').array(),
        'search?': 'string | null',
        'select?': type('string | null').array(),
        'sessionId?': 'string | null',
        'skip?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        'top?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -2147483648 & number.integer <= 2147483647 | null',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementResourceOperations: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'actionName' | 'actionName desc' | 'description' | 'description desc' | 'resourceName' | 'resourceName desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'actionName' | 'description' | 'resourceName'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphResourceOperationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementResourceOperations: t.procedure
    .input(MicrosoftGraphResourceOperationSchema)
    .output(MicrosoftGraphResourceOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementResourceOperationsCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementResourceOperationsResourceOperationId: t.procedure
    .input(
      type({
        'resourceOperation-id': 'string',
        '$select?': type("'id' | 'actionName' | 'description' | 'resourceName'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphResourceOperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementResourceOperationsResourceOperationId: t.procedure
    .input(type({ 'resourceOperation-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementResourceOperationsResourceOperationId: t.procedure
    .input(type({ 'resourceOperation-id': 'string', body: MicrosoftGraphResourceOperationSchema }))
    .output(MicrosoftGraphResourceOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementRoleAssignments: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'description' | 'description desc' | 'displayName' | 'displayName desc' | 'resourceScopes' | 'resourceScopes desc' | 'members' | 'members desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'description' | 'displayName' | 'resourceScopes' | 'members' | 'roleDefinition'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'roleDefinition'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphDeviceAndAppManagementRoleAssignmentCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementRoleAssignments: t.procedure
    .input(MicrosoftGraphDeviceAndAppManagementRoleAssignmentSchema)
    .output(MicrosoftGraphDeviceAndAppManagementRoleAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementRoleAssignmentsCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementRoleAssignmentsDeviceAndAppManagementRoleAssignmentId: t.procedure
    .input(
      type({
        'deviceAndAppManagementRoleAssignment-id': 'string',
        '$select?': type(
          "'id' | 'description' | 'displayName' | 'resourceScopes' | 'members' | 'roleDefinition'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'roleDefinition'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphDeviceAndAppManagementRoleAssignmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementRoleAssignmentsDeviceAndAppManagementRoleAssignmentId: t.procedure
    .input(type({ 'deviceAndAppManagementRoleAssignment-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementRoleAssignmentsDeviceAndAppManagementRoleAssignmentId: t.procedure
    .input(
      type({
        'deviceAndAppManagementRoleAssignment-id': 'string',
        body: MicrosoftGraphDeviceAndAppManagementRoleAssignmentSchema,
      }),
    )
    .output(MicrosoftGraphDeviceAndAppManagementRoleAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementRoleDefinitions: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'description' | 'description desc' | 'displayName' | 'displayName desc' | 'isBuiltIn' | 'isBuiltIn desc' | 'rolePermissions' | 'rolePermissions desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'description' | 'displayName' | 'isBuiltIn' | 'rolePermissions' | 'roleAssignments'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'roleAssignments'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphRoleDefinitionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementRoleDefinitions: t.procedure
    .input(MicrosoftGraphRoleDefinitionSchema)
    .output(MicrosoftGraphRoleDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementRoleDefinitionsCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementRoleDefinitionsRoleDefinitionId: t.procedure
    .input(
      type({
        'roleDefinition-id': 'string',
        '$select?': type(
          "'id' | 'description' | 'displayName' | 'isBuiltIn' | 'rolePermissions' | 'roleAssignments'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'roleAssignments'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphRoleDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementRoleDefinitionsRoleDefinitionId: t.procedure
    .input(type({ 'roleDefinition-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementRoleDefinitionsRoleDefinitionId: t.procedure
    .input(type({ 'roleDefinition-id': 'string', body: MicrosoftGraphRoleDefinitionSchema }))
    .output(MicrosoftGraphRoleDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementRoleDefinitionsRoleDefinitionIdRoleAssignments: t.procedure
    .input(
      type({
        'roleDefinition-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'description' | 'description desc' | 'displayName' | 'displayName desc' | 'resourceScopes' | 'resourceScopes desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'description' | 'displayName' | 'resourceScopes' | 'roleDefinition'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'roleDefinition'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphRoleAssignmentCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementRoleDefinitionsRoleDefinitionIdRoleAssignments: t.procedure
    .input(type({ 'roleDefinition-id': 'string', body: MicrosoftGraphRoleAssignmentSchema }))
    .output(MicrosoftGraphRoleAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementRoleDefinitionsRoleDefinitionIdRoleAssignmentsCount: t.procedure
    .input(type({ 'roleDefinition-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementRoleDefinitionsRoleDefinitionIdRoleAssignmentsRoleAssignmentId: t.procedure
    .input(
      type({
        'roleDefinition-id': 'string',
        'roleAssignment-id': 'string',
        '$select?': type(
          "'id' | 'description' | 'displayName' | 'resourceScopes' | 'roleDefinition'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'roleDefinition'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphRoleAssignmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementRoleDefinitionsRoleDefinitionIdRoleAssignmentsRoleAssignmentId: t.procedure
    .input(type({ 'roleDefinition-id': 'string', 'roleAssignment-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementRoleDefinitionsRoleDefinitionIdRoleAssignmentsRoleAssignmentId: t.procedure
    .input(
      type({
        'roleDefinition-id': 'string',
        'roleAssignment-id': 'string',
        body: MicrosoftGraphRoleAssignmentSchema,
      }),
    )
    .output(MicrosoftGraphRoleAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementRoleDefinitionsRoleDefinitionIdRoleAssignmentsRoleAssignmentIdRoleDefinition:
    t.procedure
      .input(
        type({
          'roleDefinition-id': 'string',
          'roleAssignment-id': 'string',
          '$select?': type(
            "'id' | 'description' | 'displayName' | 'isBuiltIn' | 'rolePermissions' | 'roleAssignments'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'roleAssignments'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphRoleDefinitionSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementSoftwareUpdateStatusSummary: t.procedure
    .input(
      type({
        '$select?': type(
          "'id' | 'compliantDeviceCount' | 'compliantUserCount' | 'conflictDeviceCount' | 'conflictUserCount' | 'displayName' | 'errorDeviceCount' | 'errorUserCount' | 'nonCompliantDeviceCount' | 'nonCompliantUserCount' | 'notApplicableDeviceCount' | 'notApplicableUserCount' | 'remediatedDeviceCount' | 'remediatedUserCount' | 'unknownDeviceCount' | 'unknownUserCount'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphSoftwareUpdateStatusSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementTelecomExpenseManagementPartners: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'appAuthorized' | 'appAuthorized desc' | 'displayName' | 'displayName desc' | 'enabled' | 'enabled desc' | 'lastConnectionDateTime' | 'lastConnectionDateTime desc' | 'url' | 'url desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'appAuthorized' | 'displayName' | 'enabled' | 'lastConnectionDateTime' | 'url'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphTelecomExpenseManagementPartnerCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementTelecomExpenseManagementPartners: t.procedure
    .input(MicrosoftGraphTelecomExpenseManagementPartnerSchema)
    .output(MicrosoftGraphTelecomExpenseManagementPartnerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementTelecomExpenseManagementPartnersCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementTelecomExpenseManagementPartnersTelecomExpenseManagementPartnerId: t.procedure
    .input(
      type({
        'telecomExpenseManagementPartner-id': 'string',
        '$select?': type(
          "'id' | 'appAuthorized' | 'displayName' | 'enabled' | 'lastConnectionDateTime' | 'url'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphTelecomExpenseManagementPartnerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementTelecomExpenseManagementPartnersTelecomExpenseManagementPartnerId:
    t.procedure.input(type({ 'telecomExpenseManagementPartner-id': 'string' })).mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementTelecomExpenseManagementPartnersTelecomExpenseManagementPartnerId:
    t.procedure
      .input(
        type({
          'telecomExpenseManagementPartner-id': 'string',
          body: MicrosoftGraphTelecomExpenseManagementPartnerSchema,
        }),
      )
      .output(MicrosoftGraphTelecomExpenseManagementPartnerSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementTermsAndConditions: t.procedure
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
            'acceptanceStatement',
            'acceptanceStatement desc',
            'bodyText',
            'bodyText desc',
            'createdDateTime',
            'createdDateTime desc',
            'description',
            'description desc',
            'displayName',
            'displayName desc',
            'lastModifiedDateTime',
            'lastModifiedDateTime desc',
            'title',
            'title desc',
            'version',
            'version desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'acceptanceStatement' | 'bodyText' | 'createdDateTime' | 'description' | 'displayName' | 'lastModifiedDateTime' | 'title' | 'version' | 'acceptanceStatuses' | 'assignments'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'acceptanceStatuses' | 'assignments'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphTermsAndConditionsCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementTermsAndConditions: t.procedure
    .input(MicrosoftGraphTermsAndConditionsSchema)
    .output(MicrosoftGraphTermsAndConditionsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementTermsAndConditionsCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementTermsAndConditionsTermsAndConditionsId: t.procedure
    .input(
      type({
        'termsAndConditions-id': 'string',
        '$select?': type(
          "'id' | 'acceptanceStatement' | 'bodyText' | 'createdDateTime' | 'description' | 'displayName' | 'lastModifiedDateTime' | 'title' | 'version' | 'acceptanceStatuses' | 'assignments'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'acceptanceStatuses' | 'assignments'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphTermsAndConditionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementTermsAndConditionsTermsAndConditionsId: t.procedure
    .input(type({ 'termsAndConditions-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementTermsAndConditionsTermsAndConditionsId: t.procedure
    .input(
      type({ 'termsAndConditions-id': 'string', body: MicrosoftGraphTermsAndConditionsSchema }),
    )
    .output(MicrosoftGraphTermsAndConditionsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementTermsAndConditionsTermsAndConditionsIdAcceptanceStatuses: t.procedure
    .input(
      type({
        'termsAndConditions-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'acceptedDateTime' | 'acceptedDateTime desc' | 'acceptedVersion' | 'acceptedVersion desc' | 'userDisplayName' | 'userDisplayName desc' | 'userPrincipalName' | 'userPrincipalName desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'acceptedDateTime' | 'acceptedVersion' | 'userDisplayName' | 'userPrincipalName' | 'termsAndConditions'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'termsAndConditions'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphTermsAndConditionsAcceptanceStatusCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementTermsAndConditionsTermsAndConditionsIdAcceptanceStatuses: t.procedure
    .input(
      type({
        'termsAndConditions-id': 'string',
        body: MicrosoftGraphTermsAndConditionsAcceptanceStatusSchema,
      }),
    )
    .output(MicrosoftGraphTermsAndConditionsAcceptanceStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementTermsAndConditionsTermsAndConditionsIdAcceptanceStatusesCount: t.procedure
    .input(type({ 'termsAndConditions-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementTermsAndConditionsTermsAndConditionsIdAcceptanceStatusesTermsAndConditionsAcceptanceStatusId:
    t.procedure
      .input(
        type({
          'termsAndConditions-id': 'string',
          'termsAndConditionsAcceptanceStatus-id': 'string',
          '$select?': type(
            "'id' | 'acceptedDateTime' | 'acceptedVersion' | 'userDisplayName' | 'userPrincipalName' | 'termsAndConditions'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'termsAndConditions'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphTermsAndConditionsAcceptanceStatusSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementTermsAndConditionsTermsAndConditionsIdAcceptanceStatusesTermsAndConditionsAcceptanceStatusId:
    t.procedure
      .input(
        type({
          'termsAndConditions-id': 'string',
          'termsAndConditionsAcceptanceStatus-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementTermsAndConditionsTermsAndConditionsIdAcceptanceStatusesTermsAndConditionsAcceptanceStatusId:
    t.procedure
      .input(
        type({
          'termsAndConditions-id': 'string',
          'termsAndConditionsAcceptanceStatus-id': 'string',
          body: MicrosoftGraphTermsAndConditionsAcceptanceStatusSchema,
        }),
      )
      .output(MicrosoftGraphTermsAndConditionsAcceptanceStatusSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementTermsAndConditionsTermsAndConditionsIdAcceptanceStatusesTermsAndConditionsAcceptanceStatusIdTermsAndConditions:
    t.procedure
      .input(
        type({
          'termsAndConditions-id': 'string',
          'termsAndConditionsAcceptanceStatus-id': 'string',
          '$select?': type(
            "'id' | 'acceptanceStatement' | 'bodyText' | 'createdDateTime' | 'description' | 'displayName' | 'lastModifiedDateTime' | 'title' | 'version' | 'acceptanceStatuses' | 'assignments'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'acceptanceStatuses' | 'assignments'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphTermsAndConditionsSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementTermsAndConditionsTermsAndConditionsIdAssignments: t.procedure
    .input(
      type({
        'termsAndConditions-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type("'id' | 'id desc' | 'target' | 'target desc'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'target'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphTermsAndConditionsAssignmentCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementTermsAndConditionsTermsAndConditionsIdAssignments: t.procedure
    .input(
      type({
        'termsAndConditions-id': 'string',
        body: MicrosoftGraphTermsAndConditionsAssignmentSchema,
      }),
    )
    .output(MicrosoftGraphTermsAndConditionsAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementTermsAndConditionsTermsAndConditionsIdAssignmentsCount: t.procedure
    .input(type({ 'termsAndConditions-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementTermsAndConditionsTermsAndConditionsIdAssignmentsTermsAndConditionsAssignmentId:
    t.procedure
      .input(
        type({
          'termsAndConditions-id': 'string',
          'termsAndConditionsAssignment-id': 'string',
          '$select?': type("'id' | 'target'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphTermsAndConditionsAssignmentSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementTermsAndConditionsTermsAndConditionsIdAssignmentsTermsAndConditionsAssignmentId:
    t.procedure
      .input(
        type({ 'termsAndConditions-id': 'string', 'termsAndConditionsAssignment-id': 'string' }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementTermsAndConditionsTermsAndConditionsIdAssignmentsTermsAndConditionsAssignmentId:
    t.procedure
      .input(
        type({
          'termsAndConditions-id': 'string',
          'termsAndConditionsAssignment-id': 'string',
          body: MicrosoftGraphTermsAndConditionsAssignmentSchema,
        }),
      )
      .output(MicrosoftGraphTermsAndConditionsAssignmentSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementTroubleshootingEvents: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'correlationId' | 'correlationId desc' | 'eventDateTime' | 'eventDateTime desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'correlationId' | 'eventDateTime'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphDeviceManagementTroubleshootingEventCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementTroubleshootingEvents: t.procedure
    .input(MicrosoftGraphDeviceManagementTroubleshootingEventSchema)
    .output(MicrosoftGraphDeviceManagementTroubleshootingEventSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementTroubleshootingEventsCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementTroubleshootingEventsDeviceManagementTroubleshootingEventId: t.procedure
    .input(
      type({
        'deviceManagementTroubleshootingEvent-id': 'string',
        '$select?': type("'id' | 'correlationId' | 'eventDateTime'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphDeviceManagementTroubleshootingEventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementTroubleshootingEventsDeviceManagementTroubleshootingEventId: t.procedure
    .input(type({ 'deviceManagementTroubleshootingEvent-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementTroubleshootingEventsDeviceManagementTroubleshootingEventId: t.procedure
    .input(
      type({
        'deviceManagementTroubleshootingEvent-id': 'string',
        body: MicrosoftGraphDeviceManagementTroubleshootingEventSchema,
      }),
    )
    .output(MicrosoftGraphDeviceManagementTroubleshootingEventSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementWindowsAutopilotDeviceIdentities: t.procedure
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
            'addressableUserName',
            'addressableUserName desc',
            'azureActiveDirectoryDeviceId',
            'azureActiveDirectoryDeviceId desc',
            'displayName',
            'displayName desc',
            'enrollmentState',
            'enrollmentState desc',
            'groupTag',
            'groupTag desc',
            'lastContactedDateTime',
            'lastContactedDateTime desc',
            'managedDeviceId',
            'managedDeviceId desc',
            'manufacturer',
            'manufacturer desc',
            'model',
            'model desc',
            'productKey',
            'productKey desc',
            'purchaseOrderIdentifier',
            'purchaseOrderIdentifier desc',
            'resourceName',
            'resourceName desc',
            'serialNumber',
            'serialNumber desc',
            'skuNumber',
            'skuNumber desc',
            'systemFamily',
            'systemFamily desc',
            'userPrincipalName',
            'userPrincipalName desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          type.enumerated(
            'id',
            'addressableUserName',
            'azureActiveDirectoryDeviceId',
            'displayName',
            'enrollmentState',
            'groupTag',
            'lastContactedDateTime',
            'managedDeviceId',
            'manufacturer',
            'model',
            'productKey',
            'purchaseOrderIdentifier',
            'resourceName',
            'serialNumber',
            'skuNumber',
            'systemFamily',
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
    .output(MicrosoftGraphWindowsAutopilotDeviceIdentityCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementWindowsAutopilotDeviceIdentities: t.procedure
    .input(MicrosoftGraphWindowsAutopilotDeviceIdentitySchema)
    .output(MicrosoftGraphWindowsAutopilotDeviceIdentitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementWindowsAutopilotDeviceIdentitiesCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementWindowsAutopilotDeviceIdentitiesWindowsAutopilotDeviceIdentityId: t.procedure
    .input(
      type({
        'windowsAutopilotDeviceIdentity-id': 'string',
        '$select?': type(
          type.enumerated(
            'id',
            'addressableUserName',
            'azureActiveDirectoryDeviceId',
            'displayName',
            'enrollmentState',
            'groupTag',
            'lastContactedDateTime',
            'managedDeviceId',
            'manufacturer',
            'model',
            'productKey',
            'purchaseOrderIdentifier',
            'resourceName',
            'serialNumber',
            'skuNumber',
            'systemFamily',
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
    .output(MicrosoftGraphWindowsAutopilotDeviceIdentitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementWindowsAutopilotDeviceIdentitiesWindowsAutopilotDeviceIdentityId:
    t.procedure.input(type({ 'windowsAutopilotDeviceIdentity-id': 'string' })).mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementWindowsAutopilotDeviceIdentitiesWindowsAutopilotDeviceIdentityId: t.procedure
    .input(
      type({
        'windowsAutopilotDeviceIdentity-id': 'string',
        body: MicrosoftGraphWindowsAutopilotDeviceIdentitySchema,
      }),
    )
    .output(MicrosoftGraphWindowsAutopilotDeviceIdentitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementWindowsAutopilotDeviceIdentitiesWindowsAutopilotDeviceIdentityIdMicrosoftGraphAssignUserToDevice:
    t.procedure
      .input(
        type({
          'windowsAutopilotDeviceIdentity-id': 'string',
          'addressableUserName?': 'string | null',
          'userPrincipalName?': 'string | null',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceManagementWindowsAutopilotDeviceIdentitiesWindowsAutopilotDeviceIdentityIdMicrosoftGraphUnassignUserFromDevice:
    t.procedure.input(type({ 'windowsAutopilotDeviceIdentity-id': 'string' })).mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementWindowsAutopilotDeviceIdentitiesWindowsAutopilotDeviceIdentityIdMicrosoftGraphUpdateDeviceProperties:
    t.procedure
      .input(
        type({
          'windowsAutopilotDeviceIdentity-id': 'string',
          'addressableUserName?': 'string | null',
          'displayName?': 'string | null',
          'groupTag?': 'string | null',
          'userPrincipalName?': 'string | null',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementWindowsInformationProtectionAppLearningSummaries: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'applicationName' | 'applicationName desc' | 'applicationType' | 'applicationType desc' | 'deviceCount' | 'deviceCount desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'applicationName' | 'applicationType' | 'deviceCount'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphWindowsInformationProtectionAppLearningSummaryCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementWindowsInformationProtectionAppLearningSummaries: t.procedure
    .input(MicrosoftGraphWindowsInformationProtectionAppLearningSummarySchema)
    .output(MicrosoftGraphWindowsInformationProtectionAppLearningSummarySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementWindowsInformationProtectionAppLearningSummariesCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementWindowsInformationProtectionAppLearningSummariesWindowsInformationProtectionAppLearningSummaryId:
    t.procedure
      .input(
        type({
          'windowsInformationProtectionAppLearningSummary-id': 'string',
          '$select?': type("'id' | 'applicationName' | 'applicationType' | 'deviceCount'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphWindowsInformationProtectionAppLearningSummarySchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementWindowsInformationProtectionAppLearningSummariesWindowsInformationProtectionAppLearningSummaryId:
    t.procedure
      .input(type({ 'windowsInformationProtectionAppLearningSummary-id': 'string' }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementWindowsInformationProtectionAppLearningSummariesWindowsInformationProtectionAppLearningSummaryId:
    t.procedure
      .input(
        type({
          'windowsInformationProtectionAppLearningSummary-id': 'string',
          body: MicrosoftGraphWindowsInformationProtectionAppLearningSummarySchema,
        }),
      )
      .output(MicrosoftGraphWindowsInformationProtectionAppLearningSummarySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementWindowsInformationProtectionNetworkLearningSummaries: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'deviceCount' | 'deviceCount desc' | 'url' | 'url desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'deviceCount' | 'url'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(
      MicrosoftGraphWindowsInformationProtectionNetworkLearningSummaryCollectionResponseSchema,
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementWindowsInformationProtectionNetworkLearningSummaries: t.procedure
    .input(MicrosoftGraphWindowsInformationProtectionNetworkLearningSummarySchema)
    .output(MicrosoftGraphWindowsInformationProtectionNetworkLearningSummarySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementWindowsInformationProtectionNetworkLearningSummariesCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementWindowsInformationProtectionNetworkLearningSummariesWindowsInformationProtectionNetworkLearningSummaryId:
    t.procedure
      .input(
        type({
          'windowsInformationProtectionNetworkLearningSummary-id': 'string',
          '$select?': type("'id' | 'deviceCount' | 'url'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphWindowsInformationProtectionNetworkLearningSummarySchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementWindowsInformationProtectionNetworkLearningSummariesWindowsInformationProtectionNetworkLearningSummaryId:
    t.procedure
      .input(type({ 'windowsInformationProtectionNetworkLearningSummary-id': 'string' }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementWindowsInformationProtectionNetworkLearningSummariesWindowsInformationProtectionNetworkLearningSummaryId:
    t.procedure
      .input(
        type({
          'windowsInformationProtectionNetworkLearningSummary-id': 'string',
          body: MicrosoftGraphWindowsInformationProtectionNetworkLearningSummarySchema,
        }),
      )
      .output(MicrosoftGraphWindowsInformationProtectionNetworkLearningSummarySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
})

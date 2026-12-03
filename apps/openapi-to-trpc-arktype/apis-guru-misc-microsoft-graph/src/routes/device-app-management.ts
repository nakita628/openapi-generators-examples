import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BaseCollectionPaginationCountResponseSchema,
  MicrosoftGraphAndroidManagedAppProtectionCollectionResponseSchema,
  MicrosoftGraphAndroidManagedAppProtectionSchema,
  MicrosoftGraphDefaultManagedAppProtectionCollectionResponseSchema,
  MicrosoftGraphDefaultManagedAppProtectionSchema,
  MicrosoftGraphDeviceAppManagementSchema,
  MicrosoftGraphDeviceInstallStateCollectionResponseSchema,
  MicrosoftGraphDeviceInstallStateSchema,
  MicrosoftGraphEBookInstallSummarySchema,
  MicrosoftGraphIosManagedAppProtectionCollectionResponseSchema,
  MicrosoftGraphIosManagedAppProtectionSchema,
  MicrosoftGraphManagedAppOperationCollectionResponseSchema,
  MicrosoftGraphManagedAppOperationSchema,
  MicrosoftGraphManagedAppPolicyCollectionResponseSchema,
  MicrosoftGraphManagedAppPolicyDeploymentSummarySchema,
  MicrosoftGraphManagedAppPolicySchema,
  MicrosoftGraphManagedAppRegistrationCollectionResponseSchema,
  MicrosoftGraphManagedAppRegistrationSchema,
  MicrosoftGraphManagedAppStatusCollectionResponseSchema,
  MicrosoftGraphManagedAppStatusSchema,
  MicrosoftGraphManagedDeviceMobileAppConfigurationAssignmentCollectionResponseSchema,
  MicrosoftGraphManagedDeviceMobileAppConfigurationAssignmentSchema,
  MicrosoftGraphManagedDeviceMobileAppConfigurationCollectionResponseSchema,
  MicrosoftGraphManagedDeviceMobileAppConfigurationDeviceStatusCollectionResponseSchema,
  MicrosoftGraphManagedDeviceMobileAppConfigurationDeviceStatusSchema,
  MicrosoftGraphManagedDeviceMobileAppConfigurationDeviceSummarySchema,
  MicrosoftGraphManagedDeviceMobileAppConfigurationSchema,
  MicrosoftGraphManagedDeviceMobileAppConfigurationUserStatusCollectionResponseSchema,
  MicrosoftGraphManagedDeviceMobileAppConfigurationUserStatusSchema,
  MicrosoftGraphManagedDeviceMobileAppConfigurationUserSummarySchema,
  MicrosoftGraphManagedEBookAssignmentCollectionResponseSchema,
  MicrosoftGraphManagedEBookAssignmentSchema,
  MicrosoftGraphManagedEBookCollectionResponseSchema,
  MicrosoftGraphManagedEBookSchema,
  MicrosoftGraphManagedMobileAppCollectionResponseSchema,
  MicrosoftGraphManagedMobileAppSchema,
  MicrosoftGraphManagedMobileLobAppCollectionResponseSchema,
  MicrosoftGraphManagedMobileLobAppSchema,
  MicrosoftGraphMdmWindowsInformationProtectionPolicyCollectionResponseSchema,
  MicrosoftGraphMdmWindowsInformationProtectionPolicySchema,
  MicrosoftGraphMobileAppAssignmentCollectionResponseSchema,
  MicrosoftGraphMobileAppAssignmentSchema,
  MicrosoftGraphMobileAppCategoryCollectionResponseSchema,
  MicrosoftGraphMobileAppCategorySchema,
  MicrosoftGraphMobileAppCollectionResponseSchema,
  MicrosoftGraphMobileAppSchema,
  MicrosoftGraphMobileLobAppCollectionResponseSchema,
  MicrosoftGraphMobileLobAppSchema,
  MicrosoftGraphTargetedManagedAppConfigurationCollectionResponseSchema,
  MicrosoftGraphTargetedManagedAppConfigurationSchema,
  MicrosoftGraphTargetedManagedAppGroupTypeSchema,
  MicrosoftGraphTargetedManagedAppPolicyAssignmentCollectionResponseSchema,
  MicrosoftGraphTargetedManagedAppPolicyAssignmentSchema,
  MicrosoftGraphUserInstallStateSummaryCollectionResponseSchema,
  MicrosoftGraphUserInstallStateSummarySchema,
  MicrosoftGraphVppTokenCollectionResponseSchema,
  MicrosoftGraphVppTokenSchema,
  MicrosoftGraphWindowsInformationProtectionPolicyCollectionResponseSchema,
  MicrosoftGraphWindowsInformationProtectionPolicySchema,
} from '../components'

const t = initTRPC.create()

export const deviceAppManagementRouter = t.router({
  getDeviceAppManagement: t.procedure
    .input(
      type({
        '$select?': type(
          type.enumerated(
            'id',
            'isEnabledForMicrosoftStoreForBusiness',
            'microsoftStoreForBusinessLanguage',
            'microsoftStoreForBusinessLastCompletedApplicationSyncTime',
            'microsoftStoreForBusinessLastSuccessfulSyncDateTime',
            'managedEBooks',
            'mobileAppCategories',
            'mobileAppConfigurations',
            'mobileApps',
            'vppTokens',
            'androidManagedAppProtections',
            'defaultManagedAppProtections',
            'iosManagedAppProtections',
            'managedAppPolicies',
            'managedAppRegistrations',
            'managedAppStatuses',
            'mdmWindowsInformationProtectionPolicies',
            'targetedManagedAppConfigurations',
            'windowsInformationProtectionPolicies',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'managedEBooks' | 'mobileAppCategories' | 'mobileAppConfigurations' | 'mobileApps' | 'vppTokens' | 'androidManagedAppProtections' | 'defaultManagedAppProtections' | 'iosManagedAppProtections' | 'managedAppPolicies' | 'managedAppRegistrations' | 'managedAppStatuses' | 'mdmWindowsInformationProtectionPolicies' | 'targetedManagedAppConfigurations' | 'windowsInformationProtectionPolicies'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphDeviceAppManagementSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceAppManagement: t.procedure
    .input(MicrosoftGraphDeviceAppManagementSchema)
    .output(MicrosoftGraphDeviceAppManagementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementAndroidManagedAppProtections: t.procedure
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
            'lastModifiedDateTime',
            'lastModifiedDateTime desc',
            'version',
            'version desc',
            'allowedDataStorageLocations',
            'allowedDataStorageLocations desc',
            'allowedInboundDataTransferSources',
            'allowedInboundDataTransferSources desc',
            'allowedOutboundClipboardSharingLevel',
            'allowedOutboundClipboardSharingLevel desc',
            'allowedOutboundDataTransferDestinations',
            'allowedOutboundDataTransferDestinations desc',
            'contactSyncBlocked',
            'contactSyncBlocked desc',
            'dataBackupBlocked',
            'dataBackupBlocked desc',
            'deviceComplianceRequired',
            'deviceComplianceRequired desc',
            'disableAppPinIfDevicePinIsSet',
            'disableAppPinIfDevicePinIsSet desc',
            'fingerprintBlocked',
            'fingerprintBlocked desc',
            'managedBrowser',
            'managedBrowser desc',
            'managedBrowserToOpenLinksRequired',
            'managedBrowserToOpenLinksRequired desc',
            'maximumPinRetries',
            'maximumPinRetries desc',
            'minimumPinLength',
            'minimumPinLength desc',
            'minimumRequiredAppVersion',
            'minimumRequiredAppVersion desc',
            'minimumRequiredOsVersion',
            'minimumRequiredOsVersion desc',
            'minimumWarningAppVersion',
            'minimumWarningAppVersion desc',
            'minimumWarningOsVersion',
            'minimumWarningOsVersion desc',
            'organizationalCredentialsRequired',
            'organizationalCredentialsRequired desc',
            'periodBeforePinReset',
            'periodBeforePinReset desc',
            'periodOfflineBeforeAccessCheck',
            'periodOfflineBeforeAccessCheck desc',
            'periodOfflineBeforeWipeIsEnforced',
            'periodOfflineBeforeWipeIsEnforced desc',
            'periodOnlineBeforeAccessCheck',
            'periodOnlineBeforeAccessCheck desc',
            'pinCharacterSet',
            'pinCharacterSet desc',
            'pinRequired',
            'pinRequired desc',
            'printBlocked',
            'printBlocked desc',
            'saveAsBlocked',
            'saveAsBlocked desc',
            'simplePinBlocked',
            'simplePinBlocked desc',
            'isAssigned',
            'isAssigned desc',
            'customBrowserDisplayName',
            'customBrowserDisplayName desc',
            'customBrowserPackageId',
            'customBrowserPackageId desc',
            'deployedAppCount',
            'deployedAppCount desc',
            'disableAppEncryptionIfDeviceEncryptionIsEnabled',
            'disableAppEncryptionIfDeviceEncryptionIsEnabled desc',
            'encryptAppData',
            'encryptAppData desc',
            'minimumRequiredPatchVersion',
            'minimumRequiredPatchVersion desc',
            'minimumWarningPatchVersion',
            'minimumWarningPatchVersion desc',
            'screenCaptureBlocked',
            'screenCaptureBlocked desc',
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
            'lastModifiedDateTime',
            'version',
            'allowedDataStorageLocations',
            'allowedInboundDataTransferSources',
            'allowedOutboundClipboardSharingLevel',
            'allowedOutboundDataTransferDestinations',
            'contactSyncBlocked',
            'dataBackupBlocked',
            'deviceComplianceRequired',
            'disableAppPinIfDevicePinIsSet',
            'fingerprintBlocked',
            'managedBrowser',
            'managedBrowserToOpenLinksRequired',
            'maximumPinRetries',
            'minimumPinLength',
            'minimumRequiredAppVersion',
            'minimumRequiredOsVersion',
            'minimumWarningAppVersion',
            'minimumWarningOsVersion',
            'organizationalCredentialsRequired',
            'periodBeforePinReset',
            'periodOfflineBeforeAccessCheck',
            'periodOfflineBeforeWipeIsEnforced',
            'periodOnlineBeforeAccessCheck',
            'pinCharacterSet',
            'pinRequired',
            'printBlocked',
            'saveAsBlocked',
            'simplePinBlocked',
            'isAssigned',
            'customBrowserDisplayName',
            'customBrowserPackageId',
            'deployedAppCount',
            'disableAppEncryptionIfDeviceEncryptionIsEnabled',
            'encryptAppData',
            'minimumRequiredPatchVersion',
            'minimumWarningPatchVersion',
            'screenCaptureBlocked',
            'assignments',
            'apps',
            'deploymentSummary',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'assignments' | 'apps' | 'deploymentSummary'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphAndroidManagedAppProtectionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementAndroidManagedAppProtections: t.procedure
    .input(MicrosoftGraphAndroidManagedAppProtectionSchema)
    .output(MicrosoftGraphAndroidManagedAppProtectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementAndroidManagedAppProtectionsCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementAndroidManagedAppProtectionsAndroidManagedAppProtectionId: t.procedure
    .input(
      type({
        'androidManagedAppProtection-id': 'string',
        '$select?': type(
          type.enumerated(
            'id',
            'createdDateTime',
            'description',
            'displayName',
            'lastModifiedDateTime',
            'version',
            'allowedDataStorageLocations',
            'allowedInboundDataTransferSources',
            'allowedOutboundClipboardSharingLevel',
            'allowedOutboundDataTransferDestinations',
            'contactSyncBlocked',
            'dataBackupBlocked',
            'deviceComplianceRequired',
            'disableAppPinIfDevicePinIsSet',
            'fingerprintBlocked',
            'managedBrowser',
            'managedBrowserToOpenLinksRequired',
            'maximumPinRetries',
            'minimumPinLength',
            'minimumRequiredAppVersion',
            'minimumRequiredOsVersion',
            'minimumWarningAppVersion',
            'minimumWarningOsVersion',
            'organizationalCredentialsRequired',
            'periodBeforePinReset',
            'periodOfflineBeforeAccessCheck',
            'periodOfflineBeforeWipeIsEnforced',
            'periodOnlineBeforeAccessCheck',
            'pinCharacterSet',
            'pinRequired',
            'printBlocked',
            'saveAsBlocked',
            'simplePinBlocked',
            'isAssigned',
            'customBrowserDisplayName',
            'customBrowserPackageId',
            'deployedAppCount',
            'disableAppEncryptionIfDeviceEncryptionIsEnabled',
            'encryptAppData',
            'minimumRequiredPatchVersion',
            'minimumWarningPatchVersion',
            'screenCaptureBlocked',
            'assignments',
            'apps',
            'deploymentSummary',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'assignments' | 'apps' | 'deploymentSummary'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphAndroidManagedAppProtectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceAppManagementAndroidManagedAppProtectionsAndroidManagedAppProtectionId: t.procedure
    .input(type({ 'androidManagedAppProtection-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceAppManagementAndroidManagedAppProtectionsAndroidManagedAppProtectionId: t.procedure
    .input(
      type({
        'androidManagedAppProtection-id': 'string',
        body: MicrosoftGraphAndroidManagedAppProtectionSchema,
      }),
    )
    .output(MicrosoftGraphAndroidManagedAppProtectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementAndroidManagedAppProtectionsAndroidManagedAppProtectionIdApps: t.procedure
    .input(
      type({
        'androidManagedAppProtection-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'mobileAppIdentifier' | 'mobileAppIdentifier desc' | 'version' | 'version desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'mobileAppIdentifier' | 'version'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphManagedMobileAppCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementAndroidManagedAppProtectionsAndroidManagedAppProtectionIdApps: t.procedure
    .input(
      type({
        'androidManagedAppProtection-id': 'string',
        body: MicrosoftGraphManagedMobileAppSchema,
      }),
    )
    .output(MicrosoftGraphManagedMobileAppSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementAndroidManagedAppProtectionsAndroidManagedAppProtectionIdAppsCount:
    t.procedure
      .input(
        type({
          'androidManagedAppProtection-id': 'string',
          '$search?': 'string',
          '$filter?': 'string',
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementAndroidManagedAppProtectionsAndroidManagedAppProtectionIdAppsManagedMobileAppId:
    t.procedure
      .input(
        type({
          'androidManagedAppProtection-id': 'string',
          'managedMobileApp-id': 'string',
          '$select?': type("'id' | 'mobileAppIdentifier' | 'version'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphManagedMobileAppSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementAndroidManagedAppProtectionsAndroidManagedAppProtectionIdAppsManagedMobileAppId:
    t.procedure
      .input(type({ 'androidManagedAppProtection-id': 'string', 'managedMobileApp-id': 'string' }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceAppManagementAndroidManagedAppProtectionsAndroidManagedAppProtectionIdAppsManagedMobileAppId:
    t.procedure
      .input(
        type({
          'androidManagedAppProtection-id': 'string',
          'managedMobileApp-id': 'string',
          body: MicrosoftGraphManagedMobileAppSchema,
        }),
      )
      .output(MicrosoftGraphManagedMobileAppSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementAndroidManagedAppProtectionsAndroidManagedAppProtectionIdDeploymentSummary:
    t.procedure
      .input(
        type({
          'androidManagedAppProtection-id': 'string',
          '$select?': type(
            "'id' | 'configurationDeployedUserCount' | 'configurationDeploymentSummaryPerApp' | 'displayName' | 'lastRefreshTime' | 'version'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphManagedAppPolicyDeploymentSummarySchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementAndroidManagedAppProtectionsAndroidManagedAppProtectionIdDeploymentSummary:
    t.procedure.input(type({ 'androidManagedAppProtection-id': 'string' })).mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceAppManagementAndroidManagedAppProtectionsAndroidManagedAppProtectionIdDeploymentSummary:
    t.procedure
      .input(
        type({
          'androidManagedAppProtection-id': 'string',
          body: MicrosoftGraphManagedAppPolicyDeploymentSummarySchema,
        }),
      )
      .output(MicrosoftGraphManagedAppPolicyDeploymentSummarySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementDefaultManagedAppProtections: t.procedure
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
            'lastModifiedDateTime',
            'lastModifiedDateTime desc',
            'version',
            'version desc',
            'allowedDataStorageLocations',
            'allowedDataStorageLocations desc',
            'allowedInboundDataTransferSources',
            'allowedInboundDataTransferSources desc',
            'allowedOutboundClipboardSharingLevel',
            'allowedOutboundClipboardSharingLevel desc',
            'allowedOutboundDataTransferDestinations',
            'allowedOutboundDataTransferDestinations desc',
            'contactSyncBlocked',
            'contactSyncBlocked desc',
            'dataBackupBlocked',
            'dataBackupBlocked desc',
            'deviceComplianceRequired',
            'deviceComplianceRequired desc',
            'disableAppPinIfDevicePinIsSet',
            'disableAppPinIfDevicePinIsSet desc',
            'fingerprintBlocked',
            'fingerprintBlocked desc',
            'managedBrowser',
            'managedBrowser desc',
            'managedBrowserToOpenLinksRequired',
            'managedBrowserToOpenLinksRequired desc',
            'maximumPinRetries',
            'maximumPinRetries desc',
            'minimumPinLength',
            'minimumPinLength desc',
            'minimumRequiredAppVersion',
            'minimumRequiredAppVersion desc',
            'minimumRequiredOsVersion',
            'minimumRequiredOsVersion desc',
            'minimumWarningAppVersion',
            'minimumWarningAppVersion desc',
            'minimumWarningOsVersion',
            'minimumWarningOsVersion desc',
            'organizationalCredentialsRequired',
            'organizationalCredentialsRequired desc',
            'periodBeforePinReset',
            'periodBeforePinReset desc',
            'periodOfflineBeforeAccessCheck',
            'periodOfflineBeforeAccessCheck desc',
            'periodOfflineBeforeWipeIsEnforced',
            'periodOfflineBeforeWipeIsEnforced desc',
            'periodOnlineBeforeAccessCheck',
            'periodOnlineBeforeAccessCheck desc',
            'pinCharacterSet',
            'pinCharacterSet desc',
            'pinRequired',
            'pinRequired desc',
            'printBlocked',
            'printBlocked desc',
            'saveAsBlocked',
            'saveAsBlocked desc',
            'simplePinBlocked',
            'simplePinBlocked desc',
            'appDataEncryptionType',
            'appDataEncryptionType desc',
            'customSettings',
            'customSettings desc',
            'deployedAppCount',
            'deployedAppCount desc',
            'disableAppEncryptionIfDeviceEncryptionIsEnabled',
            'disableAppEncryptionIfDeviceEncryptionIsEnabled desc',
            'encryptAppData',
            'encryptAppData desc',
            'faceIdBlocked',
            'faceIdBlocked desc',
            'minimumRequiredPatchVersion',
            'minimumRequiredPatchVersion desc',
            'minimumRequiredSdkVersion',
            'minimumRequiredSdkVersion desc',
            'minimumWarningPatchVersion',
            'minimumWarningPatchVersion desc',
            'screenCaptureBlocked',
            'screenCaptureBlocked desc',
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
            'lastModifiedDateTime',
            'version',
            'allowedDataStorageLocations',
            'allowedInboundDataTransferSources',
            'allowedOutboundClipboardSharingLevel',
            'allowedOutboundDataTransferDestinations',
            'contactSyncBlocked',
            'dataBackupBlocked',
            'deviceComplianceRequired',
            'disableAppPinIfDevicePinIsSet',
            'fingerprintBlocked',
            'managedBrowser',
            'managedBrowserToOpenLinksRequired',
            'maximumPinRetries',
            'minimumPinLength',
            'minimumRequiredAppVersion',
            'minimumRequiredOsVersion',
            'minimumWarningAppVersion',
            'minimumWarningOsVersion',
            'organizationalCredentialsRequired',
            'periodBeforePinReset',
            'periodOfflineBeforeAccessCheck',
            'periodOfflineBeforeWipeIsEnforced',
            'periodOnlineBeforeAccessCheck',
            'pinCharacterSet',
            'pinRequired',
            'printBlocked',
            'saveAsBlocked',
            'simplePinBlocked',
            'appDataEncryptionType',
            'customSettings',
            'deployedAppCount',
            'disableAppEncryptionIfDeviceEncryptionIsEnabled',
            'encryptAppData',
            'faceIdBlocked',
            'minimumRequiredPatchVersion',
            'minimumRequiredSdkVersion',
            'minimumWarningPatchVersion',
            'screenCaptureBlocked',
            'apps',
            'deploymentSummary',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'apps' | 'deploymentSummary'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphDefaultManagedAppProtectionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementDefaultManagedAppProtections: t.procedure
    .input(MicrosoftGraphDefaultManagedAppProtectionSchema)
    .output(MicrosoftGraphDefaultManagedAppProtectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementDefaultManagedAppProtectionsCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementDefaultManagedAppProtectionsDefaultManagedAppProtectionId: t.procedure
    .input(
      type({
        'defaultManagedAppProtection-id': 'string',
        '$select?': type(
          type.enumerated(
            'id',
            'createdDateTime',
            'description',
            'displayName',
            'lastModifiedDateTime',
            'version',
            'allowedDataStorageLocations',
            'allowedInboundDataTransferSources',
            'allowedOutboundClipboardSharingLevel',
            'allowedOutboundDataTransferDestinations',
            'contactSyncBlocked',
            'dataBackupBlocked',
            'deviceComplianceRequired',
            'disableAppPinIfDevicePinIsSet',
            'fingerprintBlocked',
            'managedBrowser',
            'managedBrowserToOpenLinksRequired',
            'maximumPinRetries',
            'minimumPinLength',
            'minimumRequiredAppVersion',
            'minimumRequiredOsVersion',
            'minimumWarningAppVersion',
            'minimumWarningOsVersion',
            'organizationalCredentialsRequired',
            'periodBeforePinReset',
            'periodOfflineBeforeAccessCheck',
            'periodOfflineBeforeWipeIsEnforced',
            'periodOnlineBeforeAccessCheck',
            'pinCharacterSet',
            'pinRequired',
            'printBlocked',
            'saveAsBlocked',
            'simplePinBlocked',
            'appDataEncryptionType',
            'customSettings',
            'deployedAppCount',
            'disableAppEncryptionIfDeviceEncryptionIsEnabled',
            'encryptAppData',
            'faceIdBlocked',
            'minimumRequiredPatchVersion',
            'minimumRequiredSdkVersion',
            'minimumWarningPatchVersion',
            'screenCaptureBlocked',
            'apps',
            'deploymentSummary',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'apps' | 'deploymentSummary'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphDefaultManagedAppProtectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceAppManagementDefaultManagedAppProtectionsDefaultManagedAppProtectionId: t.procedure
    .input(type({ 'defaultManagedAppProtection-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceAppManagementDefaultManagedAppProtectionsDefaultManagedAppProtectionId: t.procedure
    .input(
      type({
        'defaultManagedAppProtection-id': 'string',
        body: MicrosoftGraphDefaultManagedAppProtectionSchema,
      }),
    )
    .output(MicrosoftGraphDefaultManagedAppProtectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementDefaultManagedAppProtectionsDefaultManagedAppProtectionIdApps: t.procedure
    .input(
      type({
        'defaultManagedAppProtection-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'mobileAppIdentifier' | 'mobileAppIdentifier desc' | 'version' | 'version desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'mobileAppIdentifier' | 'version'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphManagedMobileAppCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementDefaultManagedAppProtectionsDefaultManagedAppProtectionIdApps: t.procedure
    .input(
      type({
        'defaultManagedAppProtection-id': 'string',
        body: MicrosoftGraphManagedMobileAppSchema,
      }),
    )
    .output(MicrosoftGraphManagedMobileAppSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementDefaultManagedAppProtectionsDefaultManagedAppProtectionIdAppsCount:
    t.procedure
      .input(
        type({
          'defaultManagedAppProtection-id': 'string',
          '$search?': 'string',
          '$filter?': 'string',
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementDefaultManagedAppProtectionsDefaultManagedAppProtectionIdAppsManagedMobileAppId:
    t.procedure
      .input(
        type({
          'defaultManagedAppProtection-id': 'string',
          'managedMobileApp-id': 'string',
          '$select?': type("'id' | 'mobileAppIdentifier' | 'version'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphManagedMobileAppSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementDefaultManagedAppProtectionsDefaultManagedAppProtectionIdAppsManagedMobileAppId:
    t.procedure
      .input(type({ 'defaultManagedAppProtection-id': 'string', 'managedMobileApp-id': 'string' }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceAppManagementDefaultManagedAppProtectionsDefaultManagedAppProtectionIdAppsManagedMobileAppId:
    t.procedure
      .input(
        type({
          'defaultManagedAppProtection-id': 'string',
          'managedMobileApp-id': 'string',
          body: MicrosoftGraphManagedMobileAppSchema,
        }),
      )
      .output(MicrosoftGraphManagedMobileAppSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementDefaultManagedAppProtectionsDefaultManagedAppProtectionIdDeploymentSummary:
    t.procedure
      .input(
        type({
          'defaultManagedAppProtection-id': 'string',
          '$select?': type(
            "'id' | 'configurationDeployedUserCount' | 'configurationDeploymentSummaryPerApp' | 'displayName' | 'lastRefreshTime' | 'version'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphManagedAppPolicyDeploymentSummarySchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementDefaultManagedAppProtectionsDefaultManagedAppProtectionIdDeploymentSummary:
    t.procedure.input(type({ 'defaultManagedAppProtection-id': 'string' })).mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceAppManagementDefaultManagedAppProtectionsDefaultManagedAppProtectionIdDeploymentSummary:
    t.procedure
      .input(
        type({
          'defaultManagedAppProtection-id': 'string',
          body: MicrosoftGraphManagedAppPolicyDeploymentSummarySchema,
        }),
      )
      .output(MicrosoftGraphManagedAppPolicyDeploymentSummarySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementIosManagedAppProtections: t.procedure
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
            'lastModifiedDateTime',
            'lastModifiedDateTime desc',
            'version',
            'version desc',
            'allowedDataStorageLocations',
            'allowedDataStorageLocations desc',
            'allowedInboundDataTransferSources',
            'allowedInboundDataTransferSources desc',
            'allowedOutboundClipboardSharingLevel',
            'allowedOutboundClipboardSharingLevel desc',
            'allowedOutboundDataTransferDestinations',
            'allowedOutboundDataTransferDestinations desc',
            'contactSyncBlocked',
            'contactSyncBlocked desc',
            'dataBackupBlocked',
            'dataBackupBlocked desc',
            'deviceComplianceRequired',
            'deviceComplianceRequired desc',
            'disableAppPinIfDevicePinIsSet',
            'disableAppPinIfDevicePinIsSet desc',
            'fingerprintBlocked',
            'fingerprintBlocked desc',
            'managedBrowser',
            'managedBrowser desc',
            'managedBrowserToOpenLinksRequired',
            'managedBrowserToOpenLinksRequired desc',
            'maximumPinRetries',
            'maximumPinRetries desc',
            'minimumPinLength',
            'minimumPinLength desc',
            'minimumRequiredAppVersion',
            'minimumRequiredAppVersion desc',
            'minimumRequiredOsVersion',
            'minimumRequiredOsVersion desc',
            'minimumWarningAppVersion',
            'minimumWarningAppVersion desc',
            'minimumWarningOsVersion',
            'minimumWarningOsVersion desc',
            'organizationalCredentialsRequired',
            'organizationalCredentialsRequired desc',
            'periodBeforePinReset',
            'periodBeforePinReset desc',
            'periodOfflineBeforeAccessCheck',
            'periodOfflineBeforeAccessCheck desc',
            'periodOfflineBeforeWipeIsEnforced',
            'periodOfflineBeforeWipeIsEnforced desc',
            'periodOnlineBeforeAccessCheck',
            'periodOnlineBeforeAccessCheck desc',
            'pinCharacterSet',
            'pinCharacterSet desc',
            'pinRequired',
            'pinRequired desc',
            'printBlocked',
            'printBlocked desc',
            'saveAsBlocked',
            'saveAsBlocked desc',
            'simplePinBlocked',
            'simplePinBlocked desc',
            'isAssigned',
            'isAssigned desc',
            'appDataEncryptionType',
            'appDataEncryptionType desc',
            'customBrowserProtocol',
            'customBrowserProtocol desc',
            'deployedAppCount',
            'deployedAppCount desc',
            'faceIdBlocked',
            'faceIdBlocked desc',
            'minimumRequiredSdkVersion',
            'minimumRequiredSdkVersion desc',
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
            'lastModifiedDateTime',
            'version',
            'allowedDataStorageLocations',
            'allowedInboundDataTransferSources',
            'allowedOutboundClipboardSharingLevel',
            'allowedOutboundDataTransferDestinations',
            'contactSyncBlocked',
            'dataBackupBlocked',
            'deviceComplianceRequired',
            'disableAppPinIfDevicePinIsSet',
            'fingerprintBlocked',
            'managedBrowser',
            'managedBrowserToOpenLinksRequired',
            'maximumPinRetries',
            'minimumPinLength',
            'minimumRequiredAppVersion',
            'minimumRequiredOsVersion',
            'minimumWarningAppVersion',
            'minimumWarningOsVersion',
            'organizationalCredentialsRequired',
            'periodBeforePinReset',
            'periodOfflineBeforeAccessCheck',
            'periodOfflineBeforeWipeIsEnforced',
            'periodOnlineBeforeAccessCheck',
            'pinCharacterSet',
            'pinRequired',
            'printBlocked',
            'saveAsBlocked',
            'simplePinBlocked',
            'isAssigned',
            'appDataEncryptionType',
            'customBrowserProtocol',
            'deployedAppCount',
            'faceIdBlocked',
            'minimumRequiredSdkVersion',
            'assignments',
            'apps',
            'deploymentSummary',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'assignments' | 'apps' | 'deploymentSummary'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphIosManagedAppProtectionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementIosManagedAppProtections: t.procedure
    .input(MicrosoftGraphIosManagedAppProtectionSchema)
    .output(MicrosoftGraphIosManagedAppProtectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementIosManagedAppProtectionsCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementIosManagedAppProtectionsIosManagedAppProtectionId: t.procedure
    .input(
      type({
        'iosManagedAppProtection-id': 'string',
        '$select?': type(
          type.enumerated(
            'id',
            'createdDateTime',
            'description',
            'displayName',
            'lastModifiedDateTime',
            'version',
            'allowedDataStorageLocations',
            'allowedInboundDataTransferSources',
            'allowedOutboundClipboardSharingLevel',
            'allowedOutboundDataTransferDestinations',
            'contactSyncBlocked',
            'dataBackupBlocked',
            'deviceComplianceRequired',
            'disableAppPinIfDevicePinIsSet',
            'fingerprintBlocked',
            'managedBrowser',
            'managedBrowserToOpenLinksRequired',
            'maximumPinRetries',
            'minimumPinLength',
            'minimumRequiredAppVersion',
            'minimumRequiredOsVersion',
            'minimumWarningAppVersion',
            'minimumWarningOsVersion',
            'organizationalCredentialsRequired',
            'periodBeforePinReset',
            'periodOfflineBeforeAccessCheck',
            'periodOfflineBeforeWipeIsEnforced',
            'periodOnlineBeforeAccessCheck',
            'pinCharacterSet',
            'pinRequired',
            'printBlocked',
            'saveAsBlocked',
            'simplePinBlocked',
            'isAssigned',
            'appDataEncryptionType',
            'customBrowserProtocol',
            'deployedAppCount',
            'faceIdBlocked',
            'minimumRequiredSdkVersion',
            'assignments',
            'apps',
            'deploymentSummary',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'assignments' | 'apps' | 'deploymentSummary'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphIosManagedAppProtectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceAppManagementIosManagedAppProtectionsIosManagedAppProtectionId: t.procedure
    .input(type({ 'iosManagedAppProtection-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceAppManagementIosManagedAppProtectionsIosManagedAppProtectionId: t.procedure
    .input(
      type({
        'iosManagedAppProtection-id': 'string',
        body: MicrosoftGraphIosManagedAppProtectionSchema,
      }),
    )
    .output(MicrosoftGraphIosManagedAppProtectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementIosManagedAppProtectionsIosManagedAppProtectionIdApps: t.procedure
    .input(
      type({
        'iosManagedAppProtection-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'mobileAppIdentifier' | 'mobileAppIdentifier desc' | 'version' | 'version desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'mobileAppIdentifier' | 'version'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphManagedMobileAppCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementIosManagedAppProtectionsIosManagedAppProtectionIdApps: t.procedure
    .input(
      type({ 'iosManagedAppProtection-id': 'string', body: MicrosoftGraphManagedMobileAppSchema }),
    )
    .output(MicrosoftGraphManagedMobileAppSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementIosManagedAppProtectionsIosManagedAppProtectionIdAppsCount: t.procedure
    .input(
      type({ 'iosManagedAppProtection-id': 'string', '$search?': 'string', '$filter?': 'string' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementIosManagedAppProtectionsIosManagedAppProtectionIdAppsManagedMobileAppId:
    t.procedure
      .input(
        type({
          'iosManagedAppProtection-id': 'string',
          'managedMobileApp-id': 'string',
          '$select?': type("'id' | 'mobileAppIdentifier' | 'version'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphManagedMobileAppSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementIosManagedAppProtectionsIosManagedAppProtectionIdAppsManagedMobileAppId:
    t.procedure
      .input(type({ 'iosManagedAppProtection-id': 'string', 'managedMobileApp-id': 'string' }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceAppManagementIosManagedAppProtectionsIosManagedAppProtectionIdAppsManagedMobileAppId:
    t.procedure
      .input(
        type({
          'iosManagedAppProtection-id': 'string',
          'managedMobileApp-id': 'string',
          body: MicrosoftGraphManagedMobileAppSchema,
        }),
      )
      .output(MicrosoftGraphManagedMobileAppSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementIosManagedAppProtectionsIosManagedAppProtectionIdDeploymentSummary:
    t.procedure
      .input(
        type({
          'iosManagedAppProtection-id': 'string',
          '$select?': type(
            "'id' | 'configurationDeployedUserCount' | 'configurationDeploymentSummaryPerApp' | 'displayName' | 'lastRefreshTime' | 'version'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphManagedAppPolicyDeploymentSummarySchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementIosManagedAppProtectionsIosManagedAppProtectionIdDeploymentSummary:
    t.procedure.input(type({ 'iosManagedAppProtection-id': 'string' })).mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceAppManagementIosManagedAppProtectionsIosManagedAppProtectionIdDeploymentSummary:
    t.procedure
      .input(
        type({
          'iosManagedAppProtection-id': 'string',
          body: MicrosoftGraphManagedAppPolicyDeploymentSummarySchema,
        }),
      )
      .output(MicrosoftGraphManagedAppPolicyDeploymentSummarySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementManagedAppPolicies: t.procedure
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
          "'id' | 'createdDateTime' | 'description' | 'displayName' | 'lastModifiedDateTime' | 'version'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphManagedAppPolicyCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementManagedAppPolicies: t.procedure
    .input(MicrosoftGraphManagedAppPolicySchema)
    .output(MicrosoftGraphManagedAppPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementManagedAppPoliciesCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementManagedAppPoliciesManagedAppPolicyId: t.procedure
    .input(
      type({
        'managedAppPolicy-id': 'string',
        '$select?': type(
          "'id' | 'createdDateTime' | 'description' | 'displayName' | 'lastModifiedDateTime' | 'version'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphManagedAppPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceAppManagementManagedAppPoliciesManagedAppPolicyId: t.procedure
    .input(type({ 'managedAppPolicy-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceAppManagementManagedAppPoliciesManagedAppPolicyId: t.procedure
    .input(type({ 'managedAppPolicy-id': 'string', body: MicrosoftGraphManagedAppPolicySchema }))
    .output(MicrosoftGraphManagedAppPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementManagedAppPoliciesManagedAppPolicyIdMicrosoftGraphTargetApps: t.procedure
    .input(
      type({
        'managedAppPolicy-id': 'string',
        'apps?': type(
          type(MicrosoftGraphManagedMobileAppSchema).or(type(type({})).or('null')),
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementManagedAppRegistrations: t.procedure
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
            'appIdentifier',
            'appIdentifier desc',
            'applicationVersion',
            'applicationVersion desc',
            'createdDateTime',
            'createdDateTime desc',
            'deviceName',
            'deviceName desc',
            'deviceTag',
            'deviceTag desc',
            'deviceType',
            'deviceType desc',
            'flaggedReasons',
            'flaggedReasons desc',
            'lastSyncDateTime',
            'lastSyncDateTime desc',
            'managementSdkVersion',
            'managementSdkVersion desc',
            'platformVersion',
            'platformVersion desc',
            'userId',
            'userId desc',
            'version',
            'version desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'appIdentifier' | 'applicationVersion' | 'createdDateTime' | 'deviceName' | 'deviceTag' | 'deviceType' | 'flaggedReasons' | 'lastSyncDateTime' | 'managementSdkVersion' | 'platformVersion' | 'userId' | 'version' | 'appliedPolicies' | 'intendedPolicies' | 'operations'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'appliedPolicies' | 'intendedPolicies' | 'operations'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphManagedAppRegistrationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementManagedAppRegistrations: t.procedure
    .input(MicrosoftGraphManagedAppRegistrationSchema)
    .output(MicrosoftGraphManagedAppRegistrationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementManagedAppRegistrationsCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementManagedAppRegistrationsMicrosoftGraphGetUserIdsWithFlaggedAppRegistration:
    t.procedure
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
  getDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationId: t.procedure
    .input(
      type({
        'managedAppRegistration-id': 'string',
        '$select?': type(
          "'id' | 'appIdentifier' | 'applicationVersion' | 'createdDateTime' | 'deviceName' | 'deviceTag' | 'deviceType' | 'flaggedReasons' | 'lastSyncDateTime' | 'managementSdkVersion' | 'platformVersion' | 'userId' | 'version' | 'appliedPolicies' | 'intendedPolicies' | 'operations'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'appliedPolicies' | 'intendedPolicies' | 'operations'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphManagedAppRegistrationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationId: t.procedure
    .input(type({ 'managedAppRegistration-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationId: t.procedure
    .input(
      type({
        'managedAppRegistration-id': 'string',
        body: MicrosoftGraphManagedAppRegistrationSchema,
      }),
    )
    .output(MicrosoftGraphManagedAppRegistrationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdAppliedPolicies: t.procedure
    .input(
      type({
        'managedAppRegistration-id': 'string',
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
          "'id' | 'createdDateTime' | 'description' | 'displayName' | 'lastModifiedDateTime' | 'version'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphManagedAppPolicyCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdAppliedPolicies: t.procedure
    .input(
      type({ 'managedAppRegistration-id': 'string', body: MicrosoftGraphManagedAppPolicySchema }),
    )
    .output(MicrosoftGraphManagedAppPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdAppliedPoliciesCount:
    t.procedure
      .input(
        type({ 'managedAppRegistration-id': 'string', '$search?': 'string', '$filter?': 'string' }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdAppliedPoliciesManagedAppPolicyId:
    t.procedure
      .input(
        type({
          'managedAppRegistration-id': 'string',
          'managedAppPolicy-id': 'string',
          '$select?': type(
            "'id' | 'createdDateTime' | 'description' | 'displayName' | 'lastModifiedDateTime' | 'version'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphManagedAppPolicySchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdAppliedPoliciesManagedAppPolicyId:
    t.procedure
      .input(type({ 'managedAppRegistration-id': 'string', 'managedAppPolicy-id': 'string' }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdAppliedPoliciesManagedAppPolicyId:
    t.procedure
      .input(
        type({
          'managedAppRegistration-id': 'string',
          'managedAppPolicy-id': 'string',
          body: MicrosoftGraphManagedAppPolicySchema,
        }),
      )
      .output(MicrosoftGraphManagedAppPolicySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdAppliedPoliciesManagedAppPolicyIdMicrosoftGraphTargetApps:
    t.procedure
      .input(
        type({
          'managedAppRegistration-id': 'string',
          'managedAppPolicy-id': 'string',
          'apps?': type(
            type(MicrosoftGraphManagedMobileAppSchema).or(type(type({})).or('null')),
          ).array(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdIntendedPolicies: t.procedure
    .input(
      type({
        'managedAppRegistration-id': 'string',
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
          "'id' | 'createdDateTime' | 'description' | 'displayName' | 'lastModifiedDateTime' | 'version'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphManagedAppPolicyCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdIntendedPolicies:
    t.procedure
      .input(
        type({ 'managedAppRegistration-id': 'string', body: MicrosoftGraphManagedAppPolicySchema }),
      )
      .output(MicrosoftGraphManagedAppPolicySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdIntendedPoliciesCount:
    t.procedure
      .input(
        type({ 'managedAppRegistration-id': 'string', '$search?': 'string', '$filter?': 'string' }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdIntendedPoliciesManagedAppPolicyId:
    t.procedure
      .input(
        type({
          'managedAppRegistration-id': 'string',
          'managedAppPolicy-id': 'string',
          '$select?': type(
            "'id' | 'createdDateTime' | 'description' | 'displayName' | 'lastModifiedDateTime' | 'version'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphManagedAppPolicySchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdIntendedPoliciesManagedAppPolicyId:
    t.procedure
      .input(type({ 'managedAppRegistration-id': 'string', 'managedAppPolicy-id': 'string' }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdIntendedPoliciesManagedAppPolicyId:
    t.procedure
      .input(
        type({
          'managedAppRegistration-id': 'string',
          'managedAppPolicy-id': 'string',
          body: MicrosoftGraphManagedAppPolicySchema,
        }),
      )
      .output(MicrosoftGraphManagedAppPolicySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdIntendedPoliciesManagedAppPolicyIdMicrosoftGraphTargetApps:
    t.procedure
      .input(
        type({
          'managedAppRegistration-id': 'string',
          'managedAppPolicy-id': 'string',
          'apps?': type(
            type(MicrosoftGraphManagedMobileAppSchema).or(type(type({})).or('null')),
          ).array(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdOperations: t.procedure
    .input(
      type({
        'managedAppRegistration-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'displayName' | 'displayName desc' | 'lastModifiedDateTime' | 'lastModifiedDateTime desc' | 'state' | 'state desc' | 'version' | 'version desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'displayName' | 'lastModifiedDateTime' | 'state' | 'version'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphManagedAppOperationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdOperations: t.procedure
    .input(
      type({
        'managedAppRegistration-id': 'string',
        body: MicrosoftGraphManagedAppOperationSchema,
      }),
    )
    .output(MicrosoftGraphManagedAppOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdOperationsCount: t.procedure
    .input(
      type({ 'managedAppRegistration-id': 'string', '$search?': 'string', '$filter?': 'string' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdOperationsManagedAppOperationId:
    t.procedure
      .input(
        type({
          'managedAppRegistration-id': 'string',
          'managedAppOperation-id': 'string',
          '$select?': type("'id' | 'displayName' | 'lastModifiedDateTime' | 'state' | 'version'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphManagedAppOperationSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdOperationsManagedAppOperationId:
    t.procedure
      .input(type({ 'managedAppRegistration-id': 'string', 'managedAppOperation-id': 'string' }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdOperationsManagedAppOperationId:
    t.procedure
      .input(
        type({
          'managedAppRegistration-id': 'string',
          'managedAppOperation-id': 'string',
          body: MicrosoftGraphManagedAppOperationSchema,
        }),
      )
      .output(MicrosoftGraphManagedAppOperationSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementManagedAppStatuses: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'displayName' | 'displayName desc' | 'version' | 'version desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'displayName' | 'version'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphManagedAppStatusCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementManagedAppStatuses: t.procedure
    .input(MicrosoftGraphManagedAppStatusSchema)
    .output(MicrosoftGraphManagedAppStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementManagedAppStatusesCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementManagedAppStatusesManagedAppStatusId: t.procedure
    .input(
      type({
        'managedAppStatus-id': 'string',
        '$select?': type("'id' | 'displayName' | 'version'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphManagedAppStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceAppManagementManagedAppStatusesManagedAppStatusId: t.procedure
    .input(type({ 'managedAppStatus-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceAppManagementManagedAppStatusesManagedAppStatusId: t.procedure
    .input(type({ 'managedAppStatus-id': 'string', body: MicrosoftGraphManagedAppStatusSchema }))
    .output(MicrosoftGraphManagedAppStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementManagedEBooks: t.procedure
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
            'informationUrl',
            'informationUrl desc',
            'largeCover',
            'largeCover desc',
            'lastModifiedDateTime',
            'lastModifiedDateTime desc',
            'privacyInformationUrl',
            'privacyInformationUrl desc',
            'publishedDateTime',
            'publishedDateTime desc',
            'publisher',
            'publisher desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'createdDateTime' | 'description' | 'displayName' | 'informationUrl' | 'largeCover' | 'lastModifiedDateTime' | 'privacyInformationUrl' | 'publishedDateTime' | 'publisher' | 'assignments' | 'deviceStates' | 'installSummary' | 'userStateSummary'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'assignments' | 'deviceStates' | 'installSummary' | 'userStateSummary'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphManagedEBookCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementManagedEBooks: t.procedure
    .input(MicrosoftGraphManagedEBookSchema)
    .output(MicrosoftGraphManagedEBookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementManagedEBooksCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementManagedEBooksManagedEBookId: t.procedure
    .input(
      type({
        'managedEBook-id': 'string',
        '$select?': type(
          "'id' | 'createdDateTime' | 'description' | 'displayName' | 'informationUrl' | 'largeCover' | 'lastModifiedDateTime' | 'privacyInformationUrl' | 'publishedDateTime' | 'publisher' | 'assignments' | 'deviceStates' | 'installSummary' | 'userStateSummary'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'assignments' | 'deviceStates' | 'installSummary' | 'userStateSummary'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphManagedEBookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceAppManagementManagedEBooksManagedEBookId: t.procedure
    .input(type({ 'managedEBook-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceAppManagementManagedEBooksManagedEBookId: t.procedure
    .input(type({ 'managedEBook-id': 'string', body: MicrosoftGraphManagedEBookSchema }))
    .output(MicrosoftGraphManagedEBookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementManagedEBooksManagedEBookIdAssignments: t.procedure
    .input(
      type({
        'managedEBook-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'installIntent' | 'installIntent desc' | 'target' | 'target desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'installIntent' | 'target'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphManagedEBookAssignmentCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementManagedEBooksManagedEBookIdAssignments: t.procedure
    .input(type({ 'managedEBook-id': 'string', body: MicrosoftGraphManagedEBookAssignmentSchema }))
    .output(MicrosoftGraphManagedEBookAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementManagedEBooksManagedEBookIdAssignmentsCount: t.procedure
    .input(type({ 'managedEBook-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementManagedEBooksManagedEBookIdAssignmentsManagedEBookAssignmentId: t.procedure
    .input(
      type({
        'managedEBook-id': 'string',
        'managedEBookAssignment-id': 'string',
        '$select?': type("'id' | 'installIntent' | 'target'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphManagedEBookAssignmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceAppManagementManagedEBooksManagedEBookIdAssignmentsManagedEBookAssignmentId:
    t.procedure
      .input(type({ 'managedEBook-id': 'string', 'managedEBookAssignment-id': 'string' }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceAppManagementManagedEBooksManagedEBookIdAssignmentsManagedEBookAssignmentId:
    t.procedure
      .input(
        type({
          'managedEBook-id': 'string',
          'managedEBookAssignment-id': 'string',
          body: MicrosoftGraphManagedEBookAssignmentSchema,
        }),
      )
      .output(MicrosoftGraphManagedEBookAssignmentSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementManagedEBooksManagedEBookIdDeviceStates: t.procedure
    .input(
      type({
        'managedEBook-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'deviceId',
            'deviceId desc',
            'deviceName',
            'deviceName desc',
            'errorCode',
            'errorCode desc',
            'installState',
            'installState desc',
            'lastSyncDateTime',
            'lastSyncDateTime desc',
            'osDescription',
            'osDescription desc',
            'osVersion',
            'osVersion desc',
            'userName',
            'userName desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'deviceId' | 'deviceName' | 'errorCode' | 'installState' | 'lastSyncDateTime' | 'osDescription' | 'osVersion' | 'userName'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphDeviceInstallStateCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementManagedEBooksManagedEBookIdDeviceStates: t.procedure
    .input(type({ 'managedEBook-id': 'string', body: MicrosoftGraphDeviceInstallStateSchema }))
    .output(MicrosoftGraphDeviceInstallStateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementManagedEBooksManagedEBookIdDeviceStatesCount: t.procedure
    .input(type({ 'managedEBook-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementManagedEBooksManagedEBookIdDeviceStatesDeviceInstallStateId: t.procedure
    .input(
      type({
        'managedEBook-id': 'string',
        'deviceInstallState-id': 'string',
        '$select?': type(
          "'id' | 'deviceId' | 'deviceName' | 'errorCode' | 'installState' | 'lastSyncDateTime' | 'osDescription' | 'osVersion' | 'userName'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphDeviceInstallStateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceAppManagementManagedEBooksManagedEBookIdDeviceStatesDeviceInstallStateId: t.procedure
    .input(type({ 'managedEBook-id': 'string', 'deviceInstallState-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceAppManagementManagedEBooksManagedEBookIdDeviceStatesDeviceInstallStateId: t.procedure
    .input(
      type({
        'managedEBook-id': 'string',
        'deviceInstallState-id': 'string',
        body: MicrosoftGraphDeviceInstallStateSchema,
      }),
    )
    .output(MicrosoftGraphDeviceInstallStateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementManagedEBooksManagedEBookIdInstallSummary: t.procedure
    .input(
      type({
        'managedEBook-id': 'string',
        '$select?': type(
          "'id' | 'failedDeviceCount' | 'failedUserCount' | 'installedDeviceCount' | 'installedUserCount' | 'notInstalledDeviceCount' | 'notInstalledUserCount'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphEBookInstallSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceAppManagementManagedEBooksManagedEBookIdInstallSummary: t.procedure
    .input(type({ 'managedEBook-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceAppManagementManagedEBooksManagedEBookIdInstallSummary: t.procedure
    .input(type({ 'managedEBook-id': 'string', body: MicrosoftGraphEBookInstallSummarySchema }))
    .output(MicrosoftGraphEBookInstallSummarySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementManagedEBooksManagedEBookIdMicrosoftGraphAssign: t.procedure
    .input(
      type({
        'managedEBook-id': 'string',
        'managedEBookAssignments?': type(
          type(MicrosoftGraphManagedEBookAssignmentSchema).or(type(type({})).or('null')),
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementManagedEBooksManagedEBookIdUserStateSummary: t.procedure
    .input(
      type({
        'managedEBook-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'failedDeviceCount' | 'failedDeviceCount desc' | 'installedDeviceCount' | 'installedDeviceCount desc' | 'notInstalledDeviceCount' | 'notInstalledDeviceCount desc' | 'userName' | 'userName desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'failedDeviceCount' | 'installedDeviceCount' | 'notInstalledDeviceCount' | 'userName' | 'deviceStates'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'deviceStates'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphUserInstallStateSummaryCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementManagedEBooksManagedEBookIdUserStateSummary: t.procedure
    .input(type({ 'managedEBook-id': 'string', body: MicrosoftGraphUserInstallStateSummarySchema }))
    .output(MicrosoftGraphUserInstallStateSummarySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementManagedEBooksManagedEBookIdUserStateSummaryCount: t.procedure
    .input(type({ 'managedEBook-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementManagedEBooksManagedEBookIdUserStateSummaryUserInstallStateSummaryId:
    t.procedure
      .input(
        type({
          'managedEBook-id': 'string',
          'userInstallStateSummary-id': 'string',
          '$select?': type(
            "'id' | 'failedDeviceCount' | 'installedDeviceCount' | 'notInstalledDeviceCount' | 'userName' | 'deviceStates'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'deviceStates'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphUserInstallStateSummarySchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementManagedEBooksManagedEBookIdUserStateSummaryUserInstallStateSummaryId:
    t.procedure
      .input(type({ 'managedEBook-id': 'string', 'userInstallStateSummary-id': 'string' }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceAppManagementManagedEBooksManagedEBookIdUserStateSummaryUserInstallStateSummaryId:
    t.procedure
      .input(
        type({
          'managedEBook-id': 'string',
          'userInstallStateSummary-id': 'string',
          body: MicrosoftGraphUserInstallStateSummarySchema,
        }),
      )
      .output(MicrosoftGraphUserInstallStateSummarySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementManagedEBooksManagedEBookIdUserStateSummaryUserInstallStateSummaryIdDeviceStates:
    t.procedure
      .input(
        type({
          'managedEBook-id': 'string',
          'userInstallStateSummary-id': 'string',
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
          '$orderby?': type(
            type.enumerated(
              'id',
              'id desc',
              'deviceId',
              'deviceId desc',
              'deviceName',
              'deviceName desc',
              'errorCode',
              'errorCode desc',
              'installState',
              'installState desc',
              'lastSyncDateTime',
              'lastSyncDateTime desc',
              'osDescription',
              'osDescription desc',
              'osVersion',
              'osVersion desc',
              'userName',
              'userName desc',
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$select?': type(
            "'id' | 'deviceId' | 'deviceName' | 'errorCode' | 'installState' | 'lastSyncDateTime' | 'osDescription' | 'osVersion' | 'userName'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphDeviceInstallStateCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceAppManagementManagedEBooksManagedEBookIdUserStateSummaryUserInstallStateSummaryIdDeviceStates:
    t.procedure
      .input(
        type({
          'managedEBook-id': 'string',
          'userInstallStateSummary-id': 'string',
          body: MicrosoftGraphDeviceInstallStateSchema,
        }),
      )
      .output(MicrosoftGraphDeviceInstallStateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementManagedEBooksManagedEBookIdUserStateSummaryUserInstallStateSummaryIdDeviceStatesCount:
    t.procedure
      .input(
        type({
          'managedEBook-id': 'string',
          'userInstallStateSummary-id': 'string',
          '$search?': 'string',
          '$filter?': 'string',
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementManagedEBooksManagedEBookIdUserStateSummaryUserInstallStateSummaryIdDeviceStatesDeviceInstallStateId:
    t.procedure
      .input(
        type({
          'managedEBook-id': 'string',
          'userInstallStateSummary-id': 'string',
          'deviceInstallState-id': 'string',
          '$select?': type(
            "'id' | 'deviceId' | 'deviceName' | 'errorCode' | 'installState' | 'lastSyncDateTime' | 'osDescription' | 'osVersion' | 'userName'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphDeviceInstallStateSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementManagedEBooksManagedEBookIdUserStateSummaryUserInstallStateSummaryIdDeviceStatesDeviceInstallStateId:
    t.procedure
      .input(
        type({
          'managedEBook-id': 'string',
          'userInstallStateSummary-id': 'string',
          'deviceInstallState-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceAppManagementManagedEBooksManagedEBookIdUserStateSummaryUserInstallStateSummaryIdDeviceStatesDeviceInstallStateId:
    t.procedure
      .input(
        type({
          'managedEBook-id': 'string',
          'userInstallStateSummary-id': 'string',
          'deviceInstallState-id': 'string',
          body: MicrosoftGraphDeviceInstallStateSchema,
        }),
      )
      .output(MicrosoftGraphDeviceInstallStateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementMdmWindowsInformationProtectionPolicies: t.procedure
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
            'lastModifiedDateTime',
            'lastModifiedDateTime desc',
            'version',
            'version desc',
            'azureRightsManagementServicesAllowed',
            'azureRightsManagementServicesAllowed desc',
            'dataRecoveryCertificate',
            'dataRecoveryCertificate desc',
            'enforcementLevel',
            'enforcementLevel desc',
            'enterpriseDomain',
            'enterpriseDomain desc',
            'enterpriseInternalProxyServers',
            'enterpriseInternalProxyServers desc',
            'enterpriseIPRanges',
            'enterpriseIPRanges desc',
            'enterpriseIPRangesAreAuthoritative',
            'enterpriseIPRangesAreAuthoritative desc',
            'enterpriseNetworkDomainNames',
            'enterpriseNetworkDomainNames desc',
            'enterpriseProtectedDomainNames',
            'enterpriseProtectedDomainNames desc',
            'enterpriseProxiedDomains',
            'enterpriseProxiedDomains desc',
            'enterpriseProxyServers',
            'enterpriseProxyServers desc',
            'enterpriseProxyServersAreAuthoritative',
            'enterpriseProxyServersAreAuthoritative desc',
            'exemptApps',
            'exemptApps desc',
            'iconsVisible',
            'iconsVisible desc',
            'indexingEncryptedStoresOrItemsBlocked',
            'indexingEncryptedStoresOrItemsBlocked desc',
            'isAssigned',
            'isAssigned desc',
            'neutralDomainResources',
            'neutralDomainResources desc',
            'protectedApps',
            'protectedApps desc',
            'protectionUnderLockConfigRequired',
            'protectionUnderLockConfigRequired desc',
            'revokeOnUnenrollDisabled',
            'revokeOnUnenrollDisabled desc',
            'rightsManagementServicesTemplateId',
            'rightsManagementServicesTemplateId desc',
            'smbAutoEncryptedFileExtensions',
            'smbAutoEncryptedFileExtensions desc',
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
            'lastModifiedDateTime',
            'version',
            'azureRightsManagementServicesAllowed',
            'dataRecoveryCertificate',
            'enforcementLevel',
            'enterpriseDomain',
            'enterpriseInternalProxyServers',
            'enterpriseIPRanges',
            'enterpriseIPRangesAreAuthoritative',
            'enterpriseNetworkDomainNames',
            'enterpriseProtectedDomainNames',
            'enterpriseProxiedDomains',
            'enterpriseProxyServers',
            'enterpriseProxyServersAreAuthoritative',
            'exemptApps',
            'iconsVisible',
            'indexingEncryptedStoresOrItemsBlocked',
            'isAssigned',
            'neutralDomainResources',
            'protectedApps',
            'protectionUnderLockConfigRequired',
            'revokeOnUnenrollDisabled',
            'rightsManagementServicesTemplateId',
            'smbAutoEncryptedFileExtensions',
            'assignments',
            'exemptAppLockerFiles',
            'protectedAppLockerFiles',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'assignments' | 'exemptAppLockerFiles' | 'protectedAppLockerFiles'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphMdmWindowsInformationProtectionPolicyCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementMdmWindowsInformationProtectionPolicies: t.procedure
    .input(MicrosoftGraphMdmWindowsInformationProtectionPolicySchema)
    .output(MicrosoftGraphMdmWindowsInformationProtectionPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementMdmWindowsInformationProtectionPoliciesCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementMdmWindowsInformationProtectionPoliciesMdmWindowsInformationProtectionPolicyId:
    t.procedure
      .input(
        type({
          'mdmWindowsInformationProtectionPolicy-id': 'string',
          '$select?': type(
            type.enumerated(
              'id',
              'createdDateTime',
              'description',
              'displayName',
              'lastModifiedDateTime',
              'version',
              'azureRightsManagementServicesAllowed',
              'dataRecoveryCertificate',
              'enforcementLevel',
              'enterpriseDomain',
              'enterpriseInternalProxyServers',
              'enterpriseIPRanges',
              'enterpriseIPRangesAreAuthoritative',
              'enterpriseNetworkDomainNames',
              'enterpriseProtectedDomainNames',
              'enterpriseProxiedDomains',
              'enterpriseProxyServers',
              'enterpriseProxyServersAreAuthoritative',
              'exemptApps',
              'iconsVisible',
              'indexingEncryptedStoresOrItemsBlocked',
              'isAssigned',
              'neutralDomainResources',
              'protectedApps',
              'protectionUnderLockConfigRequired',
              'revokeOnUnenrollDisabled',
              'rightsManagementServicesTemplateId',
              'smbAutoEncryptedFileExtensions',
              'assignments',
              'exemptAppLockerFiles',
              'protectedAppLockerFiles',
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type(
            "'*' | 'assignments' | 'exemptAppLockerFiles' | 'protectedAppLockerFiles'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphMdmWindowsInformationProtectionPolicySchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementMdmWindowsInformationProtectionPoliciesMdmWindowsInformationProtectionPolicyId:
    t.procedure
      .input(type({ 'mdmWindowsInformationProtectionPolicy-id': 'string' }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceAppManagementMdmWindowsInformationProtectionPoliciesMdmWindowsInformationProtectionPolicyId:
    t.procedure
      .input(
        type({
          'mdmWindowsInformationProtectionPolicy-id': 'string',
          body: MicrosoftGraphMdmWindowsInformationProtectionPolicySchema,
        }),
      )
      .output(MicrosoftGraphMdmWindowsInformationProtectionPolicySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceAppManagementMicrosoftGraphSyncMicrosoftStoreForBusinessApps: t.procedure.mutation(
    () => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    },
  ),
  getDeviceAppManagementMobileAppCategories: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'displayName' | 'displayName desc' | 'lastModifiedDateTime' | 'lastModifiedDateTime desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'displayName' | 'lastModifiedDateTime'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphMobileAppCategoryCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementMobileAppCategories: t.procedure
    .input(MicrosoftGraphMobileAppCategorySchema)
    .output(MicrosoftGraphMobileAppCategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementMobileAppCategoriesCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementMobileAppCategoriesMobileAppCategoryId: t.procedure
    .input(
      type({
        'mobileAppCategory-id': 'string',
        '$select?': type("'id' | 'displayName' | 'lastModifiedDateTime'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphMobileAppCategorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceAppManagementMobileAppCategoriesMobileAppCategoryId: t.procedure
    .input(type({ 'mobileAppCategory-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceAppManagementMobileAppCategoriesMobileAppCategoryId: t.procedure
    .input(type({ 'mobileAppCategory-id': 'string', body: MicrosoftGraphMobileAppCategorySchema }))
    .output(MicrosoftGraphMobileAppCategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementMobileAppConfigurations: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'createdDateTime' | 'createdDateTime desc' | 'description' | 'description desc' | 'displayName' | 'displayName desc' | 'lastModifiedDateTime' | 'lastModifiedDateTime desc' | 'targetedMobileApps' | 'targetedMobileApps desc' | 'version' | 'version desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'createdDateTime' | 'description' | 'displayName' | 'lastModifiedDateTime' | 'targetedMobileApps' | 'version' | 'assignments' | 'deviceStatuses' | 'deviceStatusSummary' | 'userStatuses' | 'userStatusSummary'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'assignments' | 'deviceStatuses' | 'deviceStatusSummary' | 'userStatuses' | 'userStatusSummary'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphManagedDeviceMobileAppConfigurationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementMobileAppConfigurations: t.procedure
    .input(MicrosoftGraphManagedDeviceMobileAppConfigurationSchema)
    .output(MicrosoftGraphManagedDeviceMobileAppConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementMobileAppConfigurationsCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationId: t.procedure
    .input(
      type({
        'managedDeviceMobileAppConfiguration-id': 'string',
        '$select?': type(
          "'id' | 'createdDateTime' | 'description' | 'displayName' | 'lastModifiedDateTime' | 'targetedMobileApps' | 'version' | 'assignments' | 'deviceStatuses' | 'deviceStatusSummary' | 'userStatuses' | 'userStatusSummary'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'assignments' | 'deviceStatuses' | 'deviceStatusSummary' | 'userStatuses' | 'userStatusSummary'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphManagedDeviceMobileAppConfigurationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationId: t.procedure
    .input(type({ 'managedDeviceMobileAppConfiguration-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationId: t.procedure
    .input(
      type({
        'managedDeviceMobileAppConfiguration-id': 'string',
        body: MicrosoftGraphManagedDeviceMobileAppConfigurationSchema,
      }),
    )
    .output(MicrosoftGraphManagedDeviceMobileAppConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdAssignments:
    t.procedure
      .input(
        type({
          'managedDeviceMobileAppConfiguration-id': 'string',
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
      .output(MicrosoftGraphManagedDeviceMobileAppConfigurationAssignmentCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdAssignments:
    t.procedure
      .input(
        type({
          'managedDeviceMobileAppConfiguration-id': 'string',
          body: MicrosoftGraphManagedDeviceMobileAppConfigurationAssignmentSchema,
        }),
      )
      .output(MicrosoftGraphManagedDeviceMobileAppConfigurationAssignmentSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdAssignmentsCount:
    t.procedure
      .input(
        type({
          'managedDeviceMobileAppConfiguration-id': 'string',
          '$search?': 'string',
          '$filter?': 'string',
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdAssignmentsManagedDeviceMobileAppConfigurationAssignmentId:
    t.procedure
      .input(
        type({
          'managedDeviceMobileAppConfiguration-id': 'string',
          'managedDeviceMobileAppConfigurationAssignment-id': 'string',
          '$select?': type("'id' | 'target'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphManagedDeviceMobileAppConfigurationAssignmentSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdAssignmentsManagedDeviceMobileAppConfigurationAssignmentId:
    t.procedure
      .input(
        type({
          'managedDeviceMobileAppConfiguration-id': 'string',
          'managedDeviceMobileAppConfigurationAssignment-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdAssignmentsManagedDeviceMobileAppConfigurationAssignmentId:
    t.procedure
      .input(
        type({
          'managedDeviceMobileAppConfiguration-id': 'string',
          'managedDeviceMobileAppConfigurationAssignment-id': 'string',
          body: MicrosoftGraphManagedDeviceMobileAppConfigurationAssignmentSchema,
        }),
      )
      .output(MicrosoftGraphManagedDeviceMobileAppConfigurationAssignmentSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdDeviceStatusSummary:
    t.procedure
      .input(
        type({
          'managedDeviceMobileAppConfiguration-id': 'string',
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
      .output(MicrosoftGraphManagedDeviceMobileAppConfigurationDeviceSummarySchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdDeviceStatusSummary:
    t.procedure.input(type({ 'managedDeviceMobileAppConfiguration-id': 'string' })).mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdDeviceStatusSummary:
    t.procedure
      .input(
        type({
          'managedDeviceMobileAppConfiguration-id': 'string',
          body: MicrosoftGraphManagedDeviceMobileAppConfigurationDeviceSummarySchema,
        }),
      )
      .output(MicrosoftGraphManagedDeviceMobileAppConfigurationDeviceSummarySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdDeviceStatuses:
    t.procedure
      .input(
        type({
          'managedDeviceMobileAppConfiguration-id': 'string',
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
      .output(MicrosoftGraphManagedDeviceMobileAppConfigurationDeviceStatusCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdDeviceStatuses:
    t.procedure
      .input(
        type({
          'managedDeviceMobileAppConfiguration-id': 'string',
          body: MicrosoftGraphManagedDeviceMobileAppConfigurationDeviceStatusSchema,
        }),
      )
      .output(MicrosoftGraphManagedDeviceMobileAppConfigurationDeviceStatusSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdDeviceStatusesCount:
    t.procedure
      .input(
        type({
          'managedDeviceMobileAppConfiguration-id': 'string',
          '$search?': 'string',
          '$filter?': 'string',
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdDeviceStatusesManagedDeviceMobileAppConfigurationDeviceStatusId:
    t.procedure
      .input(
        type({
          'managedDeviceMobileAppConfiguration-id': 'string',
          'managedDeviceMobileAppConfigurationDeviceStatus-id': 'string',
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
      .output(MicrosoftGraphManagedDeviceMobileAppConfigurationDeviceStatusSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdDeviceStatusesManagedDeviceMobileAppConfigurationDeviceStatusId:
    t.procedure
      .input(
        type({
          'managedDeviceMobileAppConfiguration-id': 'string',
          'managedDeviceMobileAppConfigurationDeviceStatus-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdDeviceStatusesManagedDeviceMobileAppConfigurationDeviceStatusId:
    t.procedure
      .input(
        type({
          'managedDeviceMobileAppConfiguration-id': 'string',
          'managedDeviceMobileAppConfigurationDeviceStatus-id': 'string',
          body: MicrosoftGraphManagedDeviceMobileAppConfigurationDeviceStatusSchema,
        }),
      )
      .output(MicrosoftGraphManagedDeviceMobileAppConfigurationDeviceStatusSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdMicrosoftGraphAssign:
    t.procedure
      .input(
        type({
          'managedDeviceMobileAppConfiguration-id': 'string',
          'assignments?': type(
            type(MicrosoftGraphManagedDeviceMobileAppConfigurationAssignmentSchema).or(
              type(type({})).or('null'),
            ),
          ).array(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdUserStatusSummary:
    t.procedure
      .input(
        type({
          'managedDeviceMobileAppConfiguration-id': 'string',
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
      .output(MicrosoftGraphManagedDeviceMobileAppConfigurationUserSummarySchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdUserStatusSummary:
    t.procedure.input(type({ 'managedDeviceMobileAppConfiguration-id': 'string' })).mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdUserStatusSummary:
    t.procedure
      .input(
        type({
          'managedDeviceMobileAppConfiguration-id': 'string',
          body: MicrosoftGraphManagedDeviceMobileAppConfigurationUserSummarySchema,
        }),
      )
      .output(MicrosoftGraphManagedDeviceMobileAppConfigurationUserSummarySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdUserStatuses:
    t.procedure
      .input(
        type({
          'managedDeviceMobileAppConfiguration-id': 'string',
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
      .output(MicrosoftGraphManagedDeviceMobileAppConfigurationUserStatusCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdUserStatuses:
    t.procedure
      .input(
        type({
          'managedDeviceMobileAppConfiguration-id': 'string',
          body: MicrosoftGraphManagedDeviceMobileAppConfigurationUserStatusSchema,
        }),
      )
      .output(MicrosoftGraphManagedDeviceMobileAppConfigurationUserStatusSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdUserStatusesCount:
    t.procedure
      .input(
        type({
          'managedDeviceMobileAppConfiguration-id': 'string',
          '$search?': 'string',
          '$filter?': 'string',
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdUserStatusesManagedDeviceMobileAppConfigurationUserStatusId:
    t.procedure
      .input(
        type({
          'managedDeviceMobileAppConfiguration-id': 'string',
          'managedDeviceMobileAppConfigurationUserStatus-id': 'string',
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
      .output(MicrosoftGraphManagedDeviceMobileAppConfigurationUserStatusSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdUserStatusesManagedDeviceMobileAppConfigurationUserStatusId:
    t.procedure
      .input(
        type({
          'managedDeviceMobileAppConfiguration-id': 'string',
          'managedDeviceMobileAppConfigurationUserStatus-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdUserStatusesManagedDeviceMobileAppConfigurationUserStatusId:
    t.procedure
      .input(
        type({
          'managedDeviceMobileAppConfiguration-id': 'string',
          'managedDeviceMobileAppConfigurationUserStatus-id': 'string',
          body: MicrosoftGraphManagedDeviceMobileAppConfigurationUserStatusSchema,
        }),
      )
      .output(MicrosoftGraphManagedDeviceMobileAppConfigurationUserStatusSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementMobileApps: t.procedure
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
            'developer',
            'developer desc',
            'displayName',
            'displayName desc',
            'informationUrl',
            'informationUrl desc',
            'isFeatured',
            'isFeatured desc',
            'largeIcon',
            'largeIcon desc',
            'lastModifiedDateTime',
            'lastModifiedDateTime desc',
            'notes',
            'notes desc',
            'owner',
            'owner desc',
            'privacyInformationUrl',
            'privacyInformationUrl desc',
            'publisher',
            'publisher desc',
            'publishingState',
            'publishingState desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'createdDateTime' | 'description' | 'developer' | 'displayName' | 'informationUrl' | 'isFeatured' | 'largeIcon' | 'lastModifiedDateTime' | 'notes' | 'owner' | 'privacyInformationUrl' | 'publisher' | 'publishingState' | 'assignments' | 'categories'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'assignments' | 'categories'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphMobileAppCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementMobileApps: t.procedure
    .input(MicrosoftGraphMobileAppSchema)
    .output(MicrosoftGraphMobileAppSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementMobileAppsCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementMobileAppsMicrosoftGraphManagedMobileLobApp: t.procedure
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
            'developer',
            'developer desc',
            'displayName',
            'displayName desc',
            'informationUrl',
            'informationUrl desc',
            'isFeatured',
            'isFeatured desc',
            'largeIcon',
            'largeIcon desc',
            'lastModifiedDateTime',
            'lastModifiedDateTime desc',
            'notes',
            'notes desc',
            'owner',
            'owner desc',
            'privacyInformationUrl',
            'privacyInformationUrl desc',
            'publisher',
            'publisher desc',
            'publishingState',
            'publishingState desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'createdDateTime' | 'description' | 'developer' | 'displayName' | 'informationUrl' | 'isFeatured' | 'largeIcon' | 'lastModifiedDateTime' | 'notes' | 'owner' | 'privacyInformationUrl' | 'publisher' | 'publishingState' | 'assignments' | 'categories'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'assignments' | 'categories'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphManagedMobileLobAppCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementMobileAppsMicrosoftGraphManagedMobileLobAppCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementMobileAppsMicrosoftGraphMobileLobApp: t.procedure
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
            'developer',
            'developer desc',
            'displayName',
            'displayName desc',
            'informationUrl',
            'informationUrl desc',
            'isFeatured',
            'isFeatured desc',
            'largeIcon',
            'largeIcon desc',
            'lastModifiedDateTime',
            'lastModifiedDateTime desc',
            'notes',
            'notes desc',
            'owner',
            'owner desc',
            'privacyInformationUrl',
            'privacyInformationUrl desc',
            'publisher',
            'publisher desc',
            'publishingState',
            'publishingState desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'createdDateTime' | 'description' | 'developer' | 'displayName' | 'informationUrl' | 'isFeatured' | 'largeIcon' | 'lastModifiedDateTime' | 'notes' | 'owner' | 'privacyInformationUrl' | 'publisher' | 'publishingState' | 'assignments' | 'categories'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'assignments' | 'categories'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphMobileLobAppCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementMobileAppsMicrosoftGraphMobileLobAppCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementMobileAppsMobileAppId: t.procedure
    .input(
      type({
        'mobileApp-id': 'string',
        '$select?': type(
          "'id' | 'createdDateTime' | 'description' | 'developer' | 'displayName' | 'informationUrl' | 'isFeatured' | 'largeIcon' | 'lastModifiedDateTime' | 'notes' | 'owner' | 'privacyInformationUrl' | 'publisher' | 'publishingState' | 'assignments' | 'categories'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'assignments' | 'categories'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphMobileAppSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceAppManagementMobileAppsMobileAppId: t.procedure
    .input(type({ 'mobileApp-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceAppManagementMobileAppsMobileAppId: t.procedure
    .input(type({ 'mobileApp-id': 'string', body: MicrosoftGraphMobileAppSchema }))
    .output(MicrosoftGraphMobileAppSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementMobileAppsMobileAppIdAssignments: t.procedure
    .input(
      type({
        'mobileApp-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'intent' | 'intent desc' | 'settings' | 'settings desc' | 'target' | 'target desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'intent' | 'settings' | 'target'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphMobileAppAssignmentCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementMobileAppsMobileAppIdAssignments: t.procedure
    .input(type({ 'mobileApp-id': 'string', body: MicrosoftGraphMobileAppAssignmentSchema }))
    .output(MicrosoftGraphMobileAppAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementMobileAppsMobileAppIdAssignmentsCount: t.procedure
    .input(type({ 'mobileApp-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementMobileAppsMobileAppIdAssignmentsMobileAppAssignmentId: t.procedure
    .input(
      type({
        'mobileApp-id': 'string',
        'mobileAppAssignment-id': 'string',
        '$select?': type("'id' | 'intent' | 'settings' | 'target'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphMobileAppAssignmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceAppManagementMobileAppsMobileAppIdAssignmentsMobileAppAssignmentId: t.procedure
    .input(type({ 'mobileApp-id': 'string', 'mobileAppAssignment-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceAppManagementMobileAppsMobileAppIdAssignmentsMobileAppAssignmentId: t.procedure
    .input(
      type({
        'mobileApp-id': 'string',
        'mobileAppAssignment-id': 'string',
        body: MicrosoftGraphMobileAppAssignmentSchema,
      }),
    )
    .output(MicrosoftGraphMobileAppAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementMobileAppsMobileAppIdCategories: t.procedure
    .input(
      type({
        'mobileApp-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'displayName' | 'displayName desc' | 'lastModifiedDateTime' | 'lastModifiedDateTime desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'displayName' | 'lastModifiedDateTime'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphMobileAppCategoryCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementMobileAppsMobileAppIdCategoriesCount: t.procedure
    .input(type({ 'mobileApp-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementMobileAppsMobileAppIdCategoriesMobileAppCategoryId: t.procedure
    .input(
      type({
        'mobileApp-id': 'string',
        'mobileAppCategory-id': 'string',
        '$select?': type("'id' | 'displayName' | 'lastModifiedDateTime'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphMobileAppCategorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementMobileAppsMobileAppIdMicrosoftGraphAssign: t.procedure
    .input(
      type({
        'mobileApp-id': 'string',
        'mobileAppAssignments?': type(
          type(MicrosoftGraphMobileAppAssignmentSchema).or(type(type({})).or('null')),
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementMobileAppsMobileAppIdMicrosoftGraphManagedMobileLobApp: t.procedure
    .input(
      type({
        'mobileApp-id': 'string',
        '$select?': type(
          "'id' | 'createdDateTime' | 'description' | 'developer' | 'displayName' | 'informationUrl' | 'isFeatured' | 'largeIcon' | 'lastModifiedDateTime' | 'notes' | 'owner' | 'privacyInformationUrl' | 'publisher' | 'publishingState' | 'assignments' | 'categories'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'assignments' | 'categories'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphManagedMobileLobAppSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementMobileAppsMobileAppIdMicrosoftGraphMobileLobApp: t.procedure
    .input(
      type({
        'mobileApp-id': 'string',
        '$select?': type(
          "'id' | 'createdDateTime' | 'description' | 'developer' | 'displayName' | 'informationUrl' | 'isFeatured' | 'largeIcon' | 'lastModifiedDateTime' | 'notes' | 'owner' | 'privacyInformationUrl' | 'publisher' | 'publishingState' | 'assignments' | 'categories'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'assignments' | 'categories'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphMobileLobAppSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementTargetedManagedAppConfigurations: t.procedure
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
            'lastModifiedDateTime',
            'lastModifiedDateTime desc',
            'version',
            'version desc',
            'customSettings',
            'customSettings desc',
            'deployedAppCount',
            'deployedAppCount desc',
            'isAssigned',
            'isAssigned desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'createdDateTime' | 'description' | 'displayName' | 'lastModifiedDateTime' | 'version' | 'customSettings' | 'deployedAppCount' | 'isAssigned' | 'apps' | 'assignments' | 'deploymentSummary'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'apps' | 'assignments' | 'deploymentSummary'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphTargetedManagedAppConfigurationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementTargetedManagedAppConfigurations: t.procedure
    .input(MicrosoftGraphTargetedManagedAppConfigurationSchema)
    .output(MicrosoftGraphTargetedManagedAppConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementTargetedManagedAppConfigurationsCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationId:
    t.procedure
      .input(
        type({
          'targetedManagedAppConfiguration-id': 'string',
          '$select?': type(
            "'id' | 'createdDateTime' | 'description' | 'displayName' | 'lastModifiedDateTime' | 'version' | 'customSettings' | 'deployedAppCount' | 'isAssigned' | 'apps' | 'assignments' | 'deploymentSummary'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'apps' | 'assignments' | 'deploymentSummary'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphTargetedManagedAppConfigurationSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationId:
    t.procedure.input(type({ 'targetedManagedAppConfiguration-id': 'string' })).mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationId:
    t.procedure
      .input(
        type({
          'targetedManagedAppConfiguration-id': 'string',
          body: MicrosoftGraphTargetedManagedAppConfigurationSchema,
        }),
      )
      .output(MicrosoftGraphTargetedManagedAppConfigurationSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationIdApps:
    t.procedure
      .input(
        type({
          'targetedManagedAppConfiguration-id': 'string',
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
          '$orderby?': type(
            "'id' | 'id desc' | 'mobileAppIdentifier' | 'mobileAppIdentifier desc' | 'version' | 'version desc'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$select?': type("'id' | 'mobileAppIdentifier' | 'version'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphManagedMobileAppCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationIdApps:
    t.procedure
      .input(
        type({
          'targetedManagedAppConfiguration-id': 'string',
          body: MicrosoftGraphManagedMobileAppSchema,
        }),
      )
      .output(MicrosoftGraphManagedMobileAppSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationIdAppsCount:
    t.procedure
      .input(
        type({
          'targetedManagedAppConfiguration-id': 'string',
          '$search?': 'string',
          '$filter?': 'string',
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationIdAppsManagedMobileAppId:
    t.procedure
      .input(
        type({
          'targetedManagedAppConfiguration-id': 'string',
          'managedMobileApp-id': 'string',
          '$select?': type("'id' | 'mobileAppIdentifier' | 'version'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphManagedMobileAppSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationIdAppsManagedMobileAppId:
    t.procedure
      .input(
        type({ 'targetedManagedAppConfiguration-id': 'string', 'managedMobileApp-id': 'string' }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationIdAppsManagedMobileAppId:
    t.procedure
      .input(
        type({
          'targetedManagedAppConfiguration-id': 'string',
          'managedMobileApp-id': 'string',
          body: MicrosoftGraphManagedMobileAppSchema,
        }),
      )
      .output(MicrosoftGraphManagedMobileAppSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationIdAssignments:
    t.procedure
      .input(
        type({
          'targetedManagedAppConfiguration-id': 'string',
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
      .output(MicrosoftGraphTargetedManagedAppPolicyAssignmentCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationIdAssignments:
    t.procedure
      .input(
        type({
          'targetedManagedAppConfiguration-id': 'string',
          body: MicrosoftGraphTargetedManagedAppPolicyAssignmentSchema,
        }),
      )
      .output(MicrosoftGraphTargetedManagedAppPolicyAssignmentSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationIdAssignmentsCount:
    t.procedure
      .input(
        type({
          'targetedManagedAppConfiguration-id': 'string',
          '$search?': 'string',
          '$filter?': 'string',
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationIdAssignmentsTargetedManagedAppPolicyAssignmentId:
    t.procedure
      .input(
        type({
          'targetedManagedAppConfiguration-id': 'string',
          'targetedManagedAppPolicyAssignment-id': 'string',
          '$select?': type("'id' | 'target'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphTargetedManagedAppPolicyAssignmentSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationIdAssignmentsTargetedManagedAppPolicyAssignmentId:
    t.procedure
      .input(
        type({
          'targetedManagedAppConfiguration-id': 'string',
          'targetedManagedAppPolicyAssignment-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationIdAssignmentsTargetedManagedAppPolicyAssignmentId:
    t.procedure
      .input(
        type({
          'targetedManagedAppConfiguration-id': 'string',
          'targetedManagedAppPolicyAssignment-id': 'string',
          body: MicrosoftGraphTargetedManagedAppPolicyAssignmentSchema,
        }),
      )
      .output(MicrosoftGraphTargetedManagedAppPolicyAssignmentSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationIdDeploymentSummary:
    t.procedure
      .input(
        type({
          'targetedManagedAppConfiguration-id': 'string',
          '$select?': type(
            "'id' | 'configurationDeployedUserCount' | 'configurationDeploymentSummaryPerApp' | 'displayName' | 'lastRefreshTime' | 'version'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphManagedAppPolicyDeploymentSummarySchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationIdDeploymentSummary:
    t.procedure.input(type({ 'targetedManagedAppConfiguration-id': 'string' })).mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationIdDeploymentSummary:
    t.procedure
      .input(
        type({
          'targetedManagedAppConfiguration-id': 'string',
          body: MicrosoftGraphManagedAppPolicyDeploymentSummarySchema,
        }),
      )
      .output(MicrosoftGraphManagedAppPolicyDeploymentSummarySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationIdMicrosoftGraphAssign:
    t.procedure
      .input(
        type({
          'targetedManagedAppConfiguration-id': 'string',
          'assignments?': type(
            type(MicrosoftGraphTargetedManagedAppPolicyAssignmentSchema).or(
              type(type({})).or('null'),
            ),
          ).array(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationIdMicrosoftGraphTargetApps:
    t.procedure
      .input(
        type({
          'targetedManagedAppConfiguration-id': 'string',
          'appGroupType?': type(MicrosoftGraphTargetedManagedAppGroupTypeSchema).or(
            type(type({})).or('null'),
          ),
          'apps?': type(
            type(MicrosoftGraphManagedMobileAppSchema).or(type(type({})).or('null')),
          ).array(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementVppTokens: t.procedure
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
            'appleId',
            'appleId desc',
            'automaticallyUpdateApps',
            'automaticallyUpdateApps desc',
            'countryOrRegion',
            'countryOrRegion desc',
            'expirationDateTime',
            'expirationDateTime desc',
            'lastModifiedDateTime',
            'lastModifiedDateTime desc',
            'lastSyncDateTime',
            'lastSyncDateTime desc',
            'lastSyncStatus',
            'lastSyncStatus desc',
            'organizationName',
            'organizationName desc',
            'state',
            'state desc',
            'token',
            'token desc',
            'vppTokenAccountType',
            'vppTokenAccountType desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'appleId' | 'automaticallyUpdateApps' | 'countryOrRegion' | 'expirationDateTime' | 'lastModifiedDateTime' | 'lastSyncDateTime' | 'lastSyncStatus' | 'organizationName' | 'state' | 'token' | 'vppTokenAccountType'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphVppTokenCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementVppTokens: t.procedure
    .input(MicrosoftGraphVppTokenSchema)
    .output(MicrosoftGraphVppTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementVppTokensCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementVppTokensVppTokenId: t.procedure
    .input(
      type({
        'vppToken-id': 'string',
        '$select?': type(
          "'id' | 'appleId' | 'automaticallyUpdateApps' | 'countryOrRegion' | 'expirationDateTime' | 'lastModifiedDateTime' | 'lastSyncDateTime' | 'lastSyncStatus' | 'organizationName' | 'state' | 'token' | 'vppTokenAccountType'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphVppTokenSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceAppManagementVppTokensVppTokenId: t.procedure
    .input(type({ 'vppToken-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceAppManagementVppTokensVppTokenId: t.procedure
    .input(type({ 'vppToken-id': 'string', body: MicrosoftGraphVppTokenSchema }))
    .output(MicrosoftGraphVppTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementVppTokensVppTokenIdMicrosoftGraphSyncLicenses: t.procedure
    .input(type({ 'vppToken-id': 'string' }))
    .output(type(MicrosoftGraphVppTokenSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementWindowsInformationProtectionPolicies: t.procedure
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
            'lastModifiedDateTime',
            'lastModifiedDateTime desc',
            'version',
            'version desc',
            'azureRightsManagementServicesAllowed',
            'azureRightsManagementServicesAllowed desc',
            'dataRecoveryCertificate',
            'dataRecoveryCertificate desc',
            'enforcementLevel',
            'enforcementLevel desc',
            'enterpriseDomain',
            'enterpriseDomain desc',
            'enterpriseInternalProxyServers',
            'enterpriseInternalProxyServers desc',
            'enterpriseIPRanges',
            'enterpriseIPRanges desc',
            'enterpriseIPRangesAreAuthoritative',
            'enterpriseIPRangesAreAuthoritative desc',
            'enterpriseNetworkDomainNames',
            'enterpriseNetworkDomainNames desc',
            'enterpriseProtectedDomainNames',
            'enterpriseProtectedDomainNames desc',
            'enterpriseProxiedDomains',
            'enterpriseProxiedDomains desc',
            'enterpriseProxyServers',
            'enterpriseProxyServers desc',
            'enterpriseProxyServersAreAuthoritative',
            'enterpriseProxyServersAreAuthoritative desc',
            'exemptApps',
            'exemptApps desc',
            'iconsVisible',
            'iconsVisible desc',
            'indexingEncryptedStoresOrItemsBlocked',
            'indexingEncryptedStoresOrItemsBlocked desc',
            'isAssigned',
            'isAssigned desc',
            'neutralDomainResources',
            'neutralDomainResources desc',
            'protectedApps',
            'protectedApps desc',
            'protectionUnderLockConfigRequired',
            'protectionUnderLockConfigRequired desc',
            'revokeOnUnenrollDisabled',
            'revokeOnUnenrollDisabled desc',
            'rightsManagementServicesTemplateId',
            'rightsManagementServicesTemplateId desc',
            'smbAutoEncryptedFileExtensions',
            'smbAutoEncryptedFileExtensions desc',
            'daysWithoutContactBeforeUnenroll',
            'daysWithoutContactBeforeUnenroll desc',
            'mdmEnrollmentUrl',
            'mdmEnrollmentUrl desc',
            'minutesOfInactivityBeforeDeviceLock',
            'minutesOfInactivityBeforeDeviceLock desc',
            'numberOfPastPinsRemembered',
            'numberOfPastPinsRemembered desc',
            'passwordMaximumAttemptCount',
            'passwordMaximumAttemptCount desc',
            'pinExpirationDays',
            'pinExpirationDays desc',
            'pinLowercaseLetters',
            'pinLowercaseLetters desc',
            'pinMinimumLength',
            'pinMinimumLength desc',
            'pinSpecialCharacters',
            'pinSpecialCharacters desc',
            'pinUppercaseLetters',
            'pinUppercaseLetters desc',
            'revokeOnMdmHandoffDisabled',
            'revokeOnMdmHandoffDisabled desc',
            'windowsHelloForBusinessBlocked',
            'windowsHelloForBusinessBlocked desc',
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
            'lastModifiedDateTime',
            'version',
            'azureRightsManagementServicesAllowed',
            'dataRecoveryCertificate',
            'enforcementLevel',
            'enterpriseDomain',
            'enterpriseInternalProxyServers',
            'enterpriseIPRanges',
            'enterpriseIPRangesAreAuthoritative',
            'enterpriseNetworkDomainNames',
            'enterpriseProtectedDomainNames',
            'enterpriseProxiedDomains',
            'enterpriseProxyServers',
            'enterpriseProxyServersAreAuthoritative',
            'exemptApps',
            'iconsVisible',
            'indexingEncryptedStoresOrItemsBlocked',
            'isAssigned',
            'neutralDomainResources',
            'protectedApps',
            'protectionUnderLockConfigRequired',
            'revokeOnUnenrollDisabled',
            'rightsManagementServicesTemplateId',
            'smbAutoEncryptedFileExtensions',
            'daysWithoutContactBeforeUnenroll',
            'mdmEnrollmentUrl',
            'minutesOfInactivityBeforeDeviceLock',
            'numberOfPastPinsRemembered',
            'passwordMaximumAttemptCount',
            'pinExpirationDays',
            'pinLowercaseLetters',
            'pinMinimumLength',
            'pinSpecialCharacters',
            'pinUppercaseLetters',
            'revokeOnMdmHandoffDisabled',
            'windowsHelloForBusinessBlocked',
            'assignments',
            'exemptAppLockerFiles',
            'protectedAppLockerFiles',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'assignments' | 'exemptAppLockerFiles' | 'protectedAppLockerFiles'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphWindowsInformationProtectionPolicyCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementWindowsInformationProtectionPolicies: t.procedure
    .input(MicrosoftGraphWindowsInformationProtectionPolicySchema)
    .output(MicrosoftGraphWindowsInformationProtectionPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementWindowsInformationProtectionPoliciesCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementWindowsInformationProtectionPoliciesWindowsInformationProtectionPolicyId:
    t.procedure
      .input(
        type({
          'windowsInformationProtectionPolicy-id': 'string',
          '$select?': type(
            type.enumerated(
              'id',
              'createdDateTime',
              'description',
              'displayName',
              'lastModifiedDateTime',
              'version',
              'azureRightsManagementServicesAllowed',
              'dataRecoveryCertificate',
              'enforcementLevel',
              'enterpriseDomain',
              'enterpriseInternalProxyServers',
              'enterpriseIPRanges',
              'enterpriseIPRangesAreAuthoritative',
              'enterpriseNetworkDomainNames',
              'enterpriseProtectedDomainNames',
              'enterpriseProxiedDomains',
              'enterpriseProxyServers',
              'enterpriseProxyServersAreAuthoritative',
              'exemptApps',
              'iconsVisible',
              'indexingEncryptedStoresOrItemsBlocked',
              'isAssigned',
              'neutralDomainResources',
              'protectedApps',
              'protectionUnderLockConfigRequired',
              'revokeOnUnenrollDisabled',
              'rightsManagementServicesTemplateId',
              'smbAutoEncryptedFileExtensions',
              'daysWithoutContactBeforeUnenroll',
              'mdmEnrollmentUrl',
              'minutesOfInactivityBeforeDeviceLock',
              'numberOfPastPinsRemembered',
              'passwordMaximumAttemptCount',
              'pinExpirationDays',
              'pinLowercaseLetters',
              'pinMinimumLength',
              'pinSpecialCharacters',
              'pinUppercaseLetters',
              'revokeOnMdmHandoffDisabled',
              'windowsHelloForBusinessBlocked',
              'assignments',
              'exemptAppLockerFiles',
              'protectedAppLockerFiles',
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type(
            "'*' | 'assignments' | 'exemptAppLockerFiles' | 'protectedAppLockerFiles'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphWindowsInformationProtectionPolicySchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementWindowsInformationProtectionPoliciesWindowsInformationProtectionPolicyId:
    t.procedure.input(type({ 'windowsInformationProtectionPolicy-id': 'string' })).mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceAppManagementWindowsInformationProtectionPoliciesWindowsInformationProtectionPolicyId:
    t.procedure
      .input(
        type({
          'windowsInformationProtectionPolicy-id': 'string',
          body: MicrosoftGraphWindowsInformationProtectionPolicySchema,
        }),
      )
      .output(MicrosoftGraphWindowsInformationProtectionPolicySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
})

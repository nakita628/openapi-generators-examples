import { Elysia, t } from 'elysia'
import {
  ASNSchema,
  ASNRangeSchema,
  ASNRangeRequestSchema,
  ASNRequestSchema,
  ASNSiteSchema,
  AggregateSchema,
  AggregateRequestSchema,
  AvailableASNSchema,
  AvailableIPSchema,
  AvailableIPRequestRequestSchema,
  AvailablePrefixSchema,
  AvailableVLANSchema,
  BackgroundTaskSchema,
  BackgroundTaskRequestSchema,
  BookmarkSchema,
  BookmarkRequestSchema,
  BriefASNSchema,
  BriefCableSchema,
  BriefCableBundleSchema,
  BriefCableBundleRequestSchema,
  BriefCircuitSchema,
  BriefCircuitGroupSchema,
  BriefCircuitGroupAssignmentSerializerSchema,
  BriefCircuitGroupRequestSchema,
  BriefCircuitRequestSchema,
  BriefCircuitTypeSchema,
  BriefCircuitTypeRequestSchema,
  BriefClusterSchema,
  BriefClusterGroupSchema,
  BriefClusterGroupRequestSchema,
  BriefClusterRequestSchema,
  BriefClusterTypeSchema,
  BriefClusterTypeRequestSchema,
  BriefConfigContextProfileSchema,
  BriefConfigContextProfileRequestSchema,
  BriefConfigTemplateSchema,
  BriefConfigTemplateRequestSchema,
  BriefContactSchema,
  BriefContactGroupSchema,
  BriefContactRequestSchema,
  BriefContactRoleSchema,
  BriefContactRoleRequestSchema,
  BriefCoolingIntakeSchema,
  BriefCoolingIntakeRequestSchema,
  BriefCoolingIntakeTemplateSchema,
  BriefCoolingIntakeTemplateRequestSchema,
  BriefCoolingSourceSchema,
  BriefCoolingSourceRequestSchema,
  BriefCustomFieldChoiceSetSchema,
  BriefCustomFieldChoiceSetRequestSchema,
  BriefDataFileSchema,
  BriefDataSourceSchema,
  BriefDataSourceRequestSchema,
  BriefDeviceSchema,
  BriefDeviceRequestSchema,
  BriefDeviceRoleSchema,
  BriefDeviceRoleRequestSchema,
  BriefDeviceTypeSchema,
  BriefDeviceTypeRequestSchema,
  BriefFHRPGroupSchema,
  BriefFHRPGroupRequestSchema,
  BriefGroupSchema,
  BriefIKEPolicySchema,
  BriefIKEPolicyRequestSchema,
  BriefIKEProposalSchema,
  BriefIPAddressSchema,
  BriefIPAddressRequestSchema,
  BriefIPSecPolicySchema,
  BriefIPSecPolicyRequestSchema,
  BriefIPSecProfileSchema,
  BriefIPSecProfileRequestSchema,
  BriefIPSecProposalSchema,
  BriefInterfaceSchema,
  BriefInterfaceRequestSchema,
  BriefInventoryItemRoleSchema,
  BriefInventoryItemRoleRequestSchema,
  BriefJobSchema,
  BriefL2VPNSchema,
  BriefL2VPNRequestSchema,
  BriefL2VPNTerminationSchema,
  BriefLocationSchema,
  BriefLocationRequestSchema,
  BriefMACAddressSchema,
  BriefMACAddressRequestSchema,
  BriefManufacturerSchema,
  BriefManufacturerRequestSchema,
  BriefModuleSchema,
  BriefModuleBayTypeSchema,
  BriefModuleRequestSchema,
  BriefModuleTypeSchema,
  BriefModuleTypeProfileSchema,
  BriefModuleTypeProfileRequestSchema,
  BriefModuleTypeRequestSchema,
  BriefObjectPermissionSchema,
  BriefOwnerSchema,
  BriefOwnerGroupSchema,
  BriefOwnerGroupRequestSchema,
  BriefOwnerRequestSchema,
  BriefPlatformSchema,
  BriefPlatformRequestSchema,
  BriefPowerPanelSchema,
  BriefPowerPanelRequestSchema,
  BriefPowerPortSchema,
  BriefPowerPortRequestSchema,
  BriefPowerPortTemplateSchema,
  BriefPowerPortTemplateRequestSchema,
  BriefProviderSchema,
  BriefProviderAccountSchema,
  BriefProviderAccountRequestSchema,
  BriefProviderNetworkSchema,
  BriefProviderNetworkRequestSchema,
  BriefProviderRequestSchema,
  BriefRIRSchema,
  BriefRIRRequestSchema,
  BriefRackSchema,
  BriefRackGroupSchema,
  BriefRackGroupRequestSchema,
  BriefRackRequestSchema,
  BriefRackRoleSchema,
  BriefRackRoleRequestSchema,
  BriefRackTypeSchema,
  BriefRackTypeRequestSchema,
  BriefRegionSchema,
  BriefRegionRequestSchema,
  BriefRoleSchema,
  BriefRoleRequestSchema,
  BriefRouteTargetSchema,
  BriefSiteSchema,
  BriefSiteGroupSchema,
  BriefSiteGroupRequestSchema,
  BriefSiteRequestSchema,
  BriefTagSchema,
  BriefTenantSchema,
  BriefTenantGroupSchema,
  BriefTenantGroupRequestSchema,
  BriefTenantRequestSchema,
  BriefTunnelSchema,
  BriefTunnelGroupSchema,
  BriefTunnelGroupRequestSchema,
  BriefTunnelRequestSchema,
  BriefUserSchema,
  BriefUserRequestSchema,
  BriefVLANSchema,
  BriefVLANGroupSchema,
  BriefVLANGroupRequestSchema,
  BriefVLANRequestSchema,
  BriefVLANTranslationPolicySchema,
  BriefVLANTranslationPolicyRequestSchema,
  BriefVLANTranslationRuleSchema,
  BriefVRFSchema,
  BriefVRFRequestSchema,
  BriefVirtualChassisSchema,
  BriefVirtualChassisRequestSchema,
  BriefVirtualCircuitSchema,
  BriefVirtualCircuitRequestSchema,
  BriefVirtualCircuitTypeSchema,
  BriefVirtualCircuitTypeRequestSchema,
  BriefVirtualDeviceContextSchema,
  BriefVirtualMachineSchema,
  BriefVirtualMachineRequestSchema,
  BriefVirtualMachineTypeSchema,
  BriefVirtualMachineTypeRequestSchema,
  BriefWirelessLANSchema,
  BriefWirelessLANGroupSchema,
  BriefWirelessLANGroupRequestSchema,
  BulkASNRangeRequestSchema,
  BulkASNRequestSchema,
  BulkAggregateRequestSchema,
  BulkBookmarkRequestSchema,
  BulkCableBundleRequestSchema,
  BulkCableRequestSchema,
  BulkCircuitGroupAssignmentRequestSchema,
  BulkCircuitGroupRequestSchema,
  BulkCircuitRequestSchema,
  BulkCircuitTerminationRequestSchema,
  BulkCircuitTypeRequestSchema,
  BulkClusterGroupRequestSchema,
  BulkClusterRequestSchema,
  BulkClusterTypeRequestSchema,
  BulkConfigContextProfileRequestSchema,
  BulkConfigContextRequestSchema,
  BulkConfigTemplateRequestSchema,
  BulkConsolePortRequestSchema,
  BulkConsolePortTemplateRequestSchema,
  BulkConsoleServerPortRequestSchema,
  BulkConsoleServerPortTemplateRequestSchema,
  BulkContactAssignmentRequestSchema,
  BulkContactGroupRequestSchema,
  BulkContactRequestSchema,
  BulkContactRoleRequestSchema,
  BulkCoolingFeedRequestSchema,
  BulkCoolingIntakeRequestSchema,
  BulkCoolingIntakeTemplateRequestSchema,
  BulkCoolingOutflowRequestSchema,
  BulkCoolingOutflowTemplateRequestSchema,
  BulkCoolingSourceRequestSchema,
  BulkCustomFieldChoiceSetRequestSchema,
  BulkCustomFieldRequestSchema,
  BulkCustomLinkRequestSchema,
  BulkDataSourceRequestSchema,
  BulkDeviceBayRequestSchema,
  BulkDeviceBayTemplateRequestSchema,
  BulkDeviceRequestSchema,
  BulkDeviceRoleRequestSchema,
  BulkDeviceTypeRequestSchema,
  BulkEventRuleRequestSchema,
  BulkExportTemplateRequestSchema,
  BulkFHRPGroupAssignmentRequestSchema,
  BulkFHRPGroupRequestSchema,
  BulkFrontPortRequestSchema,
  BulkFrontPortTemplateRequestSchema,
  BulkGroupRequestSchema,
  BulkIKEPolicyRequestSchema,
  BulkIKEProposalRequestSchema,
  BulkIPAddressRequestSchema,
  BulkIPRangeRequestSchema,
  BulkIPSecPolicyRequestSchema,
  BulkIPSecProfileRequestSchema,
  BulkIPSecProposalRequestSchema,
  BulkImageAttachmentRequestSchema,
  BulkInterfaceRequestSchema,
  BulkInterfaceTemplateRequestSchema,
  BulkInventoryItemRequestSchema,
  BulkInventoryItemRoleRequestSchema,
  BulkInventoryItemTemplateRequestSchema,
  BulkJournalEntryRequestSchema,
  BulkL2VPNRequestSchema,
  BulkL2VPNTerminationRequestSchema,
  BulkLocationRequestSchema,
  BulkMACAddressRequestSchema,
  BulkManufacturerRequestSchema,
  BulkModuleBayRequestSchema,
  BulkModuleBayTemplateRequestSchema,
  BulkModuleBayTypeRequestSchema,
  BulkModuleRequestSchema,
  BulkModuleTypeProfileRequestSchema,
  BulkModuleTypeRequestSchema,
  BulkNotificationGroupRequestSchema,
  BulkNotificationRequestSchema,
  BulkObjectPermissionRequestSchema,
  BulkOperationEntryErrorSchema,
  BulkOperationErrorSchema,
  BulkOwnerGroupRequestSchema,
  BulkOwnerRequestSchema,
  BulkPlatformRequestSchema,
  BulkPowerFeedRequestSchema,
  BulkPowerOutletRequestSchema,
  BulkPowerOutletTemplateRequestSchema,
  BulkPowerPanelRequestSchema,
  BulkPowerPortRequestSchema,
  BulkPowerPortTemplateRequestSchema,
  BulkPrefixRequestSchema,
  BulkProviderAccountRequestSchema,
  BulkProviderNetworkRequestSchema,
  BulkProviderRequestSchema,
  BulkRIRRequestSchema,
  BulkRackGroupRequestSchema,
  BulkRackRequestSchema,
  BulkRackReservationRequestSchema,
  BulkRackRoleRequestSchema,
  BulkRackTypeRequestSchema,
  BulkRearPortRequestSchema,
  BulkRearPortTemplateRequestSchema,
  BulkRegionRequestSchema,
  BulkRoleRequestSchema,
  BulkRouteTargetRequestSchema,
  BulkSavedFilterRequestSchema,
  BulkServiceRequestSchema,
  BulkServiceTemplateRequestSchema,
  BulkSiteGroupRequestSchema,
  BulkSiteRequestSchema,
  BulkSubscriptionRequestSchema,
  BulkTableConfigRequestSchema,
  BulkTagRequestSchema,
  BulkTenantGroupRequestSchema,
  BulkTenantRequestSchema,
  BulkTokenRequestSchema,
  BulkTunnelGroupRequestSchema,
  BulkTunnelRequestSchema,
  BulkTunnelTerminationRequestSchema,
  BulkUserRequestSchema,
  BulkVLANGroupRequestSchema,
  BulkVLANRequestSchema,
  BulkVLANTranslationPolicyRequestSchema,
  BulkVLANTranslationRuleRequestSchema,
  BulkVMInterfaceRequestSchema,
  BulkVRFRequestSchema,
  BulkVirtualChassisRequestSchema,
  BulkVirtualCircuitRequestSchema,
  BulkVirtualCircuitTerminationRequestSchema,
  BulkVirtualCircuitTypeRequestSchema,
  BulkVirtualDeviceContextRequestSchema,
  BulkVirtualDiskRequestSchema,
  BulkVirtualMachineRequestSchema,
  BulkVirtualMachineTypeRequestSchema,
  BulkWebhookRequestSchema,
  BulkWirelessLANGroupRequestSchema,
  BulkWirelessLANRequestSchema,
  BulkWirelessLinkRequestSchema,
  CableSchema,
  CableBundleSchema,
  CableBundleRequestSchema,
  CableRequestSchema,
  CableTerminationSchema,
  CircuitSchema,
  CircuitCircuitTerminationSchema,
  CircuitGroupSchema,
  CircuitGroupAssignmentSchema,
  CircuitGroupAssignmentRequestSchema,
  CircuitGroupRequestSchema,
  CircuitRequestSchema,
  CircuitTerminationSchema,
  CircuitTerminationRequestSchema,
  CircuitTypeSchema,
  CircuitTypeRequestSchema,
  ClusterSchema,
  ClusterGroupSchema,
  ClusterGroupRequestSchema,
  ClusterRequestSchema,
  ClusterTypeSchema,
  ClusterTypeRequestSchema,
  ConfigContextSchema,
  ConfigContextProfileSchema,
  ConfigContextProfileRequestSchema,
  ConfigContextRequestSchema,
  ConfigTemplateSchema,
  ConfigTemplateRequestSchema,
  ConsolePortSchema,
  ConsolePortRequestSchema,
  ConsolePortTemplateSchema,
  ConsolePortTemplateRequestSchema,
  ConsoleServerPortSchema,
  ConsoleServerPortRequestSchema,
  ConsoleServerPortTemplateSchema,
  ConsoleServerPortTemplateRequestSchema,
  ContactSchema,
  ContactAssignmentSchema,
  ContactAssignmentRequestSchema,
  ContactGroupSchema,
  ContactGroupRequestSchema,
  ContactRequestSchema,
  ContactRoleSchema,
  ContactRoleRequestSchema,
  CoolingFeedSchema,
  CoolingFeedRequestSchema,
  CoolingIntakeSchema,
  CoolingIntakeRequestSchema,
  CoolingIntakeTemplateSchema,
  CoolingIntakeTemplateRequestSchema,
  CoolingOutflowSchema,
  CoolingOutflowRequestSchema,
  CoolingOutflowTemplateSchema,
  CoolingOutflowTemplateRequestSchema,
  CoolingSourceSchema,
  CoolingSourceRequestSchema,
  CreateAvailablePrefixRequestSchema,
  CreateAvailableVLANRequestSchema,
  CustomFieldSchema,
  CustomFieldChoiceSetSchema,
  CustomFieldChoiceSetRequestSchema,
  CustomFieldRequestSchema,
  CustomLinkSchema,
  CustomLinkRequestSchema,
  DashboardSchema,
  DashboardRequestSchema,
  DataFileSchema,
  DataSourceSchema,
  DataSourceRequestSchema,
  DeviceSchema,
  DeviceBaySchema,
  DeviceBayRequestSchema,
  DeviceBayTemplateSchema,
  DeviceBayTemplateRequestSchema,
  DeviceRequestSchema,
  DeviceRoleSchema,
  DeviceRoleRequestSchema,
  DeviceTypeSchema,
  DeviceTypeRequestSchema,
  EventRuleSchema,
  EventRuleRequestSchema,
  ExportTemplateSchema,
  ExportTemplateRequestSchema,
  FHRPGroupSchema,
  FHRPGroupAssignmentSchema,
  FHRPGroupAssignmentRequestSchema,
  FHRPGroupRequestSchema,
  FrontPortSchema,
  FrontPortMappingSchema,
  FrontPortMappingRequestSchema,
  FrontPortRequestSchema,
  FrontPortTemplateSchema,
  FrontPortTemplateMappingSchema,
  FrontPortTemplateMappingRequestSchema,
  FrontPortTemplateRequestSchema,
  GenericObjectSchema,
  GenericObjectRequestSchema,
  GroupSchema,
  GroupRequestSchema,
  IKEPolicySchema,
  IKEPolicyRequestSchema,
  IKEProposalSchema,
  IKEProposalRequestSchema,
  IPAddressSchema,
  IPAddressRequestSchema,
  IPRangeSchema,
  IPRangeRequestSchema,
  IPSecPolicySchema,
  IPSecPolicyRequestSchema,
  IPSecProfileSchema,
  IPSecProfileRequestSchema,
  IPSecProposalSchema,
  IPSecProposalRequestSchema,
  ImageAttachmentSchema,
  ImageAttachmentRequestSchema,
  IntegerRangeSchema,
  IntegerRangeRequestSchema,
  InterfaceSchema,
  InterfaceRequestSchema,
  InterfaceTemplateSchema,
  InterfaceTemplateRequestSchema,
  InventoryItemSchema,
  InventoryItemRequestSchema,
  InventoryItemRoleSchema,
  InventoryItemRoleRequestSchema,
  InventoryItemTemplateSchema,
  InventoryItemTemplateRequestSchema,
  JobSchema,
  JournalEntrySchema,
  JournalEntryRequestSchema,
  L2VPNSchema,
  L2VPNRequestSchema,
  L2VPNTerminationSchema,
  L2VPNTerminationRequestSchema,
  LocationSchema,
  LocationRequestSchema,
  MACAddressSchema,
  MACAddressRequestSchema,
  ManufacturerSchema,
  ManufacturerRequestSchema,
  ModuleSchema,
  ModuleBaySchema,
  ModuleBayRequestSchema,
  ModuleBayTemplateSchema,
  ModuleBayTemplateRequestSchema,
  ModuleBayTypeSchema,
  ModuleBayTypeRequestSchema,
  ModuleRequestSchema,
  ModuleTypeSchema,
  ModuleTypeProfileSchema,
  ModuleTypeProfileRequestSchema,
  ModuleTypeRequestSchema,
  NestedContactGroupSchema,
  NestedContactGroupRequestSchema,
  NestedCoolingOutflowSchema,
  NestedCoolingOutflowRequestSchema,
  NestedDeviceSchema,
  NestedDeviceRequestSchema,
  NestedDeviceRoleSchema,
  NestedDeviceRoleRequestSchema,
  NestedGroupSchema,
  NestedIPAddressSchema,
  NestedIPAddressRequestSchema,
  NestedInterfaceSchema,
  NestedInterfaceRequestSchema,
  NestedInterfaceTemplateSchema,
  NestedInterfaceTemplateRequestSchema,
  NestedLocationSchema,
  NestedLocationRequestSchema,
  NestedModuleBaySchema,
  NestedModuleBayRequestSchema,
  NestedPlatformSchema,
  NestedPlatformRequestSchema,
  NestedProviderAccountSchema,
  NestedRegionSchema,
  NestedRegionRequestSchema,
  NestedSiteGroupSchema,
  NestedSiteGroupRequestSchema,
  NestedTagSchema,
  NestedTagRequestSchema,
  NestedTenantGroupSchema,
  NestedTenantGroupRequestSchema,
  NestedUserSchema,
  NestedVLANSchema,
  NestedVLANRequestSchema,
  NestedVMInterfaceSchema,
  NestedVMInterfaceRequestSchema,
  NestedVirtualMachineSchema,
  NestedWirelessLANGroupSchema,
  NestedWirelessLANGroupRequestSchema,
  NestedWirelessLinkSchema,
  NotificationSchema,
  NotificationGroupSchema,
  NotificationGroupRequestSchema,
  NotificationRequestSchema,
  ObjectChangeSchema,
  ObjectPermissionSchema,
  ObjectPermissionRequestSchema,
  ObjectTypeSchema,
  OwnerSchema,
  OwnerGroupSchema,
  OwnerGroupRequestSchema,
  OwnerRequestSchema,
  PaginatedASNListSchema,
  PaginatedASNRangeListSchema,
  PaginatedAggregateListSchema,
  PaginatedBookmarkListSchema,
  PaginatedCableBundleListSchema,
  PaginatedCableListSchema,
  PaginatedCableTerminationListSchema,
  PaginatedCircuitGroupAssignmentListSchema,
  PaginatedCircuitGroupListSchema,
  PaginatedCircuitListSchema,
  PaginatedCircuitTerminationListSchema,
  PaginatedCircuitTypeListSchema,
  PaginatedClusterGroupListSchema,
  PaginatedClusterListSchema,
  PaginatedClusterTypeListSchema,
  PaginatedConfigContextListSchema,
  PaginatedConfigContextProfileListSchema,
  PaginatedConfigTemplateListSchema,
  PaginatedConsolePortListSchema,
  PaginatedConsolePortTemplateListSchema,
  PaginatedConsoleServerPortListSchema,
  PaginatedConsoleServerPortTemplateListSchema,
  PaginatedContactAssignmentListSchema,
  PaginatedContactGroupListSchema,
  PaginatedContactListSchema,
  PaginatedContactRoleListSchema,
  PaginatedCoolingFeedListSchema,
  PaginatedCoolingIntakeListSchema,
  PaginatedCoolingIntakeTemplateListSchema,
  PaginatedCoolingOutflowListSchema,
  PaginatedCoolingOutflowTemplateListSchema,
  PaginatedCoolingSourceListSchema,
  PaginatedCustomFieldChoiceSetListSchema,
  PaginatedCustomFieldListSchema,
  PaginatedCustomLinkListSchema,
  PaginatedDataFileListSchema,
  PaginatedDataSourceListSchema,
  PaginatedDeviceBayListSchema,
  PaginatedDeviceBayTemplateListSchema,
  PaginatedDeviceListSchema,
  PaginatedDeviceRoleListSchema,
  PaginatedDeviceTypeListSchema,
  PaginatedEventRuleListSchema,
  PaginatedExportTemplateListSchema,
  PaginatedFHRPGroupAssignmentListSchema,
  PaginatedFHRPGroupListSchema,
  PaginatedFrontPortListSchema,
  PaginatedFrontPortTemplateListSchema,
  PaginatedGroupListSchema,
  PaginatedIKEPolicyListSchema,
  PaginatedIKEProposalListSchema,
  PaginatedIPAddressListSchema,
  PaginatedIPRangeListSchema,
  PaginatedIPSecPolicyListSchema,
  PaginatedIPSecProfileListSchema,
  PaginatedIPSecProposalListSchema,
  PaginatedImageAttachmentListSchema,
  PaginatedInterfaceListSchema,
  PaginatedInterfaceTemplateListSchema,
  PaginatedInventoryItemListSchema,
  PaginatedInventoryItemRoleListSchema,
  PaginatedInventoryItemTemplateListSchema,
  PaginatedJobListSchema,
  PaginatedJournalEntryListSchema,
  PaginatedL2VPNListSchema,
  PaginatedL2VPNTerminationListSchema,
  PaginatedLocationListSchema,
  PaginatedMACAddressListSchema,
  PaginatedManufacturerListSchema,
  PaginatedModuleBayListSchema,
  PaginatedModuleBayTemplateListSchema,
  PaginatedModuleBayTypeListSchema,
  PaginatedModuleListSchema,
  PaginatedModuleTypeListSchema,
  PaginatedModuleTypeProfileListSchema,
  PaginatedNotificationGroupListSchema,
  PaginatedNotificationListSchema,
  PaginatedObjectChangeListSchema,
  PaginatedObjectPermissionListSchema,
  PaginatedObjectTypeListSchema,
  PaginatedOwnerGroupListSchema,
  PaginatedOwnerListSchema,
  PaginatedPlatformListSchema,
  PaginatedPowerFeedListSchema,
  PaginatedPowerOutletListSchema,
  PaginatedPowerOutletTemplateListSchema,
  PaginatedPowerPanelListSchema,
  PaginatedPowerPortListSchema,
  PaginatedPowerPortTemplateListSchema,
  PaginatedPrefixListSchema,
  PaginatedProviderAccountListSchema,
  PaginatedProviderListSchema,
  PaginatedProviderNetworkListSchema,
  PaginatedRIRListSchema,
  PaginatedRackGroupListSchema,
  PaginatedRackListSchema,
  PaginatedRackReservationListSchema,
  PaginatedRackRoleListSchema,
  PaginatedRackTypeListSchema,
  PaginatedRackUnitListSchema,
  PaginatedRearPortListSchema,
  PaginatedRearPortTemplateListSchema,
  PaginatedRegionListSchema,
  PaginatedRoleListSchema,
  PaginatedRouteTargetListSchema,
  PaginatedSavedFilterListSchema,
  PaginatedScriptListSchema,
  PaginatedServiceListSchema,
  PaginatedServiceTemplateListSchema,
  PaginatedSiteGroupListSchema,
  PaginatedSiteListSchema,
  PaginatedSubscriptionListSchema,
  PaginatedTableConfigListSchema,
  PaginatedTagListSchema,
  PaginatedTaggedItemListSchema,
  PaginatedTenantGroupListSchema,
  PaginatedTenantListSchema,
  PaginatedTokenListSchema,
  PaginatedTunnelGroupListSchema,
  PaginatedTunnelListSchema,
  PaginatedTunnelTerminationListSchema,
  PaginatedUserListSchema,
  PaginatedVLANGroupListSchema,
  PaginatedVLANListSchema,
  PaginatedVLANTranslationPolicyListSchema,
  PaginatedVLANTranslationRuleListSchema,
  PaginatedVMInterfaceListSchema,
  PaginatedVRFListSchema,
  PaginatedVirtualChassisListSchema,
  PaginatedVirtualCircuitListSchema,
  PaginatedVirtualCircuitTerminationListSchema,
  PaginatedVirtualCircuitTypeListSchema,
  PaginatedVirtualDeviceContextListSchema,
  PaginatedVirtualDiskListSchema,
  PaginatedVirtualMachineListSchema,
  PaginatedVirtualMachineTypeListSchema,
  PaginatedWebhookListSchema,
  PaginatedWirelessLANGroupListSchema,
  PaginatedWirelessLANListSchema,
  PaginatedWirelessLinkListSchema,
  PatchedASNRangeRequestSchema,
  PatchedASNRequestSchema,
  PatchedBookmarkRequestSchema,
  PatchedBulkASNRangeRequestSchema,
  PatchedBulkASNRequestSchema,
  PatchedBulkAggregateRequestSchema,
  PatchedBulkBookmarkRequestSchema,
  PatchedBulkCableBundleRequestSchema,
  PatchedBulkCableRequestSchema,
  PatchedBulkCircuitGroupAssignmentRequestSchema,
  PatchedBulkCircuitGroupRequestSchema,
  PatchedBulkCircuitRequestSchema,
  PatchedBulkCircuitTerminationRequestSchema,
  PatchedBulkCircuitTypeRequestSchema,
  PatchedBulkClusterGroupRequestSchema,
  PatchedBulkClusterRequestSchema,
  PatchedBulkClusterTypeRequestSchema,
  PatchedBulkConfigContextProfileRequestSchema,
  PatchedBulkConfigContextRequestSchema,
  PatchedBulkConfigTemplateRequestSchema,
  PatchedBulkConsolePortRequestSchema,
  PatchedBulkConsolePortTemplateRequestSchema,
  PatchedBulkConsoleServerPortRequestSchema,
  PatchedBulkConsoleServerPortTemplateRequestSchema,
  PatchedBulkContactAssignmentRequestSchema,
  PatchedBulkContactGroupRequestSchema,
  PatchedBulkContactRequestSchema,
  PatchedBulkContactRoleRequestSchema,
  PatchedBulkCoolingFeedRequestSchema,
  PatchedBulkCoolingIntakeRequestSchema,
  PatchedBulkCoolingIntakeTemplateRequestSchema,
  PatchedBulkCoolingOutflowRequestSchema,
  PatchedBulkCoolingOutflowTemplateRequestSchema,
  PatchedBulkCoolingSourceRequestSchema,
  PatchedBulkCustomFieldChoiceSetRequestSchema,
  PatchedBulkCustomFieldRequestSchema,
  PatchedBulkCustomLinkRequestSchema,
  PatchedBulkDataSourceRequestSchema,
  PatchedBulkDeviceBayRequestSchema,
  PatchedBulkDeviceBayTemplateRequestSchema,
  PatchedBulkDeviceRequestSchema,
  PatchedBulkDeviceRoleRequestSchema,
  PatchedBulkDeviceTypeRequestSchema,
  PatchedBulkEventRuleRequestSchema,
  PatchedBulkExportTemplateRequestSchema,
  PatchedBulkFHRPGroupAssignmentRequestSchema,
  PatchedBulkFHRPGroupRequestSchema,
  PatchedBulkFrontPortRequestSchema,
  PatchedBulkFrontPortTemplateRequestSchema,
  PatchedBulkGroupRequestSchema,
  PatchedBulkIKEPolicyRequestSchema,
  PatchedBulkIKEProposalRequestSchema,
  PatchedBulkIPAddressRequestSchema,
  PatchedBulkIPRangeRequestSchema,
  PatchedBulkIPSecPolicyRequestSchema,
  PatchedBulkIPSecProfileRequestSchema,
  PatchedBulkIPSecProposalRequestSchema,
  PatchedBulkImageAttachmentRequestSchema,
  PatchedBulkInterfaceRequestSchema,
  PatchedBulkInterfaceTemplateRequestSchema,
  PatchedBulkInventoryItemRequestSchema,
  PatchedBulkInventoryItemRoleRequestSchema,
  PatchedBulkInventoryItemTemplateRequestSchema,
  PatchedBulkJournalEntryRequestSchema,
  PatchedBulkL2VPNRequestSchema,
  PatchedBulkL2VPNTerminationRequestSchema,
  PatchedBulkLocationRequestSchema,
  PatchedBulkMACAddressRequestSchema,
  PatchedBulkManufacturerRequestSchema,
  PatchedBulkModuleBayRequestSchema,
  PatchedBulkModuleBayTemplateRequestSchema,
  PatchedBulkModuleBayTypeRequestSchema,
  PatchedBulkModuleRequestSchema,
  PatchedBulkModuleTypeProfileRequestSchema,
  PatchedBulkModuleTypeRequestSchema,
  PatchedBulkNotificationGroupRequestSchema,
  PatchedBulkNotificationRequestSchema,
  PatchedBulkObjectPermissionRequestSchema,
  PatchedBulkOwnerGroupRequestSchema,
  PatchedBulkOwnerRequestSchema,
  PatchedBulkPlatformRequestSchema,
  PatchedBulkPowerFeedRequestSchema,
  PatchedBulkPowerOutletRequestSchema,
  PatchedBulkPowerOutletTemplateRequestSchema,
  PatchedBulkPowerPanelRequestSchema,
  PatchedBulkPowerPortRequestSchema,
  PatchedBulkPowerPortTemplateRequestSchema,
  PatchedBulkPrefixRequestSchema,
  PatchedBulkProviderAccountRequestSchema,
  PatchedBulkProviderNetworkRequestSchema,
  PatchedBulkProviderRequestSchema,
  PatchedBulkRIRRequestSchema,
  PatchedBulkRackGroupRequestSchema,
  PatchedBulkRackRequestSchema,
  PatchedBulkRackReservationRequestSchema,
  PatchedBulkRackRoleRequestSchema,
  PatchedBulkRackTypeRequestSchema,
  PatchedBulkRearPortRequestSchema,
  PatchedBulkRearPortTemplateRequestSchema,
  PatchedBulkRegionRequestSchema,
  PatchedBulkRoleRequestSchema,
  PatchedBulkRouteTargetRequestSchema,
  PatchedBulkSavedFilterRequestSchema,
  PatchedBulkServiceRequestSchema,
  PatchedBulkServiceTemplateRequestSchema,
  PatchedBulkSiteGroupRequestSchema,
  PatchedBulkSiteRequestSchema,
  PatchedBulkSubscriptionRequestSchema,
  PatchedBulkTableConfigRequestSchema,
  PatchedBulkTagRequestSchema,
  PatchedBulkTenantGroupRequestSchema,
  PatchedBulkTenantRequestSchema,
  PatchedBulkTokenRequestSchema,
  PatchedBulkTunnelGroupRequestSchema,
  PatchedBulkTunnelRequestSchema,
  PatchedBulkTunnelTerminationRequestSchema,
  PatchedBulkUserRequestSchema,
  PatchedBulkVLANGroupRequestSchema,
  PatchedBulkVLANRequestSchema,
  PatchedBulkVLANTranslationPolicyRequestSchema,
  PatchedBulkVLANTranslationRuleRequestSchema,
  PatchedBulkVMInterfaceRequestSchema,
  PatchedBulkVRFRequestSchema,
  PatchedBulkVirtualChassisRequestSchema,
  PatchedBulkVirtualCircuitRequestSchema,
  PatchedBulkVirtualCircuitTerminationRequestSchema,
  PatchedBulkVirtualCircuitTypeRequestSchema,
  PatchedBulkVirtualDeviceContextRequestSchema,
  PatchedBulkVirtualDiskRequestSchema,
  PatchedBulkVirtualMachineRequestSchema,
  PatchedBulkVirtualMachineTypeRequestSchema,
  PatchedBulkWebhookRequestSchema,
  PatchedBulkWirelessLANGroupRequestSchema,
  PatchedBulkWirelessLANRequestSchema,
  PatchedBulkWirelessLinkRequestSchema,
  PatchedCableBundleRequestSchema,
  PatchedCircuitGroupRequestSchema,
  PatchedCircuitTerminationRequestSchema,
  PatchedCircuitTypeRequestSchema,
  PatchedClusterGroupRequestSchema,
  PatchedClusterTypeRequestSchema,
  PatchedConfigContextProfileRequestSchema,
  PatchedConfigContextRequestSchema,
  PatchedConfigTemplateRequestSchema,
  PatchedContactRequestSchema,
  PatchedContactRoleRequestSchema,
  PatchedCustomLinkRequestSchema,
  PatchedDashboardRequestSchema,
  PatchedDeviceBayRequestSchema,
  PatchedDeviceBayTemplateRequestSchema,
  PatchedExportTemplateRequestSchema,
  PatchedFHRPGroupAssignmentRequestSchema,
  PatchedFHRPGroupRequestSchema,
  PatchedGroupRequestSchema,
  PatchedImageAttachmentRequestSchema,
  PatchedInventoryItemRoleRequestSchema,
  PatchedInventoryItemTemplateRequestSchema,
  PatchedL2VPNTerminationRequestSchema,
  PatchedMACAddressRequestSchema,
  PatchedManufacturerRequestSchema,
  PatchedModuleBayRequestSchema,
  PatchedModuleBayTemplateRequestSchema,
  PatchedModuleBayTypeRequestSchema,
  PatchedModuleTypeProfileRequestSchema,
  PatchedNotificationGroupRequestSchema,
  PatchedNotificationRequestSchema,
  PatchedObjectPermissionRequestSchema,
  PatchedOwnerGroupRequestSchema,
  PatchedOwnerRequestSchema,
  PatchedPowerPanelRequestSchema,
  PatchedProviderAccountRequestSchema,
  PatchedProviderNetworkRequestSchema,
  PatchedProviderRequestSchema,
  PatchedRIRRequestSchema,
  PatchedRackGroupRequestSchema,
  PatchedRackRoleRequestSchema,
  PatchedRoleRequestSchema,
  PatchedRouteTargetRequestSchema,
  PatchedSavedFilterRequestSchema,
  PatchedScriptModuleRequestSchema,
  PatchedSubscriptionRequestSchema,
  PatchedTableConfigRequestSchema,
  PatchedTagRequestSchema,
  PatchedTenantRequestSchema,
  PatchedTokenRequestSchema,
  PatchedTunnelGroupRequestSchema,
  PatchedUserRequestSchema,
  PatchedVLANGroupRequestSchema,
  PatchedVLANTranslationPolicyRequestSchema,
  PatchedVLANTranslationRuleRequestSchema,
  PatchedVRFRequestSchema,
  PatchedVirtualCircuitTypeRequestSchema,
  PatchedVirtualDiskRequestSchema,
  PatchedVirtualMachineTypeRequestSchema,
  PatchedWebhookRequestSchema,
  PatchedWritableAggregateRequestSchema,
  PatchedWritableCableRequestSchema,
  PatchedWritableCircuitGroupAssignmentRequestSchema,
  PatchedWritableCircuitRequestSchema,
  PatchedWritableClusterRequestSchema,
  PatchedWritableConsolePortRequestSchema,
  PatchedWritableConsolePortTemplateRequestSchema,
  PatchedWritableConsoleServerPortRequestSchema,
  PatchedWritableConsoleServerPortTemplateRequestSchema,
  PatchedWritableContactAssignmentRequestSchema,
  PatchedWritableContactGroupRequestSchema,
  PatchedWritableCoolingFeedRequestSchema,
  PatchedWritableCoolingIntakeRequestSchema,
  PatchedWritableCoolingIntakeTemplateRequestSchema,
  PatchedWritableCoolingOutflowRequestSchema,
  PatchedWritableCoolingOutflowTemplateRequestSchema,
  PatchedWritableCoolingSourceRequestSchema,
  PatchedWritableCustomFieldChoiceSetRequestSchema,
  PatchedWritableCustomFieldRequestSchema,
  PatchedWritableDataSourceRequestSchema,
  PatchedWritableDeviceRequestSchema,
  PatchedWritableDeviceRoleRequestSchema,
  PatchedWritableDeviceTypeRequestSchema,
  PatchedWritableEventRuleRequestSchema,
  PatchedWritableFrontPortRequestSchema,
  PatchedWritableFrontPortTemplateRequestSchema,
  PatchedWritableIKEPolicyRequestSchema,
  PatchedWritableIKEProposalRequestSchema,
  PatchedWritableIPAddressRequestSchema,
  PatchedWritableIPRangeRequestSchema,
  PatchedWritableIPSecPolicyRequestSchema,
  PatchedWritableIPSecProfileRequestSchema,
  PatchedWritableIPSecProposalRequestSchema,
  PatchedWritableInterfaceRequestSchema,
  PatchedWritableInterfaceTemplateRequestSchema,
  PatchedWritableInventoryItemRequestSchema,
  PatchedWritableJournalEntryRequestSchema,
  PatchedWritableL2VPNRequestSchema,
  PatchedWritableLocationRequestSchema,
  PatchedWritableModuleRequestSchema,
  PatchedWritableModuleTypeRequestSchema,
  PatchedWritablePlatformRequestSchema,
  PatchedWritablePowerFeedRequestSchema,
  PatchedWritablePowerOutletRequestSchema,
  PatchedWritablePowerOutletTemplateRequestSchema,
  PatchedWritablePowerPortRequestSchema,
  PatchedWritablePowerPortTemplateRequestSchema,
  PatchedWritablePrefixRequestSchema,
  PatchedWritableRackRequestSchema,
  PatchedWritableRackReservationRequestSchema,
  PatchedWritableRackTypeRequestSchema,
  PatchedWritableRearPortRequestSchema,
  PatchedWritableRearPortTemplateRequestSchema,
  PatchedWritableRegionRequestSchema,
  PatchedWritableServiceRequestSchema,
  PatchedWritableServiceTemplateRequestSchema,
  PatchedWritableSiteGroupRequestSchema,
  PatchedWritableSiteRequestSchema,
  PatchedWritableTenantGroupRequestSchema,
  PatchedWritableTunnelRequestSchema,
  PatchedWritableTunnelTerminationRequestSchema,
  PatchedWritableVLANRequestSchema,
  PatchedWritableVMInterfaceRequestSchema,
  PatchedWritableVirtualChassisRequestSchema,
  PatchedWritableVirtualCircuitRequestSchema,
  PatchedWritableVirtualCircuitTerminationRequestSchema,
  PatchedWritableVirtualDeviceContextRequestSchema,
  PatchedWritableVirtualMachineRequestSchema,
  PatchedWritableWirelessLANGroupRequestSchema,
  PatchedWritableWirelessLANRequestSchema,
  PatchedWritableWirelessLinkRequestSchema,
  PlatformSchema,
  PlatformRequestSchema,
  PowerFeedSchema,
  PowerFeedRequestSchema,
  PowerOutletSchema,
  PowerOutletRequestSchema,
  PowerOutletTemplateSchema,
  PowerOutletTemplateRequestSchema,
  PowerPanelSchema,
  PowerPanelRequestSchema,
  PowerPortSchema,
  PowerPortRequestSchema,
  PowerPortTemplateSchema,
  PowerPortTemplateRequestSchema,
  PrefixSchema,
  PrefixRequestSchema,
  ProviderSchema,
  ProviderAccountSchema,
  ProviderAccountRequestSchema,
  ProviderNetworkSchema,
  ProviderNetworkRequestSchema,
  ProviderRequestSchema,
  RIRSchema,
  RIRRequestSchema,
  RackSchema,
  RackGroupSchema,
  RackGroupRequestSchema,
  RackRequestSchema,
  RackReservationSchema,
  RackReservationRequestSchema,
  RackRoleSchema,
  RackRoleRequestSchema,
  RackTypeSchema,
  RackTypeRequestSchema,
  RackUnitSchema,
  RearPortSchema,
  RearPortMappingSchema,
  RearPortMappingRequestSchema,
  RearPortRequestSchema,
  RearPortTemplateSchema,
  RearPortTemplateMappingSchema,
  RearPortTemplateMappingRequestSchema,
  RearPortTemplateRequestSchema,
  RegionSchema,
  RegionRequestSchema,
  RenderConfigInputRequestSchema,
  RenderedConfigSchema,
  RoleSchema,
  RoleRequestSchema,
  RouteTargetSchema,
  RouteTargetRequestSchema,
  SavedFilterSchema,
  SavedFilterRequestSchema,
  ScriptSchema,
  ScriptDetailSchema,
  ScriptInputRequestSchema,
  ScriptModuleSchema,
  ScriptModuleRequestSchema,
  ServiceSchema,
  ServiceRequestSchema,
  ServiceTemplateSchema,
  ServiceTemplateRequestSchema,
  SiteSchema,
  SiteGroupSchema,
  SiteGroupRequestSchema,
  SiteRequestSchema,
  SubscriptionSchema,
  SubscriptionRequestSchema,
  TableConfigSchema,
  TableConfigRequestSchema,
  TagSchema,
  TagRequestSchema,
  TaggedItemSchema,
  TenantSchema,
  TenantGroupSchema,
  TenantGroupRequestSchema,
  TenantRequestSchema,
  TokenSchema,
  TokenProvisionSchema,
  TokenProvisionRequestSchema,
  TokenRequestSchema,
  TunnelSchema,
  TunnelGroupSchema,
  TunnelGroupRequestSchema,
  TunnelRequestSchema,
  TunnelTerminationSchema,
  TunnelTerminationRequestSchema,
  UserSchema,
  UserRequestSchema,
  VLANSchema,
  VLANGroupSchema,
  VLANGroupRequestSchema,
  VLANRequestSchema,
  VLANTranslationPolicySchema,
  VLANTranslationPolicyRequestSchema,
  VLANTranslationRuleSchema,
  VLANTranslationRuleRequestSchema,
  VMInterfaceSchema,
  VMInterfaceRequestSchema,
  VRFSchema,
  VRFRequestSchema,
  VirtualChassisSchema,
  VirtualChassisRequestSchema,
  VirtualCircuitSchema,
  VirtualCircuitRequestSchema,
  VirtualCircuitTerminationSchema,
  VirtualCircuitTerminationRequestSchema,
  VirtualCircuitTypeSchema,
  VirtualCircuitTypeRequestSchema,
  VirtualDeviceContextSchema,
  VirtualDeviceContextRequestSchema,
  VirtualDiskSchema,
  VirtualDiskRequestSchema,
  VirtualMachineSchema,
  VirtualMachineRequestSchema,
  VirtualMachineTypeSchema,
  VirtualMachineTypeRequestSchema,
  WebhookSchema,
  WebhookRequestSchema,
  WirelessLANSchema,
  WirelessLANGroupSchema,
  WirelessLANGroupRequestSchema,
  WirelessLANRequestSchema,
  WirelessLinkSchema,
  WirelessLinkRequestSchema,
  WritableAggregateRequestSchema,
  WritableCableRequestSchema,
  WritableCircuitGroupAssignmentRequestSchema,
  WritableCircuitRequestSchema,
  WritableClusterRequestSchema,
  WritableConsolePortRequestSchema,
  WritableConsolePortTemplateRequestSchema,
  WritableConsoleServerPortRequestSchema,
  WritableConsoleServerPortTemplateRequestSchema,
  WritableContactAssignmentRequestSchema,
  WritableContactGroupRequestSchema,
  WritableCoolingFeedRequestSchema,
  WritableCoolingIntakeRequestSchema,
  WritableCoolingIntakeTemplateRequestSchema,
  WritableCoolingOutflowRequestSchema,
  WritableCoolingOutflowTemplateRequestSchema,
  WritableCoolingSourceRequestSchema,
  WritableCustomFieldChoiceSetRequestSchema,
  WritableCustomFieldRequestSchema,
  WritableDataSourceRequestSchema,
  WritableDeviceRequestSchema,
  WritableDeviceRoleRequestSchema,
  WritableDeviceTypeRequestSchema,
  WritableEventRuleRequestSchema,
  WritableFrontPortRequestSchema,
  WritableFrontPortTemplateRequestSchema,
  WritableIKEPolicyRequestSchema,
  WritableIKEProposalRequestSchema,
  WritableIPAddressRequestSchema,
  WritableIPRangeRequestSchema,
  WritableIPSecPolicyRequestSchema,
  WritableIPSecProfileRequestSchema,
  WritableIPSecProposalRequestSchema,
  WritableInterfaceRequestSchema,
  WritableInterfaceTemplateRequestSchema,
  WritableInventoryItemRequestSchema,
  WritableJournalEntryRequestSchema,
  WritableL2VPNRequestSchema,
  WritableLocationRequestSchema,
  WritableModuleRequestSchema,
  WritableModuleTypeRequestSchema,
  WritablePlatformRequestSchema,
  WritablePowerFeedRequestSchema,
  WritablePowerOutletRequestSchema,
  WritablePowerOutletTemplateRequestSchema,
  WritablePowerPortRequestSchema,
  WritablePowerPortTemplateRequestSchema,
  WritablePrefixRequestSchema,
  WritableRackRequestSchema,
  WritableRackReservationRequestSchema,
  WritableRackTypeRequestSchema,
  WritableRearPortRequestSchema,
  WritableRearPortTemplateRequestSchema,
  WritableRegionRequestSchema,
  WritableServiceRequestSchema,
  WritableServiceTemplateRequestSchema,
  WritableSiteGroupRequestSchema,
  WritableSiteRequestSchema,
  WritableTenantGroupRequestSchema,
  WritableTunnelRequestSchema,
  WritableTunnelTerminationRequestSchema,
  WritableVLANRequestSchema,
  WritableVMInterfaceRequestSchema,
  WritableVirtualChassisRequestSchema,
  WritableVirtualCircuitRequestSchema,
  WritableVirtualCircuitTerminationRequestSchema,
  WritableVirtualDeviceContextRequestSchema,
  WritableVirtualMachineRequestSchema,
  WritableWirelessLANGroupRequestSchema,
  WritableWirelessLANRequestSchema,
  WritableWirelessLinkRequestSchema,
} from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({
    ASN: ASNSchema,
    ASNRange: ASNRangeSchema,
    ASNRangeRequest: ASNRangeRequestSchema,
    ASNRequest: ASNRequestSchema,
    ASNSite: ASNSiteSchema,
    Aggregate: AggregateSchema,
    AggregateRequest: AggregateRequestSchema,
    AvailableASN: AvailableASNSchema,
    AvailableIP: AvailableIPSchema,
    AvailableIPRequestRequest: AvailableIPRequestRequestSchema,
    AvailablePrefix: AvailablePrefixSchema,
    AvailableVLAN: AvailableVLANSchema,
    BackgroundTask: BackgroundTaskSchema,
    BackgroundTaskRequest: BackgroundTaskRequestSchema,
    Bookmark: BookmarkSchema,
    BookmarkRequest: BookmarkRequestSchema,
    BriefASN: BriefASNSchema,
    BriefCable: BriefCableSchema,
    BriefCableBundle: BriefCableBundleSchema,
    BriefCableBundleRequest: BriefCableBundleRequestSchema,
    BriefCircuit: BriefCircuitSchema,
    BriefCircuitGroup: BriefCircuitGroupSchema,
    BriefCircuitGroupAssignmentSerializer: BriefCircuitGroupAssignmentSerializerSchema,
    BriefCircuitGroupRequest: BriefCircuitGroupRequestSchema,
    BriefCircuitRequest: BriefCircuitRequestSchema,
    BriefCircuitType: BriefCircuitTypeSchema,
    BriefCircuitTypeRequest: BriefCircuitTypeRequestSchema,
    BriefCluster: BriefClusterSchema,
    BriefClusterGroup: BriefClusterGroupSchema,
    BriefClusterGroupRequest: BriefClusterGroupRequestSchema,
    BriefClusterRequest: BriefClusterRequestSchema,
    BriefClusterType: BriefClusterTypeSchema,
    BriefClusterTypeRequest: BriefClusterTypeRequestSchema,
    BriefConfigContextProfile: BriefConfigContextProfileSchema,
    BriefConfigContextProfileRequest: BriefConfigContextProfileRequestSchema,
    BriefConfigTemplate: BriefConfigTemplateSchema,
    BriefConfigTemplateRequest: BriefConfigTemplateRequestSchema,
    BriefContact: BriefContactSchema,
    BriefContactGroup: BriefContactGroupSchema,
    BriefContactRequest: BriefContactRequestSchema,
    BriefContactRole: BriefContactRoleSchema,
    BriefContactRoleRequest: BriefContactRoleRequestSchema,
    BriefCoolingIntake: BriefCoolingIntakeSchema,
    BriefCoolingIntakeRequest: BriefCoolingIntakeRequestSchema,
    BriefCoolingIntakeTemplate: BriefCoolingIntakeTemplateSchema,
    BriefCoolingIntakeTemplateRequest: BriefCoolingIntakeTemplateRequestSchema,
    BriefCoolingSource: BriefCoolingSourceSchema,
    BriefCoolingSourceRequest: BriefCoolingSourceRequestSchema,
    BriefCustomFieldChoiceSet: BriefCustomFieldChoiceSetSchema,
    BriefCustomFieldChoiceSetRequest: BriefCustomFieldChoiceSetRequestSchema,
    BriefDataFile: BriefDataFileSchema,
    BriefDataSource: BriefDataSourceSchema,
    BriefDataSourceRequest: BriefDataSourceRequestSchema,
    BriefDevice: BriefDeviceSchema,
    BriefDeviceRequest: BriefDeviceRequestSchema,
    BriefDeviceRole: BriefDeviceRoleSchema,
    BriefDeviceRoleRequest: BriefDeviceRoleRequestSchema,
    BriefDeviceType: BriefDeviceTypeSchema,
    BriefDeviceTypeRequest: BriefDeviceTypeRequestSchema,
    BriefFHRPGroup: BriefFHRPGroupSchema,
    BriefFHRPGroupRequest: BriefFHRPGroupRequestSchema,
    BriefGroup: BriefGroupSchema,
    BriefIKEPolicy: BriefIKEPolicySchema,
    BriefIKEPolicyRequest: BriefIKEPolicyRequestSchema,
    BriefIKEProposal: BriefIKEProposalSchema,
    BriefIPAddress: BriefIPAddressSchema,
    BriefIPAddressRequest: BriefIPAddressRequestSchema,
    BriefIPSecPolicy: BriefIPSecPolicySchema,
    BriefIPSecPolicyRequest: BriefIPSecPolicyRequestSchema,
    BriefIPSecProfile: BriefIPSecProfileSchema,
    BriefIPSecProfileRequest: BriefIPSecProfileRequestSchema,
    BriefIPSecProposal: BriefIPSecProposalSchema,
    BriefInterface: BriefInterfaceSchema,
    BriefInterfaceRequest: BriefInterfaceRequestSchema,
    BriefInventoryItemRole: BriefInventoryItemRoleSchema,
    BriefInventoryItemRoleRequest: BriefInventoryItemRoleRequestSchema,
    BriefJob: BriefJobSchema,
    BriefL2VPN: BriefL2VPNSchema,
    BriefL2VPNRequest: BriefL2VPNRequestSchema,
    BriefL2VPNTermination: BriefL2VPNTerminationSchema,
    BriefLocation: BriefLocationSchema,
    BriefLocationRequest: BriefLocationRequestSchema,
    BriefMACAddress: BriefMACAddressSchema,
    BriefMACAddressRequest: BriefMACAddressRequestSchema,
    BriefManufacturer: BriefManufacturerSchema,
    BriefManufacturerRequest: BriefManufacturerRequestSchema,
    BriefModule: BriefModuleSchema,
    BriefModuleBayType: BriefModuleBayTypeSchema,
    BriefModuleRequest: BriefModuleRequestSchema,
    BriefModuleType: BriefModuleTypeSchema,
    BriefModuleTypeProfile: BriefModuleTypeProfileSchema,
    BriefModuleTypeProfileRequest: BriefModuleTypeProfileRequestSchema,
    BriefModuleTypeRequest: BriefModuleTypeRequestSchema,
    BriefObjectPermission: BriefObjectPermissionSchema,
    BriefOwner: BriefOwnerSchema,
    BriefOwnerGroup: BriefOwnerGroupSchema,
    BriefOwnerGroupRequest: BriefOwnerGroupRequestSchema,
    BriefOwnerRequest: BriefOwnerRequestSchema,
    BriefPlatform: BriefPlatformSchema,
    BriefPlatformRequest: BriefPlatformRequestSchema,
    BriefPowerPanel: BriefPowerPanelSchema,
    BriefPowerPanelRequest: BriefPowerPanelRequestSchema,
    BriefPowerPort: BriefPowerPortSchema,
    BriefPowerPortRequest: BriefPowerPortRequestSchema,
    BriefPowerPortTemplate: BriefPowerPortTemplateSchema,
    BriefPowerPortTemplateRequest: BriefPowerPortTemplateRequestSchema,
    BriefProvider: BriefProviderSchema,
    BriefProviderAccount: BriefProviderAccountSchema,
    BriefProviderAccountRequest: BriefProviderAccountRequestSchema,
    BriefProviderNetwork: BriefProviderNetworkSchema,
    BriefProviderNetworkRequest: BriefProviderNetworkRequestSchema,
    BriefProviderRequest: BriefProviderRequestSchema,
    BriefRIR: BriefRIRSchema,
    BriefRIRRequest: BriefRIRRequestSchema,
    BriefRack: BriefRackSchema,
    BriefRackGroup: BriefRackGroupSchema,
    BriefRackGroupRequest: BriefRackGroupRequestSchema,
    BriefRackRequest: BriefRackRequestSchema,
    BriefRackRole: BriefRackRoleSchema,
    BriefRackRoleRequest: BriefRackRoleRequestSchema,
    BriefRackType: BriefRackTypeSchema,
    BriefRackTypeRequest: BriefRackTypeRequestSchema,
    BriefRegion: BriefRegionSchema,
    BriefRegionRequest: BriefRegionRequestSchema,
    BriefRole: BriefRoleSchema,
    BriefRoleRequest: BriefRoleRequestSchema,
    BriefRouteTarget: BriefRouteTargetSchema,
    BriefSite: BriefSiteSchema,
    BriefSiteGroup: BriefSiteGroupSchema,
    BriefSiteGroupRequest: BriefSiteGroupRequestSchema,
    BriefSiteRequest: BriefSiteRequestSchema,
    BriefTag: BriefTagSchema,
    BriefTenant: BriefTenantSchema,
    BriefTenantGroup: BriefTenantGroupSchema,
    BriefTenantGroupRequest: BriefTenantGroupRequestSchema,
    BriefTenantRequest: BriefTenantRequestSchema,
    BriefTunnel: BriefTunnelSchema,
    BriefTunnelGroup: BriefTunnelGroupSchema,
    BriefTunnelGroupRequest: BriefTunnelGroupRequestSchema,
    BriefTunnelRequest: BriefTunnelRequestSchema,
    BriefUser: BriefUserSchema,
    BriefUserRequest: BriefUserRequestSchema,
    BriefVLAN: BriefVLANSchema,
    BriefVLANGroup: BriefVLANGroupSchema,
    BriefVLANGroupRequest: BriefVLANGroupRequestSchema,
    BriefVLANRequest: BriefVLANRequestSchema,
    BriefVLANTranslationPolicy: BriefVLANTranslationPolicySchema,
    BriefVLANTranslationPolicyRequest: BriefVLANTranslationPolicyRequestSchema,
    BriefVLANTranslationRule: BriefVLANTranslationRuleSchema,
    BriefVRF: BriefVRFSchema,
    BriefVRFRequest: BriefVRFRequestSchema,
    BriefVirtualChassis: BriefVirtualChassisSchema,
    BriefVirtualChassisRequest: BriefVirtualChassisRequestSchema,
    BriefVirtualCircuit: BriefVirtualCircuitSchema,
    BriefVirtualCircuitRequest: BriefVirtualCircuitRequestSchema,
    BriefVirtualCircuitType: BriefVirtualCircuitTypeSchema,
    BriefVirtualCircuitTypeRequest: BriefVirtualCircuitTypeRequestSchema,
    BriefVirtualDeviceContext: BriefVirtualDeviceContextSchema,
    BriefVirtualMachine: BriefVirtualMachineSchema,
    BriefVirtualMachineRequest: BriefVirtualMachineRequestSchema,
    BriefVirtualMachineType: BriefVirtualMachineTypeSchema,
    BriefVirtualMachineTypeRequest: BriefVirtualMachineTypeRequestSchema,
    BriefWirelessLAN: BriefWirelessLANSchema,
    BriefWirelessLANGroup: BriefWirelessLANGroupSchema,
    BriefWirelessLANGroupRequest: BriefWirelessLANGroupRequestSchema,
    BulkASNRangeRequest: BulkASNRangeRequestSchema,
    BulkASNRequest: BulkASNRequestSchema,
    BulkAggregateRequest: BulkAggregateRequestSchema,
    BulkBookmarkRequest: BulkBookmarkRequestSchema,
    BulkCableBundleRequest: BulkCableBundleRequestSchema,
    BulkCableRequest: BulkCableRequestSchema,
    BulkCircuitGroupAssignmentRequest: BulkCircuitGroupAssignmentRequestSchema,
    BulkCircuitGroupRequest: BulkCircuitGroupRequestSchema,
    BulkCircuitRequest: BulkCircuitRequestSchema,
    BulkCircuitTerminationRequest: BulkCircuitTerminationRequestSchema,
    BulkCircuitTypeRequest: BulkCircuitTypeRequestSchema,
    BulkClusterGroupRequest: BulkClusterGroupRequestSchema,
    BulkClusterRequest: BulkClusterRequestSchema,
    BulkClusterTypeRequest: BulkClusterTypeRequestSchema,
    BulkConfigContextProfileRequest: BulkConfigContextProfileRequestSchema,
    BulkConfigContextRequest: BulkConfigContextRequestSchema,
    BulkConfigTemplateRequest: BulkConfigTemplateRequestSchema,
    BulkConsolePortRequest: BulkConsolePortRequestSchema,
    BulkConsolePortTemplateRequest: BulkConsolePortTemplateRequestSchema,
    BulkConsoleServerPortRequest: BulkConsoleServerPortRequestSchema,
    BulkConsoleServerPortTemplateRequest: BulkConsoleServerPortTemplateRequestSchema,
    BulkContactAssignmentRequest: BulkContactAssignmentRequestSchema,
    BulkContactGroupRequest: BulkContactGroupRequestSchema,
    BulkContactRequest: BulkContactRequestSchema,
    BulkContactRoleRequest: BulkContactRoleRequestSchema,
    BulkCoolingFeedRequest: BulkCoolingFeedRequestSchema,
    BulkCoolingIntakeRequest: BulkCoolingIntakeRequestSchema,
    BulkCoolingIntakeTemplateRequest: BulkCoolingIntakeTemplateRequestSchema,
    BulkCoolingOutflowRequest: BulkCoolingOutflowRequestSchema,
    BulkCoolingOutflowTemplateRequest: BulkCoolingOutflowTemplateRequestSchema,
    BulkCoolingSourceRequest: BulkCoolingSourceRequestSchema,
    BulkCustomFieldChoiceSetRequest: BulkCustomFieldChoiceSetRequestSchema,
    BulkCustomFieldRequest: BulkCustomFieldRequestSchema,
    BulkCustomLinkRequest: BulkCustomLinkRequestSchema,
    BulkDataSourceRequest: BulkDataSourceRequestSchema,
    BulkDeviceBayRequest: BulkDeviceBayRequestSchema,
    BulkDeviceBayTemplateRequest: BulkDeviceBayTemplateRequestSchema,
    BulkDeviceRequest: BulkDeviceRequestSchema,
    BulkDeviceRoleRequest: BulkDeviceRoleRequestSchema,
    BulkDeviceTypeRequest: BulkDeviceTypeRequestSchema,
    BulkEventRuleRequest: BulkEventRuleRequestSchema,
    BulkExportTemplateRequest: BulkExportTemplateRequestSchema,
    BulkFHRPGroupAssignmentRequest: BulkFHRPGroupAssignmentRequestSchema,
    BulkFHRPGroupRequest: BulkFHRPGroupRequestSchema,
    BulkFrontPortRequest: BulkFrontPortRequestSchema,
    BulkFrontPortTemplateRequest: BulkFrontPortTemplateRequestSchema,
    BulkGroupRequest: BulkGroupRequestSchema,
    BulkIKEPolicyRequest: BulkIKEPolicyRequestSchema,
    BulkIKEProposalRequest: BulkIKEProposalRequestSchema,
    BulkIPAddressRequest: BulkIPAddressRequestSchema,
    BulkIPRangeRequest: BulkIPRangeRequestSchema,
    BulkIPSecPolicyRequest: BulkIPSecPolicyRequestSchema,
    BulkIPSecProfileRequest: BulkIPSecProfileRequestSchema,
    BulkIPSecProposalRequest: BulkIPSecProposalRequestSchema,
    BulkImageAttachmentRequest: BulkImageAttachmentRequestSchema,
    BulkInterfaceRequest: BulkInterfaceRequestSchema,
    BulkInterfaceTemplateRequest: BulkInterfaceTemplateRequestSchema,
    BulkInventoryItemRequest: BulkInventoryItemRequestSchema,
    BulkInventoryItemRoleRequest: BulkInventoryItemRoleRequestSchema,
    BulkInventoryItemTemplateRequest: BulkInventoryItemTemplateRequestSchema,
    BulkJournalEntryRequest: BulkJournalEntryRequestSchema,
    BulkL2VPNRequest: BulkL2VPNRequestSchema,
    BulkL2VPNTerminationRequest: BulkL2VPNTerminationRequestSchema,
    BulkLocationRequest: BulkLocationRequestSchema,
    BulkMACAddressRequest: BulkMACAddressRequestSchema,
    BulkManufacturerRequest: BulkManufacturerRequestSchema,
    BulkModuleBayRequest: BulkModuleBayRequestSchema,
    BulkModuleBayTemplateRequest: BulkModuleBayTemplateRequestSchema,
    BulkModuleBayTypeRequest: BulkModuleBayTypeRequestSchema,
    BulkModuleRequest: BulkModuleRequestSchema,
    BulkModuleTypeProfileRequest: BulkModuleTypeProfileRequestSchema,
    BulkModuleTypeRequest: BulkModuleTypeRequestSchema,
    BulkNotificationGroupRequest: BulkNotificationGroupRequestSchema,
    BulkNotificationRequest: BulkNotificationRequestSchema,
    BulkObjectPermissionRequest: BulkObjectPermissionRequestSchema,
    BulkOperationEntryError: BulkOperationEntryErrorSchema,
    BulkOperationError: BulkOperationErrorSchema,
    BulkOwnerGroupRequest: BulkOwnerGroupRequestSchema,
    BulkOwnerRequest: BulkOwnerRequestSchema,
    BulkPlatformRequest: BulkPlatformRequestSchema,
    BulkPowerFeedRequest: BulkPowerFeedRequestSchema,
    BulkPowerOutletRequest: BulkPowerOutletRequestSchema,
    BulkPowerOutletTemplateRequest: BulkPowerOutletTemplateRequestSchema,
    BulkPowerPanelRequest: BulkPowerPanelRequestSchema,
    BulkPowerPortRequest: BulkPowerPortRequestSchema,
    BulkPowerPortTemplateRequest: BulkPowerPortTemplateRequestSchema,
    BulkPrefixRequest: BulkPrefixRequestSchema,
    BulkProviderAccountRequest: BulkProviderAccountRequestSchema,
    BulkProviderNetworkRequest: BulkProviderNetworkRequestSchema,
    BulkProviderRequest: BulkProviderRequestSchema,
    BulkRIRRequest: BulkRIRRequestSchema,
    BulkRackGroupRequest: BulkRackGroupRequestSchema,
    BulkRackRequest: BulkRackRequestSchema,
    BulkRackReservationRequest: BulkRackReservationRequestSchema,
    BulkRackRoleRequest: BulkRackRoleRequestSchema,
    BulkRackTypeRequest: BulkRackTypeRequestSchema,
    BulkRearPortRequest: BulkRearPortRequestSchema,
    BulkRearPortTemplateRequest: BulkRearPortTemplateRequestSchema,
    BulkRegionRequest: BulkRegionRequestSchema,
    BulkRoleRequest: BulkRoleRequestSchema,
    BulkRouteTargetRequest: BulkRouteTargetRequestSchema,
    BulkSavedFilterRequest: BulkSavedFilterRequestSchema,
    BulkServiceRequest: BulkServiceRequestSchema,
    BulkServiceTemplateRequest: BulkServiceTemplateRequestSchema,
    BulkSiteGroupRequest: BulkSiteGroupRequestSchema,
    BulkSiteRequest: BulkSiteRequestSchema,
    BulkSubscriptionRequest: BulkSubscriptionRequestSchema,
    BulkTableConfigRequest: BulkTableConfigRequestSchema,
    BulkTagRequest: BulkTagRequestSchema,
    BulkTenantGroupRequest: BulkTenantGroupRequestSchema,
    BulkTenantRequest: BulkTenantRequestSchema,
    BulkTokenRequest: BulkTokenRequestSchema,
    BulkTunnelGroupRequest: BulkTunnelGroupRequestSchema,
    BulkTunnelRequest: BulkTunnelRequestSchema,
    BulkTunnelTerminationRequest: BulkTunnelTerminationRequestSchema,
    BulkUserRequest: BulkUserRequestSchema,
    BulkVLANGroupRequest: BulkVLANGroupRequestSchema,
    BulkVLANRequest: BulkVLANRequestSchema,
    BulkVLANTranslationPolicyRequest: BulkVLANTranslationPolicyRequestSchema,
    BulkVLANTranslationRuleRequest: BulkVLANTranslationRuleRequestSchema,
    BulkVMInterfaceRequest: BulkVMInterfaceRequestSchema,
    BulkVRFRequest: BulkVRFRequestSchema,
    BulkVirtualChassisRequest: BulkVirtualChassisRequestSchema,
    BulkVirtualCircuitRequest: BulkVirtualCircuitRequestSchema,
    BulkVirtualCircuitTerminationRequest: BulkVirtualCircuitTerminationRequestSchema,
    BulkVirtualCircuitTypeRequest: BulkVirtualCircuitTypeRequestSchema,
    BulkVirtualDeviceContextRequest: BulkVirtualDeviceContextRequestSchema,
    BulkVirtualDiskRequest: BulkVirtualDiskRequestSchema,
    BulkVirtualMachineRequest: BulkVirtualMachineRequestSchema,
    BulkVirtualMachineTypeRequest: BulkVirtualMachineTypeRequestSchema,
    BulkWebhookRequest: BulkWebhookRequestSchema,
    BulkWirelessLANGroupRequest: BulkWirelessLANGroupRequestSchema,
    BulkWirelessLANRequest: BulkWirelessLANRequestSchema,
    BulkWirelessLinkRequest: BulkWirelessLinkRequestSchema,
    Cable: CableSchema,
    CableBundle: CableBundleSchema,
    CableBundleRequest: CableBundleRequestSchema,
    CableRequest: CableRequestSchema,
    CableTermination: CableTerminationSchema,
    Circuit: CircuitSchema,
    CircuitCircuitTermination: CircuitCircuitTerminationSchema,
    CircuitGroup: CircuitGroupSchema,
    CircuitGroupAssignment: CircuitGroupAssignmentSchema,
    CircuitGroupAssignmentRequest: CircuitGroupAssignmentRequestSchema,
    CircuitGroupRequest: CircuitGroupRequestSchema,
    CircuitRequest: CircuitRequestSchema,
    CircuitTermination: CircuitTerminationSchema,
    CircuitTerminationRequest: CircuitTerminationRequestSchema,
    CircuitType: CircuitTypeSchema,
    CircuitTypeRequest: CircuitTypeRequestSchema,
    Cluster: ClusterSchema,
    ClusterGroup: ClusterGroupSchema,
    ClusterGroupRequest: ClusterGroupRequestSchema,
    ClusterRequest: ClusterRequestSchema,
    ClusterType: ClusterTypeSchema,
    ClusterTypeRequest: ClusterTypeRequestSchema,
    ConfigContext: ConfigContextSchema,
    ConfigContextProfile: ConfigContextProfileSchema,
    ConfigContextProfileRequest: ConfigContextProfileRequestSchema,
    ConfigContextRequest: ConfigContextRequestSchema,
    ConfigTemplate: ConfigTemplateSchema,
    ConfigTemplateRequest: ConfigTemplateRequestSchema,
    ConsolePort: ConsolePortSchema,
    ConsolePortRequest: ConsolePortRequestSchema,
    ConsolePortTemplate: ConsolePortTemplateSchema,
    ConsolePortTemplateRequest: ConsolePortTemplateRequestSchema,
    ConsoleServerPort: ConsoleServerPortSchema,
    ConsoleServerPortRequest: ConsoleServerPortRequestSchema,
    ConsoleServerPortTemplate: ConsoleServerPortTemplateSchema,
    ConsoleServerPortTemplateRequest: ConsoleServerPortTemplateRequestSchema,
    Contact: ContactSchema,
    ContactAssignment: ContactAssignmentSchema,
    ContactAssignmentRequest: ContactAssignmentRequestSchema,
    ContactGroup: ContactGroupSchema,
    ContactGroupRequest: ContactGroupRequestSchema,
    ContactRequest: ContactRequestSchema,
    ContactRole: ContactRoleSchema,
    ContactRoleRequest: ContactRoleRequestSchema,
    CoolingFeed: CoolingFeedSchema,
    CoolingFeedRequest: CoolingFeedRequestSchema,
    CoolingIntake: CoolingIntakeSchema,
    CoolingIntakeRequest: CoolingIntakeRequestSchema,
    CoolingIntakeTemplate: CoolingIntakeTemplateSchema,
    CoolingIntakeTemplateRequest: CoolingIntakeTemplateRequestSchema,
    CoolingOutflow: CoolingOutflowSchema,
    CoolingOutflowRequest: CoolingOutflowRequestSchema,
    CoolingOutflowTemplate: CoolingOutflowTemplateSchema,
    CoolingOutflowTemplateRequest: CoolingOutflowTemplateRequestSchema,
    CoolingSource: CoolingSourceSchema,
    CoolingSourceRequest: CoolingSourceRequestSchema,
    CreateAvailablePrefixRequest: CreateAvailablePrefixRequestSchema,
    CreateAvailableVLANRequest: CreateAvailableVLANRequestSchema,
    CustomField: CustomFieldSchema,
    CustomFieldChoiceSet: CustomFieldChoiceSetSchema,
    CustomFieldChoiceSetRequest: CustomFieldChoiceSetRequestSchema,
    CustomFieldRequest: CustomFieldRequestSchema,
    CustomLink: CustomLinkSchema,
    CustomLinkRequest: CustomLinkRequestSchema,
    Dashboard: DashboardSchema,
    DashboardRequest: DashboardRequestSchema,
    DataFile: DataFileSchema,
    DataSource: DataSourceSchema,
    DataSourceRequest: DataSourceRequestSchema,
    Device: DeviceSchema,
    DeviceBay: DeviceBaySchema,
    DeviceBayRequest: DeviceBayRequestSchema,
    DeviceBayTemplate: DeviceBayTemplateSchema,
    DeviceBayTemplateRequest: DeviceBayTemplateRequestSchema,
    DeviceRequest: DeviceRequestSchema,
    DeviceRole: DeviceRoleSchema,
    DeviceRoleRequest: DeviceRoleRequestSchema,
    DeviceType: DeviceTypeSchema,
    DeviceTypeRequest: DeviceTypeRequestSchema,
    EventRule: EventRuleSchema,
    EventRuleRequest: EventRuleRequestSchema,
    ExportTemplate: ExportTemplateSchema,
    ExportTemplateRequest: ExportTemplateRequestSchema,
    FHRPGroup: FHRPGroupSchema,
    FHRPGroupAssignment: FHRPGroupAssignmentSchema,
    FHRPGroupAssignmentRequest: FHRPGroupAssignmentRequestSchema,
    FHRPGroupRequest: FHRPGroupRequestSchema,
    FrontPort: FrontPortSchema,
    FrontPortMapping: FrontPortMappingSchema,
    FrontPortMappingRequest: FrontPortMappingRequestSchema,
    FrontPortRequest: FrontPortRequestSchema,
    FrontPortTemplate: FrontPortTemplateSchema,
    FrontPortTemplateMapping: FrontPortTemplateMappingSchema,
    FrontPortTemplateMappingRequest: FrontPortTemplateMappingRequestSchema,
    FrontPortTemplateRequest: FrontPortTemplateRequestSchema,
    GenericObject: GenericObjectSchema,
    GenericObjectRequest: GenericObjectRequestSchema,
    Group: GroupSchema,
    GroupRequest: GroupRequestSchema,
    IKEPolicy: IKEPolicySchema,
    IKEPolicyRequest: IKEPolicyRequestSchema,
    IKEProposal: IKEProposalSchema,
    IKEProposalRequest: IKEProposalRequestSchema,
    IPAddress: IPAddressSchema,
    IPAddressRequest: IPAddressRequestSchema,
    IPRange: IPRangeSchema,
    IPRangeRequest: IPRangeRequestSchema,
    IPSecPolicy: IPSecPolicySchema,
    IPSecPolicyRequest: IPSecPolicyRequestSchema,
    IPSecProfile: IPSecProfileSchema,
    IPSecProfileRequest: IPSecProfileRequestSchema,
    IPSecProposal: IPSecProposalSchema,
    IPSecProposalRequest: IPSecProposalRequestSchema,
    ImageAttachment: ImageAttachmentSchema,
    ImageAttachmentRequest: ImageAttachmentRequestSchema,
    IntegerRange: IntegerRangeSchema,
    IntegerRangeRequest: IntegerRangeRequestSchema,
    Interface: InterfaceSchema,
    InterfaceRequest: InterfaceRequestSchema,
    InterfaceTemplate: InterfaceTemplateSchema,
    InterfaceTemplateRequest: InterfaceTemplateRequestSchema,
    InventoryItem: InventoryItemSchema,
    InventoryItemRequest: InventoryItemRequestSchema,
    InventoryItemRole: InventoryItemRoleSchema,
    InventoryItemRoleRequest: InventoryItemRoleRequestSchema,
    InventoryItemTemplate: InventoryItemTemplateSchema,
    InventoryItemTemplateRequest: InventoryItemTemplateRequestSchema,
    Job: JobSchema,
    JournalEntry: JournalEntrySchema,
    JournalEntryRequest: JournalEntryRequestSchema,
    L2VPN: L2VPNSchema,
    L2VPNRequest: L2VPNRequestSchema,
    L2VPNTermination: L2VPNTerminationSchema,
    L2VPNTerminationRequest: L2VPNTerminationRequestSchema,
    Location: LocationSchema,
    LocationRequest: LocationRequestSchema,
    MACAddress: MACAddressSchema,
    MACAddressRequest: MACAddressRequestSchema,
    Manufacturer: ManufacturerSchema,
    ManufacturerRequest: ManufacturerRequestSchema,
    Module: ModuleSchema,
    ModuleBay: ModuleBaySchema,
    ModuleBayRequest: ModuleBayRequestSchema,
    ModuleBayTemplate: ModuleBayTemplateSchema,
    ModuleBayTemplateRequest: ModuleBayTemplateRequestSchema,
    ModuleBayType: ModuleBayTypeSchema,
    ModuleBayTypeRequest: ModuleBayTypeRequestSchema,
    ModuleRequest: ModuleRequestSchema,
    ModuleType: ModuleTypeSchema,
    ModuleTypeProfile: ModuleTypeProfileSchema,
    ModuleTypeProfileRequest: ModuleTypeProfileRequestSchema,
    ModuleTypeRequest: ModuleTypeRequestSchema,
    NestedContactGroup: NestedContactGroupSchema,
    NestedContactGroupRequest: NestedContactGroupRequestSchema,
    NestedCoolingOutflow: NestedCoolingOutflowSchema,
    NestedCoolingOutflowRequest: NestedCoolingOutflowRequestSchema,
    NestedDevice: NestedDeviceSchema,
    NestedDeviceRequest: NestedDeviceRequestSchema,
    NestedDeviceRole: NestedDeviceRoleSchema,
    NestedDeviceRoleRequest: NestedDeviceRoleRequestSchema,
    NestedGroup: NestedGroupSchema,
    NestedIPAddress: NestedIPAddressSchema,
    NestedIPAddressRequest: NestedIPAddressRequestSchema,
    NestedInterface: NestedInterfaceSchema,
    NestedInterfaceRequest: NestedInterfaceRequestSchema,
    NestedInterfaceTemplate: NestedInterfaceTemplateSchema,
    NestedInterfaceTemplateRequest: NestedInterfaceTemplateRequestSchema,
    NestedLocation: NestedLocationSchema,
    NestedLocationRequest: NestedLocationRequestSchema,
    NestedModuleBay: NestedModuleBaySchema,
    NestedModuleBayRequest: NestedModuleBayRequestSchema,
    NestedPlatform: NestedPlatformSchema,
    NestedPlatformRequest: NestedPlatformRequestSchema,
    NestedProviderAccount: NestedProviderAccountSchema,
    NestedRegion: NestedRegionSchema,
    NestedRegionRequest: NestedRegionRequestSchema,
    NestedSiteGroup: NestedSiteGroupSchema,
    NestedSiteGroupRequest: NestedSiteGroupRequestSchema,
    NestedTag: NestedTagSchema,
    NestedTagRequest: NestedTagRequestSchema,
    NestedTenantGroup: NestedTenantGroupSchema,
    NestedTenantGroupRequest: NestedTenantGroupRequestSchema,
    NestedUser: NestedUserSchema,
    NestedVLAN: NestedVLANSchema,
    NestedVLANRequest: NestedVLANRequestSchema,
    NestedVMInterface: NestedVMInterfaceSchema,
    NestedVMInterfaceRequest: NestedVMInterfaceRequestSchema,
    NestedVirtualMachine: NestedVirtualMachineSchema,
    NestedWirelessLANGroup: NestedWirelessLANGroupSchema,
    NestedWirelessLANGroupRequest: NestedWirelessLANGroupRequestSchema,
    NestedWirelessLink: NestedWirelessLinkSchema,
    Notification: NotificationSchema,
    NotificationGroup: NotificationGroupSchema,
    NotificationGroupRequest: NotificationGroupRequestSchema,
    NotificationRequest: NotificationRequestSchema,
    ObjectChange: ObjectChangeSchema,
    ObjectPermission: ObjectPermissionSchema,
    ObjectPermissionRequest: ObjectPermissionRequestSchema,
    ObjectType: ObjectTypeSchema,
    Owner: OwnerSchema,
    OwnerGroup: OwnerGroupSchema,
    OwnerGroupRequest: OwnerGroupRequestSchema,
    OwnerRequest: OwnerRequestSchema,
    PaginatedASNList: PaginatedASNListSchema,
    PaginatedASNRangeList: PaginatedASNRangeListSchema,
    PaginatedAggregateList: PaginatedAggregateListSchema,
    PaginatedBookmarkList: PaginatedBookmarkListSchema,
    PaginatedCableBundleList: PaginatedCableBundleListSchema,
    PaginatedCableList: PaginatedCableListSchema,
    PaginatedCableTerminationList: PaginatedCableTerminationListSchema,
    PaginatedCircuitGroupAssignmentList: PaginatedCircuitGroupAssignmentListSchema,
    PaginatedCircuitGroupList: PaginatedCircuitGroupListSchema,
    PaginatedCircuitList: PaginatedCircuitListSchema,
    PaginatedCircuitTerminationList: PaginatedCircuitTerminationListSchema,
    PaginatedCircuitTypeList: PaginatedCircuitTypeListSchema,
    PaginatedClusterGroupList: PaginatedClusterGroupListSchema,
    PaginatedClusterList: PaginatedClusterListSchema,
    PaginatedClusterTypeList: PaginatedClusterTypeListSchema,
    PaginatedConfigContextList: PaginatedConfigContextListSchema,
    PaginatedConfigContextProfileList: PaginatedConfigContextProfileListSchema,
    PaginatedConfigTemplateList: PaginatedConfigTemplateListSchema,
    PaginatedConsolePortList: PaginatedConsolePortListSchema,
    PaginatedConsolePortTemplateList: PaginatedConsolePortTemplateListSchema,
    PaginatedConsoleServerPortList: PaginatedConsoleServerPortListSchema,
    PaginatedConsoleServerPortTemplateList: PaginatedConsoleServerPortTemplateListSchema,
    PaginatedContactAssignmentList: PaginatedContactAssignmentListSchema,
    PaginatedContactGroupList: PaginatedContactGroupListSchema,
    PaginatedContactList: PaginatedContactListSchema,
    PaginatedContactRoleList: PaginatedContactRoleListSchema,
    PaginatedCoolingFeedList: PaginatedCoolingFeedListSchema,
    PaginatedCoolingIntakeList: PaginatedCoolingIntakeListSchema,
    PaginatedCoolingIntakeTemplateList: PaginatedCoolingIntakeTemplateListSchema,
    PaginatedCoolingOutflowList: PaginatedCoolingOutflowListSchema,
    PaginatedCoolingOutflowTemplateList: PaginatedCoolingOutflowTemplateListSchema,
    PaginatedCoolingSourceList: PaginatedCoolingSourceListSchema,
    PaginatedCustomFieldChoiceSetList: PaginatedCustomFieldChoiceSetListSchema,
    PaginatedCustomFieldList: PaginatedCustomFieldListSchema,
    PaginatedCustomLinkList: PaginatedCustomLinkListSchema,
    PaginatedDataFileList: PaginatedDataFileListSchema,
    PaginatedDataSourceList: PaginatedDataSourceListSchema,
    PaginatedDeviceBayList: PaginatedDeviceBayListSchema,
    PaginatedDeviceBayTemplateList: PaginatedDeviceBayTemplateListSchema,
    PaginatedDeviceList: PaginatedDeviceListSchema,
    PaginatedDeviceRoleList: PaginatedDeviceRoleListSchema,
    PaginatedDeviceTypeList: PaginatedDeviceTypeListSchema,
    PaginatedEventRuleList: PaginatedEventRuleListSchema,
    PaginatedExportTemplateList: PaginatedExportTemplateListSchema,
    PaginatedFHRPGroupAssignmentList: PaginatedFHRPGroupAssignmentListSchema,
    PaginatedFHRPGroupList: PaginatedFHRPGroupListSchema,
    PaginatedFrontPortList: PaginatedFrontPortListSchema,
    PaginatedFrontPortTemplateList: PaginatedFrontPortTemplateListSchema,
    PaginatedGroupList: PaginatedGroupListSchema,
    PaginatedIKEPolicyList: PaginatedIKEPolicyListSchema,
    PaginatedIKEProposalList: PaginatedIKEProposalListSchema,
    PaginatedIPAddressList: PaginatedIPAddressListSchema,
    PaginatedIPRangeList: PaginatedIPRangeListSchema,
    PaginatedIPSecPolicyList: PaginatedIPSecPolicyListSchema,
    PaginatedIPSecProfileList: PaginatedIPSecProfileListSchema,
    PaginatedIPSecProposalList: PaginatedIPSecProposalListSchema,
    PaginatedImageAttachmentList: PaginatedImageAttachmentListSchema,
    PaginatedInterfaceList: PaginatedInterfaceListSchema,
    PaginatedInterfaceTemplateList: PaginatedInterfaceTemplateListSchema,
    PaginatedInventoryItemList: PaginatedInventoryItemListSchema,
    PaginatedInventoryItemRoleList: PaginatedInventoryItemRoleListSchema,
    PaginatedInventoryItemTemplateList: PaginatedInventoryItemTemplateListSchema,
    PaginatedJobList: PaginatedJobListSchema,
    PaginatedJournalEntryList: PaginatedJournalEntryListSchema,
    PaginatedL2VPNList: PaginatedL2VPNListSchema,
    PaginatedL2VPNTerminationList: PaginatedL2VPNTerminationListSchema,
    PaginatedLocationList: PaginatedLocationListSchema,
    PaginatedMACAddressList: PaginatedMACAddressListSchema,
    PaginatedManufacturerList: PaginatedManufacturerListSchema,
    PaginatedModuleBayList: PaginatedModuleBayListSchema,
    PaginatedModuleBayTemplateList: PaginatedModuleBayTemplateListSchema,
    PaginatedModuleBayTypeList: PaginatedModuleBayTypeListSchema,
    PaginatedModuleList: PaginatedModuleListSchema,
    PaginatedModuleTypeList: PaginatedModuleTypeListSchema,
    PaginatedModuleTypeProfileList: PaginatedModuleTypeProfileListSchema,
    PaginatedNotificationGroupList: PaginatedNotificationGroupListSchema,
    PaginatedNotificationList: PaginatedNotificationListSchema,
    PaginatedObjectChangeList: PaginatedObjectChangeListSchema,
    PaginatedObjectPermissionList: PaginatedObjectPermissionListSchema,
    PaginatedObjectTypeList: PaginatedObjectTypeListSchema,
    PaginatedOwnerGroupList: PaginatedOwnerGroupListSchema,
    PaginatedOwnerList: PaginatedOwnerListSchema,
    PaginatedPlatformList: PaginatedPlatformListSchema,
    PaginatedPowerFeedList: PaginatedPowerFeedListSchema,
    PaginatedPowerOutletList: PaginatedPowerOutletListSchema,
    PaginatedPowerOutletTemplateList: PaginatedPowerOutletTemplateListSchema,
    PaginatedPowerPanelList: PaginatedPowerPanelListSchema,
    PaginatedPowerPortList: PaginatedPowerPortListSchema,
    PaginatedPowerPortTemplateList: PaginatedPowerPortTemplateListSchema,
    PaginatedPrefixList: PaginatedPrefixListSchema,
    PaginatedProviderAccountList: PaginatedProviderAccountListSchema,
    PaginatedProviderList: PaginatedProviderListSchema,
    PaginatedProviderNetworkList: PaginatedProviderNetworkListSchema,
    PaginatedRIRList: PaginatedRIRListSchema,
    PaginatedRackGroupList: PaginatedRackGroupListSchema,
    PaginatedRackList: PaginatedRackListSchema,
    PaginatedRackReservationList: PaginatedRackReservationListSchema,
    PaginatedRackRoleList: PaginatedRackRoleListSchema,
    PaginatedRackTypeList: PaginatedRackTypeListSchema,
    PaginatedRackUnitList: PaginatedRackUnitListSchema,
    PaginatedRearPortList: PaginatedRearPortListSchema,
    PaginatedRearPortTemplateList: PaginatedRearPortTemplateListSchema,
    PaginatedRegionList: PaginatedRegionListSchema,
    PaginatedRoleList: PaginatedRoleListSchema,
    PaginatedRouteTargetList: PaginatedRouteTargetListSchema,
    PaginatedSavedFilterList: PaginatedSavedFilterListSchema,
    PaginatedScriptList: PaginatedScriptListSchema,
    PaginatedServiceList: PaginatedServiceListSchema,
    PaginatedServiceTemplateList: PaginatedServiceTemplateListSchema,
    PaginatedSiteGroupList: PaginatedSiteGroupListSchema,
    PaginatedSiteList: PaginatedSiteListSchema,
    PaginatedSubscriptionList: PaginatedSubscriptionListSchema,
    PaginatedTableConfigList: PaginatedTableConfigListSchema,
    PaginatedTagList: PaginatedTagListSchema,
    PaginatedTaggedItemList: PaginatedTaggedItemListSchema,
    PaginatedTenantGroupList: PaginatedTenantGroupListSchema,
    PaginatedTenantList: PaginatedTenantListSchema,
    PaginatedTokenList: PaginatedTokenListSchema,
    PaginatedTunnelGroupList: PaginatedTunnelGroupListSchema,
    PaginatedTunnelList: PaginatedTunnelListSchema,
    PaginatedTunnelTerminationList: PaginatedTunnelTerminationListSchema,
    PaginatedUserList: PaginatedUserListSchema,
    PaginatedVLANGroupList: PaginatedVLANGroupListSchema,
    PaginatedVLANList: PaginatedVLANListSchema,
    PaginatedVLANTranslationPolicyList: PaginatedVLANTranslationPolicyListSchema,
    PaginatedVLANTranslationRuleList: PaginatedVLANTranslationRuleListSchema,
    PaginatedVMInterfaceList: PaginatedVMInterfaceListSchema,
    PaginatedVRFList: PaginatedVRFListSchema,
    PaginatedVirtualChassisList: PaginatedVirtualChassisListSchema,
    PaginatedVirtualCircuitList: PaginatedVirtualCircuitListSchema,
    PaginatedVirtualCircuitTerminationList: PaginatedVirtualCircuitTerminationListSchema,
    PaginatedVirtualCircuitTypeList: PaginatedVirtualCircuitTypeListSchema,
    PaginatedVirtualDeviceContextList: PaginatedVirtualDeviceContextListSchema,
    PaginatedVirtualDiskList: PaginatedVirtualDiskListSchema,
    PaginatedVirtualMachineList: PaginatedVirtualMachineListSchema,
    PaginatedVirtualMachineTypeList: PaginatedVirtualMachineTypeListSchema,
    PaginatedWebhookList: PaginatedWebhookListSchema,
    PaginatedWirelessLANGroupList: PaginatedWirelessLANGroupListSchema,
    PaginatedWirelessLANList: PaginatedWirelessLANListSchema,
    PaginatedWirelessLinkList: PaginatedWirelessLinkListSchema,
    PatchedASNRangeRequest: PatchedASNRangeRequestSchema,
    PatchedASNRequest: PatchedASNRequestSchema,
    PatchedBookmarkRequest: PatchedBookmarkRequestSchema,
    PatchedBulkASNRangeRequest: PatchedBulkASNRangeRequestSchema,
    PatchedBulkASNRequest: PatchedBulkASNRequestSchema,
    PatchedBulkAggregateRequest: PatchedBulkAggregateRequestSchema,
    PatchedBulkBookmarkRequest: PatchedBulkBookmarkRequestSchema,
    PatchedBulkCableBundleRequest: PatchedBulkCableBundleRequestSchema,
    PatchedBulkCableRequest: PatchedBulkCableRequestSchema,
    PatchedBulkCircuitGroupAssignmentRequest: PatchedBulkCircuitGroupAssignmentRequestSchema,
    PatchedBulkCircuitGroupRequest: PatchedBulkCircuitGroupRequestSchema,
    PatchedBulkCircuitRequest: PatchedBulkCircuitRequestSchema,
    PatchedBulkCircuitTerminationRequest: PatchedBulkCircuitTerminationRequestSchema,
    PatchedBulkCircuitTypeRequest: PatchedBulkCircuitTypeRequestSchema,
    PatchedBulkClusterGroupRequest: PatchedBulkClusterGroupRequestSchema,
    PatchedBulkClusterRequest: PatchedBulkClusterRequestSchema,
    PatchedBulkClusterTypeRequest: PatchedBulkClusterTypeRequestSchema,
    PatchedBulkConfigContextProfileRequest: PatchedBulkConfigContextProfileRequestSchema,
    PatchedBulkConfigContextRequest: PatchedBulkConfigContextRequestSchema,
    PatchedBulkConfigTemplateRequest: PatchedBulkConfigTemplateRequestSchema,
    PatchedBulkConsolePortRequest: PatchedBulkConsolePortRequestSchema,
    PatchedBulkConsolePortTemplateRequest: PatchedBulkConsolePortTemplateRequestSchema,
    PatchedBulkConsoleServerPortRequest: PatchedBulkConsoleServerPortRequestSchema,
    PatchedBulkConsoleServerPortTemplateRequest: PatchedBulkConsoleServerPortTemplateRequestSchema,
    PatchedBulkContactAssignmentRequest: PatchedBulkContactAssignmentRequestSchema,
    PatchedBulkContactGroupRequest: PatchedBulkContactGroupRequestSchema,
    PatchedBulkContactRequest: PatchedBulkContactRequestSchema,
    PatchedBulkContactRoleRequest: PatchedBulkContactRoleRequestSchema,
    PatchedBulkCoolingFeedRequest: PatchedBulkCoolingFeedRequestSchema,
    PatchedBulkCoolingIntakeRequest: PatchedBulkCoolingIntakeRequestSchema,
    PatchedBulkCoolingIntakeTemplateRequest: PatchedBulkCoolingIntakeTemplateRequestSchema,
    PatchedBulkCoolingOutflowRequest: PatchedBulkCoolingOutflowRequestSchema,
    PatchedBulkCoolingOutflowTemplateRequest: PatchedBulkCoolingOutflowTemplateRequestSchema,
    PatchedBulkCoolingSourceRequest: PatchedBulkCoolingSourceRequestSchema,
    PatchedBulkCustomFieldChoiceSetRequest: PatchedBulkCustomFieldChoiceSetRequestSchema,
    PatchedBulkCustomFieldRequest: PatchedBulkCustomFieldRequestSchema,
    PatchedBulkCustomLinkRequest: PatchedBulkCustomLinkRequestSchema,
    PatchedBulkDataSourceRequest: PatchedBulkDataSourceRequestSchema,
    PatchedBulkDeviceBayRequest: PatchedBulkDeviceBayRequestSchema,
    PatchedBulkDeviceBayTemplateRequest: PatchedBulkDeviceBayTemplateRequestSchema,
    PatchedBulkDeviceRequest: PatchedBulkDeviceRequestSchema,
    PatchedBulkDeviceRoleRequest: PatchedBulkDeviceRoleRequestSchema,
    PatchedBulkDeviceTypeRequest: PatchedBulkDeviceTypeRequestSchema,
    PatchedBulkEventRuleRequest: PatchedBulkEventRuleRequestSchema,
    PatchedBulkExportTemplateRequest: PatchedBulkExportTemplateRequestSchema,
    PatchedBulkFHRPGroupAssignmentRequest: PatchedBulkFHRPGroupAssignmentRequestSchema,
    PatchedBulkFHRPGroupRequest: PatchedBulkFHRPGroupRequestSchema,
    PatchedBulkFrontPortRequest: PatchedBulkFrontPortRequestSchema,
    PatchedBulkFrontPortTemplateRequest: PatchedBulkFrontPortTemplateRequestSchema,
    PatchedBulkGroupRequest: PatchedBulkGroupRequestSchema,
    PatchedBulkIKEPolicyRequest: PatchedBulkIKEPolicyRequestSchema,
    PatchedBulkIKEProposalRequest: PatchedBulkIKEProposalRequestSchema,
    PatchedBulkIPAddressRequest: PatchedBulkIPAddressRequestSchema,
    PatchedBulkIPRangeRequest: PatchedBulkIPRangeRequestSchema,
    PatchedBulkIPSecPolicyRequest: PatchedBulkIPSecPolicyRequestSchema,
    PatchedBulkIPSecProfileRequest: PatchedBulkIPSecProfileRequestSchema,
    PatchedBulkIPSecProposalRequest: PatchedBulkIPSecProposalRequestSchema,
    PatchedBulkImageAttachmentRequest: PatchedBulkImageAttachmentRequestSchema,
    PatchedBulkInterfaceRequest: PatchedBulkInterfaceRequestSchema,
    PatchedBulkInterfaceTemplateRequest: PatchedBulkInterfaceTemplateRequestSchema,
    PatchedBulkInventoryItemRequest: PatchedBulkInventoryItemRequestSchema,
    PatchedBulkInventoryItemRoleRequest: PatchedBulkInventoryItemRoleRequestSchema,
    PatchedBulkInventoryItemTemplateRequest: PatchedBulkInventoryItemTemplateRequestSchema,
    PatchedBulkJournalEntryRequest: PatchedBulkJournalEntryRequestSchema,
    PatchedBulkL2VPNRequest: PatchedBulkL2VPNRequestSchema,
    PatchedBulkL2VPNTerminationRequest: PatchedBulkL2VPNTerminationRequestSchema,
    PatchedBulkLocationRequest: PatchedBulkLocationRequestSchema,
    PatchedBulkMACAddressRequest: PatchedBulkMACAddressRequestSchema,
    PatchedBulkManufacturerRequest: PatchedBulkManufacturerRequestSchema,
    PatchedBulkModuleBayRequest: PatchedBulkModuleBayRequestSchema,
    PatchedBulkModuleBayTemplateRequest: PatchedBulkModuleBayTemplateRequestSchema,
    PatchedBulkModuleBayTypeRequest: PatchedBulkModuleBayTypeRequestSchema,
    PatchedBulkModuleRequest: PatchedBulkModuleRequestSchema,
    PatchedBulkModuleTypeProfileRequest: PatchedBulkModuleTypeProfileRequestSchema,
    PatchedBulkModuleTypeRequest: PatchedBulkModuleTypeRequestSchema,
    PatchedBulkNotificationGroupRequest: PatchedBulkNotificationGroupRequestSchema,
    PatchedBulkNotificationRequest: PatchedBulkNotificationRequestSchema,
    PatchedBulkObjectPermissionRequest: PatchedBulkObjectPermissionRequestSchema,
    PatchedBulkOwnerGroupRequest: PatchedBulkOwnerGroupRequestSchema,
    PatchedBulkOwnerRequest: PatchedBulkOwnerRequestSchema,
    PatchedBulkPlatformRequest: PatchedBulkPlatformRequestSchema,
    PatchedBulkPowerFeedRequest: PatchedBulkPowerFeedRequestSchema,
    PatchedBulkPowerOutletRequest: PatchedBulkPowerOutletRequestSchema,
    PatchedBulkPowerOutletTemplateRequest: PatchedBulkPowerOutletTemplateRequestSchema,
    PatchedBulkPowerPanelRequest: PatchedBulkPowerPanelRequestSchema,
    PatchedBulkPowerPortRequest: PatchedBulkPowerPortRequestSchema,
    PatchedBulkPowerPortTemplateRequest: PatchedBulkPowerPortTemplateRequestSchema,
    PatchedBulkPrefixRequest: PatchedBulkPrefixRequestSchema,
    PatchedBulkProviderAccountRequest: PatchedBulkProviderAccountRequestSchema,
    PatchedBulkProviderNetworkRequest: PatchedBulkProviderNetworkRequestSchema,
    PatchedBulkProviderRequest: PatchedBulkProviderRequestSchema,
    PatchedBulkRIRRequest: PatchedBulkRIRRequestSchema,
    PatchedBulkRackGroupRequest: PatchedBulkRackGroupRequestSchema,
    PatchedBulkRackRequest: PatchedBulkRackRequestSchema,
    PatchedBulkRackReservationRequest: PatchedBulkRackReservationRequestSchema,
    PatchedBulkRackRoleRequest: PatchedBulkRackRoleRequestSchema,
    PatchedBulkRackTypeRequest: PatchedBulkRackTypeRequestSchema,
    PatchedBulkRearPortRequest: PatchedBulkRearPortRequestSchema,
    PatchedBulkRearPortTemplateRequest: PatchedBulkRearPortTemplateRequestSchema,
    PatchedBulkRegionRequest: PatchedBulkRegionRequestSchema,
    PatchedBulkRoleRequest: PatchedBulkRoleRequestSchema,
    PatchedBulkRouteTargetRequest: PatchedBulkRouteTargetRequestSchema,
    PatchedBulkSavedFilterRequest: PatchedBulkSavedFilterRequestSchema,
    PatchedBulkServiceRequest: PatchedBulkServiceRequestSchema,
    PatchedBulkServiceTemplateRequest: PatchedBulkServiceTemplateRequestSchema,
    PatchedBulkSiteGroupRequest: PatchedBulkSiteGroupRequestSchema,
    PatchedBulkSiteRequest: PatchedBulkSiteRequestSchema,
    PatchedBulkSubscriptionRequest: PatchedBulkSubscriptionRequestSchema,
    PatchedBulkTableConfigRequest: PatchedBulkTableConfigRequestSchema,
    PatchedBulkTagRequest: PatchedBulkTagRequestSchema,
    PatchedBulkTenantGroupRequest: PatchedBulkTenantGroupRequestSchema,
    PatchedBulkTenantRequest: PatchedBulkTenantRequestSchema,
    PatchedBulkTokenRequest: PatchedBulkTokenRequestSchema,
    PatchedBulkTunnelGroupRequest: PatchedBulkTunnelGroupRequestSchema,
    PatchedBulkTunnelRequest: PatchedBulkTunnelRequestSchema,
    PatchedBulkTunnelTerminationRequest: PatchedBulkTunnelTerminationRequestSchema,
    PatchedBulkUserRequest: PatchedBulkUserRequestSchema,
    PatchedBulkVLANGroupRequest: PatchedBulkVLANGroupRequestSchema,
    PatchedBulkVLANRequest: PatchedBulkVLANRequestSchema,
    PatchedBulkVLANTranslationPolicyRequest: PatchedBulkVLANTranslationPolicyRequestSchema,
    PatchedBulkVLANTranslationRuleRequest: PatchedBulkVLANTranslationRuleRequestSchema,
    PatchedBulkVMInterfaceRequest: PatchedBulkVMInterfaceRequestSchema,
    PatchedBulkVRFRequest: PatchedBulkVRFRequestSchema,
    PatchedBulkVirtualChassisRequest: PatchedBulkVirtualChassisRequestSchema,
    PatchedBulkVirtualCircuitRequest: PatchedBulkVirtualCircuitRequestSchema,
    PatchedBulkVirtualCircuitTerminationRequest: PatchedBulkVirtualCircuitTerminationRequestSchema,
    PatchedBulkVirtualCircuitTypeRequest: PatchedBulkVirtualCircuitTypeRequestSchema,
    PatchedBulkVirtualDeviceContextRequest: PatchedBulkVirtualDeviceContextRequestSchema,
    PatchedBulkVirtualDiskRequest: PatchedBulkVirtualDiskRequestSchema,
    PatchedBulkVirtualMachineRequest: PatchedBulkVirtualMachineRequestSchema,
    PatchedBulkVirtualMachineTypeRequest: PatchedBulkVirtualMachineTypeRequestSchema,
    PatchedBulkWebhookRequest: PatchedBulkWebhookRequestSchema,
    PatchedBulkWirelessLANGroupRequest: PatchedBulkWirelessLANGroupRequestSchema,
    PatchedBulkWirelessLANRequest: PatchedBulkWirelessLANRequestSchema,
    PatchedBulkWirelessLinkRequest: PatchedBulkWirelessLinkRequestSchema,
    PatchedCableBundleRequest: PatchedCableBundleRequestSchema,
    PatchedCircuitGroupRequest: PatchedCircuitGroupRequestSchema,
    PatchedCircuitTerminationRequest: PatchedCircuitTerminationRequestSchema,
    PatchedCircuitTypeRequest: PatchedCircuitTypeRequestSchema,
    PatchedClusterGroupRequest: PatchedClusterGroupRequestSchema,
    PatchedClusterTypeRequest: PatchedClusterTypeRequestSchema,
    PatchedConfigContextProfileRequest: PatchedConfigContextProfileRequestSchema,
    PatchedConfigContextRequest: PatchedConfigContextRequestSchema,
    PatchedConfigTemplateRequest: PatchedConfigTemplateRequestSchema,
    PatchedContactRequest: PatchedContactRequestSchema,
    PatchedContactRoleRequest: PatchedContactRoleRequestSchema,
    PatchedCustomLinkRequest: PatchedCustomLinkRequestSchema,
    PatchedDashboardRequest: PatchedDashboardRequestSchema,
    PatchedDeviceBayRequest: PatchedDeviceBayRequestSchema,
    PatchedDeviceBayTemplateRequest: PatchedDeviceBayTemplateRequestSchema,
    PatchedExportTemplateRequest: PatchedExportTemplateRequestSchema,
    PatchedFHRPGroupAssignmentRequest: PatchedFHRPGroupAssignmentRequestSchema,
    PatchedFHRPGroupRequest: PatchedFHRPGroupRequestSchema,
    PatchedGroupRequest: PatchedGroupRequestSchema,
    PatchedImageAttachmentRequest: PatchedImageAttachmentRequestSchema,
    PatchedInventoryItemRoleRequest: PatchedInventoryItemRoleRequestSchema,
    PatchedInventoryItemTemplateRequest: PatchedInventoryItemTemplateRequestSchema,
    PatchedL2VPNTerminationRequest: PatchedL2VPNTerminationRequestSchema,
    PatchedMACAddressRequest: PatchedMACAddressRequestSchema,
    PatchedManufacturerRequest: PatchedManufacturerRequestSchema,
    PatchedModuleBayRequest: PatchedModuleBayRequestSchema,
    PatchedModuleBayTemplateRequest: PatchedModuleBayTemplateRequestSchema,
    PatchedModuleBayTypeRequest: PatchedModuleBayTypeRequestSchema,
    PatchedModuleTypeProfileRequest: PatchedModuleTypeProfileRequestSchema,
    PatchedNotificationGroupRequest: PatchedNotificationGroupRequestSchema,
    PatchedNotificationRequest: PatchedNotificationRequestSchema,
    PatchedObjectPermissionRequest: PatchedObjectPermissionRequestSchema,
    PatchedOwnerGroupRequest: PatchedOwnerGroupRequestSchema,
    PatchedOwnerRequest: PatchedOwnerRequestSchema,
    PatchedPowerPanelRequest: PatchedPowerPanelRequestSchema,
    PatchedProviderAccountRequest: PatchedProviderAccountRequestSchema,
    PatchedProviderNetworkRequest: PatchedProviderNetworkRequestSchema,
    PatchedProviderRequest: PatchedProviderRequestSchema,
    PatchedRIRRequest: PatchedRIRRequestSchema,
    PatchedRackGroupRequest: PatchedRackGroupRequestSchema,
    PatchedRackRoleRequest: PatchedRackRoleRequestSchema,
    PatchedRoleRequest: PatchedRoleRequestSchema,
    PatchedRouteTargetRequest: PatchedRouteTargetRequestSchema,
    PatchedSavedFilterRequest: PatchedSavedFilterRequestSchema,
    PatchedScriptModuleRequest: PatchedScriptModuleRequestSchema,
    PatchedSubscriptionRequest: PatchedSubscriptionRequestSchema,
    PatchedTableConfigRequest: PatchedTableConfigRequestSchema,
    PatchedTagRequest: PatchedTagRequestSchema,
    PatchedTenantRequest: PatchedTenantRequestSchema,
    PatchedTokenRequest: PatchedTokenRequestSchema,
    PatchedTunnelGroupRequest: PatchedTunnelGroupRequestSchema,
    PatchedUserRequest: PatchedUserRequestSchema,
    PatchedVLANGroupRequest: PatchedVLANGroupRequestSchema,
    PatchedVLANTranslationPolicyRequest: PatchedVLANTranslationPolicyRequestSchema,
    PatchedVLANTranslationRuleRequest: PatchedVLANTranslationRuleRequestSchema,
    PatchedVRFRequest: PatchedVRFRequestSchema,
    PatchedVirtualCircuitTypeRequest: PatchedVirtualCircuitTypeRequestSchema,
    PatchedVirtualDiskRequest: PatchedVirtualDiskRequestSchema,
    PatchedVirtualMachineTypeRequest: PatchedVirtualMachineTypeRequestSchema,
    PatchedWebhookRequest: PatchedWebhookRequestSchema,
    PatchedWritableAggregateRequest: PatchedWritableAggregateRequestSchema,
    PatchedWritableCableRequest: PatchedWritableCableRequestSchema,
    PatchedWritableCircuitGroupAssignmentRequest:
      PatchedWritableCircuitGroupAssignmentRequestSchema,
    PatchedWritableCircuitRequest: PatchedWritableCircuitRequestSchema,
    PatchedWritableClusterRequest: PatchedWritableClusterRequestSchema,
    PatchedWritableConsolePortRequest: PatchedWritableConsolePortRequestSchema,
    PatchedWritableConsolePortTemplateRequest: PatchedWritableConsolePortTemplateRequestSchema,
    PatchedWritableConsoleServerPortRequest: PatchedWritableConsoleServerPortRequestSchema,
    PatchedWritableConsoleServerPortTemplateRequest:
      PatchedWritableConsoleServerPortTemplateRequestSchema,
    PatchedWritableContactAssignmentRequest: PatchedWritableContactAssignmentRequestSchema,
    PatchedWritableContactGroupRequest: PatchedWritableContactGroupRequestSchema,
    PatchedWritableCoolingFeedRequest: PatchedWritableCoolingFeedRequestSchema,
    PatchedWritableCoolingIntakeRequest: PatchedWritableCoolingIntakeRequestSchema,
    PatchedWritableCoolingIntakeTemplateRequest: PatchedWritableCoolingIntakeTemplateRequestSchema,
    PatchedWritableCoolingOutflowRequest: PatchedWritableCoolingOutflowRequestSchema,
    PatchedWritableCoolingOutflowTemplateRequest:
      PatchedWritableCoolingOutflowTemplateRequestSchema,
    PatchedWritableCoolingSourceRequest: PatchedWritableCoolingSourceRequestSchema,
    PatchedWritableCustomFieldChoiceSetRequest: PatchedWritableCustomFieldChoiceSetRequestSchema,
    PatchedWritableCustomFieldRequest: PatchedWritableCustomFieldRequestSchema,
    PatchedWritableDataSourceRequest: PatchedWritableDataSourceRequestSchema,
    PatchedWritableDeviceRequest: PatchedWritableDeviceRequestSchema,
    PatchedWritableDeviceRoleRequest: PatchedWritableDeviceRoleRequestSchema,
    PatchedWritableDeviceTypeRequest: PatchedWritableDeviceTypeRequestSchema,
    PatchedWritableEventRuleRequest: PatchedWritableEventRuleRequestSchema,
    PatchedWritableFrontPortRequest: PatchedWritableFrontPortRequestSchema,
    PatchedWritableFrontPortTemplateRequest: PatchedWritableFrontPortTemplateRequestSchema,
    PatchedWritableIKEPolicyRequest: PatchedWritableIKEPolicyRequestSchema,
    PatchedWritableIKEProposalRequest: PatchedWritableIKEProposalRequestSchema,
    PatchedWritableIPAddressRequest: PatchedWritableIPAddressRequestSchema,
    PatchedWritableIPRangeRequest: PatchedWritableIPRangeRequestSchema,
    PatchedWritableIPSecPolicyRequest: PatchedWritableIPSecPolicyRequestSchema,
    PatchedWritableIPSecProfileRequest: PatchedWritableIPSecProfileRequestSchema,
    PatchedWritableIPSecProposalRequest: PatchedWritableIPSecProposalRequestSchema,
    PatchedWritableInterfaceRequest: PatchedWritableInterfaceRequestSchema,
    PatchedWritableInterfaceTemplateRequest: PatchedWritableInterfaceTemplateRequestSchema,
    PatchedWritableInventoryItemRequest: PatchedWritableInventoryItemRequestSchema,
    PatchedWritableJournalEntryRequest: PatchedWritableJournalEntryRequestSchema,
    PatchedWritableL2VPNRequest: PatchedWritableL2VPNRequestSchema,
    PatchedWritableLocationRequest: PatchedWritableLocationRequestSchema,
    PatchedWritableModuleRequest: PatchedWritableModuleRequestSchema,
    PatchedWritableModuleTypeRequest: PatchedWritableModuleTypeRequestSchema,
    PatchedWritablePlatformRequest: PatchedWritablePlatformRequestSchema,
    PatchedWritablePowerFeedRequest: PatchedWritablePowerFeedRequestSchema,
    PatchedWritablePowerOutletRequest: PatchedWritablePowerOutletRequestSchema,
    PatchedWritablePowerOutletTemplateRequest: PatchedWritablePowerOutletTemplateRequestSchema,
    PatchedWritablePowerPortRequest: PatchedWritablePowerPortRequestSchema,
    PatchedWritablePowerPortTemplateRequest: PatchedWritablePowerPortTemplateRequestSchema,
    PatchedWritablePrefixRequest: PatchedWritablePrefixRequestSchema,
    PatchedWritableRackRequest: PatchedWritableRackRequestSchema,
    PatchedWritableRackReservationRequest: PatchedWritableRackReservationRequestSchema,
    PatchedWritableRackTypeRequest: PatchedWritableRackTypeRequestSchema,
    PatchedWritableRearPortRequest: PatchedWritableRearPortRequestSchema,
    PatchedWritableRearPortTemplateRequest: PatchedWritableRearPortTemplateRequestSchema,
    PatchedWritableRegionRequest: PatchedWritableRegionRequestSchema,
    PatchedWritableServiceRequest: PatchedWritableServiceRequestSchema,
    PatchedWritableServiceTemplateRequest: PatchedWritableServiceTemplateRequestSchema,
    PatchedWritableSiteGroupRequest: PatchedWritableSiteGroupRequestSchema,
    PatchedWritableSiteRequest: PatchedWritableSiteRequestSchema,
    PatchedWritableTenantGroupRequest: PatchedWritableTenantGroupRequestSchema,
    PatchedWritableTunnelRequest: PatchedWritableTunnelRequestSchema,
    PatchedWritableTunnelTerminationRequest: PatchedWritableTunnelTerminationRequestSchema,
    PatchedWritableVLANRequest: PatchedWritableVLANRequestSchema,
    PatchedWritableVMInterfaceRequest: PatchedWritableVMInterfaceRequestSchema,
    PatchedWritableVirtualChassisRequest: PatchedWritableVirtualChassisRequestSchema,
    PatchedWritableVirtualCircuitRequest: PatchedWritableVirtualCircuitRequestSchema,
    PatchedWritableVirtualCircuitTerminationRequest:
      PatchedWritableVirtualCircuitTerminationRequestSchema,
    PatchedWritableVirtualDeviceContextRequest: PatchedWritableVirtualDeviceContextRequestSchema,
    PatchedWritableVirtualMachineRequest: PatchedWritableVirtualMachineRequestSchema,
    PatchedWritableWirelessLANGroupRequest: PatchedWritableWirelessLANGroupRequestSchema,
    PatchedWritableWirelessLANRequest: PatchedWritableWirelessLANRequestSchema,
    PatchedWritableWirelessLinkRequest: PatchedWritableWirelessLinkRequestSchema,
    Platform: PlatformSchema,
    PlatformRequest: PlatformRequestSchema,
    PowerFeed: PowerFeedSchema,
    PowerFeedRequest: PowerFeedRequestSchema,
    PowerOutlet: PowerOutletSchema,
    PowerOutletRequest: PowerOutletRequestSchema,
    PowerOutletTemplate: PowerOutletTemplateSchema,
    PowerOutletTemplateRequest: PowerOutletTemplateRequestSchema,
    PowerPanel: PowerPanelSchema,
    PowerPanelRequest: PowerPanelRequestSchema,
    PowerPort: PowerPortSchema,
    PowerPortRequest: PowerPortRequestSchema,
    PowerPortTemplate: PowerPortTemplateSchema,
    PowerPortTemplateRequest: PowerPortTemplateRequestSchema,
    Prefix: PrefixSchema,
    PrefixRequest: PrefixRequestSchema,
    Provider: ProviderSchema,
    ProviderAccount: ProviderAccountSchema,
    ProviderAccountRequest: ProviderAccountRequestSchema,
    ProviderNetwork: ProviderNetworkSchema,
    ProviderNetworkRequest: ProviderNetworkRequestSchema,
    ProviderRequest: ProviderRequestSchema,
    RIR: RIRSchema,
    RIRRequest: RIRRequestSchema,
    Rack: RackSchema,
    RackGroup: RackGroupSchema,
    RackGroupRequest: RackGroupRequestSchema,
    RackRequest: RackRequestSchema,
    RackReservation: RackReservationSchema,
    RackReservationRequest: RackReservationRequestSchema,
    RackRole: RackRoleSchema,
    RackRoleRequest: RackRoleRequestSchema,
    RackType: RackTypeSchema,
    RackTypeRequest: RackTypeRequestSchema,
    RackUnit: RackUnitSchema,
    RearPort: RearPortSchema,
    RearPortMapping: RearPortMappingSchema,
    RearPortMappingRequest: RearPortMappingRequestSchema,
    RearPortRequest: RearPortRequestSchema,
    RearPortTemplate: RearPortTemplateSchema,
    RearPortTemplateMapping: RearPortTemplateMappingSchema,
    RearPortTemplateMappingRequest: RearPortTemplateMappingRequestSchema,
    RearPortTemplateRequest: RearPortTemplateRequestSchema,
    Region: RegionSchema,
    RegionRequest: RegionRequestSchema,
    RenderConfigInputRequest: RenderConfigInputRequestSchema,
    RenderedConfig: RenderedConfigSchema,
    Role: RoleSchema,
    RoleRequest: RoleRequestSchema,
    RouteTarget: RouteTargetSchema,
    RouteTargetRequest: RouteTargetRequestSchema,
    SavedFilter: SavedFilterSchema,
    SavedFilterRequest: SavedFilterRequestSchema,
    Script: ScriptSchema,
    ScriptDetail: ScriptDetailSchema,
    ScriptInputRequest: ScriptInputRequestSchema,
    ScriptModule: ScriptModuleSchema,
    ScriptModuleRequest: ScriptModuleRequestSchema,
    Service: ServiceSchema,
    ServiceRequest: ServiceRequestSchema,
    ServiceTemplate: ServiceTemplateSchema,
    ServiceTemplateRequest: ServiceTemplateRequestSchema,
    Site: SiteSchema,
    SiteGroup: SiteGroupSchema,
    SiteGroupRequest: SiteGroupRequestSchema,
    SiteRequest: SiteRequestSchema,
    Subscription: SubscriptionSchema,
    SubscriptionRequest: SubscriptionRequestSchema,
    TableConfig: TableConfigSchema,
    TableConfigRequest: TableConfigRequestSchema,
    Tag: TagSchema,
    TagRequest: TagRequestSchema,
    TaggedItem: TaggedItemSchema,
    Tenant: TenantSchema,
    TenantGroup: TenantGroupSchema,
    TenantGroupRequest: TenantGroupRequestSchema,
    TenantRequest: TenantRequestSchema,
    Token: TokenSchema,
    TokenProvision: TokenProvisionSchema,
    TokenProvisionRequest: TokenProvisionRequestSchema,
    TokenRequest: TokenRequestSchema,
    Tunnel: TunnelSchema,
    TunnelGroup: TunnelGroupSchema,
    TunnelGroupRequest: TunnelGroupRequestSchema,
    TunnelRequest: TunnelRequestSchema,
    TunnelTermination: TunnelTerminationSchema,
    TunnelTerminationRequest: TunnelTerminationRequestSchema,
    User: UserSchema,
    UserRequest: UserRequestSchema,
    VLAN: VLANSchema,
    VLANGroup: VLANGroupSchema,
    VLANGroupRequest: VLANGroupRequestSchema,
    VLANRequest: VLANRequestSchema,
    VLANTranslationPolicy: VLANTranslationPolicySchema,
    VLANTranslationPolicyRequest: VLANTranslationPolicyRequestSchema,
    VLANTranslationRule: VLANTranslationRuleSchema,
    VLANTranslationRuleRequest: VLANTranslationRuleRequestSchema,
    VMInterface: VMInterfaceSchema,
    VMInterfaceRequest: VMInterfaceRequestSchema,
    VRF: VRFSchema,
    VRFRequest: VRFRequestSchema,
    VirtualChassis: VirtualChassisSchema,
    VirtualChassisRequest: VirtualChassisRequestSchema,
    VirtualCircuit: VirtualCircuitSchema,
    VirtualCircuitRequest: VirtualCircuitRequestSchema,
    VirtualCircuitTermination: VirtualCircuitTerminationSchema,
    VirtualCircuitTerminationRequest: VirtualCircuitTerminationRequestSchema,
    VirtualCircuitType: VirtualCircuitTypeSchema,
    VirtualCircuitTypeRequest: VirtualCircuitTypeRequestSchema,
    VirtualDeviceContext: VirtualDeviceContextSchema,
    VirtualDeviceContextRequest: VirtualDeviceContextRequestSchema,
    VirtualDisk: VirtualDiskSchema,
    VirtualDiskRequest: VirtualDiskRequestSchema,
    VirtualMachine: VirtualMachineSchema,
    VirtualMachineRequest: VirtualMachineRequestSchema,
    VirtualMachineType: VirtualMachineTypeSchema,
    VirtualMachineTypeRequest: VirtualMachineTypeRequestSchema,
    Webhook: WebhookSchema,
    WebhookRequest: WebhookRequestSchema,
    WirelessLAN: WirelessLANSchema,
    WirelessLANGroup: WirelessLANGroupSchema,
    WirelessLANGroupRequest: WirelessLANGroupRequestSchema,
    WirelessLANRequest: WirelessLANRequestSchema,
    WirelessLink: WirelessLinkSchema,
    WirelessLinkRequest: WirelessLinkRequestSchema,
    WritableAggregateRequest: WritableAggregateRequestSchema,
    WritableCableRequest: WritableCableRequestSchema,
    WritableCircuitGroupAssignmentRequest: WritableCircuitGroupAssignmentRequestSchema,
    WritableCircuitRequest: WritableCircuitRequestSchema,
    WritableClusterRequest: WritableClusterRequestSchema,
    WritableConsolePortRequest: WritableConsolePortRequestSchema,
    WritableConsolePortTemplateRequest: WritableConsolePortTemplateRequestSchema,
    WritableConsoleServerPortRequest: WritableConsoleServerPortRequestSchema,
    WritableConsoleServerPortTemplateRequest: WritableConsoleServerPortTemplateRequestSchema,
    WritableContactAssignmentRequest: WritableContactAssignmentRequestSchema,
    WritableContactGroupRequest: WritableContactGroupRequestSchema,
    WritableCoolingFeedRequest: WritableCoolingFeedRequestSchema,
    WritableCoolingIntakeRequest: WritableCoolingIntakeRequestSchema,
    WritableCoolingIntakeTemplateRequest: WritableCoolingIntakeTemplateRequestSchema,
    WritableCoolingOutflowRequest: WritableCoolingOutflowRequestSchema,
    WritableCoolingOutflowTemplateRequest: WritableCoolingOutflowTemplateRequestSchema,
    WritableCoolingSourceRequest: WritableCoolingSourceRequestSchema,
    WritableCustomFieldChoiceSetRequest: WritableCustomFieldChoiceSetRequestSchema,
    WritableCustomFieldRequest: WritableCustomFieldRequestSchema,
    WritableDataSourceRequest: WritableDataSourceRequestSchema,
    WritableDeviceRequest: WritableDeviceRequestSchema,
    WritableDeviceRoleRequest: WritableDeviceRoleRequestSchema,
    WritableDeviceTypeRequest: WritableDeviceTypeRequestSchema,
    WritableEventRuleRequest: WritableEventRuleRequestSchema,
    WritableFrontPortRequest: WritableFrontPortRequestSchema,
    WritableFrontPortTemplateRequest: WritableFrontPortTemplateRequestSchema,
    WritableIKEPolicyRequest: WritableIKEPolicyRequestSchema,
    WritableIKEProposalRequest: WritableIKEProposalRequestSchema,
    WritableIPAddressRequest: WritableIPAddressRequestSchema,
    WritableIPRangeRequest: WritableIPRangeRequestSchema,
    WritableIPSecPolicyRequest: WritableIPSecPolicyRequestSchema,
    WritableIPSecProfileRequest: WritableIPSecProfileRequestSchema,
    WritableIPSecProposalRequest: WritableIPSecProposalRequestSchema,
    WritableInterfaceRequest: WritableInterfaceRequestSchema,
    WritableInterfaceTemplateRequest: WritableInterfaceTemplateRequestSchema,
    WritableInventoryItemRequest: WritableInventoryItemRequestSchema,
    WritableJournalEntryRequest: WritableJournalEntryRequestSchema,
    WritableL2VPNRequest: WritableL2VPNRequestSchema,
    WritableLocationRequest: WritableLocationRequestSchema,
    WritableModuleRequest: WritableModuleRequestSchema,
    WritableModuleTypeRequest: WritableModuleTypeRequestSchema,
    WritablePlatformRequest: WritablePlatformRequestSchema,
    WritablePowerFeedRequest: WritablePowerFeedRequestSchema,
    WritablePowerOutletRequest: WritablePowerOutletRequestSchema,
    WritablePowerOutletTemplateRequest: WritablePowerOutletTemplateRequestSchema,
    WritablePowerPortRequest: WritablePowerPortRequestSchema,
    WritablePowerPortTemplateRequest: WritablePowerPortTemplateRequestSchema,
    WritablePrefixRequest: WritablePrefixRequestSchema,
    WritableRackRequest: WritableRackRequestSchema,
    WritableRackReservationRequest: WritableRackReservationRequestSchema,
    WritableRackTypeRequest: WritableRackTypeRequestSchema,
    WritableRearPortRequest: WritableRearPortRequestSchema,
    WritableRearPortTemplateRequest: WritableRearPortTemplateRequestSchema,
    WritableRegionRequest: WritableRegionRequestSchema,
    WritableServiceRequest: WritableServiceRequestSchema,
    WritableServiceTemplateRequest: WritableServiceTemplateRequestSchema,
    WritableSiteGroupRequest: WritableSiteGroupRequestSchema,
    WritableSiteRequest: WritableSiteRequestSchema,
    WritableTenantGroupRequest: WritableTenantGroupRequestSchema,
    WritableTunnelRequest: WritableTunnelRequestSchema,
    WritableTunnelTerminationRequest: WritableTunnelTerminationRequestSchema,
    WritableVLANRequest: WritableVLANRequestSchema,
    WritableVMInterfaceRequest: WritableVMInterfaceRequestSchema,
    WritableVirtualChassisRequest: WritableVirtualChassisRequestSchema,
    WritableVirtualCircuitRequest: WritableVirtualCircuitRequestSchema,
    WritableVirtualCircuitTerminationRequest: WritableVirtualCircuitTerminationRequestSchema,
    WritableVirtualDeviceContextRequest: WritableVirtualDeviceContextRequestSchema,
    WritableVirtualMachineRequest: WritableVirtualMachineRequestSchema,
    WritableWirelessLANGroupRequest: WritableWirelessLANGroupRequestSchema,
    WritableWirelessLANRequest: WritableWirelessLANRequestSchema,
    WritableWirelessLinkRequest: WritableWirelessLinkRequestSchema,
  })
  .get('/api/authentication-check', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.authentication_check_retrieveQuery,
    response: { 200: ApiModel.authentication_check_retrieveResponse200 },
    detail: {
      tags: ['authentication-check'],
      description: 'Return the user making the request, if authenticated successfully.',
      operationId: 'authentication_check_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/circuits/circuit-group-assignments', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.circuits_circuit_group_assignments_listQuery,
    response: { 200: 'PaginatedCircuitGroupAssignmentList' },
    detail: {
      tags: ['circuits'],
      description: 'Get a list of Circuit group assignment objects.',
      operationId: 'circuits_circuit_group_assignments_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/circuits/circuit-group-assignments', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.circuits_circuit_group_assignments_bulk_updateBody,
    response: {
      200: ApiModel.circuits_circuit_group_assignments_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['circuits'],
      description: 'Put a list of Circuit group assignment objects.',
      operationId: 'circuits_circuit_group_assignments_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/circuits/circuit-group-assignments', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.circuits_circuit_group_assignments_createBody,
    response: {
      201: 'CircuitGroupAssignment',
      400: ApiModel.circuits_circuit_group_assignments_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['circuits'],
      description: 'Post a list of Circuit group assignment objects.',
      operationId: 'circuits_circuit_group_assignments_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/circuits/circuit-group-assignments', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.circuits_circuit_group_assignments_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['circuits'],
      description: 'Delete a list of Circuit group assignment objects.',
      operationId: 'circuits_circuit_group_assignments_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/circuits/circuit-group-assignments', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.circuits_circuit_group_assignments_bulk_partial_updateBody,
    response: {
      200: ApiModel.circuits_circuit_group_assignments_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['circuits'],
      description: 'Patch a list of Circuit group assignment objects.',
      operationId: 'circuits_circuit_group_assignments_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/circuits/circuit-group-assignments/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.circuits_circuit_group_assignments_retrieveParams,
    query: ApiModel.circuits_circuit_group_assignments_retrieveQuery,
    response: { 200: 'CircuitGroupAssignment' },
    detail: {
      tags: ['circuits'],
      description: 'Get a Circuit group assignment object.',
      operationId: 'circuits_circuit_group_assignments_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/circuits/circuit-group-assignments/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.circuits_circuit_group_assignments_updateParams,
    body: 'WritableCircuitGroupAssignmentRequest',
    response: { 200: 'CircuitGroupAssignment' },
    detail: {
      tags: ['circuits'],
      description: 'Put a Circuit group assignment object.',
      operationId: 'circuits_circuit_group_assignments_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/circuits/circuit-group-assignments/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.circuits_circuit_group_assignments_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['circuits'],
      description: 'Delete a Circuit group assignment object.',
      operationId: 'circuits_circuit_group_assignments_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/circuits/circuit-group-assignments/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.circuits_circuit_group_assignments_partial_updateParams,
    body: 'PatchedWritableCircuitGroupAssignmentRequest',
    response: { 200: 'CircuitGroupAssignment' },
    detail: {
      tags: ['circuits'],
      description: 'Patch a Circuit group assignment object.',
      operationId: 'circuits_circuit_group_assignments_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/circuits/circuit-groups', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.circuits_circuit_groups_listQuery,
    response: { 200: 'PaginatedCircuitGroupList' },
    detail: {
      tags: ['circuits'],
      description: 'Get a list of circuit group objects.',
      operationId: 'circuits_circuit_groups_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/circuits/circuit-groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.circuits_circuit_groups_bulk_updateBody,
    response: {
      200: ApiModel.circuits_circuit_groups_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['circuits'],
      description: 'Put a list of circuit group objects.',
      operationId: 'circuits_circuit_groups_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/circuits/circuit-groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.circuits_circuit_groups_createBody,
    response: {
      201: 'CircuitGroup',
      400: ApiModel.circuits_circuit_groups_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['circuits'],
      description: 'Post a list of circuit group objects.',
      operationId: 'circuits_circuit_groups_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/circuits/circuit-groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.circuits_circuit_groups_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['circuits'],
      description: 'Delete a list of circuit group objects.',
      operationId: 'circuits_circuit_groups_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/circuits/circuit-groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.circuits_circuit_groups_bulk_partial_updateBody,
    response: {
      200: ApiModel.circuits_circuit_groups_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['circuits'],
      description: 'Patch a list of circuit group objects.',
      operationId: 'circuits_circuit_groups_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/circuits/circuit-groups/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.circuits_circuit_groups_retrieveParams,
    query: ApiModel.circuits_circuit_groups_retrieveQuery,
    response: { 200: 'CircuitGroup' },
    detail: {
      tags: ['circuits'],
      description: 'Get a circuit group object.',
      operationId: 'circuits_circuit_groups_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/circuits/circuit-groups/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.circuits_circuit_groups_updateParams,
    body: 'CircuitGroupRequest',
    response: { 200: 'CircuitGroup' },
    detail: {
      tags: ['circuits'],
      description: 'Put a circuit group object.',
      operationId: 'circuits_circuit_groups_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/circuits/circuit-groups/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.circuits_circuit_groups_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['circuits'],
      description: 'Delete a circuit group object.',
      operationId: 'circuits_circuit_groups_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/circuits/circuit-groups/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.circuits_circuit_groups_partial_updateParams,
    body: 'PatchedCircuitGroupRequest',
    response: { 200: 'CircuitGroup' },
    detail: {
      tags: ['circuits'],
      description: 'Patch a circuit group object.',
      operationId: 'circuits_circuit_groups_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/circuits/circuit-terminations', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.circuits_circuit_terminations_listQuery,
    response: { 200: 'PaginatedCircuitTerminationList' },
    detail: {
      tags: ['circuits'],
      description: 'Get a list of circuit termination objects.',
      operationId: 'circuits_circuit_terminations_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/circuits/circuit-terminations', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.circuits_circuit_terminations_bulk_updateBody,
    response: {
      200: ApiModel.circuits_circuit_terminations_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['circuits'],
      description: 'Put a list of circuit termination objects.',
      operationId: 'circuits_circuit_terminations_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/circuits/circuit-terminations', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.circuits_circuit_terminations_createBody,
    response: {
      201: 'CircuitTermination',
      400: ApiModel.circuits_circuit_terminations_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['circuits'],
      description: 'Post a list of circuit termination objects.',
      operationId: 'circuits_circuit_terminations_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/circuits/circuit-terminations', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.circuits_circuit_terminations_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['circuits'],
      description: 'Delete a list of circuit termination objects.',
      operationId: 'circuits_circuit_terminations_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/circuits/circuit-terminations', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.circuits_circuit_terminations_bulk_partial_updateBody,
    response: {
      200: ApiModel.circuits_circuit_terminations_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['circuits'],
      description: 'Patch a list of circuit termination objects.',
      operationId: 'circuits_circuit_terminations_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/circuits/circuit-terminations/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.circuits_circuit_terminations_retrieveParams,
    query: ApiModel.circuits_circuit_terminations_retrieveQuery,
    response: { 200: 'CircuitTermination' },
    detail: {
      tags: ['circuits'],
      description: 'Get a circuit termination object.',
      operationId: 'circuits_circuit_terminations_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/circuits/circuit-terminations/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.circuits_circuit_terminations_updateParams,
    body: 'CircuitTerminationRequest',
    response: { 200: 'CircuitTermination' },
    detail: {
      tags: ['circuits'],
      description: 'Put a circuit termination object.',
      operationId: 'circuits_circuit_terminations_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/circuits/circuit-terminations/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.circuits_circuit_terminations_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['circuits'],
      description: 'Delete a circuit termination object.',
      operationId: 'circuits_circuit_terminations_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/circuits/circuit-terminations/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.circuits_circuit_terminations_partial_updateParams,
    body: 'PatchedCircuitTerminationRequest',
    response: { 200: 'CircuitTermination' },
    detail: {
      tags: ['circuits'],
      description: 'Patch a circuit termination object.',
      operationId: 'circuits_circuit_terminations_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/circuits/circuit-terminations/:id/paths', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.circuits_circuit_terminations_paths_retrieveParams,
    query: ApiModel.circuits_circuit_terminations_paths_retrieveQuery,
    response: { 200: 'CircuitTermination' },
    detail: {
      tags: ['circuits'],
      description: 'Return all CablePaths which traverse a given pass-through port.',
      operationId: 'circuits_circuit_terminations_paths_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/circuits/circuit-types', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.circuits_circuit_types_listQuery,
    response: { 200: 'PaginatedCircuitTypeList' },
    detail: {
      tags: ['circuits'],
      description: 'Get a list of circuit type objects.',
      operationId: 'circuits_circuit_types_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/circuits/circuit-types', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.circuits_circuit_types_bulk_updateBody,
    response: {
      200: ApiModel.circuits_circuit_types_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['circuits'],
      description: 'Put a list of circuit type objects.',
      operationId: 'circuits_circuit_types_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/circuits/circuit-types', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.circuits_circuit_types_createBody,
    response: {
      201: 'CircuitType',
      400: ApiModel.circuits_circuit_types_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['circuits'],
      description: 'Post a list of circuit type objects.',
      operationId: 'circuits_circuit_types_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/circuits/circuit-types', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.circuits_circuit_types_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['circuits'],
      description: 'Delete a list of circuit type objects.',
      operationId: 'circuits_circuit_types_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/circuits/circuit-types', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.circuits_circuit_types_bulk_partial_updateBody,
    response: {
      200: ApiModel.circuits_circuit_types_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['circuits'],
      description: 'Patch a list of circuit type objects.',
      operationId: 'circuits_circuit_types_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/circuits/circuit-types/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.circuits_circuit_types_retrieveParams,
    query: ApiModel.circuits_circuit_types_retrieveQuery,
    response: { 200: 'CircuitType' },
    detail: {
      tags: ['circuits'],
      description: 'Get a circuit type object.',
      operationId: 'circuits_circuit_types_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/circuits/circuit-types/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.circuits_circuit_types_updateParams,
    body: 'CircuitTypeRequest',
    response: { 200: 'CircuitType' },
    detail: {
      tags: ['circuits'],
      description: 'Put a circuit type object.',
      operationId: 'circuits_circuit_types_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/circuits/circuit-types/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.circuits_circuit_types_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['circuits'],
      description: 'Delete a circuit type object.',
      operationId: 'circuits_circuit_types_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/circuits/circuit-types/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.circuits_circuit_types_partial_updateParams,
    body: 'PatchedCircuitTypeRequest',
    response: { 200: 'CircuitType' },
    detail: {
      tags: ['circuits'],
      description: 'Patch a circuit type object.',
      operationId: 'circuits_circuit_types_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/circuits/circuits', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.circuits_circuits_listQuery,
    response: { 200: 'PaginatedCircuitList' },
    detail: {
      tags: ['circuits'],
      description: 'Get a list of circuit objects.',
      operationId: 'circuits_circuits_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/circuits/circuits', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.circuits_circuits_bulk_updateBody,
    response: {
      200: ApiModel.circuits_circuits_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['circuits'],
      description: 'Put a list of circuit objects.',
      operationId: 'circuits_circuits_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/circuits/circuits', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.circuits_circuits_createBody,
    response: {
      201: 'Circuit',
      400: ApiModel.circuits_circuits_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['circuits'],
      description: 'Post a list of circuit objects.',
      operationId: 'circuits_circuits_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/circuits/circuits', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.circuits_circuits_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['circuits'],
      description: 'Delete a list of circuit objects.',
      operationId: 'circuits_circuits_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/circuits/circuits', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.circuits_circuits_bulk_partial_updateBody,
    response: {
      200: ApiModel.circuits_circuits_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['circuits'],
      description: 'Patch a list of circuit objects.',
      operationId: 'circuits_circuits_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/circuits/circuits/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.circuits_circuits_retrieveParams,
    query: ApiModel.circuits_circuits_retrieveQuery,
    response: { 200: 'Circuit' },
    detail: {
      tags: ['circuits'],
      description: 'Get a circuit object.',
      operationId: 'circuits_circuits_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/circuits/circuits/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.circuits_circuits_updateParams,
    body: 'WritableCircuitRequest',
    response: { 200: 'Circuit' },
    detail: {
      tags: ['circuits'],
      description: 'Put a circuit object.',
      operationId: 'circuits_circuits_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/circuits/circuits/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.circuits_circuits_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['circuits'],
      description: 'Delete a circuit object.',
      operationId: 'circuits_circuits_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/circuits/circuits/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.circuits_circuits_partial_updateParams,
    body: 'PatchedWritableCircuitRequest',
    response: { 200: 'Circuit' },
    detail: {
      tags: ['circuits'],
      description: 'Patch a circuit object.',
      operationId: 'circuits_circuits_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/circuits/provider-accounts', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.circuits_provider_accounts_listQuery,
    response: { 200: 'PaginatedProviderAccountList' },
    detail: {
      tags: ['circuits'],
      description: 'Get a list of provider account objects.',
      operationId: 'circuits_provider_accounts_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/circuits/provider-accounts', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.circuits_provider_accounts_bulk_updateBody,
    response: {
      200: ApiModel.circuits_provider_accounts_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['circuits'],
      description: 'Put a list of provider account objects.',
      operationId: 'circuits_provider_accounts_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/circuits/provider-accounts', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.circuits_provider_accounts_createBody,
    response: {
      201: 'ProviderAccount',
      400: ApiModel.circuits_provider_accounts_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['circuits'],
      description: 'Post a list of provider account objects.',
      operationId: 'circuits_provider_accounts_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/circuits/provider-accounts', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.circuits_provider_accounts_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['circuits'],
      description: 'Delete a list of provider account objects.',
      operationId: 'circuits_provider_accounts_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/circuits/provider-accounts', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.circuits_provider_accounts_bulk_partial_updateBody,
    response: {
      200: ApiModel.circuits_provider_accounts_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['circuits'],
      description: 'Patch a list of provider account objects.',
      operationId: 'circuits_provider_accounts_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/circuits/provider-accounts/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.circuits_provider_accounts_retrieveParams,
    query: ApiModel.circuits_provider_accounts_retrieveQuery,
    response: { 200: 'ProviderAccount' },
    detail: {
      tags: ['circuits'],
      description: 'Get a provider account object.',
      operationId: 'circuits_provider_accounts_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/circuits/provider-accounts/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.circuits_provider_accounts_updateParams,
    body: 'ProviderAccountRequest',
    response: { 200: 'ProviderAccount' },
    detail: {
      tags: ['circuits'],
      description: 'Put a provider account object.',
      operationId: 'circuits_provider_accounts_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/circuits/provider-accounts/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.circuits_provider_accounts_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['circuits'],
      description: 'Delete a provider account object.',
      operationId: 'circuits_provider_accounts_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/circuits/provider-accounts/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.circuits_provider_accounts_partial_updateParams,
    body: 'PatchedProviderAccountRequest',
    response: { 200: 'ProviderAccount' },
    detail: {
      tags: ['circuits'],
      description: 'Patch a provider account object.',
      operationId: 'circuits_provider_accounts_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/circuits/provider-networks', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.circuits_provider_networks_listQuery,
    response: { 200: 'PaginatedProviderNetworkList' },
    detail: {
      tags: ['circuits'],
      description: 'Get a list of provider network objects.',
      operationId: 'circuits_provider_networks_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/circuits/provider-networks', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.circuits_provider_networks_bulk_updateBody,
    response: {
      200: ApiModel.circuits_provider_networks_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['circuits'],
      description: 'Put a list of provider network objects.',
      operationId: 'circuits_provider_networks_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/circuits/provider-networks', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.circuits_provider_networks_createBody,
    response: {
      201: 'ProviderNetwork',
      400: ApiModel.circuits_provider_networks_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['circuits'],
      description: 'Post a list of provider network objects.',
      operationId: 'circuits_provider_networks_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/circuits/provider-networks', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.circuits_provider_networks_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['circuits'],
      description: 'Delete a list of provider network objects.',
      operationId: 'circuits_provider_networks_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/circuits/provider-networks', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.circuits_provider_networks_bulk_partial_updateBody,
    response: {
      200: ApiModel.circuits_provider_networks_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['circuits'],
      description: 'Patch a list of provider network objects.',
      operationId: 'circuits_provider_networks_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/circuits/provider-networks/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.circuits_provider_networks_retrieveParams,
    query: ApiModel.circuits_provider_networks_retrieveQuery,
    response: { 200: 'ProviderNetwork' },
    detail: {
      tags: ['circuits'],
      description: 'Get a provider network object.',
      operationId: 'circuits_provider_networks_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/circuits/provider-networks/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.circuits_provider_networks_updateParams,
    body: 'ProviderNetworkRequest',
    response: { 200: 'ProviderNetwork' },
    detail: {
      tags: ['circuits'],
      description: 'Put a provider network object.',
      operationId: 'circuits_provider_networks_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/circuits/provider-networks/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.circuits_provider_networks_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['circuits'],
      description: 'Delete a provider network object.',
      operationId: 'circuits_provider_networks_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/circuits/provider-networks/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.circuits_provider_networks_partial_updateParams,
    body: 'PatchedProviderNetworkRequest',
    response: { 200: 'ProviderNetwork' },
    detail: {
      tags: ['circuits'],
      description: 'Patch a provider network object.',
      operationId: 'circuits_provider_networks_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/circuits/providers', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.circuits_providers_listQuery,
    response: { 200: 'PaginatedProviderList' },
    detail: {
      tags: ['circuits'],
      description: 'Get a list of provider objects.',
      operationId: 'circuits_providers_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/circuits/providers', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.circuits_providers_bulk_updateBody,
    response: {
      200: ApiModel.circuits_providers_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['circuits'],
      description: 'Put a list of provider objects.',
      operationId: 'circuits_providers_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/circuits/providers', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.circuits_providers_createBody,
    response: {
      201: 'Provider',
      400: ApiModel.circuits_providers_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['circuits'],
      description: 'Post a list of provider objects.',
      operationId: 'circuits_providers_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/circuits/providers', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.circuits_providers_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['circuits'],
      description: 'Delete a list of provider objects.',
      operationId: 'circuits_providers_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/circuits/providers', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.circuits_providers_bulk_partial_updateBody,
    response: {
      200: ApiModel.circuits_providers_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['circuits'],
      description: 'Patch a list of provider objects.',
      operationId: 'circuits_providers_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/circuits/providers/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.circuits_providers_retrieveParams,
    query: ApiModel.circuits_providers_retrieveQuery,
    response: { 200: 'Provider' },
    detail: {
      tags: ['circuits'],
      description: 'Get a provider object.',
      operationId: 'circuits_providers_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/circuits/providers/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.circuits_providers_updateParams,
    body: 'ProviderRequest',
    response: { 200: 'Provider' },
    detail: {
      tags: ['circuits'],
      description: 'Put a provider object.',
      operationId: 'circuits_providers_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/circuits/providers/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.circuits_providers_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['circuits'],
      description: 'Delete a provider object.',
      operationId: 'circuits_providers_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/circuits/providers/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.circuits_providers_partial_updateParams,
    body: 'PatchedProviderRequest',
    response: { 200: 'Provider' },
    detail: {
      tags: ['circuits'],
      description: 'Patch a provider object.',
      operationId: 'circuits_providers_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/circuits/virtual-circuit-terminations', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.circuits_virtual_circuit_terminations_listQuery,
    response: { 200: 'PaginatedVirtualCircuitTerminationList' },
    detail: {
      tags: ['circuits'],
      description: 'Get a list of virtual circuit termination objects.',
      operationId: 'circuits_virtual_circuit_terminations_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/circuits/virtual-circuit-terminations', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.circuits_virtual_circuit_terminations_bulk_updateBody,
    response: {
      200: ApiModel.circuits_virtual_circuit_terminations_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['circuits'],
      description: 'Put a list of virtual circuit termination objects.',
      operationId: 'circuits_virtual_circuit_terminations_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/circuits/virtual-circuit-terminations', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.circuits_virtual_circuit_terminations_createBody,
    response: {
      201: 'VirtualCircuitTermination',
      400: ApiModel.circuits_virtual_circuit_terminations_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['circuits'],
      description: 'Post a list of virtual circuit termination objects.',
      operationId: 'circuits_virtual_circuit_terminations_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/circuits/virtual-circuit-terminations', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.circuits_virtual_circuit_terminations_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['circuits'],
      description: 'Delete a list of virtual circuit termination objects.',
      operationId: 'circuits_virtual_circuit_terminations_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/circuits/virtual-circuit-terminations', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.circuits_virtual_circuit_terminations_bulk_partial_updateBody,
    response: {
      200: ApiModel.circuits_virtual_circuit_terminations_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['circuits'],
      description: 'Patch a list of virtual circuit termination objects.',
      operationId: 'circuits_virtual_circuit_terminations_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/circuits/virtual-circuit-terminations/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.circuits_virtual_circuit_terminations_retrieveParams,
    query: ApiModel.circuits_virtual_circuit_terminations_retrieveQuery,
    response: { 200: 'VirtualCircuitTermination' },
    detail: {
      tags: ['circuits'],
      description: 'Get a virtual circuit termination object.',
      operationId: 'circuits_virtual_circuit_terminations_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/circuits/virtual-circuit-terminations/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.circuits_virtual_circuit_terminations_updateParams,
    body: 'WritableVirtualCircuitTerminationRequest',
    response: { 200: 'VirtualCircuitTermination' },
    detail: {
      tags: ['circuits'],
      description: 'Put a virtual circuit termination object.',
      operationId: 'circuits_virtual_circuit_terminations_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/circuits/virtual-circuit-terminations/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.circuits_virtual_circuit_terminations_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['circuits'],
      description: 'Delete a virtual circuit termination object.',
      operationId: 'circuits_virtual_circuit_terminations_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/circuits/virtual-circuit-terminations/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.circuits_virtual_circuit_terminations_partial_updateParams,
    body: 'PatchedWritableVirtualCircuitTerminationRequest',
    response: { 200: 'VirtualCircuitTermination' },
    detail: {
      tags: ['circuits'],
      description: 'Patch a virtual circuit termination object.',
      operationId: 'circuits_virtual_circuit_terminations_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/circuits/virtual-circuit-terminations/:id/paths', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.circuits_virtual_circuit_terminations_paths_retrieveParams,
    query: ApiModel.circuits_virtual_circuit_terminations_paths_retrieveQuery,
    response: { 200: 'VirtualCircuitTermination' },
    detail: {
      tags: ['circuits'],
      description: 'Return all CablePaths which traverse a given pass-through port.',
      operationId: 'circuits_virtual_circuit_terminations_paths_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/circuits/virtual-circuit-types', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.circuits_virtual_circuit_types_listQuery,
    response: { 200: 'PaginatedVirtualCircuitTypeList' },
    detail: {
      tags: ['circuits'],
      description: 'Get a list of virtual circuit type objects.',
      operationId: 'circuits_virtual_circuit_types_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/circuits/virtual-circuit-types', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.circuits_virtual_circuit_types_bulk_updateBody,
    response: {
      200: ApiModel.circuits_virtual_circuit_types_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['circuits'],
      description: 'Put a list of virtual circuit type objects.',
      operationId: 'circuits_virtual_circuit_types_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/circuits/virtual-circuit-types', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.circuits_virtual_circuit_types_createBody,
    response: {
      201: 'VirtualCircuitType',
      400: ApiModel.circuits_virtual_circuit_types_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['circuits'],
      description: 'Post a list of virtual circuit type objects.',
      operationId: 'circuits_virtual_circuit_types_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/circuits/virtual-circuit-types', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.circuits_virtual_circuit_types_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['circuits'],
      description: 'Delete a list of virtual circuit type objects.',
      operationId: 'circuits_virtual_circuit_types_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/circuits/virtual-circuit-types', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.circuits_virtual_circuit_types_bulk_partial_updateBody,
    response: {
      200: ApiModel.circuits_virtual_circuit_types_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['circuits'],
      description: 'Patch a list of virtual circuit type objects.',
      operationId: 'circuits_virtual_circuit_types_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/circuits/virtual-circuit-types/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.circuits_virtual_circuit_types_retrieveParams,
    query: ApiModel.circuits_virtual_circuit_types_retrieveQuery,
    response: { 200: 'VirtualCircuitType' },
    detail: {
      tags: ['circuits'],
      description: 'Get a virtual circuit type object.',
      operationId: 'circuits_virtual_circuit_types_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/circuits/virtual-circuit-types/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.circuits_virtual_circuit_types_updateParams,
    body: 'VirtualCircuitTypeRequest',
    response: { 200: 'VirtualCircuitType' },
    detail: {
      tags: ['circuits'],
      description: 'Put a virtual circuit type object.',
      operationId: 'circuits_virtual_circuit_types_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/circuits/virtual-circuit-types/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.circuits_virtual_circuit_types_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['circuits'],
      description: 'Delete a virtual circuit type object.',
      operationId: 'circuits_virtual_circuit_types_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/circuits/virtual-circuit-types/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.circuits_virtual_circuit_types_partial_updateParams,
    body: 'PatchedVirtualCircuitTypeRequest',
    response: { 200: 'VirtualCircuitType' },
    detail: {
      tags: ['circuits'],
      description: 'Patch a virtual circuit type object.',
      operationId: 'circuits_virtual_circuit_types_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/circuits/virtual-circuits', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.circuits_virtual_circuits_listQuery,
    response: { 200: 'PaginatedVirtualCircuitList' },
    detail: {
      tags: ['circuits'],
      description: 'Get a list of virtual circuit objects.',
      operationId: 'circuits_virtual_circuits_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/circuits/virtual-circuits', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.circuits_virtual_circuits_bulk_updateBody,
    response: {
      200: ApiModel.circuits_virtual_circuits_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['circuits'],
      description: 'Put a list of virtual circuit objects.',
      operationId: 'circuits_virtual_circuits_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/circuits/virtual-circuits', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.circuits_virtual_circuits_createBody,
    response: {
      201: 'VirtualCircuit',
      400: ApiModel.circuits_virtual_circuits_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['circuits'],
      description: 'Post a list of virtual circuit objects.',
      operationId: 'circuits_virtual_circuits_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/circuits/virtual-circuits', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.circuits_virtual_circuits_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['circuits'],
      description: 'Delete a list of virtual circuit objects.',
      operationId: 'circuits_virtual_circuits_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/circuits/virtual-circuits', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.circuits_virtual_circuits_bulk_partial_updateBody,
    response: {
      200: ApiModel.circuits_virtual_circuits_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['circuits'],
      description: 'Patch a list of virtual circuit objects.',
      operationId: 'circuits_virtual_circuits_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/circuits/virtual-circuits/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.circuits_virtual_circuits_retrieveParams,
    query: ApiModel.circuits_virtual_circuits_retrieveQuery,
    response: { 200: 'VirtualCircuit' },
    detail: {
      tags: ['circuits'],
      description: 'Get a virtual circuit object.',
      operationId: 'circuits_virtual_circuits_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/circuits/virtual-circuits/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.circuits_virtual_circuits_updateParams,
    body: 'WritableVirtualCircuitRequest',
    response: { 200: 'VirtualCircuit' },
    detail: {
      tags: ['circuits'],
      description: 'Put a virtual circuit object.',
      operationId: 'circuits_virtual_circuits_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/circuits/virtual-circuits/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.circuits_virtual_circuits_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['circuits'],
      description: 'Delete a virtual circuit object.',
      operationId: 'circuits_virtual_circuits_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/circuits/virtual-circuits/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.circuits_virtual_circuits_partial_updateParams,
    body: 'PatchedWritableVirtualCircuitRequest',
    response: { 200: 'VirtualCircuit' },
    detail: {
      tags: ['circuits'],
      description: 'Patch a virtual circuit object.',
      operationId: 'circuits_virtual_circuits_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/core/background-queues', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.core_background_queues_retrieveQuery,
    response: { 200: ApiModel.core_background_queues_retrieveResponse200 },
    detail: {
      tags: ['core'],
      description:
        'Retrieve a list of RQ Queues.\nNote: Queue names are not URL safe, so not returning a detail view.',
      operationId: 'core_background_queues_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/core/background-queues/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.core_background_queues_retrieve_by_nameParams,
    query: ApiModel.core_background_queues_retrieve_by_nameQuery,
    response: { 200: ApiModel.core_background_queues_retrieve_by_nameResponse200 },
    detail: {
      tags: ['core'],
      description:
        'Retrieve a list of RQ Queues.\nNote: Queue names are not URL safe, so not returning a detail view.',
      operationId: 'core_background_queues_retrieve_by_name',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/core/background-tasks', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.core_background_tasks_retrieveQuery,
    response: { 200: ApiModel.core_background_tasks_retrieveResponse200 },
    detail: {
      tags: ['core'],
      description: 'Retrieve a list of RQ Tasks.',
      operationId: 'core_background_tasks_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/core/background-tasks/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.core_background_tasks_retrieve_by_idParams,
    query: ApiModel.core_background_tasks_retrieve_by_idQuery,
    response: { 200: ApiModel.core_background_tasks_retrieve_by_idResponse200 },
    detail: {
      tags: ['core'],
      description: 'Retrieve a list of RQ Tasks.',
      operationId: 'core_background_tasks_retrieve_by_id',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/core/background-tasks/:id/delete', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.core_background_tasks_delete_createParams,
    body: 'BackgroundTaskRequest',
    response: { 200: 'BackgroundTask' },
    detail: {
      tags: ['core'],
      description: 'Retrieve a list of RQ Tasks.',
      operationId: 'core_background_tasks_delete_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/core/background-tasks/:id/enqueue', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.core_background_tasks_enqueue_createParams,
    body: 'BackgroundTaskRequest',
    response: { 200: 'BackgroundTask' },
    detail: {
      tags: ['core'],
      description: 'Retrieve a list of RQ Tasks.',
      operationId: 'core_background_tasks_enqueue_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/core/background-tasks/:id/requeue', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.core_background_tasks_requeue_createParams,
    body: 'BackgroundTaskRequest',
    response: { 200: 'BackgroundTask' },
    detail: {
      tags: ['core'],
      description: 'Retrieve a list of RQ Tasks.',
      operationId: 'core_background_tasks_requeue_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/core/background-tasks/:id/stop', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.core_background_tasks_stop_createParams,
    body: 'BackgroundTaskRequest',
    response: { 200: 'BackgroundTask' },
    detail: {
      tags: ['core'],
      description: 'Retrieve a list of RQ Tasks.',
      operationId: 'core_background_tasks_stop_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/core/background-workers', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.core_background_workers_retrieveQuery,
    response: { 200: ApiModel.core_background_workers_retrieveResponse200 },
    detail: {
      tags: ['core'],
      description: 'Retrieve a list of RQ Workers.',
      operationId: 'core_background_workers_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/core/background-workers/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.core_background_workers_retrieve_by_nameParams,
    query: ApiModel.core_background_workers_retrieve_by_nameQuery,
    response: { 200: ApiModel.core_background_workers_retrieve_by_nameResponse200 },
    detail: {
      tags: ['core'],
      description: 'Retrieve a list of RQ Workers.',
      operationId: 'core_background_workers_retrieve_by_name',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/core/data-files', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.core_data_files_listQuery,
    response: { 200: 'PaginatedDataFileList' },
    detail: {
      tags: ['core'],
      description: 'Get a list of data file objects.',
      operationId: 'core_data_files_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/core/data-files/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.core_data_files_retrieveParams,
    query: ApiModel.core_data_files_retrieveQuery,
    response: { 200: 'DataFile' },
    detail: {
      tags: ['core'],
      description: 'Get a data file object.',
      operationId: 'core_data_files_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/core/data-sources', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.core_data_sources_listQuery,
    response: { 200: 'PaginatedDataSourceList' },
    detail: {
      tags: ['core'],
      description: 'Get a list of data source objects.',
      operationId: 'core_data_sources_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/core/data-sources', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.core_data_sources_bulk_updateBody,
    response: {
      200: ApiModel.core_data_sources_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['core'],
      description: 'Put a list of data source objects.',
      operationId: 'core_data_sources_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/core/data-sources', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.core_data_sources_createBody,
    response: {
      201: 'DataSource',
      400: ApiModel.core_data_sources_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['core'],
      description: 'Post a list of data source objects.',
      operationId: 'core_data_sources_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/core/data-sources', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.core_data_sources_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['core'],
      description: 'Delete a list of data source objects.',
      operationId: 'core_data_sources_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/core/data-sources', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.core_data_sources_bulk_partial_updateBody,
    response: {
      200: ApiModel.core_data_sources_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['core'],
      description: 'Patch a list of data source objects.',
      operationId: 'core_data_sources_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/core/data-sources/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.core_data_sources_retrieveParams,
    query: ApiModel.core_data_sources_retrieveQuery,
    response: { 200: 'DataSource' },
    detail: {
      tags: ['core'],
      description: 'Get a data source object.',
      operationId: 'core_data_sources_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/core/data-sources/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.core_data_sources_updateParams,
    body: 'WritableDataSourceRequest',
    response: { 200: 'DataSource' },
    detail: {
      tags: ['core'],
      description: 'Put a data source object.',
      operationId: 'core_data_sources_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/core/data-sources/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.core_data_sources_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['core'],
      description: 'Delete a data source object.',
      operationId: 'core_data_sources_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/core/data-sources/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.core_data_sources_partial_updateParams,
    body: 'PatchedWritableDataSourceRequest',
    response: { 200: 'DataSource' },
    detail: {
      tags: ['core'],
      description: 'Patch a data source object.',
      operationId: 'core_data_sources_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/core/data-sources/:id/sync', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.core_data_sources_sync_createParams,
    response: { 200: 'DataSource' },
    detail: {
      tags: ['core'],
      description:
        'Enqueue a job to synchronize the DataSource. The brief representation of the DataSource is returned if the\nuser does not have permission to view it.',
      operationId: 'core_data_sources_sync_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/core/jobs', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.core_jobs_listQuery,
    response: { 200: 'PaginatedJobList' },
    detail: {
      tags: ['core'],
      description: 'Retrieve a list of job results',
      operationId: 'core_jobs_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/core/jobs/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.core_jobs_retrieveParams,
    query: ApiModel.core_jobs_retrieveQuery,
    response: { 200: 'Job' },
    detail: {
      tags: ['core'],
      description: 'Retrieve a list of job results',
      operationId: 'core_jobs_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/core/object-changes', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.core_object_changes_listQuery,
    response: { 200: 'PaginatedObjectChangeList' },
    detail: {
      tags: ['core'],
      description: 'Retrieve a list of recent changes.',
      operationId: 'core_object_changes_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/core/object-changes/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.core_object_changes_retrieveParams,
    query: ApiModel.core_object_changes_retrieveQuery,
    response: { 200: 'ObjectChange' },
    detail: {
      tags: ['core'],
      description: 'Retrieve a list of recent changes.',
      operationId: 'core_object_changes_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/core/object-types', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.core_object_types_listQuery,
    response: { 200: 'PaginatedObjectTypeList' },
    detail: {
      tags: ['core'],
      description: 'Read-only list of ObjectTypes.',
      operationId: 'core_object_types_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/core/object-types/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.core_object_types_retrieveParams,
    query: ApiModel.core_object_types_retrieveQuery,
    response: { 200: 'ObjectType' },
    detail: {
      tags: ['core'],
      description: 'Read-only list of ObjectTypes.',
      operationId: 'core_object_types_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/cable-bundles', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.dcim_cable_bundles_listQuery,
    response: { 200: 'PaginatedCableBundleList' },
    detail: {
      tags: ['dcim'],
      description: 'Get a list of cable bundle objects.',
      operationId: 'dcim_cable_bundles_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/cable-bundles', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_cable_bundles_bulk_updateBody,
    response: {
      200: ApiModel.dcim_cable_bundles_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Put a list of cable bundle objects.',
      operationId: 'dcim_cable_bundles_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/dcim/cable-bundles', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_cable_bundles_createBody,
    response: {
      201: 'CableBundle',
      400: ApiModel.dcim_cable_bundles_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Post a list of cable bundle objects.',
      operationId: 'dcim_cable_bundles_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/cable-bundles', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_cable_bundles_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Delete a list of cable bundle objects.',
      operationId: 'dcim_cable_bundles_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/cable-bundles', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_cable_bundles_bulk_partial_updateBody,
    response: {
      200: ApiModel.dcim_cable_bundles_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Patch a list of cable bundle objects.',
      operationId: 'dcim_cable_bundles_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/cable-bundles/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_cable_bundles_retrieveParams,
    query: ApiModel.dcim_cable_bundles_retrieveQuery,
    response: { 200: 'CableBundle' },
    detail: {
      tags: ['dcim'],
      description: 'Get a cable bundle object.',
      operationId: 'dcim_cable_bundles_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/cable-bundles/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_cable_bundles_updateParams,
    body: 'CableBundleRequest',
    response: { 200: 'CableBundle' },
    detail: {
      tags: ['dcim'],
      description: 'Put a cable bundle object.',
      operationId: 'dcim_cable_bundles_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/cable-bundles/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_cable_bundles_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['dcim'],
      description: 'Delete a cable bundle object.',
      operationId: 'dcim_cable_bundles_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/cable-bundles/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_cable_bundles_partial_updateParams,
    body: 'PatchedCableBundleRequest',
    response: { 200: 'CableBundle' },
    detail: {
      tags: ['dcim'],
      description: 'Patch a cable bundle object.',
      operationId: 'dcim_cable_bundles_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/cable-terminations', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.dcim_cable_terminations_listQuery,
    response: { 200: 'PaginatedCableTerminationList' },
    detail: {
      tags: ['dcim'],
      description: 'Get a list of cable termination objects.',
      operationId: 'dcim_cable_terminations_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/cable-terminations/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_cable_terminations_retrieveParams,
    query: ApiModel.dcim_cable_terminations_retrieveQuery,
    response: { 200: 'CableTermination' },
    detail: {
      tags: ['dcim'],
      description: 'Get a cable termination object.',
      operationId: 'dcim_cable_terminations_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/cables', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.dcim_cables_listQuery,
    response: { 200: 'PaginatedCableList' },
    detail: {
      tags: ['dcim'],
      description: 'Get a list of cable objects.',
      operationId: 'dcim_cables_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/cables', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_cables_bulk_updateBody,
    response: {
      200: ApiModel.dcim_cables_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Put a list of cable objects.',
      operationId: 'dcim_cables_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/dcim/cables', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_cables_createBody,
    response: {
      201: 'Cable',
      400: ApiModel.dcim_cables_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Post a list of cable objects.',
      operationId: 'dcim_cables_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/cables', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_cables_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Delete a list of cable objects.',
      operationId: 'dcim_cables_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/cables', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_cables_bulk_partial_updateBody,
    response: {
      200: ApiModel.dcim_cables_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Patch a list of cable objects.',
      operationId: 'dcim_cables_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/cables/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_cables_retrieveParams,
    query: ApiModel.dcim_cables_retrieveQuery,
    response: { 200: 'Cable' },
    detail: {
      tags: ['dcim'],
      description: 'Get a cable object.',
      operationId: 'dcim_cables_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/cables/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_cables_updateParams,
    body: 'WritableCableRequest',
    response: { 200: 'Cable' },
    detail: {
      tags: ['dcim'],
      description: 'Put a cable object.',
      operationId: 'dcim_cables_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/cables/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_cables_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['dcim'],
      description: 'Delete a cable object.',
      operationId: 'dcim_cables_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/cables/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_cables_partial_updateParams,
    body: 'PatchedWritableCableRequest',
    response: { 200: 'Cable' },
    detail: {
      tags: ['dcim'],
      description: 'Patch a cable object.',
      operationId: 'dcim_cables_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/connected-device', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.dcim_connected_device_listQuery,
    response: { 200: ApiModel.dcim_connected_device_listResponse200 },
    detail: {
      tags: ['dcim'],
      description:
        'This endpoint allows a user to determine what device (if any) is connected to a given peer device and peer\ninterface. This is useful in a situation where a device boots with no configuration, but can detect its neighbors\nvia a protocol such as LLDP. Two query parameters must be included in the request:\n\n* `peer_device`: The name of the peer device\n* `peer_interface`: The name of the peer interface',
      operationId: 'dcim_connected_device_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/console-port-templates', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.dcim_console_port_templates_listQuery,
    response: { 200: 'PaginatedConsolePortTemplateList' },
    detail: {
      tags: ['dcim'],
      description: 'Get a list of console port template objects.',
      operationId: 'dcim_console_port_templates_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/console-port-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_console_port_templates_bulk_updateBody,
    response: {
      200: ApiModel.dcim_console_port_templates_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Put a list of console port template objects.',
      operationId: 'dcim_console_port_templates_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/dcim/console-port-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_console_port_templates_createBody,
    response: {
      201: 'ConsolePortTemplate',
      400: ApiModel.dcim_console_port_templates_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Post a list of console port template objects.',
      operationId: 'dcim_console_port_templates_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/console-port-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_console_port_templates_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Delete a list of console port template objects.',
      operationId: 'dcim_console_port_templates_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/console-port-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_console_port_templates_bulk_partial_updateBody,
    response: {
      200: ApiModel.dcim_console_port_templates_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Patch a list of console port template objects.',
      operationId: 'dcim_console_port_templates_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/console-port-templates/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_console_port_templates_retrieveParams,
    query: ApiModel.dcim_console_port_templates_retrieveQuery,
    response: { 200: 'ConsolePortTemplate' },
    detail: {
      tags: ['dcim'],
      description: 'Get a console port template object.',
      operationId: 'dcim_console_port_templates_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/console-port-templates/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_console_port_templates_updateParams,
    body: 'WritableConsolePortTemplateRequest',
    response: { 200: 'ConsolePortTemplate' },
    detail: {
      tags: ['dcim'],
      description: 'Put a console port template object.',
      operationId: 'dcim_console_port_templates_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/console-port-templates/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_console_port_templates_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['dcim'],
      description: 'Delete a console port template object.',
      operationId: 'dcim_console_port_templates_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/console-port-templates/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_console_port_templates_partial_updateParams,
    body: 'PatchedWritableConsolePortTemplateRequest',
    response: { 200: 'ConsolePortTemplate' },
    detail: {
      tags: ['dcim'],
      description: 'Patch a console port template object.',
      operationId: 'dcim_console_port_templates_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/console-ports', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.dcim_console_ports_listQuery,
    response: { 200: 'PaginatedConsolePortList' },
    detail: {
      tags: ['dcim'],
      description: 'Get a list of console port objects.',
      operationId: 'dcim_console_ports_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/console-ports', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_console_ports_bulk_updateBody,
    response: {
      200: ApiModel.dcim_console_ports_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Put a list of console port objects.',
      operationId: 'dcim_console_ports_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/dcim/console-ports', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_console_ports_createBody,
    response: {
      201: 'ConsolePort',
      400: ApiModel.dcim_console_ports_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Post a list of console port objects.',
      operationId: 'dcim_console_ports_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/console-ports', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_console_ports_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Delete a list of console port objects.',
      operationId: 'dcim_console_ports_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/console-ports', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_console_ports_bulk_partial_updateBody,
    response: {
      200: ApiModel.dcim_console_ports_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Patch a list of console port objects.',
      operationId: 'dcim_console_ports_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/console-ports/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_console_ports_retrieveParams,
    query: ApiModel.dcim_console_ports_retrieveQuery,
    response: { 200: 'ConsolePort' },
    detail: {
      tags: ['dcim'],
      description: 'Get a console port object.',
      operationId: 'dcim_console_ports_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/console-ports/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_console_ports_updateParams,
    body: 'WritableConsolePortRequest',
    response: { 200: 'ConsolePort' },
    detail: {
      tags: ['dcim'],
      description: 'Put a console port object.',
      operationId: 'dcim_console_ports_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/console-ports/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_console_ports_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['dcim'],
      description: 'Delete a console port object.',
      operationId: 'dcim_console_ports_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/console-ports/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_console_ports_partial_updateParams,
    body: 'PatchedWritableConsolePortRequest',
    response: { 200: 'ConsolePort' },
    detail: {
      tags: ['dcim'],
      description: 'Patch a console port object.',
      operationId: 'dcim_console_ports_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/console-ports/:id/trace', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_console_ports_trace_retrieveParams,
    query: ApiModel.dcim_console_ports_trace_retrieveQuery,
    response: { 200: 'ConsolePort' },
    detail: {
      tags: ['dcim'],
      description:
        'Trace a complete cable path and return each segment as a three-tuple of (termination, cable, termination).',
      operationId: 'dcim_console_ports_trace_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/console-server-port-templates', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.dcim_console_server_port_templates_listQuery,
    response: { 200: 'PaginatedConsoleServerPortTemplateList' },
    detail: {
      tags: ['dcim'],
      description: 'Get a list of console server port template objects.',
      operationId: 'dcim_console_server_port_templates_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/console-server-port-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_console_server_port_templates_bulk_updateBody,
    response: {
      200: ApiModel.dcim_console_server_port_templates_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Put a list of console server port template objects.',
      operationId: 'dcim_console_server_port_templates_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/dcim/console-server-port-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_console_server_port_templates_createBody,
    response: {
      201: 'ConsoleServerPortTemplate',
      400: ApiModel.dcim_console_server_port_templates_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Post a list of console server port template objects.',
      operationId: 'dcim_console_server_port_templates_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/console-server-port-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_console_server_port_templates_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Delete a list of console server port template objects.',
      operationId: 'dcim_console_server_port_templates_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/console-server-port-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_console_server_port_templates_bulk_partial_updateBody,
    response: {
      200: ApiModel.dcim_console_server_port_templates_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Patch a list of console server port template objects.',
      operationId: 'dcim_console_server_port_templates_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/console-server-port-templates/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_console_server_port_templates_retrieveParams,
    query: ApiModel.dcim_console_server_port_templates_retrieveQuery,
    response: { 200: 'ConsoleServerPortTemplate' },
    detail: {
      tags: ['dcim'],
      description: 'Get a console server port template object.',
      operationId: 'dcim_console_server_port_templates_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/console-server-port-templates/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_console_server_port_templates_updateParams,
    body: 'WritableConsoleServerPortTemplateRequest',
    response: { 200: 'ConsoleServerPortTemplate' },
    detail: {
      tags: ['dcim'],
      description: 'Put a console server port template object.',
      operationId: 'dcim_console_server_port_templates_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/console-server-port-templates/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_console_server_port_templates_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['dcim'],
      description: 'Delete a console server port template object.',
      operationId: 'dcim_console_server_port_templates_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/console-server-port-templates/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_console_server_port_templates_partial_updateParams,
    body: 'PatchedWritableConsoleServerPortTemplateRequest',
    response: { 200: 'ConsoleServerPortTemplate' },
    detail: {
      tags: ['dcim'],
      description: 'Patch a console server port template object.',
      operationId: 'dcim_console_server_port_templates_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/console-server-ports', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.dcim_console_server_ports_listQuery,
    response: { 200: 'PaginatedConsoleServerPortList' },
    detail: {
      tags: ['dcim'],
      description: 'Get a list of console server port objects.',
      operationId: 'dcim_console_server_ports_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/console-server-ports', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_console_server_ports_bulk_updateBody,
    response: {
      200: ApiModel.dcim_console_server_ports_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Put a list of console server port objects.',
      operationId: 'dcim_console_server_ports_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/dcim/console-server-ports', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_console_server_ports_createBody,
    response: {
      201: 'ConsoleServerPort',
      400: ApiModel.dcim_console_server_ports_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Post a list of console server port objects.',
      operationId: 'dcim_console_server_ports_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/console-server-ports', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_console_server_ports_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Delete a list of console server port objects.',
      operationId: 'dcim_console_server_ports_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/console-server-ports', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_console_server_ports_bulk_partial_updateBody,
    response: {
      200: ApiModel.dcim_console_server_ports_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Patch a list of console server port objects.',
      operationId: 'dcim_console_server_ports_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/console-server-ports/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_console_server_ports_retrieveParams,
    query: ApiModel.dcim_console_server_ports_retrieveQuery,
    response: { 200: 'ConsoleServerPort' },
    detail: {
      tags: ['dcim'],
      description: 'Get a console server port object.',
      operationId: 'dcim_console_server_ports_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/console-server-ports/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_console_server_ports_updateParams,
    body: 'WritableConsoleServerPortRequest',
    response: { 200: 'ConsoleServerPort' },
    detail: {
      tags: ['dcim'],
      description: 'Put a console server port object.',
      operationId: 'dcim_console_server_ports_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/console-server-ports/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_console_server_ports_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['dcim'],
      description: 'Delete a console server port object.',
      operationId: 'dcim_console_server_ports_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/console-server-ports/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_console_server_ports_partial_updateParams,
    body: 'PatchedWritableConsoleServerPortRequest',
    response: { 200: 'ConsoleServerPort' },
    detail: {
      tags: ['dcim'],
      description: 'Patch a console server port object.',
      operationId: 'dcim_console_server_ports_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/console-server-ports/:id/trace', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_console_server_ports_trace_retrieveParams,
    query: ApiModel.dcim_console_server_ports_trace_retrieveQuery,
    response: { 200: 'ConsoleServerPort' },
    detail: {
      tags: ['dcim'],
      description:
        'Trace a complete cable path and return each segment as a three-tuple of (termination, cable, termination).',
      operationId: 'dcim_console_server_ports_trace_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/cooling-feeds', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.dcim_cooling_feeds_listQuery,
    response: { 200: 'PaginatedCoolingFeedList' },
    detail: {
      tags: ['dcim'],
      description: 'Get a list of cooling feed objects.',
      operationId: 'dcim_cooling_feeds_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/cooling-feeds', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_cooling_feeds_bulk_updateBody,
    response: {
      200: ApiModel.dcim_cooling_feeds_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Put a list of cooling feed objects.',
      operationId: 'dcim_cooling_feeds_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/dcim/cooling-feeds', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_cooling_feeds_createBody,
    response: {
      201: 'CoolingFeed',
      400: ApiModel.dcim_cooling_feeds_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Post a list of cooling feed objects.',
      operationId: 'dcim_cooling_feeds_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/cooling-feeds', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_cooling_feeds_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Delete a list of cooling feed objects.',
      operationId: 'dcim_cooling_feeds_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/cooling-feeds', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_cooling_feeds_bulk_partial_updateBody,
    response: {
      200: ApiModel.dcim_cooling_feeds_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Patch a list of cooling feed objects.',
      operationId: 'dcim_cooling_feeds_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/cooling-feeds/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_cooling_feeds_retrieveParams,
    query: ApiModel.dcim_cooling_feeds_retrieveQuery,
    response: { 200: 'CoolingFeed' },
    detail: {
      tags: ['dcim'],
      description: 'Get a cooling feed object.',
      operationId: 'dcim_cooling_feeds_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/cooling-feeds/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_cooling_feeds_updateParams,
    body: 'WritableCoolingFeedRequest',
    response: { 200: 'CoolingFeed' },
    detail: {
      tags: ['dcim'],
      description: 'Put a cooling feed object.',
      operationId: 'dcim_cooling_feeds_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/cooling-feeds/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_cooling_feeds_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['dcim'],
      description: 'Delete a cooling feed object.',
      operationId: 'dcim_cooling_feeds_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/cooling-feeds/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_cooling_feeds_partial_updateParams,
    body: 'PatchedWritableCoolingFeedRequest',
    response: { 200: 'CoolingFeed' },
    detail: {
      tags: ['dcim'],
      description: 'Patch a cooling feed object.',
      operationId: 'dcim_cooling_feeds_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/cooling-intake-templates', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.dcim_cooling_intake_templates_listQuery,
    response: { 200: 'PaginatedCoolingIntakeTemplateList' },
    detail: {
      tags: ['dcim'],
      description: 'Get a list of cooling intake template objects.',
      operationId: 'dcim_cooling_intake_templates_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/cooling-intake-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_cooling_intake_templates_bulk_updateBody,
    response: {
      200: ApiModel.dcim_cooling_intake_templates_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Put a list of cooling intake template objects.',
      operationId: 'dcim_cooling_intake_templates_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/dcim/cooling-intake-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_cooling_intake_templates_createBody,
    response: {
      201: 'CoolingIntakeTemplate',
      400: ApiModel.dcim_cooling_intake_templates_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Post a list of cooling intake template objects.',
      operationId: 'dcim_cooling_intake_templates_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/cooling-intake-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_cooling_intake_templates_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Delete a list of cooling intake template objects.',
      operationId: 'dcim_cooling_intake_templates_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/cooling-intake-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_cooling_intake_templates_bulk_partial_updateBody,
    response: {
      200: ApiModel.dcim_cooling_intake_templates_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Patch a list of cooling intake template objects.',
      operationId: 'dcim_cooling_intake_templates_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/cooling-intake-templates/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_cooling_intake_templates_retrieveParams,
    query: ApiModel.dcim_cooling_intake_templates_retrieveQuery,
    response: { 200: 'CoolingIntakeTemplate' },
    detail: {
      tags: ['dcim'],
      description: 'Get a cooling intake template object.',
      operationId: 'dcim_cooling_intake_templates_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/cooling-intake-templates/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_cooling_intake_templates_updateParams,
    body: 'WritableCoolingIntakeTemplateRequest',
    response: { 200: 'CoolingIntakeTemplate' },
    detail: {
      tags: ['dcim'],
      description: 'Put a cooling intake template object.',
      operationId: 'dcim_cooling_intake_templates_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/cooling-intake-templates/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_cooling_intake_templates_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['dcim'],
      description: 'Delete a cooling intake template object.',
      operationId: 'dcim_cooling_intake_templates_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/cooling-intake-templates/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_cooling_intake_templates_partial_updateParams,
    body: 'PatchedWritableCoolingIntakeTemplateRequest',
    response: { 200: 'CoolingIntakeTemplate' },
    detail: {
      tags: ['dcim'],
      description: 'Patch a cooling intake template object.',
      operationId: 'dcim_cooling_intake_templates_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/cooling-intakes', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.dcim_cooling_intakes_listQuery,
    response: { 200: 'PaginatedCoolingIntakeList' },
    detail: {
      tags: ['dcim'],
      description: 'Get a list of cooling intake objects.',
      operationId: 'dcim_cooling_intakes_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/cooling-intakes', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_cooling_intakes_bulk_updateBody,
    response: {
      200: ApiModel.dcim_cooling_intakes_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Put a list of cooling intake objects.',
      operationId: 'dcim_cooling_intakes_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/dcim/cooling-intakes', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_cooling_intakes_createBody,
    response: {
      201: 'CoolingIntake',
      400: ApiModel.dcim_cooling_intakes_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Post a list of cooling intake objects.',
      operationId: 'dcim_cooling_intakes_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/cooling-intakes', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_cooling_intakes_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Delete a list of cooling intake objects.',
      operationId: 'dcim_cooling_intakes_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/cooling-intakes', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_cooling_intakes_bulk_partial_updateBody,
    response: {
      200: ApiModel.dcim_cooling_intakes_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Patch a list of cooling intake objects.',
      operationId: 'dcim_cooling_intakes_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/cooling-intakes/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_cooling_intakes_retrieveParams,
    query: ApiModel.dcim_cooling_intakes_retrieveQuery,
    response: { 200: 'CoolingIntake' },
    detail: {
      tags: ['dcim'],
      description: 'Get a cooling intake object.',
      operationId: 'dcim_cooling_intakes_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/cooling-intakes/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_cooling_intakes_updateParams,
    body: 'WritableCoolingIntakeRequest',
    response: { 200: 'CoolingIntake' },
    detail: {
      tags: ['dcim'],
      description: 'Put a cooling intake object.',
      operationId: 'dcim_cooling_intakes_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/cooling-intakes/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_cooling_intakes_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['dcim'],
      description: 'Delete a cooling intake object.',
      operationId: 'dcim_cooling_intakes_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/cooling-intakes/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_cooling_intakes_partial_updateParams,
    body: 'PatchedWritableCoolingIntakeRequest',
    response: { 200: 'CoolingIntake' },
    detail: {
      tags: ['dcim'],
      description: 'Patch a cooling intake object.',
      operationId: 'dcim_cooling_intakes_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/cooling-outflow-templates', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.dcim_cooling_outflow_templates_listQuery,
    response: { 200: 'PaginatedCoolingOutflowTemplateList' },
    detail: {
      tags: ['dcim'],
      description: 'Get a list of cooling outflow template objects.',
      operationId: 'dcim_cooling_outflow_templates_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/cooling-outflow-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_cooling_outflow_templates_bulk_updateBody,
    response: {
      200: ApiModel.dcim_cooling_outflow_templates_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Put a list of cooling outflow template objects.',
      operationId: 'dcim_cooling_outflow_templates_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/dcim/cooling-outflow-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_cooling_outflow_templates_createBody,
    response: {
      201: 'CoolingOutflowTemplate',
      400: ApiModel.dcim_cooling_outflow_templates_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Post a list of cooling outflow template objects.',
      operationId: 'dcim_cooling_outflow_templates_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/cooling-outflow-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_cooling_outflow_templates_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Delete a list of cooling outflow template objects.',
      operationId: 'dcim_cooling_outflow_templates_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/cooling-outflow-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_cooling_outflow_templates_bulk_partial_updateBody,
    response: {
      200: ApiModel.dcim_cooling_outflow_templates_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Patch a list of cooling outflow template objects.',
      operationId: 'dcim_cooling_outflow_templates_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/cooling-outflow-templates/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_cooling_outflow_templates_retrieveParams,
    query: ApiModel.dcim_cooling_outflow_templates_retrieveQuery,
    response: { 200: 'CoolingOutflowTemplate' },
    detail: {
      tags: ['dcim'],
      description: 'Get a cooling outflow template object.',
      operationId: 'dcim_cooling_outflow_templates_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/cooling-outflow-templates/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_cooling_outflow_templates_updateParams,
    body: 'WritableCoolingOutflowTemplateRequest',
    response: { 200: 'CoolingOutflowTemplate' },
    detail: {
      tags: ['dcim'],
      description: 'Put a cooling outflow template object.',
      operationId: 'dcim_cooling_outflow_templates_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/cooling-outflow-templates/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_cooling_outflow_templates_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['dcim'],
      description: 'Delete a cooling outflow template object.',
      operationId: 'dcim_cooling_outflow_templates_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/cooling-outflow-templates/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_cooling_outflow_templates_partial_updateParams,
    body: 'PatchedWritableCoolingOutflowTemplateRequest',
    response: { 200: 'CoolingOutflowTemplate' },
    detail: {
      tags: ['dcim'],
      description: 'Patch a cooling outflow template object.',
      operationId: 'dcim_cooling_outflow_templates_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/cooling-outflows', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.dcim_cooling_outflows_listQuery,
    response: { 200: 'PaginatedCoolingOutflowList' },
    detail: {
      tags: ['dcim'],
      description: 'Get a list of cooling outflow objects.',
      operationId: 'dcim_cooling_outflows_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/cooling-outflows', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_cooling_outflows_bulk_updateBody,
    response: {
      200: ApiModel.dcim_cooling_outflows_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Put a list of cooling outflow objects.',
      operationId: 'dcim_cooling_outflows_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/dcim/cooling-outflows', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_cooling_outflows_createBody,
    response: {
      201: 'CoolingOutflow',
      400: ApiModel.dcim_cooling_outflows_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Post a list of cooling outflow objects.',
      operationId: 'dcim_cooling_outflows_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/cooling-outflows', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_cooling_outflows_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Delete a list of cooling outflow objects.',
      operationId: 'dcim_cooling_outflows_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/cooling-outflows', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_cooling_outflows_bulk_partial_updateBody,
    response: {
      200: ApiModel.dcim_cooling_outflows_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Patch a list of cooling outflow objects.',
      operationId: 'dcim_cooling_outflows_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/cooling-outflows/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_cooling_outflows_retrieveParams,
    query: ApiModel.dcim_cooling_outflows_retrieveQuery,
    response: { 200: 'CoolingOutflow' },
    detail: {
      tags: ['dcim'],
      description: 'Get a cooling outflow object.',
      operationId: 'dcim_cooling_outflows_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/cooling-outflows/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_cooling_outflows_updateParams,
    body: 'WritableCoolingOutflowRequest',
    response: { 200: 'CoolingOutflow' },
    detail: {
      tags: ['dcim'],
      description: 'Put a cooling outflow object.',
      operationId: 'dcim_cooling_outflows_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/cooling-outflows/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_cooling_outflows_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['dcim'],
      description: 'Delete a cooling outflow object.',
      operationId: 'dcim_cooling_outflows_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/cooling-outflows/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_cooling_outflows_partial_updateParams,
    body: 'PatchedWritableCoolingOutflowRequest',
    response: { 200: 'CoolingOutflow' },
    detail: {
      tags: ['dcim'],
      description: 'Patch a cooling outflow object.',
      operationId: 'dcim_cooling_outflows_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/cooling-sources', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.dcim_cooling_sources_listQuery,
    response: { 200: 'PaginatedCoolingSourceList' },
    detail: {
      tags: ['dcim'],
      description: 'Get a list of cooling source objects.',
      operationId: 'dcim_cooling_sources_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/cooling-sources', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_cooling_sources_bulk_updateBody,
    response: {
      200: ApiModel.dcim_cooling_sources_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Put a list of cooling source objects.',
      operationId: 'dcim_cooling_sources_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/dcim/cooling-sources', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_cooling_sources_createBody,
    response: {
      201: 'CoolingSource',
      400: ApiModel.dcim_cooling_sources_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Post a list of cooling source objects.',
      operationId: 'dcim_cooling_sources_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/cooling-sources', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_cooling_sources_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Delete a list of cooling source objects.',
      operationId: 'dcim_cooling_sources_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/cooling-sources', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_cooling_sources_bulk_partial_updateBody,
    response: {
      200: ApiModel.dcim_cooling_sources_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Patch a list of cooling source objects.',
      operationId: 'dcim_cooling_sources_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/cooling-sources/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_cooling_sources_retrieveParams,
    query: ApiModel.dcim_cooling_sources_retrieveQuery,
    response: { 200: 'CoolingSource' },
    detail: {
      tags: ['dcim'],
      description: 'Get a cooling source object.',
      operationId: 'dcim_cooling_sources_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/cooling-sources/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_cooling_sources_updateParams,
    body: 'WritableCoolingSourceRequest',
    response: { 200: 'CoolingSource' },
    detail: {
      tags: ['dcim'],
      description: 'Put a cooling source object.',
      operationId: 'dcim_cooling_sources_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/cooling-sources/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_cooling_sources_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['dcim'],
      description: 'Delete a cooling source object.',
      operationId: 'dcim_cooling_sources_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/cooling-sources/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_cooling_sources_partial_updateParams,
    body: 'PatchedWritableCoolingSourceRequest',
    response: { 200: 'CoolingSource' },
    detail: {
      tags: ['dcim'],
      description: 'Patch a cooling source object.',
      operationId: 'dcim_cooling_sources_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/device-bay-templates', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.dcim_device_bay_templates_listQuery,
    response: { 200: 'PaginatedDeviceBayTemplateList' },
    detail: {
      tags: ['dcim'],
      description: 'Get a list of device bay template objects.',
      operationId: 'dcim_device_bay_templates_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/device-bay-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_device_bay_templates_bulk_updateBody,
    response: {
      200: ApiModel.dcim_device_bay_templates_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Put a list of device bay template objects.',
      operationId: 'dcim_device_bay_templates_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/dcim/device-bay-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_device_bay_templates_createBody,
    response: {
      201: 'DeviceBayTemplate',
      400: ApiModel.dcim_device_bay_templates_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Post a list of device bay template objects.',
      operationId: 'dcim_device_bay_templates_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/device-bay-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_device_bay_templates_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Delete a list of device bay template objects.',
      operationId: 'dcim_device_bay_templates_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/device-bay-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_device_bay_templates_bulk_partial_updateBody,
    response: {
      200: ApiModel.dcim_device_bay_templates_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Patch a list of device bay template objects.',
      operationId: 'dcim_device_bay_templates_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/device-bay-templates/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_device_bay_templates_retrieveParams,
    query: ApiModel.dcim_device_bay_templates_retrieveQuery,
    response: { 200: 'DeviceBayTemplate' },
    detail: {
      tags: ['dcim'],
      description: 'Get a device bay template object.',
      operationId: 'dcim_device_bay_templates_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/device-bay-templates/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_device_bay_templates_updateParams,
    body: 'DeviceBayTemplateRequest',
    response: { 200: 'DeviceBayTemplate' },
    detail: {
      tags: ['dcim'],
      description: 'Put a device bay template object.',
      operationId: 'dcim_device_bay_templates_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/device-bay-templates/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_device_bay_templates_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['dcim'],
      description: 'Delete a device bay template object.',
      operationId: 'dcim_device_bay_templates_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/device-bay-templates/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_device_bay_templates_partial_updateParams,
    body: 'PatchedDeviceBayTemplateRequest',
    response: { 200: 'DeviceBayTemplate' },
    detail: {
      tags: ['dcim'],
      description: 'Patch a device bay template object.',
      operationId: 'dcim_device_bay_templates_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/device-bays', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.dcim_device_bays_listQuery,
    response: { 200: 'PaginatedDeviceBayList' },
    detail: {
      tags: ['dcim'],
      description: 'Get a list of device bay objects.',
      operationId: 'dcim_device_bays_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/device-bays', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_device_bays_bulk_updateBody,
    response: {
      200: ApiModel.dcim_device_bays_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Put a list of device bay objects.',
      operationId: 'dcim_device_bays_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/dcim/device-bays', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_device_bays_createBody,
    response: {
      201: 'DeviceBay',
      400: ApiModel.dcim_device_bays_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Post a list of device bay objects.',
      operationId: 'dcim_device_bays_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/device-bays', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_device_bays_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Delete a list of device bay objects.',
      operationId: 'dcim_device_bays_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/device-bays', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_device_bays_bulk_partial_updateBody,
    response: {
      200: ApiModel.dcim_device_bays_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Patch a list of device bay objects.',
      operationId: 'dcim_device_bays_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/device-bays/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_device_bays_retrieveParams,
    query: ApiModel.dcim_device_bays_retrieveQuery,
    response: { 200: 'DeviceBay' },
    detail: {
      tags: ['dcim'],
      description: 'Get a device bay object.',
      operationId: 'dcim_device_bays_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/device-bays/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_device_bays_updateParams,
    body: 'DeviceBayRequest',
    response: { 200: 'DeviceBay' },
    detail: {
      tags: ['dcim'],
      description: 'Put a device bay object.',
      operationId: 'dcim_device_bays_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/device-bays/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_device_bays_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['dcim'],
      description: 'Delete a device bay object.',
      operationId: 'dcim_device_bays_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/device-bays/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_device_bays_partial_updateParams,
    body: 'PatchedDeviceBayRequest',
    response: { 200: 'DeviceBay' },
    detail: {
      tags: ['dcim'],
      description: 'Patch a device bay object.',
      operationId: 'dcim_device_bays_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/device-roles', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.dcim_device_roles_listQuery,
    response: { 200: 'PaginatedDeviceRoleList' },
    detail: {
      tags: ['dcim'],
      description: 'Get a list of device role objects.',
      operationId: 'dcim_device_roles_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/device-roles', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_device_roles_bulk_updateBody,
    response: {
      200: ApiModel.dcim_device_roles_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Put a list of device role objects.',
      operationId: 'dcim_device_roles_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/dcim/device-roles', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_device_roles_createBody,
    response: {
      201: 'DeviceRole',
      400: ApiModel.dcim_device_roles_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Post a list of device role objects.',
      operationId: 'dcim_device_roles_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/device-roles', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_device_roles_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Delete a list of device role objects.',
      operationId: 'dcim_device_roles_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/device-roles', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_device_roles_bulk_partial_updateBody,
    response: {
      200: ApiModel.dcim_device_roles_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Patch a list of device role objects.',
      operationId: 'dcim_device_roles_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/device-roles/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_device_roles_retrieveParams,
    query: ApiModel.dcim_device_roles_retrieveQuery,
    response: { 200: 'DeviceRole' },
    detail: {
      tags: ['dcim'],
      description: 'Get a device role object.',
      operationId: 'dcim_device_roles_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/device-roles/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_device_roles_updateParams,
    body: 'WritableDeviceRoleRequest',
    response: { 200: 'DeviceRole' },
    detail: {
      tags: ['dcim'],
      description: 'Put a device role object.',
      operationId: 'dcim_device_roles_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/device-roles/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_device_roles_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['dcim'],
      description: 'Delete a device role object.',
      operationId: 'dcim_device_roles_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/device-roles/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_device_roles_partial_updateParams,
    body: 'PatchedWritableDeviceRoleRequest',
    response: { 200: 'DeviceRole' },
    detail: {
      tags: ['dcim'],
      description: 'Patch a device role object.',
      operationId: 'dcim_device_roles_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/device-types', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.dcim_device_types_listQuery,
    response: { 200: 'PaginatedDeviceTypeList' },
    detail: {
      tags: ['dcim'],
      description: 'Get a list of device type objects.',
      operationId: 'dcim_device_types_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/device-types', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_device_types_bulk_updateBody,
    response: {
      200: ApiModel.dcim_device_types_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Put a list of device type objects.',
      operationId: 'dcim_device_types_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/dcim/device-types', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_device_types_createBody,
    response: {
      201: 'DeviceType',
      400: ApiModel.dcim_device_types_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Post a list of device type objects.',
      operationId: 'dcim_device_types_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/device-types', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_device_types_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Delete a list of device type objects.',
      operationId: 'dcim_device_types_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/device-types', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_device_types_bulk_partial_updateBody,
    response: {
      200: ApiModel.dcim_device_types_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Patch a list of device type objects.',
      operationId: 'dcim_device_types_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/device-types/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_device_types_retrieveParams,
    query: ApiModel.dcim_device_types_retrieveQuery,
    response: { 200: 'DeviceType' },
    detail: {
      tags: ['dcim'],
      description: 'Get a device type object.',
      operationId: 'dcim_device_types_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/device-types/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_device_types_updateParams,
    body: 'WritableDeviceTypeRequest',
    response: { 200: 'DeviceType' },
    detail: {
      tags: ['dcim'],
      description: 'Put a device type object.',
      operationId: 'dcim_device_types_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/device-types/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_device_types_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['dcim'],
      description: 'Delete a device type object.',
      operationId: 'dcim_device_types_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/device-types/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_device_types_partial_updateParams,
    body: 'PatchedWritableDeviceTypeRequest',
    response: { 200: 'DeviceType' },
    detail: {
      tags: ['dcim'],
      description: 'Patch a device type object.',
      operationId: 'dcim_device_types_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/devices', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.dcim_devices_listQuery,
    response: { 200: 'PaginatedDeviceList' },
    detail: {
      tags: ['dcim'],
      description: 'Get a list of device objects.',
      operationId: 'dcim_devices_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/devices', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_devices_bulk_updateBody,
    response: {
      200: ApiModel.dcim_devices_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Put a list of device objects.',
      operationId: 'dcim_devices_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/dcim/devices', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_devices_createBody,
    response: {
      201: 'Device',
      400: ApiModel.dcim_devices_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Post a list of device objects.',
      operationId: 'dcim_devices_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/devices', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_devices_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Delete a list of device objects.',
      operationId: 'dcim_devices_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/devices', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_devices_bulk_partial_updateBody,
    response: {
      200: ApiModel.dcim_devices_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Patch a list of device objects.',
      operationId: 'dcim_devices_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/devices/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_devices_retrieveParams,
    query: ApiModel.dcim_devices_retrieveQuery,
    response: { 200: 'Device' },
    detail: {
      tags: ['dcim'],
      description: 'Get a device object.',
      operationId: 'dcim_devices_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/devices/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_devices_updateParams,
    body: 'WritableDeviceRequest',
    response: { 200: 'Device' },
    detail: {
      tags: ['dcim'],
      description: 'Put a device object.',
      operationId: 'dcim_devices_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/devices/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_devices_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['dcim'],
      description: 'Delete a device object.',
      operationId: 'dcim_devices_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/devices/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_devices_partial_updateParams,
    body: 'PatchedWritableDeviceRequest',
    response: { 200: 'Device' },
    detail: {
      tags: ['dcim'],
      description: 'Patch a device object.',
      operationId: 'dcim_devices_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/dcim/devices/:id/render-config', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_devices_render_config_createParams,
    query: ApiModel.dcim_devices_render_config_createQuery,
    body: 'RenderConfigInputRequest',
    response: {
      200: 'RenderedConfig',
      400: ApiModel.dcim_devices_render_config_createResponse400,
      500: ApiModel.dcim_devices_render_config_createResponse500,
    },
    detail: {
      tags: ['dcim'],
      description:
        'Resolve and render the preferred ConfigTemplate for this Device or Virtual Machine.',
      operationId: 'dcim_devices_render_config_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/front-port-templates', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.dcim_front_port_templates_listQuery,
    response: { 200: 'PaginatedFrontPortTemplateList' },
    detail: {
      tags: ['dcim'],
      description: 'Get a list of front port template objects.',
      operationId: 'dcim_front_port_templates_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/front-port-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_front_port_templates_bulk_updateBody,
    response: {
      200: ApiModel.dcim_front_port_templates_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Put a list of front port template objects.',
      operationId: 'dcim_front_port_templates_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/dcim/front-port-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_front_port_templates_createBody,
    response: {
      201: 'FrontPortTemplate',
      400: ApiModel.dcim_front_port_templates_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Post a list of front port template objects.',
      operationId: 'dcim_front_port_templates_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/front-port-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_front_port_templates_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Delete a list of front port template objects.',
      operationId: 'dcim_front_port_templates_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/front-port-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_front_port_templates_bulk_partial_updateBody,
    response: {
      200: ApiModel.dcim_front_port_templates_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Patch a list of front port template objects.',
      operationId: 'dcim_front_port_templates_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/front-port-templates/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_front_port_templates_retrieveParams,
    query: ApiModel.dcim_front_port_templates_retrieveQuery,
    response: { 200: 'FrontPortTemplate' },
    detail: {
      tags: ['dcim'],
      description: 'Get a front port template object.',
      operationId: 'dcim_front_port_templates_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/front-port-templates/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_front_port_templates_updateParams,
    body: 'WritableFrontPortTemplateRequest',
    response: { 200: 'FrontPortTemplate' },
    detail: {
      tags: ['dcim'],
      description: 'Put a front port template object.',
      operationId: 'dcim_front_port_templates_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/front-port-templates/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_front_port_templates_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['dcim'],
      description: 'Delete a front port template object.',
      operationId: 'dcim_front_port_templates_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/front-port-templates/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_front_port_templates_partial_updateParams,
    body: 'PatchedWritableFrontPortTemplateRequest',
    response: { 200: 'FrontPortTemplate' },
    detail: {
      tags: ['dcim'],
      description: 'Patch a front port template object.',
      operationId: 'dcim_front_port_templates_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/front-ports', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.dcim_front_ports_listQuery,
    response: { 200: 'PaginatedFrontPortList' },
    detail: {
      tags: ['dcim'],
      description: 'Get a list of front port objects.',
      operationId: 'dcim_front_ports_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/front-ports', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_front_ports_bulk_updateBody,
    response: {
      200: ApiModel.dcim_front_ports_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Put a list of front port objects.',
      operationId: 'dcim_front_ports_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/dcim/front-ports', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_front_ports_createBody,
    response: {
      201: 'FrontPort',
      400: ApiModel.dcim_front_ports_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Post a list of front port objects.',
      operationId: 'dcim_front_ports_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/front-ports', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_front_ports_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Delete a list of front port objects.',
      operationId: 'dcim_front_ports_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/front-ports', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_front_ports_bulk_partial_updateBody,
    response: {
      200: ApiModel.dcim_front_ports_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Patch a list of front port objects.',
      operationId: 'dcim_front_ports_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/front-ports/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_front_ports_retrieveParams,
    query: ApiModel.dcim_front_ports_retrieveQuery,
    response: { 200: 'FrontPort' },
    detail: {
      tags: ['dcim'],
      description: 'Get a front port object.',
      operationId: 'dcim_front_ports_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/front-ports/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_front_ports_updateParams,
    body: 'WritableFrontPortRequest',
    response: { 200: 'FrontPort' },
    detail: {
      tags: ['dcim'],
      description: 'Put a front port object.',
      operationId: 'dcim_front_ports_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/front-ports/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_front_ports_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['dcim'],
      description: 'Delete a front port object.',
      operationId: 'dcim_front_ports_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/front-ports/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_front_ports_partial_updateParams,
    body: 'PatchedWritableFrontPortRequest',
    response: { 200: 'FrontPort' },
    detail: {
      tags: ['dcim'],
      description: 'Patch a front port object.',
      operationId: 'dcim_front_ports_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/front-ports/:id/paths', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_front_ports_paths_retrieveParams,
    query: ApiModel.dcim_front_ports_paths_retrieveQuery,
    response: { 200: 'FrontPort' },
    detail: {
      tags: ['dcim'],
      description: 'Return all CablePaths which traverse a given pass-through port.',
      operationId: 'dcim_front_ports_paths_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/interface-templates', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.dcim_interface_templates_listQuery,
    response: { 200: 'PaginatedInterfaceTemplateList' },
    detail: {
      tags: ['dcim'],
      description: 'Get a list of interface template objects.',
      operationId: 'dcim_interface_templates_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/interface-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_interface_templates_bulk_updateBody,
    response: {
      200: ApiModel.dcim_interface_templates_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Put a list of interface template objects.',
      operationId: 'dcim_interface_templates_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/dcim/interface-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_interface_templates_createBody,
    response: {
      201: 'InterfaceTemplate',
      400: ApiModel.dcim_interface_templates_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Post a list of interface template objects.',
      operationId: 'dcim_interface_templates_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/interface-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_interface_templates_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Delete a list of interface template objects.',
      operationId: 'dcim_interface_templates_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/interface-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_interface_templates_bulk_partial_updateBody,
    response: {
      200: ApiModel.dcim_interface_templates_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Patch a list of interface template objects.',
      operationId: 'dcim_interface_templates_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/interface-templates/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_interface_templates_retrieveParams,
    query: ApiModel.dcim_interface_templates_retrieveQuery,
    response: { 200: 'InterfaceTemplate' },
    detail: {
      tags: ['dcim'],
      description: 'Get a interface template object.',
      operationId: 'dcim_interface_templates_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/interface-templates/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_interface_templates_updateParams,
    body: 'WritableInterfaceTemplateRequest',
    response: { 200: 'InterfaceTemplate' },
    detail: {
      tags: ['dcim'],
      description: 'Put a interface template object.',
      operationId: 'dcim_interface_templates_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/interface-templates/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_interface_templates_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['dcim'],
      description: 'Delete a interface template object.',
      operationId: 'dcim_interface_templates_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/interface-templates/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_interface_templates_partial_updateParams,
    body: 'PatchedWritableInterfaceTemplateRequest',
    response: { 200: 'InterfaceTemplate' },
    detail: {
      tags: ['dcim'],
      description: 'Patch a interface template object.',
      operationId: 'dcim_interface_templates_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/interfaces', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.dcim_interfaces_listQuery,
    response: { 200: 'PaginatedInterfaceList' },
    detail: {
      tags: ['dcim'],
      description: 'Get a list of interface objects.',
      operationId: 'dcim_interfaces_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/interfaces', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_interfaces_bulk_updateBody,
    response: {
      200: ApiModel.dcim_interfaces_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Put a list of interface objects.',
      operationId: 'dcim_interfaces_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/dcim/interfaces', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_interfaces_createBody,
    response: {
      201: 'Interface',
      400: ApiModel.dcim_interfaces_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Post a list of interface objects.',
      operationId: 'dcim_interfaces_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/interfaces', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_interfaces_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Delete a list of interface objects.',
      operationId: 'dcim_interfaces_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/interfaces', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_interfaces_bulk_partial_updateBody,
    response: {
      200: ApiModel.dcim_interfaces_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Patch a list of interface objects.',
      operationId: 'dcim_interfaces_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/interfaces/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_interfaces_retrieveParams,
    query: ApiModel.dcim_interfaces_retrieveQuery,
    response: { 200: 'Interface' },
    detail: {
      tags: ['dcim'],
      description: 'Get a interface object.',
      operationId: 'dcim_interfaces_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/interfaces/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_interfaces_updateParams,
    body: 'WritableInterfaceRequest',
    response: { 200: 'Interface' },
    detail: {
      tags: ['dcim'],
      description: 'Put a interface object.',
      operationId: 'dcim_interfaces_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/interfaces/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_interfaces_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['dcim'],
      description: 'Delete a interface object.',
      operationId: 'dcim_interfaces_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/interfaces/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_interfaces_partial_updateParams,
    body: 'PatchedWritableInterfaceRequest',
    response: { 200: 'Interface' },
    detail: {
      tags: ['dcim'],
      description: 'Patch a interface object.',
      operationId: 'dcim_interfaces_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/interfaces/:id/trace', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_interfaces_trace_retrieveParams,
    query: ApiModel.dcim_interfaces_trace_retrieveQuery,
    response: { 200: 'Interface' },
    detail: {
      tags: ['dcim'],
      description:
        'Trace a complete cable path and return each segment as a three-tuple of (termination, cable, termination).',
      operationId: 'dcim_interfaces_trace_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/inventory-item-roles', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.dcim_inventory_item_roles_listQuery,
    response: { 200: 'PaginatedInventoryItemRoleList' },
    detail: {
      tags: ['dcim'],
      description: 'Get a list of inventory item role objects.',
      operationId: 'dcim_inventory_item_roles_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/inventory-item-roles', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_inventory_item_roles_bulk_updateBody,
    response: {
      200: ApiModel.dcim_inventory_item_roles_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Put a list of inventory item role objects.',
      operationId: 'dcim_inventory_item_roles_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/dcim/inventory-item-roles', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_inventory_item_roles_createBody,
    response: {
      201: 'InventoryItemRole',
      400: ApiModel.dcim_inventory_item_roles_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Post a list of inventory item role objects.',
      operationId: 'dcim_inventory_item_roles_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/inventory-item-roles', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_inventory_item_roles_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Delete a list of inventory item role objects.',
      operationId: 'dcim_inventory_item_roles_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/inventory-item-roles', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_inventory_item_roles_bulk_partial_updateBody,
    response: {
      200: ApiModel.dcim_inventory_item_roles_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Patch a list of inventory item role objects.',
      operationId: 'dcim_inventory_item_roles_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/inventory-item-roles/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_inventory_item_roles_retrieveParams,
    query: ApiModel.dcim_inventory_item_roles_retrieveQuery,
    response: { 200: 'InventoryItemRole' },
    detail: {
      tags: ['dcim'],
      description: 'Get a inventory item role object.',
      operationId: 'dcim_inventory_item_roles_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/inventory-item-roles/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_inventory_item_roles_updateParams,
    body: 'InventoryItemRoleRequest',
    response: { 200: 'InventoryItemRole' },
    detail: {
      tags: ['dcim'],
      description: 'Put a inventory item role object.',
      operationId: 'dcim_inventory_item_roles_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/inventory-item-roles/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_inventory_item_roles_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['dcim'],
      description: 'Delete a inventory item role object.',
      operationId: 'dcim_inventory_item_roles_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/inventory-item-roles/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_inventory_item_roles_partial_updateParams,
    body: 'PatchedInventoryItemRoleRequest',
    response: { 200: 'InventoryItemRole' },
    detail: {
      tags: ['dcim'],
      description: 'Patch a inventory item role object.',
      operationId: 'dcim_inventory_item_roles_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/inventory-item-templates', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.dcim_inventory_item_templates_listQuery,
    response: { 200: 'PaginatedInventoryItemTemplateList' },
    detail: {
      tags: ['dcim'],
      description: 'Get a list of inventory item template objects.',
      operationId: 'dcim_inventory_item_templates_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/inventory-item-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_inventory_item_templates_bulk_updateBody,
    response: {
      200: ApiModel.dcim_inventory_item_templates_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Put a list of inventory item template objects.',
      operationId: 'dcim_inventory_item_templates_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/dcim/inventory-item-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_inventory_item_templates_createBody,
    response: {
      201: 'InventoryItemTemplate',
      400: ApiModel.dcim_inventory_item_templates_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Post a list of inventory item template objects.',
      operationId: 'dcim_inventory_item_templates_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/inventory-item-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_inventory_item_templates_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Delete a list of inventory item template objects.',
      operationId: 'dcim_inventory_item_templates_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/inventory-item-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_inventory_item_templates_bulk_partial_updateBody,
    response: {
      200: ApiModel.dcim_inventory_item_templates_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Patch a list of inventory item template objects.',
      operationId: 'dcim_inventory_item_templates_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/inventory-item-templates/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_inventory_item_templates_retrieveParams,
    query: ApiModel.dcim_inventory_item_templates_retrieveQuery,
    response: { 200: 'InventoryItemTemplate' },
    detail: {
      tags: ['dcim'],
      description: 'Get a inventory item template object.',
      operationId: 'dcim_inventory_item_templates_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/inventory-item-templates/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_inventory_item_templates_updateParams,
    body: 'InventoryItemTemplateRequest',
    response: { 200: 'InventoryItemTemplate' },
    detail: {
      tags: ['dcim'],
      description: 'Put a inventory item template object.',
      operationId: 'dcim_inventory_item_templates_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/inventory-item-templates/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_inventory_item_templates_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['dcim'],
      description: 'Delete a inventory item template object.',
      operationId: 'dcim_inventory_item_templates_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/inventory-item-templates/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_inventory_item_templates_partial_updateParams,
    body: 'PatchedInventoryItemTemplateRequest',
    response: { 200: 'InventoryItemTemplate' },
    detail: {
      tags: ['dcim'],
      description: 'Patch a inventory item template object.',
      operationId: 'dcim_inventory_item_templates_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/inventory-items', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.dcim_inventory_items_listQuery,
    response: { 200: 'PaginatedInventoryItemList' },
    detail: {
      tags: ['dcim'],
      description: 'Get a list of inventory item objects.',
      operationId: 'dcim_inventory_items_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/inventory-items', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_inventory_items_bulk_updateBody,
    response: {
      200: ApiModel.dcim_inventory_items_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Put a list of inventory item objects.',
      operationId: 'dcim_inventory_items_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/dcim/inventory-items', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_inventory_items_createBody,
    response: {
      201: 'InventoryItem',
      400: ApiModel.dcim_inventory_items_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Post a list of inventory item objects.',
      operationId: 'dcim_inventory_items_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/inventory-items', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_inventory_items_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Delete a list of inventory item objects.',
      operationId: 'dcim_inventory_items_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/inventory-items', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_inventory_items_bulk_partial_updateBody,
    response: {
      200: ApiModel.dcim_inventory_items_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Patch a list of inventory item objects.',
      operationId: 'dcim_inventory_items_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/inventory-items/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_inventory_items_retrieveParams,
    query: ApiModel.dcim_inventory_items_retrieveQuery,
    response: { 200: 'InventoryItem' },
    detail: {
      tags: ['dcim'],
      description: 'Get a inventory item object.',
      operationId: 'dcim_inventory_items_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/inventory-items/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_inventory_items_updateParams,
    body: 'WritableInventoryItemRequest',
    response: { 200: 'InventoryItem' },
    detail: {
      tags: ['dcim'],
      description: 'Put a inventory item object.',
      operationId: 'dcim_inventory_items_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/inventory-items/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_inventory_items_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['dcim'],
      description: 'Delete a inventory item object.',
      operationId: 'dcim_inventory_items_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/inventory-items/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_inventory_items_partial_updateParams,
    body: 'PatchedWritableInventoryItemRequest',
    response: { 200: 'InventoryItem' },
    detail: {
      tags: ['dcim'],
      description: 'Patch a inventory item object.',
      operationId: 'dcim_inventory_items_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/locations', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.dcim_locations_listQuery,
    response: { 200: 'PaginatedLocationList' },
    detail: {
      tags: ['dcim'],
      description: 'Get a list of location objects.',
      operationId: 'dcim_locations_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/locations', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_locations_bulk_updateBody,
    response: {
      200: ApiModel.dcim_locations_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Put a list of location objects.',
      operationId: 'dcim_locations_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/dcim/locations', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_locations_createBody,
    response: {
      201: 'Location',
      400: ApiModel.dcim_locations_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Post a list of location objects.',
      operationId: 'dcim_locations_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/locations', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_locations_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Delete a list of location objects.',
      operationId: 'dcim_locations_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/locations', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_locations_bulk_partial_updateBody,
    response: {
      200: ApiModel.dcim_locations_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Patch a list of location objects.',
      operationId: 'dcim_locations_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/locations/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_locations_retrieveParams,
    query: ApiModel.dcim_locations_retrieveQuery,
    response: { 200: 'Location' },
    detail: {
      tags: ['dcim'],
      description: 'Get a location object.',
      operationId: 'dcim_locations_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/locations/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_locations_updateParams,
    body: 'WritableLocationRequest',
    response: { 200: 'Location' },
    detail: {
      tags: ['dcim'],
      description: 'Put a location object.',
      operationId: 'dcim_locations_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/locations/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_locations_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['dcim'],
      description: 'Delete a location object.',
      operationId: 'dcim_locations_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/locations/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_locations_partial_updateParams,
    body: 'PatchedWritableLocationRequest',
    response: { 200: 'Location' },
    detail: {
      tags: ['dcim'],
      description: 'Patch a location object.',
      operationId: 'dcim_locations_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/mac-addresses', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.dcim_mac_addresses_listQuery,
    response: { 200: 'PaginatedMACAddressList' },
    detail: {
      tags: ['dcim'],
      description: 'Get a list of MAC address objects.',
      operationId: 'dcim_mac_addresses_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/mac-addresses', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_mac_addresses_bulk_updateBody,
    response: {
      200: ApiModel.dcim_mac_addresses_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Put a list of MAC address objects.',
      operationId: 'dcim_mac_addresses_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/dcim/mac-addresses', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_mac_addresses_createBody,
    response: {
      201: 'MACAddress',
      400: ApiModel.dcim_mac_addresses_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Post a list of MAC address objects.',
      operationId: 'dcim_mac_addresses_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/mac-addresses', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_mac_addresses_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Delete a list of MAC address objects.',
      operationId: 'dcim_mac_addresses_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/mac-addresses', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_mac_addresses_bulk_partial_updateBody,
    response: {
      200: ApiModel.dcim_mac_addresses_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Patch a list of MAC address objects.',
      operationId: 'dcim_mac_addresses_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/mac-addresses/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_mac_addresses_retrieveParams,
    query: ApiModel.dcim_mac_addresses_retrieveQuery,
    response: { 200: 'MACAddress' },
    detail: {
      tags: ['dcim'],
      description: 'Get a MAC address object.',
      operationId: 'dcim_mac_addresses_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/mac-addresses/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_mac_addresses_updateParams,
    body: 'MACAddressRequest',
    response: { 200: 'MACAddress' },
    detail: {
      tags: ['dcim'],
      description: 'Put a MAC address object.',
      operationId: 'dcim_mac_addresses_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/mac-addresses/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_mac_addresses_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['dcim'],
      description: 'Delete a MAC address object.',
      operationId: 'dcim_mac_addresses_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/mac-addresses/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_mac_addresses_partial_updateParams,
    body: 'PatchedMACAddressRequest',
    response: { 200: 'MACAddress' },
    detail: {
      tags: ['dcim'],
      description: 'Patch a MAC address object.',
      operationId: 'dcim_mac_addresses_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/manufacturers', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.dcim_manufacturers_listQuery,
    response: { 200: 'PaginatedManufacturerList' },
    detail: {
      tags: ['dcim'],
      description: 'Get a list of manufacturer objects.',
      operationId: 'dcim_manufacturers_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/manufacturers', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_manufacturers_bulk_updateBody,
    response: {
      200: ApiModel.dcim_manufacturers_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Put a list of manufacturer objects.',
      operationId: 'dcim_manufacturers_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/dcim/manufacturers', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_manufacturers_createBody,
    response: {
      201: 'Manufacturer',
      400: ApiModel.dcim_manufacturers_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Post a list of manufacturer objects.',
      operationId: 'dcim_manufacturers_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/manufacturers', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_manufacturers_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Delete a list of manufacturer objects.',
      operationId: 'dcim_manufacturers_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/manufacturers', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_manufacturers_bulk_partial_updateBody,
    response: {
      200: ApiModel.dcim_manufacturers_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Patch a list of manufacturer objects.',
      operationId: 'dcim_manufacturers_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/manufacturers/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_manufacturers_retrieveParams,
    query: ApiModel.dcim_manufacturers_retrieveQuery,
    response: { 200: 'Manufacturer' },
    detail: {
      tags: ['dcim'],
      description: 'Get a manufacturer object.',
      operationId: 'dcim_manufacturers_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/manufacturers/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_manufacturers_updateParams,
    body: 'ManufacturerRequest',
    response: { 200: 'Manufacturer' },
    detail: {
      tags: ['dcim'],
      description: 'Put a manufacturer object.',
      operationId: 'dcim_manufacturers_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/manufacturers/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_manufacturers_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['dcim'],
      description: 'Delete a manufacturer object.',
      operationId: 'dcim_manufacturers_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/manufacturers/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_manufacturers_partial_updateParams,
    body: 'PatchedManufacturerRequest',
    response: { 200: 'Manufacturer' },
    detail: {
      tags: ['dcim'],
      description: 'Patch a manufacturer object.',
      operationId: 'dcim_manufacturers_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/module-bay-templates', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.dcim_module_bay_templates_listQuery,
    response: { 200: 'PaginatedModuleBayTemplateList' },
    detail: {
      tags: ['dcim'],
      description: 'Get a list of module bay template objects.',
      operationId: 'dcim_module_bay_templates_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/module-bay-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_module_bay_templates_bulk_updateBody,
    response: {
      200: ApiModel.dcim_module_bay_templates_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Put a list of module bay template objects.',
      operationId: 'dcim_module_bay_templates_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/dcim/module-bay-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_module_bay_templates_createBody,
    response: {
      201: 'ModuleBayTemplate',
      400: ApiModel.dcim_module_bay_templates_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Post a list of module bay template objects.',
      operationId: 'dcim_module_bay_templates_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/module-bay-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_module_bay_templates_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Delete a list of module bay template objects.',
      operationId: 'dcim_module_bay_templates_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/module-bay-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_module_bay_templates_bulk_partial_updateBody,
    response: {
      200: ApiModel.dcim_module_bay_templates_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Patch a list of module bay template objects.',
      operationId: 'dcim_module_bay_templates_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/module-bay-templates/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_module_bay_templates_retrieveParams,
    query: ApiModel.dcim_module_bay_templates_retrieveQuery,
    response: { 200: 'ModuleBayTemplate' },
    detail: {
      tags: ['dcim'],
      description: 'Get a module bay template object.',
      operationId: 'dcim_module_bay_templates_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/module-bay-templates/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_module_bay_templates_updateParams,
    body: 'ModuleBayTemplateRequest',
    response: { 200: 'ModuleBayTemplate' },
    detail: {
      tags: ['dcim'],
      description: 'Put a module bay template object.',
      operationId: 'dcim_module_bay_templates_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/module-bay-templates/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_module_bay_templates_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['dcim'],
      description: 'Delete a module bay template object.',
      operationId: 'dcim_module_bay_templates_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/module-bay-templates/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_module_bay_templates_partial_updateParams,
    body: 'PatchedModuleBayTemplateRequest',
    response: { 200: 'ModuleBayTemplate' },
    detail: {
      tags: ['dcim'],
      description: 'Patch a module bay template object.',
      operationId: 'dcim_module_bay_templates_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/module-bay-types', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.dcim_module_bay_types_listQuery,
    response: { 200: 'PaginatedModuleBayTypeList' },
    detail: {
      tags: ['dcim'],
      description: 'Get a list of module bay type objects.',
      operationId: 'dcim_module_bay_types_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/module-bay-types', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_module_bay_types_bulk_updateBody,
    response: {
      200: ApiModel.dcim_module_bay_types_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Put a list of module bay type objects.',
      operationId: 'dcim_module_bay_types_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/dcim/module-bay-types', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_module_bay_types_createBody,
    response: {
      201: 'ModuleBayType',
      400: ApiModel.dcim_module_bay_types_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Post a list of module bay type objects.',
      operationId: 'dcim_module_bay_types_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/module-bay-types', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_module_bay_types_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Delete a list of module bay type objects.',
      operationId: 'dcim_module_bay_types_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/module-bay-types', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_module_bay_types_bulk_partial_updateBody,
    response: {
      200: ApiModel.dcim_module_bay_types_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Patch a list of module bay type objects.',
      operationId: 'dcim_module_bay_types_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/module-bay-types/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_module_bay_types_retrieveParams,
    query: ApiModel.dcim_module_bay_types_retrieveQuery,
    response: { 200: 'ModuleBayType' },
    detail: {
      tags: ['dcim'],
      description: 'Get a module bay type object.',
      operationId: 'dcim_module_bay_types_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/module-bay-types/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_module_bay_types_updateParams,
    body: 'ModuleBayTypeRequest',
    response: { 200: 'ModuleBayType' },
    detail: {
      tags: ['dcim'],
      description: 'Put a module bay type object.',
      operationId: 'dcim_module_bay_types_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/module-bay-types/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_module_bay_types_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['dcim'],
      description: 'Delete a module bay type object.',
      operationId: 'dcim_module_bay_types_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/module-bay-types/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_module_bay_types_partial_updateParams,
    body: 'PatchedModuleBayTypeRequest',
    response: { 200: 'ModuleBayType' },
    detail: {
      tags: ['dcim'],
      description: 'Patch a module bay type object.',
      operationId: 'dcim_module_bay_types_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/module-bays', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.dcim_module_bays_listQuery,
    response: { 200: 'PaginatedModuleBayList' },
    detail: {
      tags: ['dcim'],
      description: 'Get a list of module bay objects.',
      operationId: 'dcim_module_bays_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/module-bays', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_module_bays_bulk_updateBody,
    response: {
      200: ApiModel.dcim_module_bays_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Put a list of module bay objects.',
      operationId: 'dcim_module_bays_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/dcim/module-bays', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_module_bays_createBody,
    response: {
      201: 'ModuleBay',
      400: ApiModel.dcim_module_bays_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Post a list of module bay objects.',
      operationId: 'dcim_module_bays_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/module-bays', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_module_bays_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Delete a list of module bay objects.',
      operationId: 'dcim_module_bays_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/module-bays', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_module_bays_bulk_partial_updateBody,
    response: {
      200: ApiModel.dcim_module_bays_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Patch a list of module bay objects.',
      operationId: 'dcim_module_bays_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/module-bays/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_module_bays_retrieveParams,
    query: ApiModel.dcim_module_bays_retrieveQuery,
    response: { 200: 'ModuleBay' },
    detail: {
      tags: ['dcim'],
      description: 'Get a module bay object.',
      operationId: 'dcim_module_bays_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/module-bays/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_module_bays_updateParams,
    body: 'ModuleBayRequest',
    response: { 200: 'ModuleBay' },
    detail: {
      tags: ['dcim'],
      description: 'Put a module bay object.',
      operationId: 'dcim_module_bays_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/module-bays/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_module_bays_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['dcim'],
      description: 'Delete a module bay object.',
      operationId: 'dcim_module_bays_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/module-bays/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_module_bays_partial_updateParams,
    body: 'PatchedModuleBayRequest',
    response: { 200: 'ModuleBay' },
    detail: {
      tags: ['dcim'],
      description: 'Patch a module bay object.',
      operationId: 'dcim_module_bays_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/module-type-profiles', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.dcim_module_type_profiles_listQuery,
    response: { 200: 'PaginatedModuleTypeProfileList' },
    detail: {
      tags: ['dcim'],
      description: 'Get a list of module type profile objects.',
      operationId: 'dcim_module_type_profiles_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/module-type-profiles', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_module_type_profiles_bulk_updateBody,
    response: {
      200: ApiModel.dcim_module_type_profiles_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Put a list of module type profile objects.',
      operationId: 'dcim_module_type_profiles_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/dcim/module-type-profiles', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_module_type_profiles_createBody,
    response: {
      201: 'ModuleTypeProfile',
      400: ApiModel.dcim_module_type_profiles_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Post a list of module type profile objects.',
      operationId: 'dcim_module_type_profiles_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/module-type-profiles', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_module_type_profiles_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Delete a list of module type profile objects.',
      operationId: 'dcim_module_type_profiles_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/module-type-profiles', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_module_type_profiles_bulk_partial_updateBody,
    response: {
      200: ApiModel.dcim_module_type_profiles_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Patch a list of module type profile objects.',
      operationId: 'dcim_module_type_profiles_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/module-type-profiles/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_module_type_profiles_retrieveParams,
    query: ApiModel.dcim_module_type_profiles_retrieveQuery,
    response: { 200: 'ModuleTypeProfile' },
    detail: {
      tags: ['dcim'],
      description: 'Get a module type profile object.',
      operationId: 'dcim_module_type_profiles_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/module-type-profiles/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_module_type_profiles_updateParams,
    body: 'ModuleTypeProfileRequest',
    response: { 200: 'ModuleTypeProfile' },
    detail: {
      tags: ['dcim'],
      description: 'Put a module type profile object.',
      operationId: 'dcim_module_type_profiles_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/module-type-profiles/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_module_type_profiles_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['dcim'],
      description: 'Delete a module type profile object.',
      operationId: 'dcim_module_type_profiles_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/module-type-profiles/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_module_type_profiles_partial_updateParams,
    body: 'PatchedModuleTypeProfileRequest',
    response: { 200: 'ModuleTypeProfile' },
    detail: {
      tags: ['dcim'],
      description: 'Patch a module type profile object.',
      operationId: 'dcim_module_type_profiles_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/module-types', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.dcim_module_types_listQuery,
    response: { 200: 'PaginatedModuleTypeList' },
    detail: {
      tags: ['dcim'],
      description: 'Get a list of module type objects.',
      operationId: 'dcim_module_types_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/module-types', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_module_types_bulk_updateBody,
    response: {
      200: ApiModel.dcim_module_types_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Put a list of module type objects.',
      operationId: 'dcim_module_types_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/dcim/module-types', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_module_types_createBody,
    response: {
      201: 'ModuleType',
      400: ApiModel.dcim_module_types_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Post a list of module type objects.',
      operationId: 'dcim_module_types_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/module-types', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_module_types_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Delete a list of module type objects.',
      operationId: 'dcim_module_types_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/module-types', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_module_types_bulk_partial_updateBody,
    response: {
      200: ApiModel.dcim_module_types_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Patch a list of module type objects.',
      operationId: 'dcim_module_types_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/module-types/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_module_types_retrieveParams,
    query: ApiModel.dcim_module_types_retrieveQuery,
    response: { 200: 'ModuleType' },
    detail: {
      tags: ['dcim'],
      description: 'Get a module type object.',
      operationId: 'dcim_module_types_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/module-types/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_module_types_updateParams,
    body: 'WritableModuleTypeRequest',
    response: { 200: 'ModuleType' },
    detail: {
      tags: ['dcim'],
      description: 'Put a module type object.',
      operationId: 'dcim_module_types_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/module-types/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_module_types_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['dcim'],
      description: 'Delete a module type object.',
      operationId: 'dcim_module_types_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/module-types/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_module_types_partial_updateParams,
    body: 'PatchedWritableModuleTypeRequest',
    response: { 200: 'ModuleType' },
    detail: {
      tags: ['dcim'],
      description: 'Patch a module type object.',
      operationId: 'dcim_module_types_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/modules', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.dcim_modules_listQuery,
    response: { 200: 'PaginatedModuleList' },
    detail: {
      tags: ['dcim'],
      description: 'Get a list of module objects.',
      operationId: 'dcim_modules_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/modules', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_modules_bulk_updateBody,
    response: {
      200: ApiModel.dcim_modules_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Put a list of module objects.',
      operationId: 'dcim_modules_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/dcim/modules', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_modules_createBody,
    response: {
      201: 'Module',
      400: ApiModel.dcim_modules_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Post a list of module objects.',
      operationId: 'dcim_modules_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/modules', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_modules_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Delete a list of module objects.',
      operationId: 'dcim_modules_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/modules', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_modules_bulk_partial_updateBody,
    response: {
      200: ApiModel.dcim_modules_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Patch a list of module objects.',
      operationId: 'dcim_modules_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/modules/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_modules_retrieveParams,
    query: ApiModel.dcim_modules_retrieveQuery,
    response: { 200: 'Module' },
    detail: {
      tags: ['dcim'],
      description: 'Get a module object.',
      operationId: 'dcim_modules_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/modules/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_modules_updateParams,
    body: 'WritableModuleRequest',
    response: { 200: 'Module' },
    detail: {
      tags: ['dcim'],
      description: 'Put a module object.',
      operationId: 'dcim_modules_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/modules/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_modules_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['dcim'],
      description: 'Delete a module object.',
      operationId: 'dcim_modules_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/modules/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_modules_partial_updateParams,
    body: 'PatchedWritableModuleRequest',
    response: { 200: 'Module' },
    detail: {
      tags: ['dcim'],
      description: 'Patch a module object.',
      operationId: 'dcim_modules_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/platforms', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.dcim_platforms_listQuery,
    response: { 200: 'PaginatedPlatformList' },
    detail: {
      tags: ['dcim'],
      description: 'Get a list of platform objects.',
      operationId: 'dcim_platforms_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/platforms', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_platforms_bulk_updateBody,
    response: {
      200: ApiModel.dcim_platforms_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Put a list of platform objects.',
      operationId: 'dcim_platforms_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/dcim/platforms', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_platforms_createBody,
    response: {
      201: 'Platform',
      400: ApiModel.dcim_platforms_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Post a list of platform objects.',
      operationId: 'dcim_platforms_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/platforms', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_platforms_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Delete a list of platform objects.',
      operationId: 'dcim_platforms_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/platforms', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_platforms_bulk_partial_updateBody,
    response: {
      200: ApiModel.dcim_platforms_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Patch a list of platform objects.',
      operationId: 'dcim_platforms_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/platforms/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_platforms_retrieveParams,
    query: ApiModel.dcim_platforms_retrieveQuery,
    response: { 200: 'Platform' },
    detail: {
      tags: ['dcim'],
      description: 'Get a platform object.',
      operationId: 'dcim_platforms_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/platforms/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_platforms_updateParams,
    body: 'WritablePlatformRequest',
    response: { 200: 'Platform' },
    detail: {
      tags: ['dcim'],
      description: 'Put a platform object.',
      operationId: 'dcim_platforms_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/platforms/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_platforms_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['dcim'],
      description: 'Delete a platform object.',
      operationId: 'dcim_platforms_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/platforms/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_platforms_partial_updateParams,
    body: 'PatchedWritablePlatformRequest',
    response: { 200: 'Platform' },
    detail: {
      tags: ['dcim'],
      description: 'Patch a platform object.',
      operationId: 'dcim_platforms_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/power-feeds', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.dcim_power_feeds_listQuery,
    response: { 200: 'PaginatedPowerFeedList' },
    detail: {
      tags: ['dcim'],
      description: 'Get a list of power feed objects.',
      operationId: 'dcim_power_feeds_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/power-feeds', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_power_feeds_bulk_updateBody,
    response: {
      200: ApiModel.dcim_power_feeds_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Put a list of power feed objects.',
      operationId: 'dcim_power_feeds_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/dcim/power-feeds', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_power_feeds_createBody,
    response: {
      201: 'PowerFeed',
      400: ApiModel.dcim_power_feeds_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Post a list of power feed objects.',
      operationId: 'dcim_power_feeds_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/power-feeds', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_power_feeds_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Delete a list of power feed objects.',
      operationId: 'dcim_power_feeds_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/power-feeds', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_power_feeds_bulk_partial_updateBody,
    response: {
      200: ApiModel.dcim_power_feeds_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Patch a list of power feed objects.',
      operationId: 'dcim_power_feeds_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/power-feeds/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_power_feeds_retrieveParams,
    query: ApiModel.dcim_power_feeds_retrieveQuery,
    response: { 200: 'PowerFeed' },
    detail: {
      tags: ['dcim'],
      description: 'Get a power feed object.',
      operationId: 'dcim_power_feeds_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/power-feeds/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_power_feeds_updateParams,
    body: 'WritablePowerFeedRequest',
    response: { 200: 'PowerFeed' },
    detail: {
      tags: ['dcim'],
      description: 'Put a power feed object.',
      operationId: 'dcim_power_feeds_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/power-feeds/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_power_feeds_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['dcim'],
      description: 'Delete a power feed object.',
      operationId: 'dcim_power_feeds_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/power-feeds/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_power_feeds_partial_updateParams,
    body: 'PatchedWritablePowerFeedRequest',
    response: { 200: 'PowerFeed' },
    detail: {
      tags: ['dcim'],
      description: 'Patch a power feed object.',
      operationId: 'dcim_power_feeds_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/power-feeds/:id/trace', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_power_feeds_trace_retrieveParams,
    query: ApiModel.dcim_power_feeds_trace_retrieveQuery,
    response: { 200: 'PowerFeed' },
    detail: {
      tags: ['dcim'],
      description:
        'Trace a complete cable path and return each segment as a three-tuple of (termination, cable, termination).',
      operationId: 'dcim_power_feeds_trace_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/power-outlet-templates', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.dcim_power_outlet_templates_listQuery,
    response: { 200: 'PaginatedPowerOutletTemplateList' },
    detail: {
      tags: ['dcim'],
      description: 'Get a list of power outlet template objects.',
      operationId: 'dcim_power_outlet_templates_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/power-outlet-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_power_outlet_templates_bulk_updateBody,
    response: {
      200: ApiModel.dcim_power_outlet_templates_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Put a list of power outlet template objects.',
      operationId: 'dcim_power_outlet_templates_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/dcim/power-outlet-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_power_outlet_templates_createBody,
    response: {
      201: 'PowerOutletTemplate',
      400: ApiModel.dcim_power_outlet_templates_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Post a list of power outlet template objects.',
      operationId: 'dcim_power_outlet_templates_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/power-outlet-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_power_outlet_templates_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Delete a list of power outlet template objects.',
      operationId: 'dcim_power_outlet_templates_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/power-outlet-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_power_outlet_templates_bulk_partial_updateBody,
    response: {
      200: ApiModel.dcim_power_outlet_templates_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Patch a list of power outlet template objects.',
      operationId: 'dcim_power_outlet_templates_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/power-outlet-templates/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_power_outlet_templates_retrieveParams,
    query: ApiModel.dcim_power_outlet_templates_retrieveQuery,
    response: { 200: 'PowerOutletTemplate' },
    detail: {
      tags: ['dcim'],
      description: 'Get a power outlet template object.',
      operationId: 'dcim_power_outlet_templates_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/power-outlet-templates/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_power_outlet_templates_updateParams,
    body: 'WritablePowerOutletTemplateRequest',
    response: { 200: 'PowerOutletTemplate' },
    detail: {
      tags: ['dcim'],
      description: 'Put a power outlet template object.',
      operationId: 'dcim_power_outlet_templates_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/power-outlet-templates/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_power_outlet_templates_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['dcim'],
      description: 'Delete a power outlet template object.',
      operationId: 'dcim_power_outlet_templates_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/power-outlet-templates/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_power_outlet_templates_partial_updateParams,
    body: 'PatchedWritablePowerOutletTemplateRequest',
    response: { 200: 'PowerOutletTemplate' },
    detail: {
      tags: ['dcim'],
      description: 'Patch a power outlet template object.',
      operationId: 'dcim_power_outlet_templates_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/power-outlets', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.dcim_power_outlets_listQuery,
    response: { 200: 'PaginatedPowerOutletList' },
    detail: {
      tags: ['dcim'],
      description: 'Get a list of power outlet objects.',
      operationId: 'dcim_power_outlets_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/power-outlets', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_power_outlets_bulk_updateBody,
    response: {
      200: ApiModel.dcim_power_outlets_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Put a list of power outlet objects.',
      operationId: 'dcim_power_outlets_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/dcim/power-outlets', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_power_outlets_createBody,
    response: {
      201: 'PowerOutlet',
      400: ApiModel.dcim_power_outlets_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Post a list of power outlet objects.',
      operationId: 'dcim_power_outlets_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/power-outlets', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_power_outlets_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Delete a list of power outlet objects.',
      operationId: 'dcim_power_outlets_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/power-outlets', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_power_outlets_bulk_partial_updateBody,
    response: {
      200: ApiModel.dcim_power_outlets_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Patch a list of power outlet objects.',
      operationId: 'dcim_power_outlets_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/power-outlets/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_power_outlets_retrieveParams,
    query: ApiModel.dcim_power_outlets_retrieveQuery,
    response: { 200: 'PowerOutlet' },
    detail: {
      tags: ['dcim'],
      description: 'Get a power outlet object.',
      operationId: 'dcim_power_outlets_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/power-outlets/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_power_outlets_updateParams,
    body: 'WritablePowerOutletRequest',
    response: { 200: 'PowerOutlet' },
    detail: {
      tags: ['dcim'],
      description: 'Put a power outlet object.',
      operationId: 'dcim_power_outlets_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/power-outlets/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_power_outlets_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['dcim'],
      description: 'Delete a power outlet object.',
      operationId: 'dcim_power_outlets_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/power-outlets/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_power_outlets_partial_updateParams,
    body: 'PatchedWritablePowerOutletRequest',
    response: { 200: 'PowerOutlet' },
    detail: {
      tags: ['dcim'],
      description: 'Patch a power outlet object.',
      operationId: 'dcim_power_outlets_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/power-outlets/:id/trace', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_power_outlets_trace_retrieveParams,
    query: ApiModel.dcim_power_outlets_trace_retrieveQuery,
    response: { 200: 'PowerOutlet' },
    detail: {
      tags: ['dcim'],
      description:
        'Trace a complete cable path and return each segment as a three-tuple of (termination, cable, termination).',
      operationId: 'dcim_power_outlets_trace_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/power-panels', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.dcim_power_panels_listQuery,
    response: { 200: 'PaginatedPowerPanelList' },
    detail: {
      tags: ['dcim'],
      description: 'Get a list of power panel objects.',
      operationId: 'dcim_power_panels_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/power-panels', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_power_panels_bulk_updateBody,
    response: {
      200: ApiModel.dcim_power_panels_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Put a list of power panel objects.',
      operationId: 'dcim_power_panels_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/dcim/power-panels', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_power_panels_createBody,
    response: {
      201: 'PowerPanel',
      400: ApiModel.dcim_power_panels_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Post a list of power panel objects.',
      operationId: 'dcim_power_panels_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/power-panels', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_power_panels_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Delete a list of power panel objects.',
      operationId: 'dcim_power_panels_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/power-panels', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_power_panels_bulk_partial_updateBody,
    response: {
      200: ApiModel.dcim_power_panels_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Patch a list of power panel objects.',
      operationId: 'dcim_power_panels_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/power-panels/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_power_panels_retrieveParams,
    query: ApiModel.dcim_power_panels_retrieveQuery,
    response: { 200: 'PowerPanel' },
    detail: {
      tags: ['dcim'],
      description: 'Get a power panel object.',
      operationId: 'dcim_power_panels_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/power-panels/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_power_panels_updateParams,
    body: 'PowerPanelRequest',
    response: { 200: 'PowerPanel' },
    detail: {
      tags: ['dcim'],
      description: 'Put a power panel object.',
      operationId: 'dcim_power_panels_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/power-panels/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_power_panels_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['dcim'],
      description: 'Delete a power panel object.',
      operationId: 'dcim_power_panels_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/power-panels/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_power_panels_partial_updateParams,
    body: 'PatchedPowerPanelRequest',
    response: { 200: 'PowerPanel' },
    detail: {
      tags: ['dcim'],
      description: 'Patch a power panel object.',
      operationId: 'dcim_power_panels_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/power-port-templates', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.dcim_power_port_templates_listQuery,
    response: { 200: 'PaginatedPowerPortTemplateList' },
    detail: {
      tags: ['dcim'],
      description: 'Get a list of power port template objects.',
      operationId: 'dcim_power_port_templates_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/power-port-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_power_port_templates_bulk_updateBody,
    response: {
      200: ApiModel.dcim_power_port_templates_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Put a list of power port template objects.',
      operationId: 'dcim_power_port_templates_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/dcim/power-port-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_power_port_templates_createBody,
    response: {
      201: 'PowerPortTemplate',
      400: ApiModel.dcim_power_port_templates_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Post a list of power port template objects.',
      operationId: 'dcim_power_port_templates_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/power-port-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_power_port_templates_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Delete a list of power port template objects.',
      operationId: 'dcim_power_port_templates_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/power-port-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_power_port_templates_bulk_partial_updateBody,
    response: {
      200: ApiModel.dcim_power_port_templates_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Patch a list of power port template objects.',
      operationId: 'dcim_power_port_templates_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/power-port-templates/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_power_port_templates_retrieveParams,
    query: ApiModel.dcim_power_port_templates_retrieveQuery,
    response: { 200: 'PowerPortTemplate' },
    detail: {
      tags: ['dcim'],
      description: 'Get a power port template object.',
      operationId: 'dcim_power_port_templates_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/power-port-templates/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_power_port_templates_updateParams,
    body: 'WritablePowerPortTemplateRequest',
    response: { 200: 'PowerPortTemplate' },
    detail: {
      tags: ['dcim'],
      description: 'Put a power port template object.',
      operationId: 'dcim_power_port_templates_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/power-port-templates/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_power_port_templates_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['dcim'],
      description: 'Delete a power port template object.',
      operationId: 'dcim_power_port_templates_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/power-port-templates/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_power_port_templates_partial_updateParams,
    body: 'PatchedWritablePowerPortTemplateRequest',
    response: { 200: 'PowerPortTemplate' },
    detail: {
      tags: ['dcim'],
      description: 'Patch a power port template object.',
      operationId: 'dcim_power_port_templates_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/power-ports', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.dcim_power_ports_listQuery,
    response: { 200: 'PaginatedPowerPortList' },
    detail: {
      tags: ['dcim'],
      description: 'Get a list of power port objects.',
      operationId: 'dcim_power_ports_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/power-ports', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_power_ports_bulk_updateBody,
    response: {
      200: ApiModel.dcim_power_ports_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Put a list of power port objects.',
      operationId: 'dcim_power_ports_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/dcim/power-ports', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_power_ports_createBody,
    response: {
      201: 'PowerPort',
      400: ApiModel.dcim_power_ports_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Post a list of power port objects.',
      operationId: 'dcim_power_ports_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/power-ports', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_power_ports_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Delete a list of power port objects.',
      operationId: 'dcim_power_ports_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/power-ports', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_power_ports_bulk_partial_updateBody,
    response: {
      200: ApiModel.dcim_power_ports_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Patch a list of power port objects.',
      operationId: 'dcim_power_ports_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/power-ports/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_power_ports_retrieveParams,
    query: ApiModel.dcim_power_ports_retrieveQuery,
    response: { 200: 'PowerPort' },
    detail: {
      tags: ['dcim'],
      description: 'Get a power port object.',
      operationId: 'dcim_power_ports_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/power-ports/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_power_ports_updateParams,
    body: 'WritablePowerPortRequest',
    response: { 200: 'PowerPort' },
    detail: {
      tags: ['dcim'],
      description: 'Put a power port object.',
      operationId: 'dcim_power_ports_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/power-ports/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_power_ports_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['dcim'],
      description: 'Delete a power port object.',
      operationId: 'dcim_power_ports_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/power-ports/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_power_ports_partial_updateParams,
    body: 'PatchedWritablePowerPortRequest',
    response: { 200: 'PowerPort' },
    detail: {
      tags: ['dcim'],
      description: 'Patch a power port object.',
      operationId: 'dcim_power_ports_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/power-ports/:id/trace', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_power_ports_trace_retrieveParams,
    query: ApiModel.dcim_power_ports_trace_retrieveQuery,
    response: { 200: 'PowerPort' },
    detail: {
      tags: ['dcim'],
      description:
        'Trace a complete cable path and return each segment as a three-tuple of (termination, cable, termination).',
      operationId: 'dcim_power_ports_trace_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/rack-groups', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.dcim_rack_groups_listQuery,
    response: { 200: 'PaginatedRackGroupList' },
    detail: {
      tags: ['dcim'],
      description: 'Get a list of rack group objects.',
      operationId: 'dcim_rack_groups_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/rack-groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_rack_groups_bulk_updateBody,
    response: {
      200: ApiModel.dcim_rack_groups_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Put a list of rack group objects.',
      operationId: 'dcim_rack_groups_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/dcim/rack-groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_rack_groups_createBody,
    response: {
      201: 'RackGroup',
      400: ApiModel.dcim_rack_groups_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Post a list of rack group objects.',
      operationId: 'dcim_rack_groups_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/rack-groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_rack_groups_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Delete a list of rack group objects.',
      operationId: 'dcim_rack_groups_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/rack-groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_rack_groups_bulk_partial_updateBody,
    response: {
      200: ApiModel.dcim_rack_groups_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Patch a list of rack group objects.',
      operationId: 'dcim_rack_groups_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/rack-groups/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_rack_groups_retrieveParams,
    query: ApiModel.dcim_rack_groups_retrieveQuery,
    response: { 200: 'RackGroup' },
    detail: {
      tags: ['dcim'],
      description: 'Get a rack group object.',
      operationId: 'dcim_rack_groups_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/rack-groups/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_rack_groups_updateParams,
    body: 'RackGroupRequest',
    response: { 200: 'RackGroup' },
    detail: {
      tags: ['dcim'],
      description: 'Put a rack group object.',
      operationId: 'dcim_rack_groups_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/rack-groups/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_rack_groups_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['dcim'],
      description: 'Delete a rack group object.',
      operationId: 'dcim_rack_groups_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/rack-groups/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_rack_groups_partial_updateParams,
    body: 'PatchedRackGroupRequest',
    response: { 200: 'RackGroup' },
    detail: {
      tags: ['dcim'],
      description: 'Patch a rack group object.',
      operationId: 'dcim_rack_groups_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/rack-reservations', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.dcim_rack_reservations_listQuery,
    response: { 200: 'PaginatedRackReservationList' },
    detail: {
      tags: ['dcim'],
      description: 'Get a list of rack reservation objects.',
      operationId: 'dcim_rack_reservations_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/rack-reservations', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_rack_reservations_bulk_updateBody,
    response: {
      200: ApiModel.dcim_rack_reservations_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Put a list of rack reservation objects.',
      operationId: 'dcim_rack_reservations_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/dcim/rack-reservations', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_rack_reservations_createBody,
    response: {
      201: 'RackReservation',
      400: ApiModel.dcim_rack_reservations_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Post a list of rack reservation objects.',
      operationId: 'dcim_rack_reservations_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/rack-reservations', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_rack_reservations_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Delete a list of rack reservation objects.',
      operationId: 'dcim_rack_reservations_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/rack-reservations', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_rack_reservations_bulk_partial_updateBody,
    response: {
      200: ApiModel.dcim_rack_reservations_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Patch a list of rack reservation objects.',
      operationId: 'dcim_rack_reservations_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/rack-reservations/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_rack_reservations_retrieveParams,
    query: ApiModel.dcim_rack_reservations_retrieveQuery,
    response: { 200: 'RackReservation' },
    detail: {
      tags: ['dcim'],
      description: 'Get a rack reservation object.',
      operationId: 'dcim_rack_reservations_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/rack-reservations/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_rack_reservations_updateParams,
    body: 'WritableRackReservationRequest',
    response: { 200: 'RackReservation' },
    detail: {
      tags: ['dcim'],
      description: 'Put a rack reservation object.',
      operationId: 'dcim_rack_reservations_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/rack-reservations/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_rack_reservations_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['dcim'],
      description: 'Delete a rack reservation object.',
      operationId: 'dcim_rack_reservations_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/rack-reservations/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_rack_reservations_partial_updateParams,
    body: 'PatchedWritableRackReservationRequest',
    response: { 200: 'RackReservation' },
    detail: {
      tags: ['dcim'],
      description: 'Patch a rack reservation object.',
      operationId: 'dcim_rack_reservations_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/rack-roles', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.dcim_rack_roles_listQuery,
    response: { 200: 'PaginatedRackRoleList' },
    detail: {
      tags: ['dcim'],
      description: 'Get a list of rack role objects.',
      operationId: 'dcim_rack_roles_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/rack-roles', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_rack_roles_bulk_updateBody,
    response: {
      200: ApiModel.dcim_rack_roles_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Put a list of rack role objects.',
      operationId: 'dcim_rack_roles_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/dcim/rack-roles', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_rack_roles_createBody,
    response: {
      201: 'RackRole',
      400: ApiModel.dcim_rack_roles_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Post a list of rack role objects.',
      operationId: 'dcim_rack_roles_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/rack-roles', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_rack_roles_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Delete a list of rack role objects.',
      operationId: 'dcim_rack_roles_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/rack-roles', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_rack_roles_bulk_partial_updateBody,
    response: {
      200: ApiModel.dcim_rack_roles_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Patch a list of rack role objects.',
      operationId: 'dcim_rack_roles_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/rack-roles/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_rack_roles_retrieveParams,
    query: ApiModel.dcim_rack_roles_retrieveQuery,
    response: { 200: 'RackRole' },
    detail: {
      tags: ['dcim'],
      description: 'Get a rack role object.',
      operationId: 'dcim_rack_roles_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/rack-roles/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_rack_roles_updateParams,
    body: 'RackRoleRequest',
    response: { 200: 'RackRole' },
    detail: {
      tags: ['dcim'],
      description: 'Put a rack role object.',
      operationId: 'dcim_rack_roles_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/rack-roles/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_rack_roles_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['dcim'],
      description: 'Delete a rack role object.',
      operationId: 'dcim_rack_roles_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/rack-roles/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_rack_roles_partial_updateParams,
    body: 'PatchedRackRoleRequest',
    response: { 200: 'RackRole' },
    detail: {
      tags: ['dcim'],
      description: 'Patch a rack role object.',
      operationId: 'dcim_rack_roles_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/rack-types', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.dcim_rack_types_listQuery,
    response: { 200: 'PaginatedRackTypeList' },
    detail: {
      tags: ['dcim'],
      description: 'Get a list of rack type objects.',
      operationId: 'dcim_rack_types_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/rack-types', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_rack_types_bulk_updateBody,
    response: {
      200: ApiModel.dcim_rack_types_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Put a list of rack type objects.',
      operationId: 'dcim_rack_types_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/dcim/rack-types', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_rack_types_createBody,
    response: {
      201: 'RackType',
      400: ApiModel.dcim_rack_types_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Post a list of rack type objects.',
      operationId: 'dcim_rack_types_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/rack-types', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_rack_types_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Delete a list of rack type objects.',
      operationId: 'dcim_rack_types_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/rack-types', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_rack_types_bulk_partial_updateBody,
    response: {
      200: ApiModel.dcim_rack_types_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Patch a list of rack type objects.',
      operationId: 'dcim_rack_types_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/rack-types/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_rack_types_retrieveParams,
    query: ApiModel.dcim_rack_types_retrieveQuery,
    response: { 200: 'RackType' },
    detail: {
      tags: ['dcim'],
      description: 'Get a rack type object.',
      operationId: 'dcim_rack_types_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/rack-types/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_rack_types_updateParams,
    body: 'WritableRackTypeRequest',
    response: { 200: 'RackType' },
    detail: {
      tags: ['dcim'],
      description: 'Put a rack type object.',
      operationId: 'dcim_rack_types_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/rack-types/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_rack_types_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['dcim'],
      description: 'Delete a rack type object.',
      operationId: 'dcim_rack_types_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/rack-types/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_rack_types_partial_updateParams,
    body: 'PatchedWritableRackTypeRequest',
    response: { 200: 'RackType' },
    detail: {
      tags: ['dcim'],
      description: 'Patch a rack type object.',
      operationId: 'dcim_rack_types_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/racks', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.dcim_racks_listQuery,
    response: { 200: 'PaginatedRackList' },
    detail: {
      tags: ['dcim'],
      description: 'Get a list of rack objects.',
      operationId: 'dcim_racks_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/racks', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_racks_bulk_updateBody,
    response: {
      200: ApiModel.dcim_racks_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Put a list of rack objects.',
      operationId: 'dcim_racks_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/dcim/racks', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_racks_createBody,
    response: {
      201: 'Rack',
      400: ApiModel.dcim_racks_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Post a list of rack objects.',
      operationId: 'dcim_racks_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/racks', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_racks_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Delete a list of rack objects.',
      operationId: 'dcim_racks_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/racks', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_racks_bulk_partial_updateBody,
    response: {
      200: ApiModel.dcim_racks_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Patch a list of rack objects.',
      operationId: 'dcim_racks_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/racks/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_racks_retrieveParams,
    query: ApiModel.dcim_racks_retrieveQuery,
    response: { 200: 'Rack' },
    detail: {
      tags: ['dcim'],
      description: 'Get a rack object.',
      operationId: 'dcim_racks_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/racks/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_racks_updateParams,
    body: 'WritableRackRequest',
    response: { 200: 'Rack' },
    detail: {
      tags: ['dcim'],
      description: 'Put a rack object.',
      operationId: 'dcim_racks_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/racks/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_racks_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['dcim'],
      description: 'Delete a rack object.',
      operationId: 'dcim_racks_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/racks/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_racks_partial_updateParams,
    body: 'PatchedWritableRackRequest',
    response: { 200: 'Rack' },
    detail: {
      tags: ['dcim'],
      description: 'Patch a rack object.',
      operationId: 'dcim_racks_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/racks/:id/elevation', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_racks_elevation_retrieveParams,
    query: ApiModel.dcim_racks_elevation_retrieveQuery,
    response: { 200: 'PaginatedRackUnitList' },
    detail: {
      tags: ['dcim'],
      description:
        'Rack elevation representing the list of rack units. Also supports rendering the elevation as an SVG.',
      operationId: 'dcim_racks_elevation_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/rear-port-templates', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.dcim_rear_port_templates_listQuery,
    response: { 200: 'PaginatedRearPortTemplateList' },
    detail: {
      tags: ['dcim'],
      description: 'Get a list of rear port template objects.',
      operationId: 'dcim_rear_port_templates_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/rear-port-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_rear_port_templates_bulk_updateBody,
    response: {
      200: ApiModel.dcim_rear_port_templates_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Put a list of rear port template objects.',
      operationId: 'dcim_rear_port_templates_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/dcim/rear-port-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_rear_port_templates_createBody,
    response: {
      201: 'RearPortTemplate',
      400: ApiModel.dcim_rear_port_templates_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Post a list of rear port template objects.',
      operationId: 'dcim_rear_port_templates_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/rear-port-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_rear_port_templates_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Delete a list of rear port template objects.',
      operationId: 'dcim_rear_port_templates_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/rear-port-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_rear_port_templates_bulk_partial_updateBody,
    response: {
      200: ApiModel.dcim_rear_port_templates_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Patch a list of rear port template objects.',
      operationId: 'dcim_rear_port_templates_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/rear-port-templates/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_rear_port_templates_retrieveParams,
    query: ApiModel.dcim_rear_port_templates_retrieveQuery,
    response: { 200: 'RearPortTemplate' },
    detail: {
      tags: ['dcim'],
      description: 'Get a rear port template object.',
      operationId: 'dcim_rear_port_templates_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/rear-port-templates/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_rear_port_templates_updateParams,
    body: 'WritableRearPortTemplateRequest',
    response: { 200: 'RearPortTemplate' },
    detail: {
      tags: ['dcim'],
      description: 'Put a rear port template object.',
      operationId: 'dcim_rear_port_templates_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/rear-port-templates/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_rear_port_templates_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['dcim'],
      description: 'Delete a rear port template object.',
      operationId: 'dcim_rear_port_templates_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/rear-port-templates/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_rear_port_templates_partial_updateParams,
    body: 'PatchedWritableRearPortTemplateRequest',
    response: { 200: 'RearPortTemplate' },
    detail: {
      tags: ['dcim'],
      description: 'Patch a rear port template object.',
      operationId: 'dcim_rear_port_templates_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/rear-ports', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.dcim_rear_ports_listQuery,
    response: { 200: 'PaginatedRearPortList' },
    detail: {
      tags: ['dcim'],
      description: 'Get a list of rear port objects.',
      operationId: 'dcim_rear_ports_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/rear-ports', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_rear_ports_bulk_updateBody,
    response: {
      200: ApiModel.dcim_rear_ports_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Put a list of rear port objects.',
      operationId: 'dcim_rear_ports_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/dcim/rear-ports', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_rear_ports_createBody,
    response: {
      201: 'RearPort',
      400: ApiModel.dcim_rear_ports_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Post a list of rear port objects.',
      operationId: 'dcim_rear_ports_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/rear-ports', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_rear_ports_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Delete a list of rear port objects.',
      operationId: 'dcim_rear_ports_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/rear-ports', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_rear_ports_bulk_partial_updateBody,
    response: {
      200: ApiModel.dcim_rear_ports_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Patch a list of rear port objects.',
      operationId: 'dcim_rear_ports_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/rear-ports/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_rear_ports_retrieveParams,
    query: ApiModel.dcim_rear_ports_retrieveQuery,
    response: { 200: 'RearPort' },
    detail: {
      tags: ['dcim'],
      description: 'Get a rear port object.',
      operationId: 'dcim_rear_ports_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/rear-ports/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_rear_ports_updateParams,
    body: 'WritableRearPortRequest',
    response: { 200: 'RearPort' },
    detail: {
      tags: ['dcim'],
      description: 'Put a rear port object.',
      operationId: 'dcim_rear_ports_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/rear-ports/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_rear_ports_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['dcim'],
      description: 'Delete a rear port object.',
      operationId: 'dcim_rear_ports_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/rear-ports/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_rear_ports_partial_updateParams,
    body: 'PatchedWritableRearPortRequest',
    response: { 200: 'RearPort' },
    detail: {
      tags: ['dcim'],
      description: 'Patch a rear port object.',
      operationId: 'dcim_rear_ports_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/rear-ports/:id/paths', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_rear_ports_paths_retrieveParams,
    query: ApiModel.dcim_rear_ports_paths_retrieveQuery,
    response: { 200: 'RearPort' },
    detail: {
      tags: ['dcim'],
      description: 'Return all CablePaths which traverse a given pass-through port.',
      operationId: 'dcim_rear_ports_paths_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/regions', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.dcim_regions_listQuery,
    response: { 200: 'PaginatedRegionList' },
    detail: {
      tags: ['dcim'],
      description: 'Get a list of region objects.',
      operationId: 'dcim_regions_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/regions', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_regions_bulk_updateBody,
    response: {
      200: ApiModel.dcim_regions_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Put a list of region objects.',
      operationId: 'dcim_regions_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/dcim/regions', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_regions_createBody,
    response: {
      201: 'Region',
      400: ApiModel.dcim_regions_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Post a list of region objects.',
      operationId: 'dcim_regions_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/regions', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_regions_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Delete a list of region objects.',
      operationId: 'dcim_regions_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/regions', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_regions_bulk_partial_updateBody,
    response: {
      200: ApiModel.dcim_regions_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Patch a list of region objects.',
      operationId: 'dcim_regions_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/regions/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_regions_retrieveParams,
    query: ApiModel.dcim_regions_retrieveQuery,
    response: { 200: 'Region' },
    detail: {
      tags: ['dcim'],
      description: 'Get a region object.',
      operationId: 'dcim_regions_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/regions/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_regions_updateParams,
    body: 'WritableRegionRequest',
    response: { 200: 'Region' },
    detail: {
      tags: ['dcim'],
      description: 'Put a region object.',
      operationId: 'dcim_regions_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/regions/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_regions_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['dcim'],
      description: 'Delete a region object.',
      operationId: 'dcim_regions_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/regions/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_regions_partial_updateParams,
    body: 'PatchedWritableRegionRequest',
    response: { 200: 'Region' },
    detail: {
      tags: ['dcim'],
      description: 'Patch a region object.',
      operationId: 'dcim_regions_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/site-groups', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.dcim_site_groups_listQuery,
    response: { 200: 'PaginatedSiteGroupList' },
    detail: {
      tags: ['dcim'],
      description: 'Get a list of site group objects.',
      operationId: 'dcim_site_groups_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/site-groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_site_groups_bulk_updateBody,
    response: {
      200: ApiModel.dcim_site_groups_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Put a list of site group objects.',
      operationId: 'dcim_site_groups_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/dcim/site-groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_site_groups_createBody,
    response: {
      201: 'SiteGroup',
      400: ApiModel.dcim_site_groups_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Post a list of site group objects.',
      operationId: 'dcim_site_groups_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/site-groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_site_groups_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Delete a list of site group objects.',
      operationId: 'dcim_site_groups_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/site-groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_site_groups_bulk_partial_updateBody,
    response: {
      200: ApiModel.dcim_site_groups_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Patch a list of site group objects.',
      operationId: 'dcim_site_groups_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/site-groups/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_site_groups_retrieveParams,
    query: ApiModel.dcim_site_groups_retrieveQuery,
    response: { 200: 'SiteGroup' },
    detail: {
      tags: ['dcim'],
      description: 'Get a site group object.',
      operationId: 'dcim_site_groups_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/site-groups/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_site_groups_updateParams,
    body: 'WritableSiteGroupRequest',
    response: { 200: 'SiteGroup' },
    detail: {
      tags: ['dcim'],
      description: 'Put a site group object.',
      operationId: 'dcim_site_groups_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/site-groups/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_site_groups_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['dcim'],
      description: 'Delete a site group object.',
      operationId: 'dcim_site_groups_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/site-groups/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_site_groups_partial_updateParams,
    body: 'PatchedWritableSiteGroupRequest',
    response: { 200: 'SiteGroup' },
    detail: {
      tags: ['dcim'],
      description: 'Patch a site group object.',
      operationId: 'dcim_site_groups_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/sites', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.dcim_sites_listQuery,
    response: { 200: 'PaginatedSiteList' },
    detail: {
      tags: ['dcim'],
      description: 'Get a list of site objects.',
      operationId: 'dcim_sites_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/sites', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_sites_bulk_updateBody,
    response: {
      200: ApiModel.dcim_sites_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Put a list of site objects.',
      operationId: 'dcim_sites_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/dcim/sites', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_sites_createBody,
    response: {
      201: 'Site',
      400: ApiModel.dcim_sites_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Post a list of site objects.',
      operationId: 'dcim_sites_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/sites', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_sites_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Delete a list of site objects.',
      operationId: 'dcim_sites_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/sites', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_sites_bulk_partial_updateBody,
    response: {
      200: ApiModel.dcim_sites_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Patch a list of site objects.',
      operationId: 'dcim_sites_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/sites/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_sites_retrieveParams,
    query: ApiModel.dcim_sites_retrieveQuery,
    response: { 200: 'Site' },
    detail: {
      tags: ['dcim'],
      description: 'Get a site object.',
      operationId: 'dcim_sites_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/sites/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_sites_updateParams,
    body: 'WritableSiteRequest',
    response: { 200: 'Site' },
    detail: {
      tags: ['dcim'],
      description: 'Put a site object.',
      operationId: 'dcim_sites_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/sites/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_sites_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['dcim'],
      description: 'Delete a site object.',
      operationId: 'dcim_sites_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/sites/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_sites_partial_updateParams,
    body: 'PatchedWritableSiteRequest',
    response: { 200: 'Site' },
    detail: {
      tags: ['dcim'],
      description: 'Patch a site object.',
      operationId: 'dcim_sites_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/virtual-chassis', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.dcim_virtual_chassis_listQuery,
    response: { 200: 'PaginatedVirtualChassisList' },
    detail: {
      tags: ['dcim'],
      description: 'Get a list of virtual chassis objects.',
      operationId: 'dcim_virtual_chassis_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/virtual-chassis', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_virtual_chassis_bulk_updateBody,
    response: {
      200: ApiModel.dcim_virtual_chassis_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Put a list of virtual chassis objects.',
      operationId: 'dcim_virtual_chassis_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/dcim/virtual-chassis', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_virtual_chassis_createBody,
    response: {
      201: 'VirtualChassis',
      400: ApiModel.dcim_virtual_chassis_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Post a list of virtual chassis objects.',
      operationId: 'dcim_virtual_chassis_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/virtual-chassis', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_virtual_chassis_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Delete a list of virtual chassis objects.',
      operationId: 'dcim_virtual_chassis_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/virtual-chassis', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_virtual_chassis_bulk_partial_updateBody,
    response: {
      200: ApiModel.dcim_virtual_chassis_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Patch a list of virtual chassis objects.',
      operationId: 'dcim_virtual_chassis_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/virtual-chassis/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_virtual_chassis_retrieveParams,
    query: ApiModel.dcim_virtual_chassis_retrieveQuery,
    response: { 200: 'VirtualChassis' },
    detail: {
      tags: ['dcim'],
      description: 'Get a virtual chassis object.',
      operationId: 'dcim_virtual_chassis_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/virtual-chassis/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_virtual_chassis_updateParams,
    body: 'WritableVirtualChassisRequest',
    response: { 200: 'VirtualChassis' },
    detail: {
      tags: ['dcim'],
      description: 'Put a virtual chassis object.',
      operationId: 'dcim_virtual_chassis_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/virtual-chassis/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_virtual_chassis_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['dcim'],
      description: 'Delete a virtual chassis object.',
      operationId: 'dcim_virtual_chassis_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/virtual-chassis/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_virtual_chassis_partial_updateParams,
    body: 'PatchedWritableVirtualChassisRequest',
    response: { 200: 'VirtualChassis' },
    detail: {
      tags: ['dcim'],
      description: 'Patch a virtual chassis object.',
      operationId: 'dcim_virtual_chassis_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/virtual-device-contexts', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.dcim_virtual_device_contexts_listQuery,
    response: { 200: 'PaginatedVirtualDeviceContextList' },
    detail: {
      tags: ['dcim'],
      description: 'Get a list of virtual device context objects.',
      operationId: 'dcim_virtual_device_contexts_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/virtual-device-contexts', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_virtual_device_contexts_bulk_updateBody,
    response: {
      200: ApiModel.dcim_virtual_device_contexts_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Put a list of virtual device context objects.',
      operationId: 'dcim_virtual_device_contexts_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/dcim/virtual-device-contexts', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_virtual_device_contexts_createBody,
    response: {
      201: 'VirtualDeviceContext',
      400: ApiModel.dcim_virtual_device_contexts_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Post a list of virtual device context objects.',
      operationId: 'dcim_virtual_device_contexts_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/virtual-device-contexts', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_virtual_device_contexts_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Delete a list of virtual device context objects.',
      operationId: 'dcim_virtual_device_contexts_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/virtual-device-contexts', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.dcim_virtual_device_contexts_bulk_partial_updateBody,
    response: {
      200: ApiModel.dcim_virtual_device_contexts_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['dcim'],
      description: 'Patch a list of virtual device context objects.',
      operationId: 'dcim_virtual_device_contexts_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/dcim/virtual-device-contexts/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_virtual_device_contexts_retrieveParams,
    query: ApiModel.dcim_virtual_device_contexts_retrieveQuery,
    response: { 200: 'VirtualDeviceContext' },
    detail: {
      tags: ['dcim'],
      description: 'Get a virtual device context object.',
      operationId: 'dcim_virtual_device_contexts_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/dcim/virtual-device-contexts/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_virtual_device_contexts_updateParams,
    body: 'WritableVirtualDeviceContextRequest',
    response: { 200: 'VirtualDeviceContext' },
    detail: {
      tags: ['dcim'],
      description: 'Put a virtual device context object.',
      operationId: 'dcim_virtual_device_contexts_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/dcim/virtual-device-contexts/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_virtual_device_contexts_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['dcim'],
      description: 'Delete a virtual device context object.',
      operationId: 'dcim_virtual_device_contexts_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/dcim/virtual-device-contexts/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.dcim_virtual_device_contexts_partial_updateParams,
    body: 'PatchedWritableVirtualDeviceContextRequest',
    response: { 200: 'VirtualDeviceContext' },
    detail: {
      tags: ['dcim'],
      description: 'Patch a virtual device context object.',
      operationId: 'dcim_virtual_device_contexts_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/extras/bookmarks', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.extras_bookmarks_listQuery,
    response: { 200: 'PaginatedBookmarkList' },
    detail: {
      tags: ['extras'],
      description: 'Get a list of bookmark objects.',
      operationId: 'extras_bookmarks_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/extras/bookmarks', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.extras_bookmarks_bulk_updateBody,
    response: {
      200: ApiModel.extras_bookmarks_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['extras'],
      description: 'Put a list of bookmark objects.',
      operationId: 'extras_bookmarks_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/extras/bookmarks', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.extras_bookmarks_createBody,
    response: {
      201: 'Bookmark',
      400: ApiModel.extras_bookmarks_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['extras'],
      description: 'Post a list of bookmark objects.',
      operationId: 'extras_bookmarks_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/extras/bookmarks', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.extras_bookmarks_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['extras'],
      description: 'Delete a list of bookmark objects.',
      operationId: 'extras_bookmarks_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/extras/bookmarks', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.extras_bookmarks_bulk_partial_updateBody,
    response: {
      200: ApiModel.extras_bookmarks_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['extras'],
      description: 'Patch a list of bookmark objects.',
      operationId: 'extras_bookmarks_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/extras/bookmarks/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.extras_bookmarks_retrieveParams,
    query: ApiModel.extras_bookmarks_retrieveQuery,
    response: { 200: 'Bookmark' },
    detail: {
      tags: ['extras'],
      description: 'Get a bookmark object.',
      operationId: 'extras_bookmarks_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/extras/bookmarks/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.extras_bookmarks_updateParams,
    body: 'BookmarkRequest',
    response: { 200: 'Bookmark' },
    detail: {
      tags: ['extras'],
      description: 'Put a bookmark object.',
      operationId: 'extras_bookmarks_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/extras/bookmarks/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.extras_bookmarks_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['extras'],
      description: 'Delete a bookmark object.',
      operationId: 'extras_bookmarks_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/extras/bookmarks/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.extras_bookmarks_partial_updateParams,
    body: 'PatchedBookmarkRequest',
    response: { 200: 'Bookmark' },
    detail: {
      tags: ['extras'],
      description: 'Patch a bookmark object.',
      operationId: 'extras_bookmarks_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/extras/config-context-profiles', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.extras_config_context_profiles_listQuery,
    response: { 200: 'PaginatedConfigContextProfileList' },
    detail: {
      tags: ['extras'],
      description: 'Get a list of config context profile objects.',
      operationId: 'extras_config_context_profiles_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/extras/config-context-profiles', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.extras_config_context_profiles_bulk_updateBody,
    response: {
      200: ApiModel.extras_config_context_profiles_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['extras'],
      description: 'Put a list of config context profile objects.',
      operationId: 'extras_config_context_profiles_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/extras/config-context-profiles', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.extras_config_context_profiles_createBody,
    response: {
      201: 'ConfigContextProfile',
      400: ApiModel.extras_config_context_profiles_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['extras'],
      description: 'Post a list of config context profile objects.',
      operationId: 'extras_config_context_profiles_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/extras/config-context-profiles', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.extras_config_context_profiles_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['extras'],
      description: 'Delete a list of config context profile objects.',
      operationId: 'extras_config_context_profiles_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/extras/config-context-profiles', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.extras_config_context_profiles_bulk_partial_updateBody,
    response: {
      200: ApiModel.extras_config_context_profiles_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['extras'],
      description: 'Patch a list of config context profile objects.',
      operationId: 'extras_config_context_profiles_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/extras/config-context-profiles/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.extras_config_context_profiles_retrieveParams,
    query: ApiModel.extras_config_context_profiles_retrieveQuery,
    response: { 200: 'ConfigContextProfile' },
    detail: {
      tags: ['extras'],
      description: 'Get a config context profile object.',
      operationId: 'extras_config_context_profiles_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/extras/config-context-profiles/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.extras_config_context_profiles_updateParams,
    body: 'ConfigContextProfileRequest',
    response: { 200: 'ConfigContextProfile' },
    detail: {
      tags: ['extras'],
      description: 'Put a config context profile object.',
      operationId: 'extras_config_context_profiles_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/extras/config-context-profiles/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.extras_config_context_profiles_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['extras'],
      description: 'Delete a config context profile object.',
      operationId: 'extras_config_context_profiles_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/extras/config-context-profiles/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.extras_config_context_profiles_partial_updateParams,
    body: 'PatchedConfigContextProfileRequest',
    response: { 200: 'ConfigContextProfile' },
    detail: {
      tags: ['extras'],
      description: 'Patch a config context profile object.',
      operationId: 'extras_config_context_profiles_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/extras/config-context-profiles/:id/sync', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.extras_config_context_profiles_sync_createParams,
    body: 'ConfigContextProfileRequest',
    response: { 200: 'ConfigContextProfile' },
    detail: {
      tags: ['extras'],
      description:
        "Provide a /sync API endpoint to synchronize an object's data from its associated DataFile (if any).",
      operationId: 'extras_config_context_profiles_sync_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/extras/config-contexts', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.extras_config_contexts_listQuery,
    response: { 200: 'PaginatedConfigContextList' },
    detail: {
      tags: ['extras'],
      description: 'Get a list of config context objects.',
      operationId: 'extras_config_contexts_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/extras/config-contexts', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.extras_config_contexts_bulk_updateBody,
    response: {
      200: ApiModel.extras_config_contexts_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['extras'],
      description: 'Put a list of config context objects.',
      operationId: 'extras_config_contexts_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/extras/config-contexts', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.extras_config_contexts_createBody,
    response: {
      201: 'ConfigContext',
      400: ApiModel.extras_config_contexts_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['extras'],
      description: 'Post a list of config context objects.',
      operationId: 'extras_config_contexts_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/extras/config-contexts', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.extras_config_contexts_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['extras'],
      description: 'Delete a list of config context objects.',
      operationId: 'extras_config_contexts_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/extras/config-contexts', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.extras_config_contexts_bulk_partial_updateBody,
    response: {
      200: ApiModel.extras_config_contexts_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['extras'],
      description: 'Patch a list of config context objects.',
      operationId: 'extras_config_contexts_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/extras/config-contexts/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.extras_config_contexts_retrieveParams,
    query: ApiModel.extras_config_contexts_retrieveQuery,
    response: { 200: 'ConfigContext' },
    detail: {
      tags: ['extras'],
      description: 'Get a config context object.',
      operationId: 'extras_config_contexts_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/extras/config-contexts/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.extras_config_contexts_updateParams,
    body: 'ConfigContextRequest',
    response: { 200: 'ConfigContext' },
    detail: {
      tags: ['extras'],
      description: 'Put a config context object.',
      operationId: 'extras_config_contexts_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/extras/config-contexts/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.extras_config_contexts_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['extras'],
      description: 'Delete a config context object.',
      operationId: 'extras_config_contexts_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/extras/config-contexts/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.extras_config_contexts_partial_updateParams,
    body: 'PatchedConfigContextRequest',
    response: { 200: 'ConfigContext' },
    detail: {
      tags: ['extras'],
      description: 'Patch a config context object.',
      operationId: 'extras_config_contexts_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/extras/config-contexts/:id/sync', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.extras_config_contexts_sync_createParams,
    body: 'ConfigContextRequest',
    response: { 200: 'ConfigContext' },
    detail: {
      tags: ['extras'],
      description:
        "Provide a /sync API endpoint to synchronize an object's data from its associated DataFile (if any).",
      operationId: 'extras_config_contexts_sync_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/extras/config-templates', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.extras_config_templates_listQuery,
    response: { 200: 'PaginatedConfigTemplateList' },
    detail: {
      tags: ['extras'],
      description: 'Get a list of config template objects.',
      operationId: 'extras_config_templates_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/extras/config-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.extras_config_templates_bulk_updateBody,
    response: {
      200: ApiModel.extras_config_templates_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['extras'],
      description: 'Put a list of config template objects.',
      operationId: 'extras_config_templates_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/extras/config-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.extras_config_templates_createBody,
    response: {
      201: 'ConfigTemplate',
      400: ApiModel.extras_config_templates_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['extras'],
      description: 'Post a list of config template objects.',
      operationId: 'extras_config_templates_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/extras/config-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.extras_config_templates_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['extras'],
      description: 'Delete a list of config template objects.',
      operationId: 'extras_config_templates_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/extras/config-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.extras_config_templates_bulk_partial_updateBody,
    response: {
      200: ApiModel.extras_config_templates_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['extras'],
      description: 'Patch a list of config template objects.',
      operationId: 'extras_config_templates_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/extras/config-templates/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.extras_config_templates_retrieveParams,
    query: ApiModel.extras_config_templates_retrieveQuery,
    response: { 200: 'ConfigTemplate' },
    detail: {
      tags: ['extras'],
      description: 'Get a config template object.',
      operationId: 'extras_config_templates_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/extras/config-templates/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.extras_config_templates_updateParams,
    body: 'ConfigTemplateRequest',
    response: { 200: 'ConfigTemplate' },
    detail: {
      tags: ['extras'],
      description: 'Put a config template object.',
      operationId: 'extras_config_templates_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/extras/config-templates/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.extras_config_templates_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['extras'],
      description: 'Delete a config template object.',
      operationId: 'extras_config_templates_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/extras/config-templates/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.extras_config_templates_partial_updateParams,
    body: 'PatchedConfigTemplateRequest',
    response: { 200: 'ConfigTemplate' },
    detail: {
      tags: ['extras'],
      description: 'Patch a config template object.',
      operationId: 'extras_config_templates_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/extras/config-templates/:id/render', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.extras_config_templates_render_createParams,
    query: ApiModel.extras_config_templates_render_createQuery,
    body: ApiModel.extras_config_templates_render_createBody,
    response: {
      200: 'RenderedConfig',
      500: ApiModel.extras_config_templates_render_createResponse500,
    },
    detail: {
      tags: ['extras'],
      description:
        'Render a ConfigTemplate using the context data provided (if any). The request body should be a\nmapping of context variables to make available to the template. If the client requests "text/plain"\ndata, return the raw rendered content, rather than serialized JSON.',
      operationId: 'extras_config_templates_render_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/extras/config-templates/:id/sync', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.extras_config_templates_sync_createParams,
    body: 'ConfigTemplateRequest',
    response: { 200: 'ConfigTemplate' },
    detail: {
      tags: ['extras'],
      description:
        "Provide a /sync API endpoint to synchronize an object's data from its associated DataFile (if any).",
      operationId: 'extras_config_templates_sync_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/extras/custom-field-choice-sets', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.extras_custom_field_choice_sets_listQuery,
    response: { 200: 'PaginatedCustomFieldChoiceSetList' },
    detail: {
      tags: ['extras'],
      description: 'Get a list of custom field choice set objects.',
      operationId: 'extras_custom_field_choice_sets_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/extras/custom-field-choice-sets', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.extras_custom_field_choice_sets_bulk_updateBody,
    response: {
      200: ApiModel.extras_custom_field_choice_sets_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['extras'],
      description: 'Put a list of custom field choice set objects.',
      operationId: 'extras_custom_field_choice_sets_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/extras/custom-field-choice-sets', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.extras_custom_field_choice_sets_createBody,
    response: {
      201: 'CustomFieldChoiceSet',
      400: ApiModel.extras_custom_field_choice_sets_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['extras'],
      description: 'Post a list of custom field choice set objects.',
      operationId: 'extras_custom_field_choice_sets_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/extras/custom-field-choice-sets', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.extras_custom_field_choice_sets_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['extras'],
      description: 'Delete a list of custom field choice set objects.',
      operationId: 'extras_custom_field_choice_sets_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/extras/custom-field-choice-sets', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.extras_custom_field_choice_sets_bulk_partial_updateBody,
    response: {
      200: ApiModel.extras_custom_field_choice_sets_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['extras'],
      description: 'Patch a list of custom field choice set objects.',
      operationId: 'extras_custom_field_choice_sets_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/extras/custom-field-choice-sets/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.extras_custom_field_choice_sets_retrieveParams,
    query: ApiModel.extras_custom_field_choice_sets_retrieveQuery,
    response: { 200: 'CustomFieldChoiceSet' },
    detail: {
      tags: ['extras'],
      description: 'Get a custom field choice set object.',
      operationId: 'extras_custom_field_choice_sets_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/extras/custom-field-choice-sets/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.extras_custom_field_choice_sets_updateParams,
    body: 'WritableCustomFieldChoiceSetRequest',
    response: { 200: 'CustomFieldChoiceSet' },
    detail: {
      tags: ['extras'],
      description: 'Put a custom field choice set object.',
      operationId: 'extras_custom_field_choice_sets_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/extras/custom-field-choice-sets/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.extras_custom_field_choice_sets_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['extras'],
      description: 'Delete a custom field choice set object.',
      operationId: 'extras_custom_field_choice_sets_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/extras/custom-field-choice-sets/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.extras_custom_field_choice_sets_partial_updateParams,
    body: 'PatchedWritableCustomFieldChoiceSetRequest',
    response: { 200: 'CustomFieldChoiceSet' },
    detail: {
      tags: ['extras'],
      description: 'Patch a custom field choice set object.',
      operationId: 'extras_custom_field_choice_sets_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/extras/custom-field-choice-sets/:id/choices', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.extras_custom_field_choice_sets_choices_retrieveParams,
    query: ApiModel.extras_custom_field_choice_sets_choices_retrieveQuery,
    response: { 200: 'CustomFieldChoiceSet' },
    detail: {
      tags: ['extras'],
      description: 'Provides an endpoint to iterate through each choice in a set.',
      operationId: 'extras_custom_field_choice_sets_choices_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/extras/custom-fields', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.extras_custom_fields_listQuery,
    response: { 200: 'PaginatedCustomFieldList' },
    detail: {
      tags: ['extras'],
      description: 'Get a list of custom field objects.',
      operationId: 'extras_custom_fields_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/extras/custom-fields', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.extras_custom_fields_bulk_updateBody,
    response: {
      200: ApiModel.extras_custom_fields_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['extras'],
      description: 'Put a list of custom field objects.',
      operationId: 'extras_custom_fields_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/extras/custom-fields', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.extras_custom_fields_createBody,
    response: {
      201: 'CustomField',
      400: ApiModel.extras_custom_fields_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['extras'],
      description: 'Post a list of custom field objects.',
      operationId: 'extras_custom_fields_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/extras/custom-fields', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.extras_custom_fields_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['extras'],
      description: 'Delete a list of custom field objects.',
      operationId: 'extras_custom_fields_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/extras/custom-fields', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.extras_custom_fields_bulk_partial_updateBody,
    response: {
      200: ApiModel.extras_custom_fields_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['extras'],
      description: 'Patch a list of custom field objects.',
      operationId: 'extras_custom_fields_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/extras/custom-fields/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.extras_custom_fields_retrieveParams,
    query: ApiModel.extras_custom_fields_retrieveQuery,
    response: { 200: 'CustomField' },
    detail: {
      tags: ['extras'],
      description: 'Get a custom field object.',
      operationId: 'extras_custom_fields_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/extras/custom-fields/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.extras_custom_fields_updateParams,
    body: 'WritableCustomFieldRequest',
    response: { 200: 'CustomField' },
    detail: {
      tags: ['extras'],
      description: 'Put a custom field object.',
      operationId: 'extras_custom_fields_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/extras/custom-fields/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.extras_custom_fields_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['extras'],
      description: 'Delete a custom field object.',
      operationId: 'extras_custom_fields_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/extras/custom-fields/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.extras_custom_fields_partial_updateParams,
    body: 'PatchedWritableCustomFieldRequest',
    response: { 200: 'CustomField' },
    detail: {
      tags: ['extras'],
      description: 'Patch a custom field object.',
      operationId: 'extras_custom_fields_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/extras/custom-links', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.extras_custom_links_listQuery,
    response: { 200: 'PaginatedCustomLinkList' },
    detail: {
      tags: ['extras'],
      description: 'Get a list of custom link objects.',
      operationId: 'extras_custom_links_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/extras/custom-links', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.extras_custom_links_bulk_updateBody,
    response: {
      200: ApiModel.extras_custom_links_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['extras'],
      description: 'Put a list of custom link objects.',
      operationId: 'extras_custom_links_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/extras/custom-links', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.extras_custom_links_createBody,
    response: {
      201: 'CustomLink',
      400: ApiModel.extras_custom_links_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['extras'],
      description: 'Post a list of custom link objects.',
      operationId: 'extras_custom_links_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/extras/custom-links', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.extras_custom_links_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['extras'],
      description: 'Delete a list of custom link objects.',
      operationId: 'extras_custom_links_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/extras/custom-links', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.extras_custom_links_bulk_partial_updateBody,
    response: {
      200: ApiModel.extras_custom_links_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['extras'],
      description: 'Patch a list of custom link objects.',
      operationId: 'extras_custom_links_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/extras/custom-links/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.extras_custom_links_retrieveParams,
    query: ApiModel.extras_custom_links_retrieveQuery,
    response: { 200: 'CustomLink' },
    detail: {
      tags: ['extras'],
      description: 'Get a custom link object.',
      operationId: 'extras_custom_links_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/extras/custom-links/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.extras_custom_links_updateParams,
    body: 'CustomLinkRequest',
    response: { 200: 'CustomLink' },
    detail: {
      tags: ['extras'],
      description: 'Put a custom link object.',
      operationId: 'extras_custom_links_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/extras/custom-links/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.extras_custom_links_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['extras'],
      description: 'Delete a custom link object.',
      operationId: 'extras_custom_links_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/extras/custom-links/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.extras_custom_links_partial_updateParams,
    body: 'PatchedCustomLinkRequest',
    response: { 200: 'CustomLink' },
    detail: {
      tags: ['extras'],
      description: 'Patch a custom link object.',
      operationId: 'extras_custom_links_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/extras/dashboard', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.extras_dashboard_retrieveQuery,
    response: { 200: 'Dashboard' },
    detail: {
      tags: ['extras'],
      description: 'Get a list of dashboard objects.',
      operationId: 'extras_dashboard_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/extras/dashboard', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DashboardRequest',
    response: { 200: 'Dashboard' },
    detail: {
      tags: ['extras'],
      description: 'Put a list of dashboard objects.',
      operationId: 'extras_dashboard_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/extras/dashboard', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: {
      tags: ['extras'],
      description: 'Delete a list of dashboard objects.',
      operationId: 'extras_dashboard_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/extras/dashboard', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PatchedDashboardRequest',
    response: { 200: 'Dashboard' },
    detail: {
      tags: ['extras'],
      description: 'Patch a list of dashboard objects.',
      operationId: 'extras_dashboard_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/extras/event-rules', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.extras_event_rules_listQuery,
    response: { 200: 'PaginatedEventRuleList' },
    detail: {
      tags: ['extras'],
      description: 'Get a list of event rule objects.',
      operationId: 'extras_event_rules_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/extras/event-rules', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.extras_event_rules_bulk_updateBody,
    response: {
      200: ApiModel.extras_event_rules_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['extras'],
      description: 'Put a list of event rule objects.',
      operationId: 'extras_event_rules_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/extras/event-rules', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.extras_event_rules_createBody,
    response: {
      201: 'EventRule',
      400: ApiModel.extras_event_rules_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['extras'],
      description: 'Post a list of event rule objects.',
      operationId: 'extras_event_rules_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/extras/event-rules', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.extras_event_rules_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['extras'],
      description: 'Delete a list of event rule objects.',
      operationId: 'extras_event_rules_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/extras/event-rules', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.extras_event_rules_bulk_partial_updateBody,
    response: {
      200: ApiModel.extras_event_rules_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['extras'],
      description: 'Patch a list of event rule objects.',
      operationId: 'extras_event_rules_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/extras/event-rules/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.extras_event_rules_retrieveParams,
    query: ApiModel.extras_event_rules_retrieveQuery,
    response: { 200: 'EventRule' },
    detail: {
      tags: ['extras'],
      description: 'Get a event rule object.',
      operationId: 'extras_event_rules_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/extras/event-rules/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.extras_event_rules_updateParams,
    body: 'WritableEventRuleRequest',
    response: { 200: 'EventRule' },
    detail: {
      tags: ['extras'],
      description: 'Put a event rule object.',
      operationId: 'extras_event_rules_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/extras/event-rules/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.extras_event_rules_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['extras'],
      description: 'Delete a event rule object.',
      operationId: 'extras_event_rules_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/extras/event-rules/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.extras_event_rules_partial_updateParams,
    body: 'PatchedWritableEventRuleRequest',
    response: { 200: 'EventRule' },
    detail: {
      tags: ['extras'],
      description: 'Patch a event rule object.',
      operationId: 'extras_event_rules_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/extras/export-templates', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.extras_export_templates_listQuery,
    response: { 200: 'PaginatedExportTemplateList' },
    detail: {
      tags: ['extras'],
      description: 'Get a list of export template objects.',
      operationId: 'extras_export_templates_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/extras/export-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.extras_export_templates_bulk_updateBody,
    response: {
      200: ApiModel.extras_export_templates_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['extras'],
      description: 'Put a list of export template objects.',
      operationId: 'extras_export_templates_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/extras/export-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.extras_export_templates_createBody,
    response: {
      201: 'ExportTemplate',
      400: ApiModel.extras_export_templates_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['extras'],
      description: 'Post a list of export template objects.',
      operationId: 'extras_export_templates_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/extras/export-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.extras_export_templates_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['extras'],
      description: 'Delete a list of export template objects.',
      operationId: 'extras_export_templates_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/extras/export-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.extras_export_templates_bulk_partial_updateBody,
    response: {
      200: ApiModel.extras_export_templates_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['extras'],
      description: 'Patch a list of export template objects.',
      operationId: 'extras_export_templates_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/extras/export-templates/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.extras_export_templates_retrieveParams,
    query: ApiModel.extras_export_templates_retrieveQuery,
    response: { 200: 'ExportTemplate' },
    detail: {
      tags: ['extras'],
      description: 'Get a export template object.',
      operationId: 'extras_export_templates_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/extras/export-templates/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.extras_export_templates_updateParams,
    body: 'ExportTemplateRequest',
    response: { 200: 'ExportTemplate' },
    detail: {
      tags: ['extras'],
      description: 'Put a export template object.',
      operationId: 'extras_export_templates_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/extras/export-templates/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.extras_export_templates_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['extras'],
      description: 'Delete a export template object.',
      operationId: 'extras_export_templates_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/extras/export-templates/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.extras_export_templates_partial_updateParams,
    body: 'PatchedExportTemplateRequest',
    response: { 200: 'ExportTemplate' },
    detail: {
      tags: ['extras'],
      description: 'Patch a export template object.',
      operationId: 'extras_export_templates_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/extras/export-templates/:id/sync', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.extras_export_templates_sync_createParams,
    body: 'ExportTemplateRequest',
    response: { 200: 'ExportTemplate' },
    detail: {
      tags: ['extras'],
      description:
        "Provide a /sync API endpoint to synchronize an object's data from its associated DataFile (if any).",
      operationId: 'extras_export_templates_sync_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/extras/image-attachments', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.extras_image_attachments_listQuery,
    response: { 200: 'PaginatedImageAttachmentList' },
    detail: {
      tags: ['extras'],
      description: 'Get a list of image attachment objects.',
      operationId: 'extras_image_attachments_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/extras/image-attachments', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.extras_image_attachments_bulk_updateBody,
    response: {
      200: ApiModel.extras_image_attachments_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['extras'],
      description: 'Put a list of image attachment objects.',
      operationId: 'extras_image_attachments_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/extras/image-attachments', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.extras_image_attachments_createBody,
    response: {
      201: 'ImageAttachment',
      400: ApiModel.extras_image_attachments_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['extras'],
      description: 'Post a list of image attachment objects.',
      operationId: 'extras_image_attachments_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/extras/image-attachments', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.extras_image_attachments_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['extras'],
      description: 'Delete a list of image attachment objects.',
      operationId: 'extras_image_attachments_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/extras/image-attachments', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.extras_image_attachments_bulk_partial_updateBody,
    response: {
      200: ApiModel.extras_image_attachments_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['extras'],
      description: 'Patch a list of image attachment objects.',
      operationId: 'extras_image_attachments_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/extras/image-attachments/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.extras_image_attachments_retrieveParams,
    query: ApiModel.extras_image_attachments_retrieveQuery,
    response: { 200: 'ImageAttachment' },
    detail: {
      tags: ['extras'],
      description: 'Get a image attachment object.',
      operationId: 'extras_image_attachments_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/extras/image-attachments/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.extras_image_attachments_updateParams,
    body: 'ImageAttachmentRequest',
    response: { 200: 'ImageAttachment' },
    detail: {
      tags: ['extras'],
      description: 'Put a image attachment object.',
      operationId: 'extras_image_attachments_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/extras/image-attachments/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.extras_image_attachments_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['extras'],
      description: 'Delete a image attachment object.',
      operationId: 'extras_image_attachments_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/extras/image-attachments/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.extras_image_attachments_partial_updateParams,
    body: 'PatchedImageAttachmentRequest',
    response: { 200: 'ImageAttachment' },
    detail: {
      tags: ['extras'],
      description: 'Patch a image attachment object.',
      operationId: 'extras_image_attachments_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/extras/journal-entries', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.extras_journal_entries_listQuery,
    response: { 200: 'PaginatedJournalEntryList' },
    detail: {
      tags: ['extras'],
      description: 'Get a list of journal entry objects.',
      operationId: 'extras_journal_entries_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/extras/journal-entries', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.extras_journal_entries_bulk_updateBody,
    response: {
      200: ApiModel.extras_journal_entries_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['extras'],
      description: 'Put a list of journal entry objects.',
      operationId: 'extras_journal_entries_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/extras/journal-entries', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.extras_journal_entries_createBody,
    response: {
      201: 'JournalEntry',
      400: ApiModel.extras_journal_entries_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['extras'],
      description: 'Post a list of journal entry objects.',
      operationId: 'extras_journal_entries_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/extras/journal-entries', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.extras_journal_entries_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['extras'],
      description: 'Delete a list of journal entry objects.',
      operationId: 'extras_journal_entries_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/extras/journal-entries', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.extras_journal_entries_bulk_partial_updateBody,
    response: {
      200: ApiModel.extras_journal_entries_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['extras'],
      description: 'Patch a list of journal entry objects.',
      operationId: 'extras_journal_entries_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/extras/journal-entries/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.extras_journal_entries_retrieveParams,
    query: ApiModel.extras_journal_entries_retrieveQuery,
    response: { 200: 'JournalEntry' },
    detail: {
      tags: ['extras'],
      description: 'Get a journal entry object.',
      operationId: 'extras_journal_entries_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/extras/journal-entries/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.extras_journal_entries_updateParams,
    body: 'WritableJournalEntryRequest',
    response: { 200: 'JournalEntry' },
    detail: {
      tags: ['extras'],
      description: 'Put a journal entry object.',
      operationId: 'extras_journal_entries_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/extras/journal-entries/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.extras_journal_entries_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['extras'],
      description: 'Delete a journal entry object.',
      operationId: 'extras_journal_entries_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/extras/journal-entries/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.extras_journal_entries_partial_updateParams,
    body: 'PatchedWritableJournalEntryRequest',
    response: { 200: 'JournalEntry' },
    detail: {
      tags: ['extras'],
      description: 'Patch a journal entry object.',
      operationId: 'extras_journal_entries_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/extras/notification-groups', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.extras_notification_groups_listQuery,
    response: { 200: 'PaginatedNotificationGroupList' },
    detail: {
      tags: ['extras'],
      description: 'Get a list of notification group objects.',
      operationId: 'extras_notification_groups_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/extras/notification-groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.extras_notification_groups_bulk_updateBody,
    response: {
      200: ApiModel.extras_notification_groups_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['extras'],
      description: 'Put a list of notification group objects.',
      operationId: 'extras_notification_groups_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/extras/notification-groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.extras_notification_groups_createBody,
    response: {
      201: 'NotificationGroup',
      400: ApiModel.extras_notification_groups_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['extras'],
      description: 'Post a list of notification group objects.',
      operationId: 'extras_notification_groups_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/extras/notification-groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.extras_notification_groups_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['extras'],
      description: 'Delete a list of notification group objects.',
      operationId: 'extras_notification_groups_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/extras/notification-groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.extras_notification_groups_bulk_partial_updateBody,
    response: {
      200: ApiModel.extras_notification_groups_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['extras'],
      description: 'Patch a list of notification group objects.',
      operationId: 'extras_notification_groups_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/extras/notification-groups/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.extras_notification_groups_retrieveParams,
    query: ApiModel.extras_notification_groups_retrieveQuery,
    response: { 200: 'NotificationGroup' },
    detail: {
      tags: ['extras'],
      description: 'Get a notification group object.',
      operationId: 'extras_notification_groups_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/extras/notification-groups/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.extras_notification_groups_updateParams,
    body: 'NotificationGroupRequest',
    response: { 200: 'NotificationGroup' },
    detail: {
      tags: ['extras'],
      description: 'Put a notification group object.',
      operationId: 'extras_notification_groups_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/extras/notification-groups/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.extras_notification_groups_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['extras'],
      description: 'Delete a notification group object.',
      operationId: 'extras_notification_groups_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/extras/notification-groups/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.extras_notification_groups_partial_updateParams,
    body: 'PatchedNotificationGroupRequest',
    response: { 200: 'NotificationGroup' },
    detail: {
      tags: ['extras'],
      description: 'Patch a notification group object.',
      operationId: 'extras_notification_groups_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/extras/notifications', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.extras_notifications_listQuery,
    response: { 200: 'PaginatedNotificationList' },
    detail: {
      tags: ['extras'],
      description: 'Get a list of notification objects.',
      operationId: 'extras_notifications_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/extras/notifications', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.extras_notifications_bulk_updateBody,
    response: {
      200: ApiModel.extras_notifications_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['extras'],
      description: 'Put a list of notification objects.',
      operationId: 'extras_notifications_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/extras/notifications', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.extras_notifications_createBody,
    response: {
      201: 'Notification',
      400: ApiModel.extras_notifications_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['extras'],
      description: 'Post a list of notification objects.',
      operationId: 'extras_notifications_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/extras/notifications', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.extras_notifications_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['extras'],
      description: 'Delete a list of notification objects.',
      operationId: 'extras_notifications_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/extras/notifications', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.extras_notifications_bulk_partial_updateBody,
    response: {
      200: ApiModel.extras_notifications_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['extras'],
      description: 'Patch a list of notification objects.',
      operationId: 'extras_notifications_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/extras/notifications/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.extras_notifications_retrieveParams,
    query: ApiModel.extras_notifications_retrieveQuery,
    response: { 200: 'Notification' },
    detail: {
      tags: ['extras'],
      description: 'Get a notification object.',
      operationId: 'extras_notifications_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/extras/notifications/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.extras_notifications_updateParams,
    body: 'NotificationRequest',
    response: { 200: 'Notification' },
    detail: {
      tags: ['extras'],
      description: 'Put a notification object.',
      operationId: 'extras_notifications_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/extras/notifications/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.extras_notifications_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['extras'],
      description: 'Delete a notification object.',
      operationId: 'extras_notifications_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/extras/notifications/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.extras_notifications_partial_updateParams,
    body: 'PatchedNotificationRequest',
    response: { 200: 'Notification' },
    detail: {
      tags: ['extras'],
      description: 'Patch a notification object.',
      operationId: 'extras_notifications_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/extras/saved-filters', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.extras_saved_filters_listQuery,
    response: { 200: 'PaginatedSavedFilterList' },
    detail: {
      tags: ['extras'],
      description: 'Get a list of saved filter objects.',
      operationId: 'extras_saved_filters_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/extras/saved-filters', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.extras_saved_filters_bulk_updateBody,
    response: {
      200: ApiModel.extras_saved_filters_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['extras'],
      description: 'Put a list of saved filter objects.',
      operationId: 'extras_saved_filters_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/extras/saved-filters', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.extras_saved_filters_createBody,
    response: {
      201: 'SavedFilter',
      400: ApiModel.extras_saved_filters_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['extras'],
      description: 'Post a list of saved filter objects.',
      operationId: 'extras_saved_filters_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/extras/saved-filters', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.extras_saved_filters_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['extras'],
      description: 'Delete a list of saved filter objects.',
      operationId: 'extras_saved_filters_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/extras/saved-filters', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.extras_saved_filters_bulk_partial_updateBody,
    response: {
      200: ApiModel.extras_saved_filters_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['extras'],
      description: 'Patch a list of saved filter objects.',
      operationId: 'extras_saved_filters_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/extras/saved-filters/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.extras_saved_filters_retrieveParams,
    query: ApiModel.extras_saved_filters_retrieveQuery,
    response: { 200: 'SavedFilter' },
    detail: {
      tags: ['extras'],
      description: 'Get a saved filter object.',
      operationId: 'extras_saved_filters_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/extras/saved-filters/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.extras_saved_filters_updateParams,
    body: 'SavedFilterRequest',
    response: { 200: 'SavedFilter' },
    detail: {
      tags: ['extras'],
      description: 'Put a saved filter object.',
      operationId: 'extras_saved_filters_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/extras/saved-filters/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.extras_saved_filters_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['extras'],
      description: 'Delete a saved filter object.',
      operationId: 'extras_saved_filters_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/extras/saved-filters/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.extras_saved_filters_partial_updateParams,
    body: 'PatchedSavedFilterRequest',
    response: { 200: 'SavedFilter' },
    detail: {
      tags: ['extras'],
      description: 'Patch a saved filter object.',
      operationId: 'extras_saved_filters_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/extras/scripts', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.extras_scripts_listQuery,
    response: { 200: 'PaginatedScriptList' },
    detail: {
      tags: ['extras'],
      description: 'Get a list of script objects.',
      operationId: 'extras_scripts_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/extras/scripts/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.extras_scripts_retrieveParams,
    query: ApiModel.extras_scripts_retrieveQuery,
    response: { 200: 'Script' },
    detail: {
      tags: ['extras'],
      description: 'Get a script object.',
      operationId: 'extras_scripts_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/extras/scripts/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.extras_scripts_runParams,
    body: 'ScriptInputRequest',
    response: { 200: 'ScriptDetail' },
    detail: {
      tags: ['extras'],
      description:
        'Run a Script identified by its numeric PK or module & name and return the pending Job as the result',
      operationId: 'extras_scripts_run',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/extras/scripts/upload', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ScriptModuleRequest',
    response: { 201: 'ScriptModule' },
    detail: {
      tags: ['extras'],
      description: 'Post a list of script module objects.',
      operationId: 'extras_scripts_upload_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/extras/scripts/upload/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.extras_scripts_upload_updateParams,
    body: 'ScriptModuleRequest',
    response: { 200: 'ScriptModule' },
    detail: {
      tags: ['extras'],
      description: 'Put a script module object.',
      operationId: 'extras_scripts_upload_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/extras/scripts/upload/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.extras_scripts_upload_partial_updateParams,
    body: 'PatchedScriptModuleRequest',
    response: { 200: 'ScriptModule' },
    detail: {
      tags: ['extras'],
      description: 'Patch a script module object.',
      operationId: 'extras_scripts_upload_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/extras/subscriptions', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.extras_subscriptions_listQuery,
    response: { 200: 'PaginatedSubscriptionList' },
    detail: {
      tags: ['extras'],
      description: 'Get a list of subscription objects.',
      operationId: 'extras_subscriptions_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/extras/subscriptions', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.extras_subscriptions_bulk_updateBody,
    response: {
      200: ApiModel.extras_subscriptions_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['extras'],
      description: 'Put a list of subscription objects.',
      operationId: 'extras_subscriptions_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/extras/subscriptions', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.extras_subscriptions_createBody,
    response: {
      201: 'Subscription',
      400: ApiModel.extras_subscriptions_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['extras'],
      description: 'Post a list of subscription objects.',
      operationId: 'extras_subscriptions_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/extras/subscriptions', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.extras_subscriptions_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['extras'],
      description: 'Delete a list of subscription objects.',
      operationId: 'extras_subscriptions_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/extras/subscriptions', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.extras_subscriptions_bulk_partial_updateBody,
    response: {
      200: ApiModel.extras_subscriptions_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['extras'],
      description: 'Patch a list of subscription objects.',
      operationId: 'extras_subscriptions_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/extras/subscriptions/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.extras_subscriptions_retrieveParams,
    query: ApiModel.extras_subscriptions_retrieveQuery,
    response: { 200: 'Subscription' },
    detail: {
      tags: ['extras'],
      description: 'Get a subscription object.',
      operationId: 'extras_subscriptions_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/extras/subscriptions/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.extras_subscriptions_updateParams,
    body: 'SubscriptionRequest',
    response: { 200: 'Subscription' },
    detail: {
      tags: ['extras'],
      description: 'Put a subscription object.',
      operationId: 'extras_subscriptions_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/extras/subscriptions/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.extras_subscriptions_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['extras'],
      description: 'Delete a subscription object.',
      operationId: 'extras_subscriptions_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/extras/subscriptions/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.extras_subscriptions_partial_updateParams,
    body: 'PatchedSubscriptionRequest',
    response: { 200: 'Subscription' },
    detail: {
      tags: ['extras'],
      description: 'Patch a subscription object.',
      operationId: 'extras_subscriptions_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/extras/table-configs', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.extras_table_configs_listQuery,
    response: { 200: 'PaginatedTableConfigList' },
    detail: {
      tags: ['extras'],
      description: 'Get a list of table config objects.',
      operationId: 'extras_table_configs_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/extras/table-configs', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.extras_table_configs_bulk_updateBody,
    response: {
      200: ApiModel.extras_table_configs_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['extras'],
      description: 'Put a list of table config objects.',
      operationId: 'extras_table_configs_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/extras/table-configs', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.extras_table_configs_createBody,
    response: {
      201: 'TableConfig',
      400: ApiModel.extras_table_configs_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['extras'],
      description: 'Post a list of table config objects.',
      operationId: 'extras_table_configs_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/extras/table-configs', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.extras_table_configs_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['extras'],
      description: 'Delete a list of table config objects.',
      operationId: 'extras_table_configs_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/extras/table-configs', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.extras_table_configs_bulk_partial_updateBody,
    response: {
      200: ApiModel.extras_table_configs_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['extras'],
      description: 'Patch a list of table config objects.',
      operationId: 'extras_table_configs_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/extras/table-configs/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.extras_table_configs_retrieveParams,
    query: ApiModel.extras_table_configs_retrieveQuery,
    response: { 200: 'TableConfig' },
    detail: {
      tags: ['extras'],
      description: 'Get a table config object.',
      operationId: 'extras_table_configs_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/extras/table-configs/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.extras_table_configs_updateParams,
    body: 'TableConfigRequest',
    response: { 200: 'TableConfig' },
    detail: {
      tags: ['extras'],
      description: 'Put a table config object.',
      operationId: 'extras_table_configs_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/extras/table-configs/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.extras_table_configs_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['extras'],
      description: 'Delete a table config object.',
      operationId: 'extras_table_configs_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/extras/table-configs/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.extras_table_configs_partial_updateParams,
    body: 'PatchedTableConfigRequest',
    response: { 200: 'TableConfig' },
    detail: {
      tags: ['extras'],
      description: 'Patch a table config object.',
      operationId: 'extras_table_configs_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/extras/tagged-objects', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.extras_tagged_objects_listQuery,
    response: { 200: 'PaginatedTaggedItemList' },
    detail: {
      tags: ['extras'],
      description: 'Get a list of tagged item objects.',
      operationId: 'extras_tagged_objects_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/extras/tagged-objects/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.extras_tagged_objects_retrieveParams,
    query: ApiModel.extras_tagged_objects_retrieveQuery,
    response: { 200: 'TaggedItem' },
    detail: {
      tags: ['extras'],
      description: 'Get a tagged item object.',
      operationId: 'extras_tagged_objects_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/extras/tags', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.extras_tags_listQuery,
    response: { 200: 'PaginatedTagList' },
    detail: {
      tags: ['extras'],
      description: 'Get a list of tag objects.',
      operationId: 'extras_tags_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/extras/tags', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.extras_tags_bulk_updateBody,
    response: {
      200: ApiModel.extras_tags_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['extras'],
      description: 'Put a list of tag objects.',
      operationId: 'extras_tags_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/extras/tags', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.extras_tags_createBody,
    response: {
      201: 'Tag',
      400: ApiModel.extras_tags_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['extras'],
      description: 'Post a list of tag objects.',
      operationId: 'extras_tags_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/extras/tags', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.extras_tags_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['extras'],
      description: 'Delete a list of tag objects.',
      operationId: 'extras_tags_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/extras/tags', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.extras_tags_bulk_partial_updateBody,
    response: {
      200: ApiModel.extras_tags_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['extras'],
      description: 'Patch a list of tag objects.',
      operationId: 'extras_tags_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/extras/tags/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.extras_tags_retrieveParams,
    query: ApiModel.extras_tags_retrieveQuery,
    response: { 200: 'Tag' },
    detail: {
      tags: ['extras'],
      description: 'Get a tag object.',
      operationId: 'extras_tags_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/extras/tags/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.extras_tags_updateParams,
    body: 'TagRequest',
    response: { 200: 'Tag' },
    detail: {
      tags: ['extras'],
      description: 'Put a tag object.',
      operationId: 'extras_tags_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/extras/tags/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.extras_tags_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['extras'],
      description: 'Delete a tag object.',
      operationId: 'extras_tags_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/extras/tags/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.extras_tags_partial_updateParams,
    body: 'PatchedTagRequest',
    response: { 200: 'Tag' },
    detail: {
      tags: ['extras'],
      description: 'Patch a tag object.',
      operationId: 'extras_tags_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/extras/webhooks', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.extras_webhooks_listQuery,
    response: { 200: 'PaginatedWebhookList' },
    detail: {
      tags: ['extras'],
      description: 'Get a list of webhook objects.',
      operationId: 'extras_webhooks_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/extras/webhooks', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.extras_webhooks_bulk_updateBody,
    response: {
      200: ApiModel.extras_webhooks_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['extras'],
      description: 'Put a list of webhook objects.',
      operationId: 'extras_webhooks_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/extras/webhooks', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.extras_webhooks_createBody,
    response: {
      201: 'Webhook',
      400: ApiModel.extras_webhooks_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['extras'],
      description: 'Post a list of webhook objects.',
      operationId: 'extras_webhooks_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/extras/webhooks', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.extras_webhooks_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['extras'],
      description: 'Delete a list of webhook objects.',
      operationId: 'extras_webhooks_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/extras/webhooks', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.extras_webhooks_bulk_partial_updateBody,
    response: {
      200: ApiModel.extras_webhooks_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['extras'],
      description: 'Patch a list of webhook objects.',
      operationId: 'extras_webhooks_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/extras/webhooks/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.extras_webhooks_retrieveParams,
    query: ApiModel.extras_webhooks_retrieveQuery,
    response: { 200: 'Webhook' },
    detail: {
      tags: ['extras'],
      description: 'Get a webhook object.',
      operationId: 'extras_webhooks_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/extras/webhooks/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.extras_webhooks_updateParams,
    body: 'WebhookRequest',
    response: { 200: 'Webhook' },
    detail: {
      tags: ['extras'],
      description: 'Put a webhook object.',
      operationId: 'extras_webhooks_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/extras/webhooks/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.extras_webhooks_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['extras'],
      description: 'Delete a webhook object.',
      operationId: 'extras_webhooks_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/extras/webhooks/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.extras_webhooks_partial_updateParams,
    body: 'PatchedWebhookRequest',
    response: { 200: 'Webhook' },
    detail: {
      tags: ['extras'],
      description: 'Patch a webhook object.',
      operationId: 'extras_webhooks_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/ipam/aggregates', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ipam_aggregates_listQuery,
    response: { 200: 'PaginatedAggregateList' },
    detail: {
      tags: ['ipam'],
      description: 'Get a list of aggregate objects.',
      operationId: 'ipam_aggregates_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/ipam/aggregates', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.ipam_aggregates_bulk_updateBody,
    response: {
      200: ApiModel.ipam_aggregates_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['ipam'],
      description: 'Put a list of aggregate objects.',
      operationId: 'ipam_aggregates_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/ipam/aggregates', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.ipam_aggregates_createBody,
    response: {
      201: 'Aggregate',
      400: ApiModel.ipam_aggregates_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['ipam'],
      description: 'Post a list of aggregate objects.',
      operationId: 'ipam_aggregates_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/ipam/aggregates', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.ipam_aggregates_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['ipam'],
      description: 'Delete a list of aggregate objects.',
      operationId: 'ipam_aggregates_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/ipam/aggregates', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.ipam_aggregates_bulk_partial_updateBody,
    response: {
      200: ApiModel.ipam_aggregates_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['ipam'],
      description: 'Patch a list of aggregate objects.',
      operationId: 'ipam_aggregates_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/ipam/aggregates/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ipam_aggregates_retrieveParams,
    query: ApiModel.ipam_aggregates_retrieveQuery,
    response: { 200: 'Aggregate' },
    detail: {
      tags: ['ipam'],
      description: 'Get a aggregate object.',
      operationId: 'ipam_aggregates_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/ipam/aggregates/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ipam_aggregates_updateParams,
    body: 'WritableAggregateRequest',
    response: { 200: 'Aggregate' },
    detail: {
      tags: ['ipam'],
      description: 'Put a aggregate object.',
      operationId: 'ipam_aggregates_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/ipam/aggregates/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ipam_aggregates_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['ipam'],
      description: 'Delete a aggregate object.',
      operationId: 'ipam_aggregates_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/ipam/aggregates/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ipam_aggregates_partial_updateParams,
    body: 'PatchedWritableAggregateRequest',
    response: { 200: 'Aggregate' },
    detail: {
      tags: ['ipam'],
      description: 'Patch a aggregate object.',
      operationId: 'ipam_aggregates_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/ipam/asn-ranges', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ipam_asn_ranges_listQuery,
    response: { 200: 'PaginatedASNRangeList' },
    detail: {
      tags: ['ipam'],
      description: 'Get a list of ASN range objects.',
      operationId: 'ipam_asn_ranges_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/ipam/asn-ranges', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.ipam_asn_ranges_bulk_updateBody,
    response: {
      200: ApiModel.ipam_asn_ranges_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['ipam'],
      description: 'Put a list of ASN range objects.',
      operationId: 'ipam_asn_ranges_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/ipam/asn-ranges', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.ipam_asn_ranges_createBody,
    response: {
      201: 'ASNRange',
      400: ApiModel.ipam_asn_ranges_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['ipam'],
      description: 'Post a list of ASN range objects.',
      operationId: 'ipam_asn_ranges_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/ipam/asn-ranges', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.ipam_asn_ranges_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['ipam'],
      description: 'Delete a list of ASN range objects.',
      operationId: 'ipam_asn_ranges_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/ipam/asn-ranges', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.ipam_asn_ranges_bulk_partial_updateBody,
    response: {
      200: ApiModel.ipam_asn_ranges_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['ipam'],
      description: 'Patch a list of ASN range objects.',
      operationId: 'ipam_asn_ranges_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/ipam/asn-ranges/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ipam_asn_ranges_retrieveParams,
    query: ApiModel.ipam_asn_ranges_retrieveQuery,
    response: { 200: 'ASNRange' },
    detail: {
      tags: ['ipam'],
      description: 'Get a ASN range object.',
      operationId: 'ipam_asn_ranges_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/ipam/asn-ranges/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ipam_asn_ranges_updateParams,
    body: 'ASNRangeRequest',
    response: { 200: 'ASNRange' },
    detail: {
      tags: ['ipam'],
      description: 'Put a ASN range object.',
      operationId: 'ipam_asn_ranges_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/ipam/asn-ranges/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ipam_asn_ranges_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['ipam'],
      description: 'Delete a ASN range object.',
      operationId: 'ipam_asn_ranges_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/ipam/asn-ranges/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ipam_asn_ranges_partial_updateParams,
    body: 'PatchedASNRangeRequest',
    response: { 200: 'ASNRange' },
    detail: {
      tags: ['ipam'],
      description: 'Patch a ASN range object.',
      operationId: 'ipam_asn_ranges_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/ipam/asn-ranges/:id/available-asns', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ipam_asn_ranges_available_asns_listParams,
    query: ApiModel.ipam_asn_ranges_available_asns_listQuery,
    response: { 200: ApiModel.ipam_asn_ranges_available_asns_listResponse200 },
    detail: {
      tags: ['ipam'],
      description: 'Get a ASN object.',
      operationId: 'ipam_asn_ranges_available_asns_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/ipam/asn-ranges/:id/available-asns', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ipam_asn_ranges_available_asns_createParams,
    body: ApiModel.ipam_asn_ranges_available_asns_createBody,
    response: { 201: ApiModel.ipam_asn_ranges_available_asns_createResponse201 },
    detail: {
      tags: ['ipam'],
      description: 'Post a ASN object.',
      operationId: 'ipam_asn_ranges_available_asns_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/ipam/asns', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ipam_asns_listQuery,
    response: { 200: 'PaginatedASNList' },
    detail: {
      tags: ['ipam'],
      description: 'Get a list of ASN objects.',
      operationId: 'ipam_asns_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/ipam/asns', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.ipam_asns_bulk_updateBody,
    response: {
      200: ApiModel.ipam_asns_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['ipam'],
      description: 'Put a list of ASN objects.',
      operationId: 'ipam_asns_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/ipam/asns', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.ipam_asns_createBody,
    response: { 201: 'ASN', 400: ApiModel.ipam_asns_createResponse400, 403: 'BulkOperationError' },
    detail: {
      tags: ['ipam'],
      description: 'Post a list of ASN objects.',
      operationId: 'ipam_asns_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/ipam/asns', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.ipam_asns_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['ipam'],
      description: 'Delete a list of ASN objects.',
      operationId: 'ipam_asns_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/ipam/asns', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.ipam_asns_bulk_partial_updateBody,
    response: {
      200: ApiModel.ipam_asns_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['ipam'],
      description: 'Patch a list of ASN objects.',
      operationId: 'ipam_asns_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/ipam/asns/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ipam_asns_retrieveParams,
    query: ApiModel.ipam_asns_retrieveQuery,
    response: { 200: 'ASN' },
    detail: {
      tags: ['ipam'],
      description: 'Get a ASN object.',
      operationId: 'ipam_asns_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/ipam/asns/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ipam_asns_updateParams,
    body: 'ASNRequest',
    response: { 200: 'ASN' },
    detail: {
      tags: ['ipam'],
      description: 'Put a ASN object.',
      operationId: 'ipam_asns_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/ipam/asns/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ipam_asns_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['ipam'],
      description: 'Delete a ASN object.',
      operationId: 'ipam_asns_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/ipam/asns/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ipam_asns_partial_updateParams,
    body: 'PatchedASNRequest',
    response: { 200: 'ASN' },
    detail: {
      tags: ['ipam'],
      description: 'Patch a ASN object.',
      operationId: 'ipam_asns_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/ipam/fhrp-group-assignments', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ipam_fhrp_group_assignments_listQuery,
    response: { 200: 'PaginatedFHRPGroupAssignmentList' },
    detail: {
      tags: ['ipam'],
      description: 'Get a list of FHRP group assignment objects.',
      operationId: 'ipam_fhrp_group_assignments_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/ipam/fhrp-group-assignments', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.ipam_fhrp_group_assignments_bulk_updateBody,
    response: {
      200: ApiModel.ipam_fhrp_group_assignments_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['ipam'],
      description: 'Put a list of FHRP group assignment objects.',
      operationId: 'ipam_fhrp_group_assignments_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/ipam/fhrp-group-assignments', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.ipam_fhrp_group_assignments_createBody,
    response: {
      201: 'FHRPGroupAssignment',
      400: ApiModel.ipam_fhrp_group_assignments_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['ipam'],
      description: 'Post a list of FHRP group assignment objects.',
      operationId: 'ipam_fhrp_group_assignments_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/ipam/fhrp-group-assignments', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.ipam_fhrp_group_assignments_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['ipam'],
      description: 'Delete a list of FHRP group assignment objects.',
      operationId: 'ipam_fhrp_group_assignments_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/ipam/fhrp-group-assignments', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.ipam_fhrp_group_assignments_bulk_partial_updateBody,
    response: {
      200: ApiModel.ipam_fhrp_group_assignments_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['ipam'],
      description: 'Patch a list of FHRP group assignment objects.',
      operationId: 'ipam_fhrp_group_assignments_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/ipam/fhrp-group-assignments/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ipam_fhrp_group_assignments_retrieveParams,
    query: ApiModel.ipam_fhrp_group_assignments_retrieveQuery,
    response: { 200: 'FHRPGroupAssignment' },
    detail: {
      tags: ['ipam'],
      description: 'Get a FHRP group assignment object.',
      operationId: 'ipam_fhrp_group_assignments_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/ipam/fhrp-group-assignments/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ipam_fhrp_group_assignments_updateParams,
    body: 'FHRPGroupAssignmentRequest',
    response: { 200: 'FHRPGroupAssignment' },
    detail: {
      tags: ['ipam'],
      description: 'Put a FHRP group assignment object.',
      operationId: 'ipam_fhrp_group_assignments_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/ipam/fhrp-group-assignments/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ipam_fhrp_group_assignments_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['ipam'],
      description: 'Delete a FHRP group assignment object.',
      operationId: 'ipam_fhrp_group_assignments_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/ipam/fhrp-group-assignments/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ipam_fhrp_group_assignments_partial_updateParams,
    body: 'PatchedFHRPGroupAssignmentRequest',
    response: { 200: 'FHRPGroupAssignment' },
    detail: {
      tags: ['ipam'],
      description: 'Patch a FHRP group assignment object.',
      operationId: 'ipam_fhrp_group_assignments_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/ipam/fhrp-groups', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ipam_fhrp_groups_listQuery,
    response: { 200: 'PaginatedFHRPGroupList' },
    detail: {
      tags: ['ipam'],
      description: 'Get a list of FHRP group objects.',
      operationId: 'ipam_fhrp_groups_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/ipam/fhrp-groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.ipam_fhrp_groups_bulk_updateBody,
    response: {
      200: ApiModel.ipam_fhrp_groups_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['ipam'],
      description: 'Put a list of FHRP group objects.',
      operationId: 'ipam_fhrp_groups_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/ipam/fhrp-groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.ipam_fhrp_groups_createBody,
    response: {
      201: 'FHRPGroup',
      400: ApiModel.ipam_fhrp_groups_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['ipam'],
      description: 'Post a list of FHRP group objects.',
      operationId: 'ipam_fhrp_groups_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/ipam/fhrp-groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.ipam_fhrp_groups_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['ipam'],
      description: 'Delete a list of FHRP group objects.',
      operationId: 'ipam_fhrp_groups_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/ipam/fhrp-groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.ipam_fhrp_groups_bulk_partial_updateBody,
    response: {
      200: ApiModel.ipam_fhrp_groups_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['ipam'],
      description: 'Patch a list of FHRP group objects.',
      operationId: 'ipam_fhrp_groups_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/ipam/fhrp-groups/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ipam_fhrp_groups_retrieveParams,
    query: ApiModel.ipam_fhrp_groups_retrieveQuery,
    response: { 200: 'FHRPGroup' },
    detail: {
      tags: ['ipam'],
      description: 'Get a FHRP group object.',
      operationId: 'ipam_fhrp_groups_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/ipam/fhrp-groups/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ipam_fhrp_groups_updateParams,
    body: 'FHRPGroupRequest',
    response: { 200: 'FHRPGroup' },
    detail: {
      tags: ['ipam'],
      description: 'Put a FHRP group object.',
      operationId: 'ipam_fhrp_groups_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/ipam/fhrp-groups/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ipam_fhrp_groups_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['ipam'],
      description: 'Delete a FHRP group object.',
      operationId: 'ipam_fhrp_groups_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/ipam/fhrp-groups/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ipam_fhrp_groups_partial_updateParams,
    body: 'PatchedFHRPGroupRequest',
    response: { 200: 'FHRPGroup' },
    detail: {
      tags: ['ipam'],
      description: 'Patch a FHRP group object.',
      operationId: 'ipam_fhrp_groups_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/ipam/ip-addresses', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ipam_ip_addresses_listQuery,
    response: { 200: 'PaginatedIPAddressList' },
    detail: {
      tags: ['ipam'],
      description: 'Get a list of IP address objects.',
      operationId: 'ipam_ip_addresses_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/ipam/ip-addresses', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.ipam_ip_addresses_bulk_updateBody,
    response: {
      200: ApiModel.ipam_ip_addresses_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['ipam'],
      description: 'Put a list of IP address objects.',
      operationId: 'ipam_ip_addresses_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/ipam/ip-addresses', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.ipam_ip_addresses_createBody,
    response: {
      201: 'IPAddress',
      400: ApiModel.ipam_ip_addresses_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['ipam'],
      description: 'Post a list of IP address objects.',
      operationId: 'ipam_ip_addresses_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/ipam/ip-addresses', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.ipam_ip_addresses_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['ipam'],
      description: 'Delete a list of IP address objects.',
      operationId: 'ipam_ip_addresses_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/ipam/ip-addresses', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.ipam_ip_addresses_bulk_partial_updateBody,
    response: {
      200: ApiModel.ipam_ip_addresses_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['ipam'],
      description: 'Patch a list of IP address objects.',
      operationId: 'ipam_ip_addresses_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/ipam/ip-addresses/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ipam_ip_addresses_retrieveParams,
    query: ApiModel.ipam_ip_addresses_retrieveQuery,
    response: { 200: 'IPAddress' },
    detail: {
      tags: ['ipam'],
      description: 'Get a IP address object.',
      operationId: 'ipam_ip_addresses_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/ipam/ip-addresses/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ipam_ip_addresses_updateParams,
    body: 'WritableIPAddressRequest',
    response: { 200: 'IPAddress' },
    detail: {
      tags: ['ipam'],
      description: 'Put a IP address object.',
      operationId: 'ipam_ip_addresses_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/ipam/ip-addresses/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ipam_ip_addresses_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['ipam'],
      description: 'Delete a IP address object.',
      operationId: 'ipam_ip_addresses_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/ipam/ip-addresses/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ipam_ip_addresses_partial_updateParams,
    body: 'PatchedWritableIPAddressRequest',
    response: { 200: 'IPAddress' },
    detail: {
      tags: ['ipam'],
      description: 'Patch a IP address object.',
      operationId: 'ipam_ip_addresses_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/ipam/ip-ranges', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ipam_ip_ranges_listQuery,
    response: { 200: 'PaginatedIPRangeList' },
    detail: {
      tags: ['ipam'],
      description: 'Get a list of IP range objects.',
      operationId: 'ipam_ip_ranges_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/ipam/ip-ranges', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.ipam_ip_ranges_bulk_updateBody,
    response: {
      200: ApiModel.ipam_ip_ranges_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['ipam'],
      description: 'Put a list of IP range objects.',
      operationId: 'ipam_ip_ranges_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/ipam/ip-ranges', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.ipam_ip_ranges_createBody,
    response: {
      201: 'IPRange',
      400: ApiModel.ipam_ip_ranges_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['ipam'],
      description: 'Post a list of IP range objects.',
      operationId: 'ipam_ip_ranges_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/ipam/ip-ranges', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.ipam_ip_ranges_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['ipam'],
      description: 'Delete a list of IP range objects.',
      operationId: 'ipam_ip_ranges_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/ipam/ip-ranges', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.ipam_ip_ranges_bulk_partial_updateBody,
    response: {
      200: ApiModel.ipam_ip_ranges_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['ipam'],
      description: 'Patch a list of IP range objects.',
      operationId: 'ipam_ip_ranges_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/ipam/ip-ranges/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ipam_ip_ranges_retrieveParams,
    query: ApiModel.ipam_ip_ranges_retrieveQuery,
    response: { 200: 'IPRange' },
    detail: {
      tags: ['ipam'],
      description: 'Get a IP range object.',
      operationId: 'ipam_ip_ranges_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/ipam/ip-ranges/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ipam_ip_ranges_updateParams,
    body: 'WritableIPRangeRequest',
    response: { 200: 'IPRange' },
    detail: {
      tags: ['ipam'],
      description: 'Put a IP range object.',
      operationId: 'ipam_ip_ranges_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/ipam/ip-ranges/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ipam_ip_ranges_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['ipam'],
      description: 'Delete a IP range object.',
      operationId: 'ipam_ip_ranges_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/ipam/ip-ranges/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ipam_ip_ranges_partial_updateParams,
    body: 'PatchedWritableIPRangeRequest',
    response: { 200: 'IPRange' },
    detail: {
      tags: ['ipam'],
      description: 'Patch a IP range object.',
      operationId: 'ipam_ip_ranges_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/ipam/ip-ranges/:id/available-ips', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ipam_ip_ranges_available_ips_listParams,
    query: ApiModel.ipam_ip_ranges_available_ips_listQuery,
    response: { 200: ApiModel.ipam_ip_ranges_available_ips_listResponse200 },
    detail: {
      tags: ['ipam'],
      description: 'Get a IP address object.',
      operationId: 'ipam_ip_ranges_available_ips_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/ipam/ip-ranges/:id/available-ips', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ipam_ip_ranges_available_ips_createParams,
    body: ApiModel.ipam_ip_ranges_available_ips_createBody,
    response: { 201: ApiModel.ipam_ip_ranges_available_ips_createResponse201 },
    detail: {
      tags: ['ipam'],
      description: 'Post a IP address object.',
      operationId: 'ipam_ip_ranges_available_ips_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/ipam/prefixes', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ipam_prefixes_listQuery,
    response: { 200: 'PaginatedPrefixList' },
    detail: {
      tags: ['ipam'],
      description: 'Get a list of prefix objects.',
      operationId: 'ipam_prefixes_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/ipam/prefixes', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.ipam_prefixes_bulk_updateBody,
    response: {
      200: ApiModel.ipam_prefixes_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['ipam'],
      description: 'Put a list of prefix objects.',
      operationId: 'ipam_prefixes_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/ipam/prefixes', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.ipam_prefixes_createBody,
    response: {
      201: 'Prefix',
      400: ApiModel.ipam_prefixes_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['ipam'],
      description: 'Post a list of prefix objects.',
      operationId: 'ipam_prefixes_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/ipam/prefixes', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.ipam_prefixes_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['ipam'],
      description: 'Delete a list of prefix objects.',
      operationId: 'ipam_prefixes_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/ipam/prefixes', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.ipam_prefixes_bulk_partial_updateBody,
    response: {
      200: ApiModel.ipam_prefixes_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['ipam'],
      description: 'Patch a list of prefix objects.',
      operationId: 'ipam_prefixes_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/ipam/prefixes/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ipam_prefixes_retrieveParams,
    query: ApiModel.ipam_prefixes_retrieveQuery,
    response: { 200: 'Prefix' },
    detail: {
      tags: ['ipam'],
      description: 'Get a prefix object.',
      operationId: 'ipam_prefixes_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/ipam/prefixes/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ipam_prefixes_updateParams,
    body: 'WritablePrefixRequest',
    response: { 200: 'Prefix' },
    detail: {
      tags: ['ipam'],
      description: 'Put a prefix object.',
      operationId: 'ipam_prefixes_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/ipam/prefixes/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ipam_prefixes_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['ipam'],
      description: 'Delete a prefix object.',
      operationId: 'ipam_prefixes_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/ipam/prefixes/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ipam_prefixes_partial_updateParams,
    body: 'PatchedWritablePrefixRequest',
    response: { 200: 'Prefix' },
    detail: {
      tags: ['ipam'],
      description: 'Patch a prefix object.',
      operationId: 'ipam_prefixes_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/ipam/prefixes/:id/available-ips', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ipam_prefixes_available_ips_listParams,
    query: ApiModel.ipam_prefixes_available_ips_listQuery,
    response: { 200: ApiModel.ipam_prefixes_available_ips_listResponse200 },
    detail: {
      tags: ['ipam'],
      description: 'Get a IP address object.',
      operationId: 'ipam_prefixes_available_ips_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/ipam/prefixes/:id/available-ips', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ipam_prefixes_available_ips_createParams,
    body: ApiModel.ipam_prefixes_available_ips_createBody,
    response: { 201: ApiModel.ipam_prefixes_available_ips_createResponse201 },
    detail: {
      tags: ['ipam'],
      description: 'Post a IP address object.',
      operationId: 'ipam_prefixes_available_ips_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/ipam/prefixes/:id/available-prefixes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ipam_prefixes_available_prefixes_listParams,
    query: ApiModel.ipam_prefixes_available_prefixes_listQuery,
    response: { 200: ApiModel.ipam_prefixes_available_prefixes_listResponse200 },
    detail: {
      tags: ['ipam'],
      description: 'Get a prefix object.',
      operationId: 'ipam_prefixes_available_prefixes_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/ipam/prefixes/:id/available-prefixes', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ipam_prefixes_available_prefixes_createParams,
    body: ApiModel.ipam_prefixes_available_prefixes_createBody,
    response: { 201: ApiModel.ipam_prefixes_available_prefixes_createResponse201 },
    detail: {
      tags: ['ipam'],
      description: 'Post a prefix object.',
      operationId: 'ipam_prefixes_available_prefixes_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/ipam/rirs', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ipam_rirs_listQuery,
    response: { 200: 'PaginatedRIRList' },
    detail: {
      tags: ['ipam'],
      description: 'Get a list of RIR objects.',
      operationId: 'ipam_rirs_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/ipam/rirs', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.ipam_rirs_bulk_updateBody,
    response: {
      200: ApiModel.ipam_rirs_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['ipam'],
      description: 'Put a list of RIR objects.',
      operationId: 'ipam_rirs_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/ipam/rirs', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.ipam_rirs_createBody,
    response: { 201: 'RIR', 400: ApiModel.ipam_rirs_createResponse400, 403: 'BulkOperationError' },
    detail: {
      tags: ['ipam'],
      description: 'Post a list of RIR objects.',
      operationId: 'ipam_rirs_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/ipam/rirs', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.ipam_rirs_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['ipam'],
      description: 'Delete a list of RIR objects.',
      operationId: 'ipam_rirs_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/ipam/rirs', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.ipam_rirs_bulk_partial_updateBody,
    response: {
      200: ApiModel.ipam_rirs_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['ipam'],
      description: 'Patch a list of RIR objects.',
      operationId: 'ipam_rirs_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/ipam/rirs/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ipam_rirs_retrieveParams,
    query: ApiModel.ipam_rirs_retrieveQuery,
    response: { 200: 'RIR' },
    detail: {
      tags: ['ipam'],
      description: 'Get a RIR object.',
      operationId: 'ipam_rirs_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/ipam/rirs/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ipam_rirs_updateParams,
    body: 'RIRRequest',
    response: { 200: 'RIR' },
    detail: {
      tags: ['ipam'],
      description: 'Put a RIR object.',
      operationId: 'ipam_rirs_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/ipam/rirs/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ipam_rirs_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['ipam'],
      description: 'Delete a RIR object.',
      operationId: 'ipam_rirs_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/ipam/rirs/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ipam_rirs_partial_updateParams,
    body: 'PatchedRIRRequest',
    response: { 200: 'RIR' },
    detail: {
      tags: ['ipam'],
      description: 'Patch a RIR object.',
      operationId: 'ipam_rirs_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/ipam/roles', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ipam_roles_listQuery,
    response: { 200: 'PaginatedRoleList' },
    detail: {
      tags: ['ipam'],
      description: 'Get a list of role objects.',
      operationId: 'ipam_roles_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/ipam/roles', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.ipam_roles_bulk_updateBody,
    response: {
      200: ApiModel.ipam_roles_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['ipam'],
      description: 'Put a list of role objects.',
      operationId: 'ipam_roles_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/ipam/roles', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.ipam_roles_createBody,
    response: {
      201: 'Role',
      400: ApiModel.ipam_roles_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['ipam'],
      description: 'Post a list of role objects.',
      operationId: 'ipam_roles_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/ipam/roles', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.ipam_roles_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['ipam'],
      description: 'Delete a list of role objects.',
      operationId: 'ipam_roles_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/ipam/roles', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.ipam_roles_bulk_partial_updateBody,
    response: {
      200: ApiModel.ipam_roles_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['ipam'],
      description: 'Patch a list of role objects.',
      operationId: 'ipam_roles_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/ipam/roles/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ipam_roles_retrieveParams,
    query: ApiModel.ipam_roles_retrieveQuery,
    response: { 200: 'Role' },
    detail: {
      tags: ['ipam'],
      description: 'Get a role object.',
      operationId: 'ipam_roles_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/ipam/roles/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ipam_roles_updateParams,
    body: 'RoleRequest',
    response: { 200: 'Role' },
    detail: {
      tags: ['ipam'],
      description: 'Put a role object.',
      operationId: 'ipam_roles_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/ipam/roles/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ipam_roles_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['ipam'],
      description: 'Delete a role object.',
      operationId: 'ipam_roles_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/ipam/roles/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ipam_roles_partial_updateParams,
    body: 'PatchedRoleRequest',
    response: { 200: 'Role' },
    detail: {
      tags: ['ipam'],
      description: 'Patch a role object.',
      operationId: 'ipam_roles_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/ipam/route-targets', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ipam_route_targets_listQuery,
    response: { 200: 'PaginatedRouteTargetList' },
    detail: {
      tags: ['ipam'],
      description: 'Get a list of route target objects.',
      operationId: 'ipam_route_targets_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/ipam/route-targets', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.ipam_route_targets_bulk_updateBody,
    response: {
      200: ApiModel.ipam_route_targets_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['ipam'],
      description: 'Put a list of route target objects.',
      operationId: 'ipam_route_targets_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/ipam/route-targets', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.ipam_route_targets_createBody,
    response: {
      201: 'RouteTarget',
      400: ApiModel.ipam_route_targets_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['ipam'],
      description: 'Post a list of route target objects.',
      operationId: 'ipam_route_targets_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/ipam/route-targets', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.ipam_route_targets_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['ipam'],
      description: 'Delete a list of route target objects.',
      operationId: 'ipam_route_targets_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/ipam/route-targets', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.ipam_route_targets_bulk_partial_updateBody,
    response: {
      200: ApiModel.ipam_route_targets_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['ipam'],
      description: 'Patch a list of route target objects.',
      operationId: 'ipam_route_targets_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/ipam/route-targets/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ipam_route_targets_retrieveParams,
    query: ApiModel.ipam_route_targets_retrieveQuery,
    response: { 200: 'RouteTarget' },
    detail: {
      tags: ['ipam'],
      description: 'Get a route target object.',
      operationId: 'ipam_route_targets_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/ipam/route-targets/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ipam_route_targets_updateParams,
    body: 'RouteTargetRequest',
    response: { 200: 'RouteTarget' },
    detail: {
      tags: ['ipam'],
      description: 'Put a route target object.',
      operationId: 'ipam_route_targets_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/ipam/route-targets/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ipam_route_targets_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['ipam'],
      description: 'Delete a route target object.',
      operationId: 'ipam_route_targets_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/ipam/route-targets/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ipam_route_targets_partial_updateParams,
    body: 'PatchedRouteTargetRequest',
    response: { 200: 'RouteTarget' },
    detail: {
      tags: ['ipam'],
      description: 'Patch a route target object.',
      operationId: 'ipam_route_targets_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/ipam/service-templates', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ipam_service_templates_listQuery,
    response: { 200: 'PaginatedServiceTemplateList' },
    detail: {
      tags: ['ipam'],
      description: 'Get a list of application service template objects.',
      operationId: 'ipam_service_templates_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/ipam/service-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.ipam_service_templates_bulk_updateBody,
    response: {
      200: ApiModel.ipam_service_templates_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['ipam'],
      description: 'Put a list of application service template objects.',
      operationId: 'ipam_service_templates_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/ipam/service-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.ipam_service_templates_createBody,
    response: {
      201: 'ServiceTemplate',
      400: ApiModel.ipam_service_templates_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['ipam'],
      description: 'Post a list of application service template objects.',
      operationId: 'ipam_service_templates_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/ipam/service-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.ipam_service_templates_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['ipam'],
      description: 'Delete a list of application service template objects.',
      operationId: 'ipam_service_templates_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/ipam/service-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.ipam_service_templates_bulk_partial_updateBody,
    response: {
      200: ApiModel.ipam_service_templates_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['ipam'],
      description: 'Patch a list of application service template objects.',
      operationId: 'ipam_service_templates_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/ipam/service-templates/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ipam_service_templates_retrieveParams,
    query: ApiModel.ipam_service_templates_retrieveQuery,
    response: { 200: 'ServiceTemplate' },
    detail: {
      tags: ['ipam'],
      description: 'Get a application service template object.',
      operationId: 'ipam_service_templates_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/ipam/service-templates/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ipam_service_templates_updateParams,
    body: 'WritableServiceTemplateRequest',
    response: { 200: 'ServiceTemplate' },
    detail: {
      tags: ['ipam'],
      description: 'Put a application service template object.',
      operationId: 'ipam_service_templates_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/ipam/service-templates/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ipam_service_templates_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['ipam'],
      description: 'Delete a application service template object.',
      operationId: 'ipam_service_templates_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/ipam/service-templates/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ipam_service_templates_partial_updateParams,
    body: 'PatchedWritableServiceTemplateRequest',
    response: { 200: 'ServiceTemplate' },
    detail: {
      tags: ['ipam'],
      description: 'Patch a application service template object.',
      operationId: 'ipam_service_templates_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/ipam/services', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ipam_services_listQuery,
    response: { 200: 'PaginatedServiceList' },
    detail: {
      tags: ['ipam'],
      description: 'Get a list of application service objects.',
      operationId: 'ipam_services_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/ipam/services', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.ipam_services_bulk_updateBody,
    response: {
      200: ApiModel.ipam_services_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['ipam'],
      description: 'Put a list of application service objects.',
      operationId: 'ipam_services_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/ipam/services', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.ipam_services_createBody,
    response: {
      201: 'Service',
      400: ApiModel.ipam_services_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['ipam'],
      description: 'Post a list of application service objects.',
      operationId: 'ipam_services_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/ipam/services', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.ipam_services_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['ipam'],
      description: 'Delete a list of application service objects.',
      operationId: 'ipam_services_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/ipam/services', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.ipam_services_bulk_partial_updateBody,
    response: {
      200: ApiModel.ipam_services_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['ipam'],
      description: 'Patch a list of application service objects.',
      operationId: 'ipam_services_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/ipam/services/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ipam_services_retrieveParams,
    query: ApiModel.ipam_services_retrieveQuery,
    response: { 200: 'Service' },
    detail: {
      tags: ['ipam'],
      description: 'Get a application service object.',
      operationId: 'ipam_services_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/ipam/services/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ipam_services_updateParams,
    body: 'WritableServiceRequest',
    response: { 200: 'Service' },
    detail: {
      tags: ['ipam'],
      description: 'Put a application service object.',
      operationId: 'ipam_services_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/ipam/services/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ipam_services_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['ipam'],
      description: 'Delete a application service object.',
      operationId: 'ipam_services_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/ipam/services/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ipam_services_partial_updateParams,
    body: 'PatchedWritableServiceRequest',
    response: { 200: 'Service' },
    detail: {
      tags: ['ipam'],
      description: 'Patch a application service object.',
      operationId: 'ipam_services_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/ipam/vlan-groups', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ipam_vlan_groups_listQuery,
    response: { 200: 'PaginatedVLANGroupList' },
    detail: {
      tags: ['ipam'],
      description: 'Get a list of VLAN group objects.',
      operationId: 'ipam_vlan_groups_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/ipam/vlan-groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.ipam_vlan_groups_bulk_updateBody,
    response: {
      200: ApiModel.ipam_vlan_groups_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['ipam'],
      description: 'Put a list of VLAN group objects.',
      operationId: 'ipam_vlan_groups_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/ipam/vlan-groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.ipam_vlan_groups_createBody,
    response: {
      201: 'VLANGroup',
      400: ApiModel.ipam_vlan_groups_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['ipam'],
      description: 'Post a list of VLAN group objects.',
      operationId: 'ipam_vlan_groups_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/ipam/vlan-groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.ipam_vlan_groups_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['ipam'],
      description: 'Delete a list of VLAN group objects.',
      operationId: 'ipam_vlan_groups_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/ipam/vlan-groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.ipam_vlan_groups_bulk_partial_updateBody,
    response: {
      200: ApiModel.ipam_vlan_groups_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['ipam'],
      description: 'Patch a list of VLAN group objects.',
      operationId: 'ipam_vlan_groups_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/ipam/vlan-groups/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ipam_vlan_groups_retrieveParams,
    query: ApiModel.ipam_vlan_groups_retrieveQuery,
    response: { 200: 'VLANGroup' },
    detail: {
      tags: ['ipam'],
      description: 'Get a VLAN group object.',
      operationId: 'ipam_vlan_groups_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/ipam/vlan-groups/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ipam_vlan_groups_updateParams,
    body: 'VLANGroupRequest',
    response: { 200: 'VLANGroup' },
    detail: {
      tags: ['ipam'],
      description: 'Put a VLAN group object.',
      operationId: 'ipam_vlan_groups_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/ipam/vlan-groups/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ipam_vlan_groups_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['ipam'],
      description: 'Delete a VLAN group object.',
      operationId: 'ipam_vlan_groups_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/ipam/vlan-groups/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ipam_vlan_groups_partial_updateParams,
    body: 'PatchedVLANGroupRequest',
    response: { 200: 'VLANGroup' },
    detail: {
      tags: ['ipam'],
      description: 'Patch a VLAN group object.',
      operationId: 'ipam_vlan_groups_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/ipam/vlan-groups/:id/available-vlans', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ipam_vlan_groups_available_vlans_listParams,
    query: ApiModel.ipam_vlan_groups_available_vlans_listQuery,
    response: { 200: ApiModel.ipam_vlan_groups_available_vlans_listResponse200 },
    detail: {
      tags: ['ipam'],
      description: 'Get a VLAN object.',
      operationId: 'ipam_vlan_groups_available_vlans_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/ipam/vlan-groups/:id/available-vlans', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ipam_vlan_groups_available_vlans_createParams,
    body: ApiModel.ipam_vlan_groups_available_vlans_createBody,
    response: { 201: ApiModel.ipam_vlan_groups_available_vlans_createResponse201 },
    detail: {
      tags: ['ipam'],
      description: 'Post a VLAN object.',
      operationId: 'ipam_vlan_groups_available_vlans_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/ipam/vlan-translation-policies', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ipam_vlan_translation_policies_listQuery,
    response: { 200: 'PaginatedVLANTranslationPolicyList' },
    detail: {
      tags: ['ipam'],
      description: 'Get a list of VLAN translation policy objects.',
      operationId: 'ipam_vlan_translation_policies_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/ipam/vlan-translation-policies', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.ipam_vlan_translation_policies_bulk_updateBody,
    response: {
      200: ApiModel.ipam_vlan_translation_policies_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['ipam'],
      description: 'Put a list of VLAN translation policy objects.',
      operationId: 'ipam_vlan_translation_policies_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/ipam/vlan-translation-policies', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.ipam_vlan_translation_policies_createBody,
    response: {
      201: 'VLANTranslationPolicy',
      400: ApiModel.ipam_vlan_translation_policies_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['ipam'],
      description: 'Post a list of VLAN translation policy objects.',
      operationId: 'ipam_vlan_translation_policies_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/ipam/vlan-translation-policies', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.ipam_vlan_translation_policies_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['ipam'],
      description: 'Delete a list of VLAN translation policy objects.',
      operationId: 'ipam_vlan_translation_policies_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/ipam/vlan-translation-policies', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.ipam_vlan_translation_policies_bulk_partial_updateBody,
    response: {
      200: ApiModel.ipam_vlan_translation_policies_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['ipam'],
      description: 'Patch a list of VLAN translation policy objects.',
      operationId: 'ipam_vlan_translation_policies_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/ipam/vlan-translation-policies/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ipam_vlan_translation_policies_retrieveParams,
    query: ApiModel.ipam_vlan_translation_policies_retrieveQuery,
    response: { 200: 'VLANTranslationPolicy' },
    detail: {
      tags: ['ipam'],
      description: 'Get a VLAN translation policy object.',
      operationId: 'ipam_vlan_translation_policies_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/ipam/vlan-translation-policies/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ipam_vlan_translation_policies_updateParams,
    body: 'VLANTranslationPolicyRequest',
    response: { 200: 'VLANTranslationPolicy' },
    detail: {
      tags: ['ipam'],
      description: 'Put a VLAN translation policy object.',
      operationId: 'ipam_vlan_translation_policies_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/ipam/vlan-translation-policies/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ipam_vlan_translation_policies_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['ipam'],
      description: 'Delete a VLAN translation policy object.',
      operationId: 'ipam_vlan_translation_policies_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/ipam/vlan-translation-policies/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ipam_vlan_translation_policies_partial_updateParams,
    body: 'PatchedVLANTranslationPolicyRequest',
    response: { 200: 'VLANTranslationPolicy' },
    detail: {
      tags: ['ipam'],
      description: 'Patch a VLAN translation policy object.',
      operationId: 'ipam_vlan_translation_policies_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/ipam/vlan-translation-rules', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ipam_vlan_translation_rules_listQuery,
    response: { 200: 'PaginatedVLANTranslationRuleList' },
    detail: {
      tags: ['ipam'],
      description: 'Get a list of VLAN translation rule objects.',
      operationId: 'ipam_vlan_translation_rules_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/ipam/vlan-translation-rules', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.ipam_vlan_translation_rules_bulk_updateBody,
    response: {
      200: ApiModel.ipam_vlan_translation_rules_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['ipam'],
      description: 'Put a list of VLAN translation rule objects.',
      operationId: 'ipam_vlan_translation_rules_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/ipam/vlan-translation-rules', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.ipam_vlan_translation_rules_createBody,
    response: {
      201: 'VLANTranslationRule',
      400: ApiModel.ipam_vlan_translation_rules_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['ipam'],
      description: 'Post a list of VLAN translation rule objects.',
      operationId: 'ipam_vlan_translation_rules_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/ipam/vlan-translation-rules', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.ipam_vlan_translation_rules_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['ipam'],
      description: 'Delete a list of VLAN translation rule objects.',
      operationId: 'ipam_vlan_translation_rules_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/ipam/vlan-translation-rules', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.ipam_vlan_translation_rules_bulk_partial_updateBody,
    response: {
      200: ApiModel.ipam_vlan_translation_rules_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['ipam'],
      description: 'Patch a list of VLAN translation rule objects.',
      operationId: 'ipam_vlan_translation_rules_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/ipam/vlan-translation-rules/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ipam_vlan_translation_rules_retrieveParams,
    query: ApiModel.ipam_vlan_translation_rules_retrieveQuery,
    response: { 200: 'VLANTranslationRule' },
    detail: {
      tags: ['ipam'],
      description: 'Get a VLAN translation rule object.',
      operationId: 'ipam_vlan_translation_rules_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/ipam/vlan-translation-rules/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ipam_vlan_translation_rules_updateParams,
    body: 'VLANTranslationRuleRequest',
    response: { 200: 'VLANTranslationRule' },
    detail: {
      tags: ['ipam'],
      description: 'Put a VLAN translation rule object.',
      operationId: 'ipam_vlan_translation_rules_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/ipam/vlan-translation-rules/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ipam_vlan_translation_rules_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['ipam'],
      description: 'Delete a VLAN translation rule object.',
      operationId: 'ipam_vlan_translation_rules_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/ipam/vlan-translation-rules/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ipam_vlan_translation_rules_partial_updateParams,
    body: 'PatchedVLANTranslationRuleRequest',
    response: { 200: 'VLANTranslationRule' },
    detail: {
      tags: ['ipam'],
      description: 'Patch a VLAN translation rule object.',
      operationId: 'ipam_vlan_translation_rules_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/ipam/vlans', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ipam_vlans_listQuery,
    response: { 200: 'PaginatedVLANList' },
    detail: {
      tags: ['ipam'],
      description: 'Get a list of VLAN objects.',
      operationId: 'ipam_vlans_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/ipam/vlans', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.ipam_vlans_bulk_updateBody,
    response: {
      200: ApiModel.ipam_vlans_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['ipam'],
      description: 'Put a list of VLAN objects.',
      operationId: 'ipam_vlans_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/ipam/vlans', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.ipam_vlans_createBody,
    response: {
      201: 'VLAN',
      400: ApiModel.ipam_vlans_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['ipam'],
      description: 'Post a list of VLAN objects.',
      operationId: 'ipam_vlans_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/ipam/vlans', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.ipam_vlans_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['ipam'],
      description: 'Delete a list of VLAN objects.',
      operationId: 'ipam_vlans_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/ipam/vlans', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.ipam_vlans_bulk_partial_updateBody,
    response: {
      200: ApiModel.ipam_vlans_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['ipam'],
      description: 'Patch a list of VLAN objects.',
      operationId: 'ipam_vlans_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/ipam/vlans/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ipam_vlans_retrieveParams,
    query: ApiModel.ipam_vlans_retrieveQuery,
    response: { 200: 'VLAN' },
    detail: {
      tags: ['ipam'],
      description: 'Get a VLAN object.',
      operationId: 'ipam_vlans_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/ipam/vlans/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ipam_vlans_updateParams,
    body: 'WritableVLANRequest',
    response: { 200: 'VLAN' },
    detail: {
      tags: ['ipam'],
      description: 'Put a VLAN object.',
      operationId: 'ipam_vlans_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/ipam/vlans/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ipam_vlans_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['ipam'],
      description: 'Delete a VLAN object.',
      operationId: 'ipam_vlans_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/ipam/vlans/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ipam_vlans_partial_updateParams,
    body: 'PatchedWritableVLANRequest',
    response: { 200: 'VLAN' },
    detail: {
      tags: ['ipam'],
      description: 'Patch a VLAN object.',
      operationId: 'ipam_vlans_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/ipam/vrfs', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ipam_vrfs_listQuery,
    response: { 200: 'PaginatedVRFList' },
    detail: {
      tags: ['ipam'],
      description: 'Get a list of VRF objects.',
      operationId: 'ipam_vrfs_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/ipam/vrfs', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.ipam_vrfs_bulk_updateBody,
    response: {
      200: ApiModel.ipam_vrfs_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['ipam'],
      description: 'Put a list of VRF objects.',
      operationId: 'ipam_vrfs_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/ipam/vrfs', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.ipam_vrfs_createBody,
    response: { 201: 'VRF', 400: ApiModel.ipam_vrfs_createResponse400, 403: 'BulkOperationError' },
    detail: {
      tags: ['ipam'],
      description: 'Post a list of VRF objects.',
      operationId: 'ipam_vrfs_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/ipam/vrfs', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.ipam_vrfs_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['ipam'],
      description: 'Delete a list of VRF objects.',
      operationId: 'ipam_vrfs_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/ipam/vrfs', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.ipam_vrfs_bulk_partial_updateBody,
    response: {
      200: ApiModel.ipam_vrfs_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['ipam'],
      description: 'Patch a list of VRF objects.',
      operationId: 'ipam_vrfs_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/ipam/vrfs/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ipam_vrfs_retrieveParams,
    query: ApiModel.ipam_vrfs_retrieveQuery,
    response: { 200: 'VRF' },
    detail: {
      tags: ['ipam'],
      description: 'Get a VRF object.',
      operationId: 'ipam_vrfs_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/ipam/vrfs/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ipam_vrfs_updateParams,
    body: 'VRFRequest',
    response: { 200: 'VRF' },
    detail: {
      tags: ['ipam'],
      description: 'Put a VRF object.',
      operationId: 'ipam_vrfs_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/ipam/vrfs/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ipam_vrfs_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['ipam'],
      description: 'Delete a VRF object.',
      operationId: 'ipam_vrfs_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/ipam/vrfs/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ipam_vrfs_partial_updateParams,
    body: 'PatchedVRFRequest',
    response: { 200: 'VRF' },
    detail: {
      tags: ['ipam'],
      description: 'Patch a VRF object.',
      operationId: 'ipam_vrfs_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/schema', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.schema_retrieveQuery,
    response: { 200: ApiModel.schema_retrieveResponse200 },
    detail: {
      tags: ['schema'],
      description:
        'OpenApi3 schema for this API. Format can be selected via content negotiation.\n\n- YAML: application/vnd.oai.openapi\n- JSON: application/vnd.oai.openapi+json',
      operationId: 'schema_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }, {}],
    },
  })
  .get('/api/status', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.status_retrieveQuery,
    response: { 200: ApiModel.status_retrieveResponse200 },
    detail: {
      tags: ['status'],
      description:
        "A lightweight read-only endpoint for conveying NetBox's current operational status.",
      operationId: 'status_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/tenancy/contact-assignments', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.tenancy_contact_assignments_listQuery,
    response: { 200: 'PaginatedContactAssignmentList' },
    detail: {
      tags: ['tenancy'],
      description: 'Get a list of contact assignment objects.',
      operationId: 'tenancy_contact_assignments_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/tenancy/contact-assignments', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.tenancy_contact_assignments_bulk_updateBody,
    response: {
      200: ApiModel.tenancy_contact_assignments_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['tenancy'],
      description: 'Put a list of contact assignment objects.',
      operationId: 'tenancy_contact_assignments_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/tenancy/contact-assignments', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.tenancy_contact_assignments_createBody,
    response: {
      201: 'ContactAssignment',
      400: ApiModel.tenancy_contact_assignments_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['tenancy'],
      description: 'Post a list of contact assignment objects.',
      operationId: 'tenancy_contact_assignments_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/tenancy/contact-assignments', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.tenancy_contact_assignments_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['tenancy'],
      description: 'Delete a list of contact assignment objects.',
      operationId: 'tenancy_contact_assignments_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/tenancy/contact-assignments', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.tenancy_contact_assignments_bulk_partial_updateBody,
    response: {
      200: ApiModel.tenancy_contact_assignments_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['tenancy'],
      description: 'Patch a list of contact assignment objects.',
      operationId: 'tenancy_contact_assignments_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/tenancy/contact-assignments/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.tenancy_contact_assignments_retrieveParams,
    query: ApiModel.tenancy_contact_assignments_retrieveQuery,
    response: { 200: 'ContactAssignment' },
    detail: {
      tags: ['tenancy'],
      description: 'Get a contact assignment object.',
      operationId: 'tenancy_contact_assignments_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/tenancy/contact-assignments/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.tenancy_contact_assignments_updateParams,
    body: 'WritableContactAssignmentRequest',
    response: { 200: 'ContactAssignment' },
    detail: {
      tags: ['tenancy'],
      description: 'Put a contact assignment object.',
      operationId: 'tenancy_contact_assignments_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/tenancy/contact-assignments/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.tenancy_contact_assignments_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['tenancy'],
      description: 'Delete a contact assignment object.',
      operationId: 'tenancy_contact_assignments_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/tenancy/contact-assignments/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.tenancy_contact_assignments_partial_updateParams,
    body: 'PatchedWritableContactAssignmentRequest',
    response: { 200: 'ContactAssignment' },
    detail: {
      tags: ['tenancy'],
      description: 'Patch a contact assignment object.',
      operationId: 'tenancy_contact_assignments_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/tenancy/contact-groups', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.tenancy_contact_groups_listQuery,
    response: { 200: 'PaginatedContactGroupList' },
    detail: {
      tags: ['tenancy'],
      description: 'Get a list of contact group objects.',
      operationId: 'tenancy_contact_groups_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/tenancy/contact-groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.tenancy_contact_groups_bulk_updateBody,
    response: {
      200: ApiModel.tenancy_contact_groups_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['tenancy'],
      description: 'Put a list of contact group objects.',
      operationId: 'tenancy_contact_groups_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/tenancy/contact-groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.tenancy_contact_groups_createBody,
    response: {
      201: 'ContactGroup',
      400: ApiModel.tenancy_contact_groups_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['tenancy'],
      description: 'Post a list of contact group objects.',
      operationId: 'tenancy_contact_groups_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/tenancy/contact-groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.tenancy_contact_groups_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['tenancy'],
      description: 'Delete a list of contact group objects.',
      operationId: 'tenancy_contact_groups_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/tenancy/contact-groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.tenancy_contact_groups_bulk_partial_updateBody,
    response: {
      200: ApiModel.tenancy_contact_groups_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['tenancy'],
      description: 'Patch a list of contact group objects.',
      operationId: 'tenancy_contact_groups_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/tenancy/contact-groups/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.tenancy_contact_groups_retrieveParams,
    query: ApiModel.tenancy_contact_groups_retrieveQuery,
    response: { 200: 'ContactGroup' },
    detail: {
      tags: ['tenancy'],
      description: 'Get a contact group object.',
      operationId: 'tenancy_contact_groups_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/tenancy/contact-groups/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.tenancy_contact_groups_updateParams,
    body: 'WritableContactGroupRequest',
    response: { 200: 'ContactGroup' },
    detail: {
      tags: ['tenancy'],
      description: 'Put a contact group object.',
      operationId: 'tenancy_contact_groups_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/tenancy/contact-groups/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.tenancy_contact_groups_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['tenancy'],
      description: 'Delete a contact group object.',
      operationId: 'tenancy_contact_groups_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/tenancy/contact-groups/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.tenancy_contact_groups_partial_updateParams,
    body: 'PatchedWritableContactGroupRequest',
    response: { 200: 'ContactGroup' },
    detail: {
      tags: ['tenancy'],
      description: 'Patch a contact group object.',
      operationId: 'tenancy_contact_groups_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/tenancy/contact-roles', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.tenancy_contact_roles_listQuery,
    response: { 200: 'PaginatedContactRoleList' },
    detail: {
      tags: ['tenancy'],
      description: 'Get a list of contact role objects.',
      operationId: 'tenancy_contact_roles_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/tenancy/contact-roles', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.tenancy_contact_roles_bulk_updateBody,
    response: {
      200: ApiModel.tenancy_contact_roles_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['tenancy'],
      description: 'Put a list of contact role objects.',
      operationId: 'tenancy_contact_roles_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/tenancy/contact-roles', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.tenancy_contact_roles_createBody,
    response: {
      201: 'ContactRole',
      400: ApiModel.tenancy_contact_roles_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['tenancy'],
      description: 'Post a list of contact role objects.',
      operationId: 'tenancy_contact_roles_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/tenancy/contact-roles', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.tenancy_contact_roles_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['tenancy'],
      description: 'Delete a list of contact role objects.',
      operationId: 'tenancy_contact_roles_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/tenancy/contact-roles', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.tenancy_contact_roles_bulk_partial_updateBody,
    response: {
      200: ApiModel.tenancy_contact_roles_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['tenancy'],
      description: 'Patch a list of contact role objects.',
      operationId: 'tenancy_contact_roles_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/tenancy/contact-roles/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.tenancy_contact_roles_retrieveParams,
    query: ApiModel.tenancy_contact_roles_retrieveQuery,
    response: { 200: 'ContactRole' },
    detail: {
      tags: ['tenancy'],
      description: 'Get a contact role object.',
      operationId: 'tenancy_contact_roles_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/tenancy/contact-roles/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.tenancy_contact_roles_updateParams,
    body: 'ContactRoleRequest',
    response: { 200: 'ContactRole' },
    detail: {
      tags: ['tenancy'],
      description: 'Put a contact role object.',
      operationId: 'tenancy_contact_roles_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/tenancy/contact-roles/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.tenancy_contact_roles_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['tenancy'],
      description: 'Delete a contact role object.',
      operationId: 'tenancy_contact_roles_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/tenancy/contact-roles/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.tenancy_contact_roles_partial_updateParams,
    body: 'PatchedContactRoleRequest',
    response: { 200: 'ContactRole' },
    detail: {
      tags: ['tenancy'],
      description: 'Patch a contact role object.',
      operationId: 'tenancy_contact_roles_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/tenancy/contacts', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.tenancy_contacts_listQuery,
    response: { 200: 'PaginatedContactList' },
    detail: {
      tags: ['tenancy'],
      description: 'Get a list of contact objects.',
      operationId: 'tenancy_contacts_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/tenancy/contacts', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.tenancy_contacts_bulk_updateBody,
    response: {
      200: ApiModel.tenancy_contacts_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['tenancy'],
      description: 'Put a list of contact objects.',
      operationId: 'tenancy_contacts_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/tenancy/contacts', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.tenancy_contacts_createBody,
    response: {
      201: 'Contact',
      400: ApiModel.tenancy_contacts_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['tenancy'],
      description: 'Post a list of contact objects.',
      operationId: 'tenancy_contacts_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/tenancy/contacts', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.tenancy_contacts_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['tenancy'],
      description: 'Delete a list of contact objects.',
      operationId: 'tenancy_contacts_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/tenancy/contacts', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.tenancy_contacts_bulk_partial_updateBody,
    response: {
      200: ApiModel.tenancy_contacts_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['tenancy'],
      description: 'Patch a list of contact objects.',
      operationId: 'tenancy_contacts_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/tenancy/contacts/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.tenancy_contacts_retrieveParams,
    query: ApiModel.tenancy_contacts_retrieveQuery,
    response: { 200: 'Contact' },
    detail: {
      tags: ['tenancy'],
      description: 'Get a contact object.',
      operationId: 'tenancy_contacts_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/tenancy/contacts/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.tenancy_contacts_updateParams,
    body: 'ContactRequest',
    response: { 200: 'Contact' },
    detail: {
      tags: ['tenancy'],
      description: 'Put a contact object.',
      operationId: 'tenancy_contacts_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/tenancy/contacts/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.tenancy_contacts_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['tenancy'],
      description: 'Delete a contact object.',
      operationId: 'tenancy_contacts_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/tenancy/contacts/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.tenancy_contacts_partial_updateParams,
    body: 'PatchedContactRequest',
    response: { 200: 'Contact' },
    detail: {
      tags: ['tenancy'],
      description: 'Patch a contact object.',
      operationId: 'tenancy_contacts_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/tenancy/tenant-groups', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.tenancy_tenant_groups_listQuery,
    response: { 200: 'PaginatedTenantGroupList' },
    detail: {
      tags: ['tenancy'],
      description: 'Get a list of tenant group objects.',
      operationId: 'tenancy_tenant_groups_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/tenancy/tenant-groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.tenancy_tenant_groups_bulk_updateBody,
    response: {
      200: ApiModel.tenancy_tenant_groups_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['tenancy'],
      description: 'Put a list of tenant group objects.',
      operationId: 'tenancy_tenant_groups_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/tenancy/tenant-groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.tenancy_tenant_groups_createBody,
    response: {
      201: 'TenantGroup',
      400: ApiModel.tenancy_tenant_groups_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['tenancy'],
      description: 'Post a list of tenant group objects.',
      operationId: 'tenancy_tenant_groups_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/tenancy/tenant-groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.tenancy_tenant_groups_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['tenancy'],
      description: 'Delete a list of tenant group objects.',
      operationId: 'tenancy_tenant_groups_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/tenancy/tenant-groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.tenancy_tenant_groups_bulk_partial_updateBody,
    response: {
      200: ApiModel.tenancy_tenant_groups_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['tenancy'],
      description: 'Patch a list of tenant group objects.',
      operationId: 'tenancy_tenant_groups_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/tenancy/tenant-groups/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.tenancy_tenant_groups_retrieveParams,
    query: ApiModel.tenancy_tenant_groups_retrieveQuery,
    response: { 200: 'TenantGroup' },
    detail: {
      tags: ['tenancy'],
      description: 'Get a tenant group object.',
      operationId: 'tenancy_tenant_groups_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/tenancy/tenant-groups/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.tenancy_tenant_groups_updateParams,
    body: 'WritableTenantGroupRequest',
    response: { 200: 'TenantGroup' },
    detail: {
      tags: ['tenancy'],
      description: 'Put a tenant group object.',
      operationId: 'tenancy_tenant_groups_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/tenancy/tenant-groups/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.tenancy_tenant_groups_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['tenancy'],
      description: 'Delete a tenant group object.',
      operationId: 'tenancy_tenant_groups_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/tenancy/tenant-groups/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.tenancy_tenant_groups_partial_updateParams,
    body: 'PatchedWritableTenantGroupRequest',
    response: { 200: 'TenantGroup' },
    detail: {
      tags: ['tenancy'],
      description: 'Patch a tenant group object.',
      operationId: 'tenancy_tenant_groups_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/tenancy/tenants', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.tenancy_tenants_listQuery,
    response: { 200: 'PaginatedTenantList' },
    detail: {
      tags: ['tenancy'],
      description: 'Get a list of tenant objects.',
      operationId: 'tenancy_tenants_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/tenancy/tenants', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.tenancy_tenants_bulk_updateBody,
    response: {
      200: ApiModel.tenancy_tenants_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['tenancy'],
      description: 'Put a list of tenant objects.',
      operationId: 'tenancy_tenants_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/tenancy/tenants', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.tenancy_tenants_createBody,
    response: {
      201: 'Tenant',
      400: ApiModel.tenancy_tenants_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['tenancy'],
      description: 'Post a list of tenant objects.',
      operationId: 'tenancy_tenants_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/tenancy/tenants', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.tenancy_tenants_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['tenancy'],
      description: 'Delete a list of tenant objects.',
      operationId: 'tenancy_tenants_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/tenancy/tenants', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.tenancy_tenants_bulk_partial_updateBody,
    response: {
      200: ApiModel.tenancy_tenants_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['tenancy'],
      description: 'Patch a list of tenant objects.',
      operationId: 'tenancy_tenants_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/tenancy/tenants/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.tenancy_tenants_retrieveParams,
    query: ApiModel.tenancy_tenants_retrieveQuery,
    response: { 200: 'Tenant' },
    detail: {
      tags: ['tenancy'],
      description: 'Get a tenant object.',
      operationId: 'tenancy_tenants_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/tenancy/tenants/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.tenancy_tenants_updateParams,
    body: 'TenantRequest',
    response: { 200: 'Tenant' },
    detail: {
      tags: ['tenancy'],
      description: 'Put a tenant object.',
      operationId: 'tenancy_tenants_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/tenancy/tenants/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.tenancy_tenants_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['tenancy'],
      description: 'Delete a tenant object.',
      operationId: 'tenancy_tenants_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/tenancy/tenants/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.tenancy_tenants_partial_updateParams,
    body: 'PatchedTenantRequest',
    response: { 200: 'Tenant' },
    detail: {
      tags: ['tenancy'],
      description: 'Patch a tenant object.',
      operationId: 'tenancy_tenants_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/users/config', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.users_config_retrieveQuery,
    response: { 200: ApiModel.users_config_retrieveResponse200 },
    detail: {
      tags: ['users'],
      description:
        "An API endpoint via which a user can update his or her own UserConfig data (but no one else's).",
      operationId: 'users_config_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/users/groups', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.users_groups_listQuery,
    response: { 200: 'PaginatedGroupList' },
    detail: {
      tags: ['users'],
      description: 'Get a list of group objects.',
      operationId: 'users_groups_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/users/groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.users_groups_bulk_updateBody,
    response: {
      200: ApiModel.users_groups_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['users'],
      description: 'Put a list of group objects.',
      operationId: 'users_groups_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/users/groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.users_groups_createBody,
    response: {
      201: 'Group',
      400: ApiModel.users_groups_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['users'],
      description: 'Post a list of group objects.',
      operationId: 'users_groups_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/users/groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.users_groups_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['users'],
      description: 'Delete a list of group objects.',
      operationId: 'users_groups_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/users/groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.users_groups_bulk_partial_updateBody,
    response: {
      200: ApiModel.users_groups_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['users'],
      description: 'Patch a list of group objects.',
      operationId: 'users_groups_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/users/groups/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.users_groups_retrieveParams,
    query: ApiModel.users_groups_retrieveQuery,
    response: { 200: 'Group' },
    detail: {
      tags: ['users'],
      description: 'Get a group object.',
      operationId: 'users_groups_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/users/groups/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.users_groups_updateParams,
    body: 'GroupRequest',
    response: { 200: 'Group' },
    detail: {
      tags: ['users'],
      description: 'Put a group object.',
      operationId: 'users_groups_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/users/groups/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.users_groups_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['users'],
      description: 'Delete a group object.',
      operationId: 'users_groups_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/users/groups/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.users_groups_partial_updateParams,
    body: 'PatchedGroupRequest',
    response: { 200: 'Group' },
    detail: {
      tags: ['users'],
      description: 'Patch a group object.',
      operationId: 'users_groups_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/users/owner-groups', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.users_owner_groups_listQuery,
    response: { 200: 'PaginatedOwnerGroupList' },
    detail: {
      tags: ['users'],
      description: 'Get a list of owner group objects.',
      operationId: 'users_owner_groups_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/users/owner-groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.users_owner_groups_bulk_updateBody,
    response: {
      200: ApiModel.users_owner_groups_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['users'],
      description: 'Put a list of owner group objects.',
      operationId: 'users_owner_groups_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/users/owner-groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.users_owner_groups_createBody,
    response: {
      201: 'OwnerGroup',
      400: ApiModel.users_owner_groups_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['users'],
      description: 'Post a list of owner group objects.',
      operationId: 'users_owner_groups_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/users/owner-groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.users_owner_groups_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['users'],
      description: 'Delete a list of owner group objects.',
      operationId: 'users_owner_groups_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/users/owner-groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.users_owner_groups_bulk_partial_updateBody,
    response: {
      200: ApiModel.users_owner_groups_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['users'],
      description: 'Patch a list of owner group objects.',
      operationId: 'users_owner_groups_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/users/owner-groups/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.users_owner_groups_retrieveParams,
    query: ApiModel.users_owner_groups_retrieveQuery,
    response: { 200: 'OwnerGroup' },
    detail: {
      tags: ['users'],
      description: 'Get a owner group object.',
      operationId: 'users_owner_groups_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/users/owner-groups/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.users_owner_groups_updateParams,
    body: 'OwnerGroupRequest',
    response: { 200: 'OwnerGroup' },
    detail: {
      tags: ['users'],
      description: 'Put a owner group object.',
      operationId: 'users_owner_groups_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/users/owner-groups/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.users_owner_groups_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['users'],
      description: 'Delete a owner group object.',
      operationId: 'users_owner_groups_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/users/owner-groups/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.users_owner_groups_partial_updateParams,
    body: 'PatchedOwnerGroupRequest',
    response: { 200: 'OwnerGroup' },
    detail: {
      tags: ['users'],
      description: 'Patch a owner group object.',
      operationId: 'users_owner_groups_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/users/owners', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.users_owners_listQuery,
    response: { 200: 'PaginatedOwnerList' },
    detail: {
      tags: ['users'],
      description: 'Get a list of owner objects.',
      operationId: 'users_owners_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/users/owners', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.users_owners_bulk_updateBody,
    response: {
      200: ApiModel.users_owners_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['users'],
      description: 'Put a list of owner objects.',
      operationId: 'users_owners_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/users/owners', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.users_owners_createBody,
    response: {
      201: 'Owner',
      400: ApiModel.users_owners_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['users'],
      description: 'Post a list of owner objects.',
      operationId: 'users_owners_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/users/owners', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.users_owners_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['users'],
      description: 'Delete a list of owner objects.',
      operationId: 'users_owners_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/users/owners', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.users_owners_bulk_partial_updateBody,
    response: {
      200: ApiModel.users_owners_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['users'],
      description: 'Patch a list of owner objects.',
      operationId: 'users_owners_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/users/owners/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.users_owners_retrieveParams,
    query: ApiModel.users_owners_retrieveQuery,
    response: { 200: 'Owner' },
    detail: {
      tags: ['users'],
      description: 'Get a owner object.',
      operationId: 'users_owners_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/users/owners/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.users_owners_updateParams,
    body: 'OwnerRequest',
    response: { 200: 'Owner' },
    detail: {
      tags: ['users'],
      description: 'Put a owner object.',
      operationId: 'users_owners_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/users/owners/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.users_owners_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['users'],
      description: 'Delete a owner object.',
      operationId: 'users_owners_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/users/owners/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.users_owners_partial_updateParams,
    body: 'PatchedOwnerRequest',
    response: { 200: 'Owner' },
    detail: {
      tags: ['users'],
      description: 'Patch a owner object.',
      operationId: 'users_owners_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/users/permissions', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.users_permissions_listQuery,
    response: { 200: 'PaginatedObjectPermissionList' },
    detail: {
      tags: ['users'],
      description: 'Get a list of permission objects.',
      operationId: 'users_permissions_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/users/permissions', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.users_permissions_bulk_updateBody,
    response: {
      200: ApiModel.users_permissions_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['users'],
      description: 'Put a list of permission objects.',
      operationId: 'users_permissions_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/users/permissions', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.users_permissions_createBody,
    response: {
      201: 'ObjectPermission',
      400: ApiModel.users_permissions_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['users'],
      description: 'Post a list of permission objects.',
      operationId: 'users_permissions_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/users/permissions', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.users_permissions_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['users'],
      description: 'Delete a list of permission objects.',
      operationId: 'users_permissions_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/users/permissions', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.users_permissions_bulk_partial_updateBody,
    response: {
      200: ApiModel.users_permissions_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['users'],
      description: 'Patch a list of permission objects.',
      operationId: 'users_permissions_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/users/permissions/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.users_permissions_retrieveParams,
    query: ApiModel.users_permissions_retrieveQuery,
    response: { 200: 'ObjectPermission' },
    detail: {
      tags: ['users'],
      description: 'Get a permission object.',
      operationId: 'users_permissions_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/users/permissions/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.users_permissions_updateParams,
    body: 'ObjectPermissionRequest',
    response: { 200: 'ObjectPermission' },
    detail: {
      tags: ['users'],
      description: 'Put a permission object.',
      operationId: 'users_permissions_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/users/permissions/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.users_permissions_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['users'],
      description: 'Delete a permission object.',
      operationId: 'users_permissions_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/users/permissions/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.users_permissions_partial_updateParams,
    body: 'PatchedObjectPermissionRequest',
    response: { 200: 'ObjectPermission' },
    detail: {
      tags: ['users'],
      description: 'Patch a permission object.',
      operationId: 'users_permissions_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/users/tokens', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.users_tokens_listQuery,
    response: { 200: 'PaginatedTokenList' },
    detail: {
      tags: ['users'],
      description: 'Get a list of token objects.',
      operationId: 'users_tokens_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/users/tokens', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.users_tokens_bulk_updateBody,
    response: {
      200: ApiModel.users_tokens_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['users'],
      description: 'Put a list of token objects.',
      operationId: 'users_tokens_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/users/tokens', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.users_tokens_createBody,
    response: {
      201: 'Token',
      400: ApiModel.users_tokens_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['users'],
      description: 'Post a list of token objects.',
      operationId: 'users_tokens_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/users/tokens', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.users_tokens_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['users'],
      description: 'Delete a list of token objects.',
      operationId: 'users_tokens_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/users/tokens', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.users_tokens_bulk_partial_updateBody,
    response: {
      200: ApiModel.users_tokens_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['users'],
      description: 'Patch a list of token objects.',
      operationId: 'users_tokens_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/users/tokens/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.users_tokens_retrieveParams,
    query: ApiModel.users_tokens_retrieveQuery,
    response: { 200: 'Token' },
    detail: {
      tags: ['users'],
      description: 'Get a token object.',
      operationId: 'users_tokens_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/users/tokens/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.users_tokens_updateParams,
    body: 'TokenRequest',
    response: { 200: 'Token' },
    detail: {
      tags: ['users'],
      description: 'Put a token object.',
      operationId: 'users_tokens_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/users/tokens/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.users_tokens_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['users'],
      description: 'Delete a token object.',
      operationId: 'users_tokens_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/users/tokens/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.users_tokens_partial_updateParams,
    body: 'PatchedTokenRequest',
    response: { 200: 'Token' },
    detail: {
      tags: ['users'],
      description: 'Patch a token object.',
      operationId: 'users_tokens_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/users/tokens/provision', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TokenProvisionRequest',
    response: { 201: 'TokenProvision', 401: ApiModel.users_tokens_provision_createResponse401 },
    detail: {
      tags: ['users'],
      description: 'Non-authenticated REST API endpoint via which a user may create a Token.',
      operationId: 'users_tokens_provision_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/users/users', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.users_users_listQuery,
    response: { 200: 'PaginatedUserList' },
    detail: {
      tags: ['users'],
      description: 'Get a list of user objects.',
      operationId: 'users_users_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/users/users', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.users_users_bulk_updateBody,
    response: {
      200: ApiModel.users_users_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['users'],
      description: 'Put a list of user objects.',
      operationId: 'users_users_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/users/users', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.users_users_createBody,
    response: {
      201: 'User',
      400: ApiModel.users_users_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['users'],
      description: 'Post a list of user objects.',
      operationId: 'users_users_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/users/users', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.users_users_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['users'],
      description: 'Delete a list of user objects.',
      operationId: 'users_users_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/users/users', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.users_users_bulk_partial_updateBody,
    response: {
      200: ApiModel.users_users_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['users'],
      description: 'Patch a list of user objects.',
      operationId: 'users_users_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/users/users/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.users_users_retrieveParams,
    query: ApiModel.users_users_retrieveQuery,
    response: { 200: 'User' },
    detail: {
      tags: ['users'],
      description: 'Get a user object.',
      operationId: 'users_users_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/users/users/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.users_users_updateParams,
    body: 'UserRequest',
    response: { 200: 'User' },
    detail: {
      tags: ['users'],
      description: 'Put a user object.',
      operationId: 'users_users_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/users/users/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.users_users_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['users'],
      description: 'Delete a user object.',
      operationId: 'users_users_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/users/users/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.users_users_partial_updateParams,
    body: 'PatchedUserRequest',
    response: { 200: 'User' },
    detail: {
      tags: ['users'],
      description: 'Patch a user object.',
      operationId: 'users_users_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/virtualization/cluster-groups', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.virtualization_cluster_groups_listQuery,
    response: { 200: 'PaginatedClusterGroupList' },
    detail: {
      tags: ['virtualization'],
      description: 'Get a list of cluster group objects.',
      operationId: 'virtualization_cluster_groups_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/virtualization/cluster-groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.virtualization_cluster_groups_bulk_updateBody,
    response: {
      200: ApiModel.virtualization_cluster_groups_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['virtualization'],
      description: 'Put a list of cluster group objects.',
      operationId: 'virtualization_cluster_groups_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/virtualization/cluster-groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.virtualization_cluster_groups_createBody,
    response: {
      201: 'ClusterGroup',
      400: ApiModel.virtualization_cluster_groups_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['virtualization'],
      description: 'Post a list of cluster group objects.',
      operationId: 'virtualization_cluster_groups_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/virtualization/cluster-groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.virtualization_cluster_groups_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['virtualization'],
      description: 'Delete a list of cluster group objects.',
      operationId: 'virtualization_cluster_groups_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/virtualization/cluster-groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.virtualization_cluster_groups_bulk_partial_updateBody,
    response: {
      200: ApiModel.virtualization_cluster_groups_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['virtualization'],
      description: 'Patch a list of cluster group objects.',
      operationId: 'virtualization_cluster_groups_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/virtualization/cluster-groups/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.virtualization_cluster_groups_retrieveParams,
    query: ApiModel.virtualization_cluster_groups_retrieveQuery,
    response: { 200: 'ClusterGroup' },
    detail: {
      tags: ['virtualization'],
      description: 'Get a cluster group object.',
      operationId: 'virtualization_cluster_groups_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/virtualization/cluster-groups/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.virtualization_cluster_groups_updateParams,
    body: 'ClusterGroupRequest',
    response: { 200: 'ClusterGroup' },
    detail: {
      tags: ['virtualization'],
      description: 'Put a cluster group object.',
      operationId: 'virtualization_cluster_groups_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/virtualization/cluster-groups/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.virtualization_cluster_groups_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['virtualization'],
      description: 'Delete a cluster group object.',
      operationId: 'virtualization_cluster_groups_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/virtualization/cluster-groups/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.virtualization_cluster_groups_partial_updateParams,
    body: 'PatchedClusterGroupRequest',
    response: { 200: 'ClusterGroup' },
    detail: {
      tags: ['virtualization'],
      description: 'Patch a cluster group object.',
      operationId: 'virtualization_cluster_groups_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/virtualization/cluster-types', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.virtualization_cluster_types_listQuery,
    response: { 200: 'PaginatedClusterTypeList' },
    detail: {
      tags: ['virtualization'],
      description: 'Get a list of cluster type objects.',
      operationId: 'virtualization_cluster_types_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/virtualization/cluster-types', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.virtualization_cluster_types_bulk_updateBody,
    response: {
      200: ApiModel.virtualization_cluster_types_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['virtualization'],
      description: 'Put a list of cluster type objects.',
      operationId: 'virtualization_cluster_types_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/virtualization/cluster-types', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.virtualization_cluster_types_createBody,
    response: {
      201: 'ClusterType',
      400: ApiModel.virtualization_cluster_types_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['virtualization'],
      description: 'Post a list of cluster type objects.',
      operationId: 'virtualization_cluster_types_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/virtualization/cluster-types', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.virtualization_cluster_types_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['virtualization'],
      description: 'Delete a list of cluster type objects.',
      operationId: 'virtualization_cluster_types_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/virtualization/cluster-types', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.virtualization_cluster_types_bulk_partial_updateBody,
    response: {
      200: ApiModel.virtualization_cluster_types_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['virtualization'],
      description: 'Patch a list of cluster type objects.',
      operationId: 'virtualization_cluster_types_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/virtualization/cluster-types/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.virtualization_cluster_types_retrieveParams,
    query: ApiModel.virtualization_cluster_types_retrieveQuery,
    response: { 200: 'ClusterType' },
    detail: {
      tags: ['virtualization'],
      description: 'Get a cluster type object.',
      operationId: 'virtualization_cluster_types_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/virtualization/cluster-types/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.virtualization_cluster_types_updateParams,
    body: 'ClusterTypeRequest',
    response: { 200: 'ClusterType' },
    detail: {
      tags: ['virtualization'],
      description: 'Put a cluster type object.',
      operationId: 'virtualization_cluster_types_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/virtualization/cluster-types/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.virtualization_cluster_types_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['virtualization'],
      description: 'Delete a cluster type object.',
      operationId: 'virtualization_cluster_types_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/virtualization/cluster-types/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.virtualization_cluster_types_partial_updateParams,
    body: 'PatchedClusterTypeRequest',
    response: { 200: 'ClusterType' },
    detail: {
      tags: ['virtualization'],
      description: 'Patch a cluster type object.',
      operationId: 'virtualization_cluster_types_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/virtualization/clusters', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.virtualization_clusters_listQuery,
    response: { 200: 'PaginatedClusterList' },
    detail: {
      tags: ['virtualization'],
      description: 'Get a list of cluster objects.',
      operationId: 'virtualization_clusters_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/virtualization/clusters', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.virtualization_clusters_bulk_updateBody,
    response: {
      200: ApiModel.virtualization_clusters_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['virtualization'],
      description: 'Put a list of cluster objects.',
      operationId: 'virtualization_clusters_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/virtualization/clusters', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.virtualization_clusters_createBody,
    response: {
      201: 'Cluster',
      400: ApiModel.virtualization_clusters_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['virtualization'],
      description: 'Post a list of cluster objects.',
      operationId: 'virtualization_clusters_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/virtualization/clusters', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.virtualization_clusters_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['virtualization'],
      description: 'Delete a list of cluster objects.',
      operationId: 'virtualization_clusters_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/virtualization/clusters', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.virtualization_clusters_bulk_partial_updateBody,
    response: {
      200: ApiModel.virtualization_clusters_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['virtualization'],
      description: 'Patch a list of cluster objects.',
      operationId: 'virtualization_clusters_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/virtualization/clusters/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.virtualization_clusters_retrieveParams,
    query: ApiModel.virtualization_clusters_retrieveQuery,
    response: { 200: 'Cluster' },
    detail: {
      tags: ['virtualization'],
      description: 'Get a cluster object.',
      operationId: 'virtualization_clusters_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/virtualization/clusters/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.virtualization_clusters_updateParams,
    body: 'WritableClusterRequest',
    response: { 200: 'Cluster' },
    detail: {
      tags: ['virtualization'],
      description: 'Put a cluster object.',
      operationId: 'virtualization_clusters_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/virtualization/clusters/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.virtualization_clusters_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['virtualization'],
      description: 'Delete a cluster object.',
      operationId: 'virtualization_clusters_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/virtualization/clusters/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.virtualization_clusters_partial_updateParams,
    body: 'PatchedWritableClusterRequest',
    response: { 200: 'Cluster' },
    detail: {
      tags: ['virtualization'],
      description: 'Patch a cluster object.',
      operationId: 'virtualization_clusters_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/virtualization/interfaces', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.virtualization_interfaces_listQuery,
    response: { 200: 'PaginatedVMInterfaceList' },
    detail: {
      tags: ['virtualization'],
      description: 'Get a list of interface objects.',
      operationId: 'virtualization_interfaces_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/virtualization/interfaces', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.virtualization_interfaces_bulk_updateBody,
    response: {
      200: ApiModel.virtualization_interfaces_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['virtualization'],
      description: 'Put a list of interface objects.',
      operationId: 'virtualization_interfaces_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/virtualization/interfaces', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.virtualization_interfaces_createBody,
    response: {
      201: 'VMInterface',
      400: ApiModel.virtualization_interfaces_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['virtualization'],
      description: 'Post a list of interface objects.',
      operationId: 'virtualization_interfaces_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/virtualization/interfaces', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.virtualization_interfaces_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['virtualization'],
      description: 'Delete a list of interface objects.',
      operationId: 'virtualization_interfaces_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/virtualization/interfaces', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.virtualization_interfaces_bulk_partial_updateBody,
    response: {
      200: ApiModel.virtualization_interfaces_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['virtualization'],
      description: 'Patch a list of interface objects.',
      operationId: 'virtualization_interfaces_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/virtualization/interfaces/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.virtualization_interfaces_retrieveParams,
    query: ApiModel.virtualization_interfaces_retrieveQuery,
    response: { 200: 'VMInterface' },
    detail: {
      tags: ['virtualization'],
      description: 'Get a interface object.',
      operationId: 'virtualization_interfaces_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/virtualization/interfaces/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.virtualization_interfaces_updateParams,
    body: 'WritableVMInterfaceRequest',
    response: { 200: 'VMInterface' },
    detail: {
      tags: ['virtualization'],
      description: 'Put a interface object.',
      operationId: 'virtualization_interfaces_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/virtualization/interfaces/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.virtualization_interfaces_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['virtualization'],
      description: 'Delete a interface object.',
      operationId: 'virtualization_interfaces_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/virtualization/interfaces/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.virtualization_interfaces_partial_updateParams,
    body: 'PatchedWritableVMInterfaceRequest',
    response: { 200: 'VMInterface' },
    detail: {
      tags: ['virtualization'],
      description: 'Patch a interface object.',
      operationId: 'virtualization_interfaces_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/virtualization/virtual-disks', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.virtualization_virtual_disks_listQuery,
    response: { 200: 'PaginatedVirtualDiskList' },
    detail: {
      tags: ['virtualization'],
      description: 'Get a list of virtual disk objects.',
      operationId: 'virtualization_virtual_disks_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/virtualization/virtual-disks', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.virtualization_virtual_disks_bulk_updateBody,
    response: {
      200: ApiModel.virtualization_virtual_disks_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['virtualization'],
      description: 'Put a list of virtual disk objects.',
      operationId: 'virtualization_virtual_disks_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/virtualization/virtual-disks', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.virtualization_virtual_disks_createBody,
    response: {
      201: 'VirtualDisk',
      400: ApiModel.virtualization_virtual_disks_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['virtualization'],
      description: 'Post a list of virtual disk objects.',
      operationId: 'virtualization_virtual_disks_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/virtualization/virtual-disks', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.virtualization_virtual_disks_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['virtualization'],
      description: 'Delete a list of virtual disk objects.',
      operationId: 'virtualization_virtual_disks_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/virtualization/virtual-disks', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.virtualization_virtual_disks_bulk_partial_updateBody,
    response: {
      200: ApiModel.virtualization_virtual_disks_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['virtualization'],
      description: 'Patch a list of virtual disk objects.',
      operationId: 'virtualization_virtual_disks_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/virtualization/virtual-disks/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.virtualization_virtual_disks_retrieveParams,
    query: ApiModel.virtualization_virtual_disks_retrieveQuery,
    response: { 200: 'VirtualDisk' },
    detail: {
      tags: ['virtualization'],
      description: 'Get a virtual disk object.',
      operationId: 'virtualization_virtual_disks_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/virtualization/virtual-disks/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.virtualization_virtual_disks_updateParams,
    body: 'VirtualDiskRequest',
    response: { 200: 'VirtualDisk' },
    detail: {
      tags: ['virtualization'],
      description: 'Put a virtual disk object.',
      operationId: 'virtualization_virtual_disks_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/virtualization/virtual-disks/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.virtualization_virtual_disks_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['virtualization'],
      description: 'Delete a virtual disk object.',
      operationId: 'virtualization_virtual_disks_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/virtualization/virtual-disks/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.virtualization_virtual_disks_partial_updateParams,
    body: 'PatchedVirtualDiskRequest',
    response: { 200: 'VirtualDisk' },
    detail: {
      tags: ['virtualization'],
      description: 'Patch a virtual disk object.',
      operationId: 'virtualization_virtual_disks_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/virtualization/virtual-machine-types', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.virtualization_virtual_machine_types_listQuery,
    response: { 200: 'PaginatedVirtualMachineTypeList' },
    detail: {
      tags: ['virtualization'],
      description: 'Get a list of virtual machine type objects.',
      operationId: 'virtualization_virtual_machine_types_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/virtualization/virtual-machine-types', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.virtualization_virtual_machine_types_bulk_updateBody,
    response: {
      200: ApiModel.virtualization_virtual_machine_types_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['virtualization'],
      description: 'Put a list of virtual machine type objects.',
      operationId: 'virtualization_virtual_machine_types_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/virtualization/virtual-machine-types', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.virtualization_virtual_machine_types_createBody,
    response: {
      201: 'VirtualMachineType',
      400: ApiModel.virtualization_virtual_machine_types_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['virtualization'],
      description: 'Post a list of virtual machine type objects.',
      operationId: 'virtualization_virtual_machine_types_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/virtualization/virtual-machine-types', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.virtualization_virtual_machine_types_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['virtualization'],
      description: 'Delete a list of virtual machine type objects.',
      operationId: 'virtualization_virtual_machine_types_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/virtualization/virtual-machine-types', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.virtualization_virtual_machine_types_bulk_partial_updateBody,
    response: {
      200: ApiModel.virtualization_virtual_machine_types_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['virtualization'],
      description: 'Patch a list of virtual machine type objects.',
      operationId: 'virtualization_virtual_machine_types_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/virtualization/virtual-machine-types/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.virtualization_virtual_machine_types_retrieveParams,
    query: ApiModel.virtualization_virtual_machine_types_retrieveQuery,
    response: { 200: 'VirtualMachineType' },
    detail: {
      tags: ['virtualization'],
      description: 'Get a virtual machine type object.',
      operationId: 'virtualization_virtual_machine_types_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/virtualization/virtual-machine-types/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.virtualization_virtual_machine_types_updateParams,
    body: 'VirtualMachineTypeRequest',
    response: { 200: 'VirtualMachineType' },
    detail: {
      tags: ['virtualization'],
      description: 'Put a virtual machine type object.',
      operationId: 'virtualization_virtual_machine_types_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/virtualization/virtual-machine-types/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.virtualization_virtual_machine_types_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['virtualization'],
      description: 'Delete a virtual machine type object.',
      operationId: 'virtualization_virtual_machine_types_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/virtualization/virtual-machine-types/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.virtualization_virtual_machine_types_partial_updateParams,
    body: 'PatchedVirtualMachineTypeRequest',
    response: { 200: 'VirtualMachineType' },
    detail: {
      tags: ['virtualization'],
      description: 'Patch a virtual machine type object.',
      operationId: 'virtualization_virtual_machine_types_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/virtualization/virtual-machines', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.virtualization_virtual_machines_listQuery,
    response: { 200: 'PaginatedVirtualMachineList' },
    detail: {
      tags: ['virtualization'],
      description: 'Get a list of virtual machine objects.',
      operationId: 'virtualization_virtual_machines_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/virtualization/virtual-machines', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.virtualization_virtual_machines_bulk_updateBody,
    response: {
      200: ApiModel.virtualization_virtual_machines_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['virtualization'],
      description: 'Put a list of virtual machine objects.',
      operationId: 'virtualization_virtual_machines_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/virtualization/virtual-machines', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.virtualization_virtual_machines_createBody,
    response: {
      201: 'VirtualMachine',
      400: ApiModel.virtualization_virtual_machines_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['virtualization'],
      description: 'Post a list of virtual machine objects.',
      operationId: 'virtualization_virtual_machines_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/virtualization/virtual-machines', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.virtualization_virtual_machines_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['virtualization'],
      description: 'Delete a list of virtual machine objects.',
      operationId: 'virtualization_virtual_machines_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/virtualization/virtual-machines', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.virtualization_virtual_machines_bulk_partial_updateBody,
    response: {
      200: ApiModel.virtualization_virtual_machines_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['virtualization'],
      description: 'Patch a list of virtual machine objects.',
      operationId: 'virtualization_virtual_machines_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/virtualization/virtual-machines/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.virtualization_virtual_machines_retrieveParams,
    query: ApiModel.virtualization_virtual_machines_retrieveQuery,
    response: { 200: 'VirtualMachine' },
    detail: {
      tags: ['virtualization'],
      description: 'Get a virtual machine object.',
      operationId: 'virtualization_virtual_machines_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/virtualization/virtual-machines/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.virtualization_virtual_machines_updateParams,
    body: 'WritableVirtualMachineRequest',
    response: { 200: 'VirtualMachine' },
    detail: {
      tags: ['virtualization'],
      description: 'Put a virtual machine object.',
      operationId: 'virtualization_virtual_machines_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/virtualization/virtual-machines/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.virtualization_virtual_machines_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['virtualization'],
      description: 'Delete a virtual machine object.',
      operationId: 'virtualization_virtual_machines_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/virtualization/virtual-machines/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.virtualization_virtual_machines_partial_updateParams,
    body: 'PatchedWritableVirtualMachineRequest',
    response: { 200: 'VirtualMachine' },
    detail: {
      tags: ['virtualization'],
      description: 'Patch a virtual machine object.',
      operationId: 'virtualization_virtual_machines_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/virtualization/virtual-machines/:id/render-config', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.virtualization_virtual_machines_render_config_createParams,
    query: ApiModel.virtualization_virtual_machines_render_config_createQuery,
    body: 'RenderConfigInputRequest',
    response: {
      200: 'RenderedConfig',
      400: ApiModel.virtualization_virtual_machines_render_config_createResponse400,
      500: ApiModel.virtualization_virtual_machines_render_config_createResponse500,
    },
    detail: {
      tags: ['virtualization'],
      description:
        'Resolve and render the preferred ConfigTemplate for this Device or Virtual Machine.',
      operationId: 'virtualization_virtual_machines_render_config_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/vpn/ike-policies', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.vpn_ike_policies_listQuery,
    response: { 200: 'PaginatedIKEPolicyList' },
    detail: {
      tags: ['vpn'],
      description: 'Get a list of IKE policy objects.',
      operationId: 'vpn_ike_policies_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/vpn/ike-policies', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.vpn_ike_policies_bulk_updateBody,
    response: {
      200: ApiModel.vpn_ike_policies_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['vpn'],
      description: 'Put a list of IKE policy objects.',
      operationId: 'vpn_ike_policies_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/vpn/ike-policies', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.vpn_ike_policies_createBody,
    response: {
      201: 'IKEPolicy',
      400: ApiModel.vpn_ike_policies_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['vpn'],
      description: 'Post a list of IKE policy objects.',
      operationId: 'vpn_ike_policies_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/vpn/ike-policies', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.vpn_ike_policies_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['vpn'],
      description: 'Delete a list of IKE policy objects.',
      operationId: 'vpn_ike_policies_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/vpn/ike-policies', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.vpn_ike_policies_bulk_partial_updateBody,
    response: {
      200: ApiModel.vpn_ike_policies_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['vpn'],
      description: 'Patch a list of IKE policy objects.',
      operationId: 'vpn_ike_policies_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/vpn/ike-policies/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.vpn_ike_policies_retrieveParams,
    query: ApiModel.vpn_ike_policies_retrieveQuery,
    response: { 200: 'IKEPolicy' },
    detail: {
      tags: ['vpn'],
      description: 'Get a IKE policy object.',
      operationId: 'vpn_ike_policies_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/vpn/ike-policies/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.vpn_ike_policies_updateParams,
    body: 'WritableIKEPolicyRequest',
    response: { 200: 'IKEPolicy' },
    detail: {
      tags: ['vpn'],
      description: 'Put a IKE policy object.',
      operationId: 'vpn_ike_policies_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/vpn/ike-policies/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.vpn_ike_policies_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['vpn'],
      description: 'Delete a IKE policy object.',
      operationId: 'vpn_ike_policies_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/vpn/ike-policies/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.vpn_ike_policies_partial_updateParams,
    body: 'PatchedWritableIKEPolicyRequest',
    response: { 200: 'IKEPolicy' },
    detail: {
      tags: ['vpn'],
      description: 'Patch a IKE policy object.',
      operationId: 'vpn_ike_policies_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/vpn/ike-proposals', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.vpn_ike_proposals_listQuery,
    response: { 200: 'PaginatedIKEProposalList' },
    detail: {
      tags: ['vpn'],
      description: 'Get a list of IKE proposal objects.',
      operationId: 'vpn_ike_proposals_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/vpn/ike-proposals', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.vpn_ike_proposals_bulk_updateBody,
    response: {
      200: ApiModel.vpn_ike_proposals_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['vpn'],
      description: 'Put a list of IKE proposal objects.',
      operationId: 'vpn_ike_proposals_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/vpn/ike-proposals', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.vpn_ike_proposals_createBody,
    response: {
      201: 'IKEProposal',
      400: ApiModel.vpn_ike_proposals_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['vpn'],
      description: 'Post a list of IKE proposal objects.',
      operationId: 'vpn_ike_proposals_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/vpn/ike-proposals', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.vpn_ike_proposals_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['vpn'],
      description: 'Delete a list of IKE proposal objects.',
      operationId: 'vpn_ike_proposals_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/vpn/ike-proposals', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.vpn_ike_proposals_bulk_partial_updateBody,
    response: {
      200: ApiModel.vpn_ike_proposals_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['vpn'],
      description: 'Patch a list of IKE proposal objects.',
      operationId: 'vpn_ike_proposals_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/vpn/ike-proposals/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.vpn_ike_proposals_retrieveParams,
    query: ApiModel.vpn_ike_proposals_retrieveQuery,
    response: { 200: 'IKEProposal' },
    detail: {
      tags: ['vpn'],
      description: 'Get a IKE proposal object.',
      operationId: 'vpn_ike_proposals_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/vpn/ike-proposals/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.vpn_ike_proposals_updateParams,
    body: 'WritableIKEProposalRequest',
    response: { 200: 'IKEProposal' },
    detail: {
      tags: ['vpn'],
      description: 'Put a IKE proposal object.',
      operationId: 'vpn_ike_proposals_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/vpn/ike-proposals/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.vpn_ike_proposals_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['vpn'],
      description: 'Delete a IKE proposal object.',
      operationId: 'vpn_ike_proposals_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/vpn/ike-proposals/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.vpn_ike_proposals_partial_updateParams,
    body: 'PatchedWritableIKEProposalRequest',
    response: { 200: 'IKEProposal' },
    detail: {
      tags: ['vpn'],
      description: 'Patch a IKE proposal object.',
      operationId: 'vpn_ike_proposals_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/vpn/ipsec-policies', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.vpn_ipsec_policies_listQuery,
    response: { 200: 'PaginatedIPSecPolicyList' },
    detail: {
      tags: ['vpn'],
      description: 'Get a list of IPSec policy objects.',
      operationId: 'vpn_ipsec_policies_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/vpn/ipsec-policies', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.vpn_ipsec_policies_bulk_updateBody,
    response: {
      200: ApiModel.vpn_ipsec_policies_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['vpn'],
      description: 'Put a list of IPSec policy objects.',
      operationId: 'vpn_ipsec_policies_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/vpn/ipsec-policies', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.vpn_ipsec_policies_createBody,
    response: {
      201: 'IPSecPolicy',
      400: ApiModel.vpn_ipsec_policies_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['vpn'],
      description: 'Post a list of IPSec policy objects.',
      operationId: 'vpn_ipsec_policies_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/vpn/ipsec-policies', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.vpn_ipsec_policies_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['vpn'],
      description: 'Delete a list of IPSec policy objects.',
      operationId: 'vpn_ipsec_policies_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/vpn/ipsec-policies', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.vpn_ipsec_policies_bulk_partial_updateBody,
    response: {
      200: ApiModel.vpn_ipsec_policies_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['vpn'],
      description: 'Patch a list of IPSec policy objects.',
      operationId: 'vpn_ipsec_policies_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/vpn/ipsec-policies/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.vpn_ipsec_policies_retrieveParams,
    query: ApiModel.vpn_ipsec_policies_retrieveQuery,
    response: { 200: 'IPSecPolicy' },
    detail: {
      tags: ['vpn'],
      description: 'Get a IPSec policy object.',
      operationId: 'vpn_ipsec_policies_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/vpn/ipsec-policies/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.vpn_ipsec_policies_updateParams,
    body: 'WritableIPSecPolicyRequest',
    response: { 200: 'IPSecPolicy' },
    detail: {
      tags: ['vpn'],
      description: 'Put a IPSec policy object.',
      operationId: 'vpn_ipsec_policies_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/vpn/ipsec-policies/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.vpn_ipsec_policies_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['vpn'],
      description: 'Delete a IPSec policy object.',
      operationId: 'vpn_ipsec_policies_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/vpn/ipsec-policies/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.vpn_ipsec_policies_partial_updateParams,
    body: 'PatchedWritableIPSecPolicyRequest',
    response: { 200: 'IPSecPolicy' },
    detail: {
      tags: ['vpn'],
      description: 'Patch a IPSec policy object.',
      operationId: 'vpn_ipsec_policies_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/vpn/ipsec-profiles', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.vpn_ipsec_profiles_listQuery,
    response: { 200: 'PaginatedIPSecProfileList' },
    detail: {
      tags: ['vpn'],
      description: 'Get a list of IPSec profile objects.',
      operationId: 'vpn_ipsec_profiles_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/vpn/ipsec-profiles', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.vpn_ipsec_profiles_bulk_updateBody,
    response: {
      200: ApiModel.vpn_ipsec_profiles_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['vpn'],
      description: 'Put a list of IPSec profile objects.',
      operationId: 'vpn_ipsec_profiles_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/vpn/ipsec-profiles', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.vpn_ipsec_profiles_createBody,
    response: {
      201: 'IPSecProfile',
      400: ApiModel.vpn_ipsec_profiles_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['vpn'],
      description: 'Post a list of IPSec profile objects.',
      operationId: 'vpn_ipsec_profiles_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/vpn/ipsec-profiles', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.vpn_ipsec_profiles_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['vpn'],
      description: 'Delete a list of IPSec profile objects.',
      operationId: 'vpn_ipsec_profiles_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/vpn/ipsec-profiles', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.vpn_ipsec_profiles_bulk_partial_updateBody,
    response: {
      200: ApiModel.vpn_ipsec_profiles_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['vpn'],
      description: 'Patch a list of IPSec profile objects.',
      operationId: 'vpn_ipsec_profiles_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/vpn/ipsec-profiles/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.vpn_ipsec_profiles_retrieveParams,
    query: ApiModel.vpn_ipsec_profiles_retrieveQuery,
    response: { 200: 'IPSecProfile' },
    detail: {
      tags: ['vpn'],
      description: 'Get a IPSec profile object.',
      operationId: 'vpn_ipsec_profiles_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/vpn/ipsec-profiles/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.vpn_ipsec_profiles_updateParams,
    body: 'WritableIPSecProfileRequest',
    response: { 200: 'IPSecProfile' },
    detail: {
      tags: ['vpn'],
      description: 'Put a IPSec profile object.',
      operationId: 'vpn_ipsec_profiles_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/vpn/ipsec-profiles/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.vpn_ipsec_profiles_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['vpn'],
      description: 'Delete a IPSec profile object.',
      operationId: 'vpn_ipsec_profiles_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/vpn/ipsec-profiles/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.vpn_ipsec_profiles_partial_updateParams,
    body: 'PatchedWritableIPSecProfileRequest',
    response: { 200: 'IPSecProfile' },
    detail: {
      tags: ['vpn'],
      description: 'Patch a IPSec profile object.',
      operationId: 'vpn_ipsec_profiles_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/vpn/ipsec-proposals', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.vpn_ipsec_proposals_listQuery,
    response: { 200: 'PaginatedIPSecProposalList' },
    detail: {
      tags: ['vpn'],
      description: 'Get a list of IPSec proposal objects.',
      operationId: 'vpn_ipsec_proposals_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/vpn/ipsec-proposals', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.vpn_ipsec_proposals_bulk_updateBody,
    response: {
      200: ApiModel.vpn_ipsec_proposals_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['vpn'],
      description: 'Put a list of IPSec proposal objects.',
      operationId: 'vpn_ipsec_proposals_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/vpn/ipsec-proposals', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.vpn_ipsec_proposals_createBody,
    response: {
      201: 'IPSecProposal',
      400: ApiModel.vpn_ipsec_proposals_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['vpn'],
      description: 'Post a list of IPSec proposal objects.',
      operationId: 'vpn_ipsec_proposals_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/vpn/ipsec-proposals', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.vpn_ipsec_proposals_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['vpn'],
      description: 'Delete a list of IPSec proposal objects.',
      operationId: 'vpn_ipsec_proposals_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/vpn/ipsec-proposals', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.vpn_ipsec_proposals_bulk_partial_updateBody,
    response: {
      200: ApiModel.vpn_ipsec_proposals_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['vpn'],
      description: 'Patch a list of IPSec proposal objects.',
      operationId: 'vpn_ipsec_proposals_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/vpn/ipsec-proposals/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.vpn_ipsec_proposals_retrieveParams,
    query: ApiModel.vpn_ipsec_proposals_retrieveQuery,
    response: { 200: 'IPSecProposal' },
    detail: {
      tags: ['vpn'],
      description: 'Get a IPSec proposal object.',
      operationId: 'vpn_ipsec_proposals_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/vpn/ipsec-proposals/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.vpn_ipsec_proposals_updateParams,
    body: 'WritableIPSecProposalRequest',
    response: { 200: 'IPSecProposal' },
    detail: {
      tags: ['vpn'],
      description: 'Put a IPSec proposal object.',
      operationId: 'vpn_ipsec_proposals_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/vpn/ipsec-proposals/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.vpn_ipsec_proposals_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['vpn'],
      description: 'Delete a IPSec proposal object.',
      operationId: 'vpn_ipsec_proposals_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/vpn/ipsec-proposals/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.vpn_ipsec_proposals_partial_updateParams,
    body: 'PatchedWritableIPSecProposalRequest',
    response: { 200: 'IPSecProposal' },
    detail: {
      tags: ['vpn'],
      description: 'Patch a IPSec proposal object.',
      operationId: 'vpn_ipsec_proposals_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/vpn/l2vpn-terminations', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.vpn_l2vpn_terminations_listQuery,
    response: { 200: 'PaginatedL2VPNTerminationList' },
    detail: {
      tags: ['vpn'],
      description: 'Get a list of L2VPN termination objects.',
      operationId: 'vpn_l2vpn_terminations_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/vpn/l2vpn-terminations', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.vpn_l2vpn_terminations_bulk_updateBody,
    response: {
      200: ApiModel.vpn_l2vpn_terminations_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['vpn'],
      description: 'Put a list of L2VPN termination objects.',
      operationId: 'vpn_l2vpn_terminations_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/vpn/l2vpn-terminations', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.vpn_l2vpn_terminations_createBody,
    response: {
      201: 'L2VPNTermination',
      400: ApiModel.vpn_l2vpn_terminations_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['vpn'],
      description: 'Post a list of L2VPN termination objects.',
      operationId: 'vpn_l2vpn_terminations_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/vpn/l2vpn-terminations', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.vpn_l2vpn_terminations_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['vpn'],
      description: 'Delete a list of L2VPN termination objects.',
      operationId: 'vpn_l2vpn_terminations_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/vpn/l2vpn-terminations', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.vpn_l2vpn_terminations_bulk_partial_updateBody,
    response: {
      200: ApiModel.vpn_l2vpn_terminations_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['vpn'],
      description: 'Patch a list of L2VPN termination objects.',
      operationId: 'vpn_l2vpn_terminations_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/vpn/l2vpn-terminations/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.vpn_l2vpn_terminations_retrieveParams,
    query: ApiModel.vpn_l2vpn_terminations_retrieveQuery,
    response: { 200: 'L2VPNTermination' },
    detail: {
      tags: ['vpn'],
      description: 'Get a L2VPN termination object.',
      operationId: 'vpn_l2vpn_terminations_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/vpn/l2vpn-terminations/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.vpn_l2vpn_terminations_updateParams,
    body: 'L2VPNTerminationRequest',
    response: { 200: 'L2VPNTermination' },
    detail: {
      tags: ['vpn'],
      description: 'Put a L2VPN termination object.',
      operationId: 'vpn_l2vpn_terminations_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/vpn/l2vpn-terminations/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.vpn_l2vpn_terminations_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['vpn'],
      description: 'Delete a L2VPN termination object.',
      operationId: 'vpn_l2vpn_terminations_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/vpn/l2vpn-terminations/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.vpn_l2vpn_terminations_partial_updateParams,
    body: 'PatchedL2VPNTerminationRequest',
    response: { 200: 'L2VPNTermination' },
    detail: {
      tags: ['vpn'],
      description: 'Patch a L2VPN termination object.',
      operationId: 'vpn_l2vpn_terminations_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/vpn/l2vpns', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.vpn_l2vpns_listQuery,
    response: { 200: 'PaginatedL2VPNList' },
    detail: {
      tags: ['vpn'],
      description: 'Get a list of L2VPN objects.',
      operationId: 'vpn_l2vpns_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/vpn/l2vpns', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.vpn_l2vpns_bulk_updateBody,
    response: {
      200: ApiModel.vpn_l2vpns_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['vpn'],
      description: 'Put a list of L2VPN objects.',
      operationId: 'vpn_l2vpns_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/vpn/l2vpns', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.vpn_l2vpns_createBody,
    response: {
      201: 'L2VPN',
      400: ApiModel.vpn_l2vpns_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['vpn'],
      description: 'Post a list of L2VPN objects.',
      operationId: 'vpn_l2vpns_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/vpn/l2vpns', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.vpn_l2vpns_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['vpn'],
      description: 'Delete a list of L2VPN objects.',
      operationId: 'vpn_l2vpns_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/vpn/l2vpns', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.vpn_l2vpns_bulk_partial_updateBody,
    response: {
      200: ApiModel.vpn_l2vpns_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['vpn'],
      description: 'Patch a list of L2VPN objects.',
      operationId: 'vpn_l2vpns_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/vpn/l2vpns/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.vpn_l2vpns_retrieveParams,
    query: ApiModel.vpn_l2vpns_retrieveQuery,
    response: { 200: 'L2VPN' },
    detail: {
      tags: ['vpn'],
      description: 'Get a L2VPN object.',
      operationId: 'vpn_l2vpns_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/vpn/l2vpns/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.vpn_l2vpns_updateParams,
    body: 'WritableL2VPNRequest',
    response: { 200: 'L2VPN' },
    detail: {
      tags: ['vpn'],
      description: 'Put a L2VPN object.',
      operationId: 'vpn_l2vpns_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/vpn/l2vpns/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.vpn_l2vpns_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['vpn'],
      description: 'Delete a L2VPN object.',
      operationId: 'vpn_l2vpns_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/vpn/l2vpns/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.vpn_l2vpns_partial_updateParams,
    body: 'PatchedWritableL2VPNRequest',
    response: { 200: 'L2VPN' },
    detail: {
      tags: ['vpn'],
      description: 'Patch a L2VPN object.',
      operationId: 'vpn_l2vpns_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/vpn/tunnel-groups', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.vpn_tunnel_groups_listQuery,
    response: { 200: 'PaginatedTunnelGroupList' },
    detail: {
      tags: ['vpn'],
      description: 'Get a list of tunnel group objects.',
      operationId: 'vpn_tunnel_groups_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/vpn/tunnel-groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.vpn_tunnel_groups_bulk_updateBody,
    response: {
      200: ApiModel.vpn_tunnel_groups_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['vpn'],
      description: 'Put a list of tunnel group objects.',
      operationId: 'vpn_tunnel_groups_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/vpn/tunnel-groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.vpn_tunnel_groups_createBody,
    response: {
      201: 'TunnelGroup',
      400: ApiModel.vpn_tunnel_groups_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['vpn'],
      description: 'Post a list of tunnel group objects.',
      operationId: 'vpn_tunnel_groups_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/vpn/tunnel-groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.vpn_tunnel_groups_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['vpn'],
      description: 'Delete a list of tunnel group objects.',
      operationId: 'vpn_tunnel_groups_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/vpn/tunnel-groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.vpn_tunnel_groups_bulk_partial_updateBody,
    response: {
      200: ApiModel.vpn_tunnel_groups_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['vpn'],
      description: 'Patch a list of tunnel group objects.',
      operationId: 'vpn_tunnel_groups_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/vpn/tunnel-groups/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.vpn_tunnel_groups_retrieveParams,
    query: ApiModel.vpn_tunnel_groups_retrieveQuery,
    response: { 200: 'TunnelGroup' },
    detail: {
      tags: ['vpn'],
      description: 'Get a tunnel group object.',
      operationId: 'vpn_tunnel_groups_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/vpn/tunnel-groups/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.vpn_tunnel_groups_updateParams,
    body: 'TunnelGroupRequest',
    response: { 200: 'TunnelGroup' },
    detail: {
      tags: ['vpn'],
      description: 'Put a tunnel group object.',
      operationId: 'vpn_tunnel_groups_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/vpn/tunnel-groups/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.vpn_tunnel_groups_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['vpn'],
      description: 'Delete a tunnel group object.',
      operationId: 'vpn_tunnel_groups_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/vpn/tunnel-groups/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.vpn_tunnel_groups_partial_updateParams,
    body: 'PatchedTunnelGroupRequest',
    response: { 200: 'TunnelGroup' },
    detail: {
      tags: ['vpn'],
      description: 'Patch a tunnel group object.',
      operationId: 'vpn_tunnel_groups_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/vpn/tunnel-terminations', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.vpn_tunnel_terminations_listQuery,
    response: { 200: 'PaginatedTunnelTerminationList' },
    detail: {
      tags: ['vpn'],
      description: 'Get a list of tunnel termination objects.',
      operationId: 'vpn_tunnel_terminations_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/vpn/tunnel-terminations', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.vpn_tunnel_terminations_bulk_updateBody,
    response: {
      200: ApiModel.vpn_tunnel_terminations_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['vpn'],
      description: 'Put a list of tunnel termination objects.',
      operationId: 'vpn_tunnel_terminations_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/vpn/tunnel-terminations', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.vpn_tunnel_terminations_createBody,
    response: {
      201: 'TunnelTermination',
      400: ApiModel.vpn_tunnel_terminations_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['vpn'],
      description: 'Post a list of tunnel termination objects.',
      operationId: 'vpn_tunnel_terminations_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/vpn/tunnel-terminations', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.vpn_tunnel_terminations_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['vpn'],
      description: 'Delete a list of tunnel termination objects.',
      operationId: 'vpn_tunnel_terminations_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/vpn/tunnel-terminations', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.vpn_tunnel_terminations_bulk_partial_updateBody,
    response: {
      200: ApiModel.vpn_tunnel_terminations_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['vpn'],
      description: 'Patch a list of tunnel termination objects.',
      operationId: 'vpn_tunnel_terminations_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/vpn/tunnel-terminations/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.vpn_tunnel_terminations_retrieveParams,
    query: ApiModel.vpn_tunnel_terminations_retrieveQuery,
    response: { 200: 'TunnelTermination' },
    detail: {
      tags: ['vpn'],
      description: 'Get a tunnel termination object.',
      operationId: 'vpn_tunnel_terminations_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/vpn/tunnel-terminations/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.vpn_tunnel_terminations_updateParams,
    body: 'WritableTunnelTerminationRequest',
    response: { 200: 'TunnelTermination' },
    detail: {
      tags: ['vpn'],
      description: 'Put a tunnel termination object.',
      operationId: 'vpn_tunnel_terminations_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/vpn/tunnel-terminations/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.vpn_tunnel_terminations_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['vpn'],
      description: 'Delete a tunnel termination object.',
      operationId: 'vpn_tunnel_terminations_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/vpn/tunnel-terminations/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.vpn_tunnel_terminations_partial_updateParams,
    body: 'PatchedWritableTunnelTerminationRequest',
    response: { 200: 'TunnelTermination' },
    detail: {
      tags: ['vpn'],
      description: 'Patch a tunnel termination object.',
      operationId: 'vpn_tunnel_terminations_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/vpn/tunnels', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.vpn_tunnels_listQuery,
    response: { 200: 'PaginatedTunnelList' },
    detail: {
      tags: ['vpn'],
      description: 'Get a list of tunnel objects.',
      operationId: 'vpn_tunnels_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/vpn/tunnels', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.vpn_tunnels_bulk_updateBody,
    response: {
      200: ApiModel.vpn_tunnels_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['vpn'],
      description: 'Put a list of tunnel objects.',
      operationId: 'vpn_tunnels_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/vpn/tunnels', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.vpn_tunnels_createBody,
    response: {
      201: 'Tunnel',
      400: ApiModel.vpn_tunnels_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['vpn'],
      description: 'Post a list of tunnel objects.',
      operationId: 'vpn_tunnels_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/vpn/tunnels', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.vpn_tunnels_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['vpn'],
      description: 'Delete a list of tunnel objects.',
      operationId: 'vpn_tunnels_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/vpn/tunnels', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.vpn_tunnels_bulk_partial_updateBody,
    response: {
      200: ApiModel.vpn_tunnels_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['vpn'],
      description: 'Patch a list of tunnel objects.',
      operationId: 'vpn_tunnels_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/vpn/tunnels/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.vpn_tunnels_retrieveParams,
    query: ApiModel.vpn_tunnels_retrieveQuery,
    response: { 200: 'Tunnel' },
    detail: {
      tags: ['vpn'],
      description: 'Get a tunnel object.',
      operationId: 'vpn_tunnels_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/vpn/tunnels/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.vpn_tunnels_updateParams,
    body: 'WritableTunnelRequest',
    response: { 200: 'Tunnel' },
    detail: {
      tags: ['vpn'],
      description: 'Put a tunnel object.',
      operationId: 'vpn_tunnels_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/vpn/tunnels/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.vpn_tunnels_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['vpn'],
      description: 'Delete a tunnel object.',
      operationId: 'vpn_tunnels_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/vpn/tunnels/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.vpn_tunnels_partial_updateParams,
    body: 'PatchedWritableTunnelRequest',
    response: { 200: 'Tunnel' },
    detail: {
      tags: ['vpn'],
      description: 'Patch a tunnel object.',
      operationId: 'vpn_tunnels_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/wireless/wireless-lan-groups', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.wireless_wireless_lan_groups_listQuery,
    response: { 200: 'PaginatedWirelessLANGroupList' },
    detail: {
      tags: ['wireless'],
      description: 'Get a list of wireless LAN group objects.',
      operationId: 'wireless_wireless_lan_groups_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/wireless/wireless-lan-groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.wireless_wireless_lan_groups_bulk_updateBody,
    response: {
      200: ApiModel.wireless_wireless_lan_groups_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['wireless'],
      description: 'Put a list of wireless LAN group objects.',
      operationId: 'wireless_wireless_lan_groups_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/wireless/wireless-lan-groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.wireless_wireless_lan_groups_createBody,
    response: {
      201: 'WirelessLANGroup',
      400: ApiModel.wireless_wireless_lan_groups_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['wireless'],
      description: 'Post a list of wireless LAN group objects.',
      operationId: 'wireless_wireless_lan_groups_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/wireless/wireless-lan-groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.wireless_wireless_lan_groups_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['wireless'],
      description: 'Delete a list of wireless LAN group objects.',
      operationId: 'wireless_wireless_lan_groups_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/wireless/wireless-lan-groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.wireless_wireless_lan_groups_bulk_partial_updateBody,
    response: {
      200: ApiModel.wireless_wireless_lan_groups_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['wireless'],
      description: 'Patch a list of wireless LAN group objects.',
      operationId: 'wireless_wireless_lan_groups_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/wireless/wireless-lan-groups/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.wireless_wireless_lan_groups_retrieveParams,
    query: ApiModel.wireless_wireless_lan_groups_retrieveQuery,
    response: { 200: 'WirelessLANGroup' },
    detail: {
      tags: ['wireless'],
      description: 'Get a wireless LAN group object.',
      operationId: 'wireless_wireless_lan_groups_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/wireless/wireless-lan-groups/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.wireless_wireless_lan_groups_updateParams,
    body: 'WritableWirelessLANGroupRequest',
    response: { 200: 'WirelessLANGroup' },
    detail: {
      tags: ['wireless'],
      description: 'Put a wireless LAN group object.',
      operationId: 'wireless_wireless_lan_groups_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/wireless/wireless-lan-groups/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.wireless_wireless_lan_groups_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['wireless'],
      description: 'Delete a wireless LAN group object.',
      operationId: 'wireless_wireless_lan_groups_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/wireless/wireless-lan-groups/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.wireless_wireless_lan_groups_partial_updateParams,
    body: 'PatchedWritableWirelessLANGroupRequest',
    response: { 200: 'WirelessLANGroup' },
    detail: {
      tags: ['wireless'],
      description: 'Patch a wireless LAN group object.',
      operationId: 'wireless_wireless_lan_groups_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/wireless/wireless-lans', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.wireless_wireless_lans_listQuery,
    response: { 200: 'PaginatedWirelessLANList' },
    detail: {
      tags: ['wireless'],
      description: 'Get a list of wireless LAN objects.',
      operationId: 'wireless_wireless_lans_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/wireless/wireless-lans', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.wireless_wireless_lans_bulk_updateBody,
    response: {
      200: ApiModel.wireless_wireless_lans_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['wireless'],
      description: 'Put a list of wireless LAN objects.',
      operationId: 'wireless_wireless_lans_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/wireless/wireless-lans', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.wireless_wireless_lans_createBody,
    response: {
      201: 'WirelessLAN',
      400: ApiModel.wireless_wireless_lans_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['wireless'],
      description: 'Post a list of wireless LAN objects.',
      operationId: 'wireless_wireless_lans_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/wireless/wireless-lans', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.wireless_wireless_lans_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['wireless'],
      description: 'Delete a list of wireless LAN objects.',
      operationId: 'wireless_wireless_lans_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/wireless/wireless-lans', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.wireless_wireless_lans_bulk_partial_updateBody,
    response: {
      200: ApiModel.wireless_wireless_lans_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['wireless'],
      description: 'Patch a list of wireless LAN objects.',
      operationId: 'wireless_wireless_lans_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/wireless/wireless-lans/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.wireless_wireless_lans_retrieveParams,
    query: ApiModel.wireless_wireless_lans_retrieveQuery,
    response: { 200: 'WirelessLAN' },
    detail: {
      tags: ['wireless'],
      description: 'Get a wireless LAN object.',
      operationId: 'wireless_wireless_lans_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/wireless/wireless-lans/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.wireless_wireless_lans_updateParams,
    body: 'WritableWirelessLANRequest',
    response: { 200: 'WirelessLAN' },
    detail: {
      tags: ['wireless'],
      description: 'Put a wireless LAN object.',
      operationId: 'wireless_wireless_lans_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/wireless/wireless-lans/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.wireless_wireless_lans_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['wireless'],
      description: 'Delete a wireless LAN object.',
      operationId: 'wireless_wireless_lans_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/wireless/wireless-lans/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.wireless_wireless_lans_partial_updateParams,
    body: 'PatchedWritableWirelessLANRequest',
    response: { 200: 'WirelessLAN' },
    detail: {
      tags: ['wireless'],
      description: 'Patch a wireless LAN object.',
      operationId: 'wireless_wireless_lans_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/wireless/wireless-links', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.wireless_wireless_links_listQuery,
    response: { 200: 'PaginatedWirelessLinkList' },
    detail: {
      tags: ['wireless'],
      description: 'Get a list of wireless link objects.',
      operationId: 'wireless_wireless_links_list',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/wireless/wireless-links', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.wireless_wireless_links_bulk_updateBody,
    response: {
      200: ApiModel.wireless_wireless_links_bulk_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['wireless'],
      description: 'Put a list of wireless link objects.',
      operationId: 'wireless_wireless_links_bulk_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .post('/api/wireless/wireless-links', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.wireless_wireless_links_createBody,
    response: {
      201: 'WirelessLink',
      400: ApiModel.wireless_wireless_links_createResponse400,
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['wireless'],
      description: 'Post a list of wireless link objects.',
      operationId: 'wireless_wireless_links_create',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/wireless/wireless-links', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.wireless_wireless_links_bulk_destroyBody,
    response: {
      204: t.Void(),
      400: 'BulkOperationError',
      403: 'BulkOperationError',
      409: 'BulkOperationError',
    },
    detail: {
      tags: ['wireless'],
      description: 'Delete a list of wireless link objects.',
      operationId: 'wireless_wireless_links_bulk_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/wireless/wireless-links', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.wireless_wireless_links_bulk_partial_updateBody,
    response: {
      200: ApiModel.wireless_wireless_links_bulk_partial_updateResponse200,
      400: 'BulkOperationError',
      403: 'BulkOperationError',
    },
    detail: {
      tags: ['wireless'],
      description: 'Patch a list of wireless link objects.',
      operationId: 'wireless_wireless_links_bulk_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .get('/api/wireless/wireless-links/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.wireless_wireless_links_retrieveParams,
    query: ApiModel.wireless_wireless_links_retrieveQuery,
    response: { 200: 'WirelessLink' },
    detail: {
      tags: ['wireless'],
      description: 'Get a wireless link object.',
      operationId: 'wireless_wireless_links_retrieve',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .put('/api/wireless/wireless-links/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.wireless_wireless_links_updateParams,
    body: 'WritableWirelessLinkRequest',
    response: { 200: 'WirelessLink' },
    detail: {
      tags: ['wireless'],
      description: 'Put a wireless link object.',
      operationId: 'wireless_wireless_links_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .delete('/api/wireless/wireless-links/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.wireless_wireless_links_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['wireless'],
      description: 'Delete a wireless link object.',
      operationId: 'wireless_wireless_links_destroy',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })
  .patch('/api/wireless/wireless-links/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.wireless_wireless_links_partial_updateParams,
    body: 'PatchedWritableWirelessLinkRequest',
    response: { 200: 'WirelessLink' },
    detail: {
      tags: ['wireless'],
      description: 'Patch a wireless link object.',
      operationId: 'wireless_wireless_links_partial_update',
      security: [{ cookieAuth: [] }, { tokenAuth: [] }],
    },
  })

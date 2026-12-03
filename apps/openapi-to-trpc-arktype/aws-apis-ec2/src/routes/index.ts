import { initTRPC } from '@trpc/server'
import { ActionAcceptAddressTransferRouter } from './action-accept-address-transfer'
import { ActionAcceptReservedInstancesExchangeQuoteRouter } from './action-accept-reserved-instances-exchange-quote'
import { ActionAcceptTransitGatewayMulticastDomainAssociationsRouter } from './action-accept-transit-gateway-multicast-domain-associations'
import { ActionAcceptTransitGatewayPeeringAttachmentRouter } from './action-accept-transit-gateway-peering-attachment'
import { ActionAcceptTransitGatewayVpcAttachmentRouter } from './action-accept-transit-gateway-vpc-attachment'
import { ActionAcceptVpcEndpointConnectionsRouter } from './action-accept-vpc-endpoint-connections'
import { ActionAcceptVpcPeeringConnectionRouter } from './action-accept-vpc-peering-connection'
import { ActionAdvertiseByoipCidrRouter } from './action-advertise-byoip-cidr'
import { ActionAllocateAddressRouter } from './action-allocate-address'
import { ActionAllocateHostsRouter } from './action-allocate-hosts'
import { ActionAllocateIpamPoolCidrRouter } from './action-allocate-ipam-pool-cidr'
import { ActionApplySecurityGroupsToClientVpnTargetNetworkRouter } from './action-apply-security-groups-to-client-vpn-target-network'
import { ActionAssignIpv6AddressesRouter } from './action-assign-ipv6-addresses'
import { ActionAssignPrivateIpAddressesRouter } from './action-assign-private-ip-addresses'
import { ActionAssignPrivateNatGatewayAddressRouter } from './action-assign-private-nat-gateway-address'
import { ActionAssociateAddressRouter } from './action-associate-address'
import { ActionAssociateClientVpnTargetNetworkRouter } from './action-associate-client-vpn-target-network'
import { ActionAssociateDhcpOptionsRouter } from './action-associate-dhcp-options'
import { ActionAssociateEnclaveCertificateIamRoleRouter } from './action-associate-enclave-certificate-iam-role'
import { ActionAssociateIamInstanceProfileRouter } from './action-associate-iam-instance-profile'
import { ActionAssociateInstanceEventWindowRouter } from './action-associate-instance-event-window'
import { ActionAssociateIpamResourceDiscoveryRouter } from './action-associate-ipam-resource-discovery'
import { ActionAssociateNatGatewayAddressRouter } from './action-associate-nat-gateway-address'
import { ActionAssociateRouteTableRouter } from './action-associate-route-table'
import { ActionAssociateSubnetCidrBlockRouter } from './action-associate-subnet-cidr-block'
import { ActionAssociateTransitGatewayMulticastDomainRouter } from './action-associate-transit-gateway-multicast-domain'
import { ActionAssociateTransitGatewayPolicyTableRouter } from './action-associate-transit-gateway-policy-table'
import { ActionAssociateTransitGatewayRouteTableRouter } from './action-associate-transit-gateway-route-table'
import { ActionAssociateTrunkInterfaceRouter } from './action-associate-trunk-interface'
import { ActionAssociateVpcCidrBlockRouter } from './action-associate-vpc-cidr-block'
import { ActionAttachClassicLinkVpcRouter } from './action-attach-classic-link-vpc'
import { ActionAttachInternetGatewayRouter } from './action-attach-internet-gateway'
import { ActionAttachNetworkInterfaceRouter } from './action-attach-network-interface'
import { ActionAttachVerifiedAccessTrustProviderRouter } from './action-attach-verified-access-trust-provider'
import { ActionAttachVolumeRouter } from './action-attach-volume'
import { ActionAttachVpnGatewayRouter } from './action-attach-vpn-gateway'
import { ActionAuthorizeClientVpnIngressRouter } from './action-authorize-client-vpn-ingress'
import { ActionAuthorizeSecurityGroupEgressRouter } from './action-authorize-security-group-egress'
import { ActionAuthorizeSecurityGroupIngressRouter } from './action-authorize-security-group-ingress'
import { ActionBundleInstanceRouter } from './action-bundle-instance'
import { ActionCancelBundleTaskRouter } from './action-cancel-bundle-task'
import { ActionCancelCapacityReservationRouter } from './action-cancel-capacity-reservation'
import { ActionCancelCapacityReservationFleetsRouter } from './action-cancel-capacity-reservation-fleets'
import { ActionCancelConversionTaskRouter } from './action-cancel-conversion-task'
import { ActionCancelExportTaskRouter } from './action-cancel-export-task'
import { ActionCancelImageLaunchPermissionRouter } from './action-cancel-image-launch-permission'
import { ActionCancelImportTaskRouter } from './action-cancel-import-task'
import { ActionCancelReservedInstancesListingRouter } from './action-cancel-reserved-instances-listing'
import { ActionCancelSpotFleetRequestsRouter } from './action-cancel-spot-fleet-requests'
import { ActionCancelSpotInstanceRequestsRouter } from './action-cancel-spot-instance-requests'
import { ActionConfirmProductInstanceRouter } from './action-confirm-product-instance'
import { ActionCopyFpgaImageRouter } from './action-copy-fpga-image'
import { ActionCopyImageRouter } from './action-copy-image'
import { ActionCopySnapshotRouter } from './action-copy-snapshot'
import { ActionCreateCapacityReservationRouter } from './action-create-capacity-reservation'
import { ActionCreateCapacityReservationFleetRouter } from './action-create-capacity-reservation-fleet'
import { ActionCreateCarrierGatewayRouter } from './action-create-carrier-gateway'
import { ActionCreateClientVpnEndpointRouter } from './action-create-client-vpn-endpoint'
import { ActionCreateClientVpnRouteRouter } from './action-create-client-vpn-route'
import { ActionCreateCoipCidrRouter } from './action-create-coip-cidr'
import { ActionCreateCoipPoolRouter } from './action-create-coip-pool'
import { ActionCreateCustomerGatewayRouter } from './action-create-customer-gateway'
import { ActionCreateDefaultSubnetRouter } from './action-create-default-subnet'
import { ActionCreateDefaultVpcRouter } from './action-create-default-vpc'
import { ActionCreateDhcpOptionsRouter } from './action-create-dhcp-options'
import { ActionCreateEgressOnlyInternetGatewayRouter } from './action-create-egress-only-internet-gateway'
import { ActionCreateFleetRouter } from './action-create-fleet'
import { ActionCreateFlowLogsRouter } from './action-create-flow-logs'
import { ActionCreateFpgaImageRouter } from './action-create-fpga-image'
import { ActionCreateImageRouter } from './action-create-image'
import { ActionCreateInstanceEventWindowRouter } from './action-create-instance-event-window'
import { ActionCreateInstanceExportTaskRouter } from './action-create-instance-export-task'
import { ActionCreateInternetGatewayRouter } from './action-create-internet-gateway'
import { ActionCreateIpamRouter } from './action-create-ipam'
import { ActionCreateIpamPoolRouter } from './action-create-ipam-pool'
import { ActionCreateIpamResourceDiscoveryRouter } from './action-create-ipam-resource-discovery'
import { ActionCreateIpamScopeRouter } from './action-create-ipam-scope'
import { ActionCreateKeyPairRouter } from './action-create-key-pair'
import { ActionCreateLaunchTemplateRouter } from './action-create-launch-template'
import { ActionCreateLaunchTemplateVersionRouter } from './action-create-launch-template-version'
import { ActionCreateLocalGatewayRouteRouter } from './action-create-local-gateway-route'
import { ActionCreateLocalGatewayRouteTableRouter } from './action-create-local-gateway-route-table'
import { ActionCreateLocalGatewayRouteTableVirtualInterfaceGroupAssociationRouter } from './action-create-local-gateway-route-table-virtual-interface-group-association'
import { ActionCreateLocalGatewayRouteTableVpcAssociationRouter } from './action-create-local-gateway-route-table-vpc-association'
import { ActionCreateManagedPrefixListRouter } from './action-create-managed-prefix-list'
import { ActionCreateNatGatewayRouter } from './action-create-nat-gateway'
import { ActionCreateNetworkAclRouter } from './action-create-network-acl'
import { ActionCreateNetworkAclEntryRouter } from './action-create-network-acl-entry'
import { ActionCreateNetworkInsightsAccessScopeRouter } from './action-create-network-insights-access-scope'
import { ActionCreateNetworkInsightsPathRouter } from './action-create-network-insights-path'
import { ActionCreateNetworkInterfaceRouter } from './action-create-network-interface'
import { ActionCreateNetworkInterfacePermissionRouter } from './action-create-network-interface-permission'
import { ActionCreatePlacementGroupRouter } from './action-create-placement-group'
import { ActionCreatePublicIpv4PoolRouter } from './action-create-public-ipv4-pool'
import { ActionCreateReplaceRootVolumeTaskRouter } from './action-create-replace-root-volume-task'
import { ActionCreateReservedInstancesListingRouter } from './action-create-reserved-instances-listing'
import { ActionCreateRestoreImageTaskRouter } from './action-create-restore-image-task'
import { ActionCreateRouteRouter } from './action-create-route'
import { ActionCreateRouteTableRouter } from './action-create-route-table'
import { ActionCreateSecurityGroupRouter } from './action-create-security-group'
import { ActionCreateSnapshotRouter } from './action-create-snapshot'
import { ActionCreateSnapshotsRouter } from './action-create-snapshots'
import { ActionCreateSpotDatafeedSubscriptionRouter } from './action-create-spot-datafeed-subscription'
import { ActionCreateStoreImageTaskRouter } from './action-create-store-image-task'
import { ActionCreateSubnetRouter } from './action-create-subnet'
import { ActionCreateSubnetCidrReservationRouter } from './action-create-subnet-cidr-reservation'
import { ActionCreateTagsRouter } from './action-create-tags'
import { ActionCreateTrafficMirrorFilterRouter } from './action-create-traffic-mirror-filter'
import { ActionCreateTrafficMirrorFilterRuleRouter } from './action-create-traffic-mirror-filter-rule'
import { ActionCreateTrafficMirrorSessionRouter } from './action-create-traffic-mirror-session'
import { ActionCreateTrafficMirrorTargetRouter } from './action-create-traffic-mirror-target'
import { ActionCreateTransitGatewayRouter } from './action-create-transit-gateway'
import { ActionCreateTransitGatewayConnectRouter } from './action-create-transit-gateway-connect'
import { ActionCreateTransitGatewayConnectPeerRouter } from './action-create-transit-gateway-connect-peer'
import { ActionCreateTransitGatewayMulticastDomainRouter } from './action-create-transit-gateway-multicast-domain'
import { ActionCreateTransitGatewayPeeringAttachmentRouter } from './action-create-transit-gateway-peering-attachment'
import { ActionCreateTransitGatewayPolicyTableRouter } from './action-create-transit-gateway-policy-table'
import { ActionCreateTransitGatewayPrefixListReferenceRouter } from './action-create-transit-gateway-prefix-list-reference'
import { ActionCreateTransitGatewayRouteRouter } from './action-create-transit-gateway-route'
import { ActionCreateTransitGatewayRouteTableRouter } from './action-create-transit-gateway-route-table'
import { ActionCreateTransitGatewayRouteTableAnnouncementRouter } from './action-create-transit-gateway-route-table-announcement'
import { ActionCreateTransitGatewayVpcAttachmentRouter } from './action-create-transit-gateway-vpc-attachment'
import { ActionCreateVerifiedAccessEndpointRouter } from './action-create-verified-access-endpoint'
import { ActionCreateVerifiedAccessGroupRouter } from './action-create-verified-access-group'
import { ActionCreateVerifiedAccessInstanceRouter } from './action-create-verified-access-instance'
import { ActionCreateVerifiedAccessTrustProviderRouter } from './action-create-verified-access-trust-provider'
import { ActionCreateVolumeRouter } from './action-create-volume'
import { ActionCreateVpcRouter } from './action-create-vpc'
import { ActionCreateVpcEndpointRouter } from './action-create-vpc-endpoint'
import { ActionCreateVpcEndpointConnectionNotificationRouter } from './action-create-vpc-endpoint-connection-notification'
import { ActionCreateVpcEndpointServiceConfigurationRouter } from './action-create-vpc-endpoint-service-configuration'
import { ActionCreateVpcPeeringConnectionRouter } from './action-create-vpc-peering-connection'
import { ActionCreateVpnConnectionRouter } from './action-create-vpn-connection'
import { ActionCreateVpnConnectionRouteRouter } from './action-create-vpn-connection-route'
import { ActionCreateVpnGatewayRouter } from './action-create-vpn-gateway'
import { ActionDeleteCarrierGatewayRouter } from './action-delete-carrier-gateway'
import { ActionDeleteClientVpnEndpointRouter } from './action-delete-client-vpn-endpoint'
import { ActionDeleteClientVpnRouteRouter } from './action-delete-client-vpn-route'
import { ActionDeleteCoipCidrRouter } from './action-delete-coip-cidr'
import { ActionDeleteCoipPoolRouter } from './action-delete-coip-pool'
import { ActionDeleteCustomerGatewayRouter } from './action-delete-customer-gateway'
import { ActionDeleteDhcpOptionsRouter } from './action-delete-dhcp-options'
import { ActionDeleteEgressOnlyInternetGatewayRouter } from './action-delete-egress-only-internet-gateway'
import { ActionDeleteFleetsRouter } from './action-delete-fleets'
import { ActionDeleteFlowLogsRouter } from './action-delete-flow-logs'
import { ActionDeleteFpgaImageRouter } from './action-delete-fpga-image'
import { ActionDeleteInstanceEventWindowRouter } from './action-delete-instance-event-window'
import { ActionDeleteInternetGatewayRouter } from './action-delete-internet-gateway'
import { ActionDeleteIpamRouter } from './action-delete-ipam'
import { ActionDeleteIpamPoolRouter } from './action-delete-ipam-pool'
import { ActionDeleteIpamResourceDiscoveryRouter } from './action-delete-ipam-resource-discovery'
import { ActionDeleteIpamScopeRouter } from './action-delete-ipam-scope'
import { ActionDeleteKeyPairRouter } from './action-delete-key-pair'
import { ActionDeleteLaunchTemplateRouter } from './action-delete-launch-template'
import { ActionDeleteLaunchTemplateVersionsRouter } from './action-delete-launch-template-versions'
import { ActionDeleteLocalGatewayRouteRouter } from './action-delete-local-gateway-route'
import { ActionDeleteLocalGatewayRouteTableRouter } from './action-delete-local-gateway-route-table'
import { ActionDeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociationRouter } from './action-delete-local-gateway-route-table-virtual-interface-group-association'
import { ActionDeleteLocalGatewayRouteTableVpcAssociationRouter } from './action-delete-local-gateway-route-table-vpc-association'
import { ActionDeleteManagedPrefixListRouter } from './action-delete-managed-prefix-list'
import { ActionDeleteNatGatewayRouter } from './action-delete-nat-gateway'
import { ActionDeleteNetworkAclRouter } from './action-delete-network-acl'
import { ActionDeleteNetworkAclEntryRouter } from './action-delete-network-acl-entry'
import { ActionDeleteNetworkInsightsAccessScopeRouter } from './action-delete-network-insights-access-scope'
import { ActionDeleteNetworkInsightsAccessScopeAnalysisRouter } from './action-delete-network-insights-access-scope-analysis'
import { ActionDeleteNetworkInsightsAnalysisRouter } from './action-delete-network-insights-analysis'
import { ActionDeleteNetworkInsightsPathRouter } from './action-delete-network-insights-path'
import { ActionDeleteNetworkInterfaceRouter } from './action-delete-network-interface'
import { ActionDeleteNetworkInterfacePermissionRouter } from './action-delete-network-interface-permission'
import { ActionDeletePlacementGroupRouter } from './action-delete-placement-group'
import { ActionDeletePublicIpv4PoolRouter } from './action-delete-public-ipv4-pool'
import { ActionDeleteQueuedReservedInstancesRouter } from './action-delete-queued-reserved-instances'
import { ActionDeleteRouteRouter } from './action-delete-route'
import { ActionDeleteRouteTableRouter } from './action-delete-route-table'
import { ActionDeleteSecurityGroupRouter } from './action-delete-security-group'
import { ActionDeleteSnapshotRouter } from './action-delete-snapshot'
import { ActionDeleteSpotDatafeedSubscriptionRouter } from './action-delete-spot-datafeed-subscription'
import { ActionDeleteSubnetRouter } from './action-delete-subnet'
import { ActionDeleteSubnetCidrReservationRouter } from './action-delete-subnet-cidr-reservation'
import { ActionDeleteTagsRouter } from './action-delete-tags'
import { ActionDeleteTrafficMirrorFilterRouter } from './action-delete-traffic-mirror-filter'
import { ActionDeleteTrafficMirrorFilterRuleRouter } from './action-delete-traffic-mirror-filter-rule'
import { ActionDeleteTrafficMirrorSessionRouter } from './action-delete-traffic-mirror-session'
import { ActionDeleteTrafficMirrorTargetRouter } from './action-delete-traffic-mirror-target'
import { ActionDeleteTransitGatewayRouter } from './action-delete-transit-gateway'
import { ActionDeleteTransitGatewayConnectRouter } from './action-delete-transit-gateway-connect'
import { ActionDeleteTransitGatewayConnectPeerRouter } from './action-delete-transit-gateway-connect-peer'
import { ActionDeleteTransitGatewayMulticastDomainRouter } from './action-delete-transit-gateway-multicast-domain'
import { ActionDeleteTransitGatewayPeeringAttachmentRouter } from './action-delete-transit-gateway-peering-attachment'
import { ActionDeleteTransitGatewayPolicyTableRouter } from './action-delete-transit-gateway-policy-table'
import { ActionDeleteTransitGatewayPrefixListReferenceRouter } from './action-delete-transit-gateway-prefix-list-reference'
import { ActionDeleteTransitGatewayRouteRouter } from './action-delete-transit-gateway-route'
import { ActionDeleteTransitGatewayRouteTableRouter } from './action-delete-transit-gateway-route-table'
import { ActionDeleteTransitGatewayRouteTableAnnouncementRouter } from './action-delete-transit-gateway-route-table-announcement'
import { ActionDeleteTransitGatewayVpcAttachmentRouter } from './action-delete-transit-gateway-vpc-attachment'
import { ActionDeleteVerifiedAccessEndpointRouter } from './action-delete-verified-access-endpoint'
import { ActionDeleteVerifiedAccessGroupRouter } from './action-delete-verified-access-group'
import { ActionDeleteVerifiedAccessInstanceRouter } from './action-delete-verified-access-instance'
import { ActionDeleteVerifiedAccessTrustProviderRouter } from './action-delete-verified-access-trust-provider'
import { ActionDeleteVolumeRouter } from './action-delete-volume'
import { ActionDeleteVpcRouter } from './action-delete-vpc'
import { ActionDeleteVpcEndpointConnectionNotificationsRouter } from './action-delete-vpc-endpoint-connection-notifications'
import { ActionDeleteVpcEndpointServiceConfigurationsRouter } from './action-delete-vpc-endpoint-service-configurations'
import { ActionDeleteVpcEndpointsRouter } from './action-delete-vpc-endpoints'
import { ActionDeleteVpcPeeringConnectionRouter } from './action-delete-vpc-peering-connection'
import { ActionDeleteVpnConnectionRouter } from './action-delete-vpn-connection'
import { ActionDeleteVpnConnectionRouteRouter } from './action-delete-vpn-connection-route'
import { ActionDeleteVpnGatewayRouter } from './action-delete-vpn-gateway'
import { ActionDeprovisionByoipCidrRouter } from './action-deprovision-byoip-cidr'
import { ActionDeprovisionIpamPoolCidrRouter } from './action-deprovision-ipam-pool-cidr'
import { ActionDeprovisionPublicIpv4PoolCidrRouter } from './action-deprovision-public-ipv4-pool-cidr'
import { ActionDeregisterImageRouter } from './action-deregister-image'
import { ActionDeregisterInstanceEventNotificationAttributesRouter } from './action-deregister-instance-event-notification-attributes'
import { ActionDeregisterTransitGatewayMulticastGroupMembersRouter } from './action-deregister-transit-gateway-multicast-group-members'
import { ActionDeregisterTransitGatewayMulticastGroupSourcesRouter } from './action-deregister-transit-gateway-multicast-group-sources'
import { ActionDescribeAccountAttributesRouter } from './action-describe-account-attributes'
import { ActionDescribeAddressTransfersRouter } from './action-describe-address-transfers'
import { ActionDescribeAddressesRouter } from './action-describe-addresses'
import { ActionDescribeAddressesAttributeRouter } from './action-describe-addresses-attribute'
import { ActionDescribeAggregateIdFormatRouter } from './action-describe-aggregate-id-format'
import { ActionDescribeAvailabilityZonesRouter } from './action-describe-availability-zones'
import { ActionDescribeAwsNetworkPerformanceMetricSubscriptionsRouter } from './action-describe-aws-network-performance-metric-subscriptions'
import { ActionDescribeBundleTasksRouter } from './action-describe-bundle-tasks'
import { ActionDescribeByoipCidrsRouter } from './action-describe-byoip-cidrs'
import { ActionDescribeCapacityReservationFleetsRouter } from './action-describe-capacity-reservation-fleets'
import { ActionDescribeCapacityReservationsRouter } from './action-describe-capacity-reservations'
import { ActionDescribeCarrierGatewaysRouter } from './action-describe-carrier-gateways'
import { ActionDescribeClassicLinkInstancesRouter } from './action-describe-classic-link-instances'
import { ActionDescribeClientVpnAuthorizationRulesRouter } from './action-describe-client-vpn-authorization-rules'
import { ActionDescribeClientVpnConnectionsRouter } from './action-describe-client-vpn-connections'
import { ActionDescribeClientVpnEndpointsRouter } from './action-describe-client-vpn-endpoints'
import { ActionDescribeClientVpnRoutesRouter } from './action-describe-client-vpn-routes'
import { ActionDescribeClientVpnTargetNetworksRouter } from './action-describe-client-vpn-target-networks'
import { ActionDescribeCoipPoolsRouter } from './action-describe-coip-pools'
import { ActionDescribeConversionTasksRouter } from './action-describe-conversion-tasks'
import { ActionDescribeCustomerGatewaysRouter } from './action-describe-customer-gateways'
import { ActionDescribeDhcpOptionsRouter } from './action-describe-dhcp-options'
import { ActionDescribeEgressOnlyInternetGatewaysRouter } from './action-describe-egress-only-internet-gateways'
import { ActionDescribeElasticGpusRouter } from './action-describe-elastic-gpus'
import { ActionDescribeExportImageTasksRouter } from './action-describe-export-image-tasks'
import { ActionDescribeExportTasksRouter } from './action-describe-export-tasks'
import { ActionDescribeFastLaunchImagesRouter } from './action-describe-fast-launch-images'
import { ActionDescribeFastSnapshotRestoresRouter } from './action-describe-fast-snapshot-restores'
import { ActionDescribeFleetHistoryRouter } from './action-describe-fleet-history'
import { ActionDescribeFleetInstancesRouter } from './action-describe-fleet-instances'
import { ActionDescribeFleetsRouter } from './action-describe-fleets'
import { ActionDescribeFlowLogsRouter } from './action-describe-flow-logs'
import { ActionDescribeFpgaImageAttributeRouter } from './action-describe-fpga-image-attribute'
import { ActionDescribeFpgaImagesRouter } from './action-describe-fpga-images'
import { ActionDescribeHostReservationOfferingsRouter } from './action-describe-host-reservation-offerings'
import { ActionDescribeHostReservationsRouter } from './action-describe-host-reservations'
import { ActionDescribeHostsRouter } from './action-describe-hosts'
import { ActionDescribeIamInstanceProfileAssociationsRouter } from './action-describe-iam-instance-profile-associations'
import { ActionDescribeIdFormatRouter } from './action-describe-id-format'
import { ActionDescribeIdentityIdFormatRouter } from './action-describe-identity-id-format'
import { ActionDescribeImageAttributeRouter } from './action-describe-image-attribute'
import { ActionDescribeImagesRouter } from './action-describe-images'
import { ActionDescribeImportImageTasksRouter } from './action-describe-import-image-tasks'
import { ActionDescribeImportSnapshotTasksRouter } from './action-describe-import-snapshot-tasks'
import { ActionDescribeInstanceAttributeRouter } from './action-describe-instance-attribute'
import { ActionDescribeInstanceCreditSpecificationsRouter } from './action-describe-instance-credit-specifications'
import { ActionDescribeInstanceEventNotificationAttributesRouter } from './action-describe-instance-event-notification-attributes'
import { ActionDescribeInstanceEventWindowsRouter } from './action-describe-instance-event-windows'
import { ActionDescribeInstanceStatusRouter } from './action-describe-instance-status'
import { ActionDescribeInstanceTypeOfferingsRouter } from './action-describe-instance-type-offerings'
import { ActionDescribeInstanceTypesRouter } from './action-describe-instance-types'
import { ActionDescribeInstancesRouter } from './action-describe-instances'
import { ActionDescribeInternetGatewaysRouter } from './action-describe-internet-gateways'
import { ActionDescribeIpamPoolsRouter } from './action-describe-ipam-pools'
import { ActionDescribeIpamResourceDiscoveriesRouter } from './action-describe-ipam-resource-discoveries'
import { ActionDescribeIpamResourceDiscoveryAssociationsRouter } from './action-describe-ipam-resource-discovery-associations'
import { ActionDescribeIpamScopesRouter } from './action-describe-ipam-scopes'
import { ActionDescribeIpamsRouter } from './action-describe-ipams'
import { ActionDescribeIpv6PoolsRouter } from './action-describe-ipv6-pools'
import { ActionDescribeKeyPairsRouter } from './action-describe-key-pairs'
import { ActionDescribeLaunchTemplateVersionsRouter } from './action-describe-launch-template-versions'
import { ActionDescribeLaunchTemplatesRouter } from './action-describe-launch-templates'
import { ActionDescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsRouter } from './action-describe-local-gateway-route-table-virtual-interface-group-associations'
import { ActionDescribeLocalGatewayRouteTableVpcAssociationsRouter } from './action-describe-local-gateway-route-table-vpc-associations'
import { ActionDescribeLocalGatewayRouteTablesRouter } from './action-describe-local-gateway-route-tables'
import { ActionDescribeLocalGatewayVirtualInterfaceGroupsRouter } from './action-describe-local-gateway-virtual-interface-groups'
import { ActionDescribeLocalGatewayVirtualInterfacesRouter } from './action-describe-local-gateway-virtual-interfaces'
import { ActionDescribeLocalGatewaysRouter } from './action-describe-local-gateways'
import { ActionDescribeManagedPrefixListsRouter } from './action-describe-managed-prefix-lists'
import { ActionDescribeMovingAddressesRouter } from './action-describe-moving-addresses'
import { ActionDescribeNatGatewaysRouter } from './action-describe-nat-gateways'
import { ActionDescribeNetworkAclsRouter } from './action-describe-network-acls'
import { ActionDescribeNetworkInsightsAccessScopeAnalysesRouter } from './action-describe-network-insights-access-scope-analyses'
import { ActionDescribeNetworkInsightsAccessScopesRouter } from './action-describe-network-insights-access-scopes'
import { ActionDescribeNetworkInsightsAnalysesRouter } from './action-describe-network-insights-analyses'
import { ActionDescribeNetworkInsightsPathsRouter } from './action-describe-network-insights-paths'
import { ActionDescribeNetworkInterfaceAttributeRouter } from './action-describe-network-interface-attribute'
import { ActionDescribeNetworkInterfacePermissionsRouter } from './action-describe-network-interface-permissions'
import { ActionDescribeNetworkInterfacesRouter } from './action-describe-network-interfaces'
import { ActionDescribePlacementGroupsRouter } from './action-describe-placement-groups'
import { ActionDescribePrefixListsRouter } from './action-describe-prefix-lists'
import { ActionDescribePrincipalIdFormatRouter } from './action-describe-principal-id-format'
import { ActionDescribePublicIpv4PoolsRouter } from './action-describe-public-ipv4-pools'
import { ActionDescribeRegionsRouter } from './action-describe-regions'
import { ActionDescribeReplaceRootVolumeTasksRouter } from './action-describe-replace-root-volume-tasks'
import { ActionDescribeReservedInstancesRouter } from './action-describe-reserved-instances'
import { ActionDescribeReservedInstancesListingsRouter } from './action-describe-reserved-instances-listings'
import { ActionDescribeReservedInstancesModificationsRouter } from './action-describe-reserved-instances-modifications'
import { ActionDescribeReservedInstancesOfferingsRouter } from './action-describe-reserved-instances-offerings'
import { ActionDescribeRouteTablesRouter } from './action-describe-route-tables'
import { ActionDescribeScheduledInstanceAvailabilityRouter } from './action-describe-scheduled-instance-availability'
import { ActionDescribeScheduledInstancesRouter } from './action-describe-scheduled-instances'
import { ActionDescribeSecurityGroupReferencesRouter } from './action-describe-security-group-references'
import { ActionDescribeSecurityGroupRulesRouter } from './action-describe-security-group-rules'
import { ActionDescribeSecurityGroupsRouter } from './action-describe-security-groups'
import { ActionDescribeSnapshotAttributeRouter } from './action-describe-snapshot-attribute'
import { ActionDescribeSnapshotTierStatusRouter } from './action-describe-snapshot-tier-status'
import { ActionDescribeSnapshotsRouter } from './action-describe-snapshots'
import { ActionDescribeSpotDatafeedSubscriptionRouter } from './action-describe-spot-datafeed-subscription'
import { ActionDescribeSpotFleetInstancesRouter } from './action-describe-spot-fleet-instances'
import { ActionDescribeSpotFleetRequestHistoryRouter } from './action-describe-spot-fleet-request-history'
import { ActionDescribeSpotFleetRequestsRouter } from './action-describe-spot-fleet-requests'
import { ActionDescribeSpotInstanceRequestsRouter } from './action-describe-spot-instance-requests'
import { ActionDescribeSpotPriceHistoryRouter } from './action-describe-spot-price-history'
import { ActionDescribeStaleSecurityGroupsRouter } from './action-describe-stale-security-groups'
import { ActionDescribeStoreImageTasksRouter } from './action-describe-store-image-tasks'
import { ActionDescribeSubnetsRouter } from './action-describe-subnets'
import { ActionDescribeTagsRouter } from './action-describe-tags'
import { ActionDescribeTrafficMirrorFiltersRouter } from './action-describe-traffic-mirror-filters'
import { ActionDescribeTrafficMirrorSessionsRouter } from './action-describe-traffic-mirror-sessions'
import { ActionDescribeTrafficMirrorTargetsRouter } from './action-describe-traffic-mirror-targets'
import { ActionDescribeTransitGatewayAttachmentsRouter } from './action-describe-transit-gateway-attachments'
import { ActionDescribeTransitGatewayConnectPeersRouter } from './action-describe-transit-gateway-connect-peers'
import { ActionDescribeTransitGatewayConnectsRouter } from './action-describe-transit-gateway-connects'
import { ActionDescribeTransitGatewayMulticastDomainsRouter } from './action-describe-transit-gateway-multicast-domains'
import { ActionDescribeTransitGatewayPeeringAttachmentsRouter } from './action-describe-transit-gateway-peering-attachments'
import { ActionDescribeTransitGatewayPolicyTablesRouter } from './action-describe-transit-gateway-policy-tables'
import { ActionDescribeTransitGatewayRouteTableAnnouncementsRouter } from './action-describe-transit-gateway-route-table-announcements'
import { ActionDescribeTransitGatewayRouteTablesRouter } from './action-describe-transit-gateway-route-tables'
import { ActionDescribeTransitGatewayVpcAttachmentsRouter } from './action-describe-transit-gateway-vpc-attachments'
import { ActionDescribeTransitGatewaysRouter } from './action-describe-transit-gateways'
import { ActionDescribeTrunkInterfaceAssociationsRouter } from './action-describe-trunk-interface-associations'
import { ActionDescribeVerifiedAccessEndpointsRouter } from './action-describe-verified-access-endpoints'
import { ActionDescribeVerifiedAccessGroupsRouter } from './action-describe-verified-access-groups'
import { ActionDescribeVerifiedAccessInstanceLoggingConfigurationsRouter } from './action-describe-verified-access-instance-logging-configurations'
import { ActionDescribeVerifiedAccessInstancesRouter } from './action-describe-verified-access-instances'
import { ActionDescribeVerifiedAccessTrustProvidersRouter } from './action-describe-verified-access-trust-providers'
import { ActionDescribeVolumeAttributeRouter } from './action-describe-volume-attribute'
import { ActionDescribeVolumeStatusRouter } from './action-describe-volume-status'
import { ActionDescribeVolumesRouter } from './action-describe-volumes'
import { ActionDescribeVolumesModificationsRouter } from './action-describe-volumes-modifications'
import { ActionDescribeVpcAttributeRouter } from './action-describe-vpc-attribute'
import { ActionDescribeVpcClassicLinkRouter } from './action-describe-vpc-classic-link'
import { ActionDescribeVpcClassicLinkDnsSupportRouter } from './action-describe-vpc-classic-link-dns-support'
import { ActionDescribeVpcEndpointConnectionNotificationsRouter } from './action-describe-vpc-endpoint-connection-notifications'
import { ActionDescribeVpcEndpointConnectionsRouter } from './action-describe-vpc-endpoint-connections'
import { ActionDescribeVpcEndpointServiceConfigurationsRouter } from './action-describe-vpc-endpoint-service-configurations'
import { ActionDescribeVpcEndpointServicePermissionsRouter } from './action-describe-vpc-endpoint-service-permissions'
import { ActionDescribeVpcEndpointServicesRouter } from './action-describe-vpc-endpoint-services'
import { ActionDescribeVpcEndpointsRouter } from './action-describe-vpc-endpoints'
import { ActionDescribeVpcPeeringConnectionsRouter } from './action-describe-vpc-peering-connections'
import { ActionDescribeVpcsRouter } from './action-describe-vpcs'
import { ActionDescribeVpnConnectionsRouter } from './action-describe-vpn-connections'
import { ActionDescribeVpnGatewaysRouter } from './action-describe-vpn-gateways'
import { ActionDetachClassicLinkVpcRouter } from './action-detach-classic-link-vpc'
import { ActionDetachInternetGatewayRouter } from './action-detach-internet-gateway'
import { ActionDetachNetworkInterfaceRouter } from './action-detach-network-interface'
import { ActionDetachVerifiedAccessTrustProviderRouter } from './action-detach-verified-access-trust-provider'
import { ActionDetachVolumeRouter } from './action-detach-volume'
import { ActionDetachVpnGatewayRouter } from './action-detach-vpn-gateway'
import { ActionDisableAddressTransferRouter } from './action-disable-address-transfer'
import { ActionDisableAwsNetworkPerformanceMetricSubscriptionRouter } from './action-disable-aws-network-performance-metric-subscription'
import { ActionDisableEbsEncryptionByDefaultRouter } from './action-disable-ebs-encryption-by-default'
import { ActionDisableFastLaunchRouter } from './action-disable-fast-launch'
import { ActionDisableFastSnapshotRestoresRouter } from './action-disable-fast-snapshot-restores'
import { ActionDisableImageDeprecationRouter } from './action-disable-image-deprecation'
import { ActionDisableIpamOrganizationAdminAccountRouter } from './action-disable-ipam-organization-admin-account'
import { ActionDisableSerialConsoleAccessRouter } from './action-disable-serial-console-access'
import { ActionDisableTransitGatewayRouteTablePropagationRouter } from './action-disable-transit-gateway-route-table-propagation'
import { ActionDisableVgwRoutePropagationRouter } from './action-disable-vgw-route-propagation'
import { ActionDisableVpcClassicLinkRouter } from './action-disable-vpc-classic-link'
import { ActionDisableVpcClassicLinkDnsSupportRouter } from './action-disable-vpc-classic-link-dns-support'
import { ActionDisassociateAddressRouter } from './action-disassociate-address'
import { ActionDisassociateClientVpnTargetNetworkRouter } from './action-disassociate-client-vpn-target-network'
import { ActionDisassociateEnclaveCertificateIamRoleRouter } from './action-disassociate-enclave-certificate-iam-role'
import { ActionDisassociateIamInstanceProfileRouter } from './action-disassociate-iam-instance-profile'
import { ActionDisassociateInstanceEventWindowRouter } from './action-disassociate-instance-event-window'
import { ActionDisassociateIpamResourceDiscoveryRouter } from './action-disassociate-ipam-resource-discovery'
import { ActionDisassociateNatGatewayAddressRouter } from './action-disassociate-nat-gateway-address'
import { ActionDisassociateRouteTableRouter } from './action-disassociate-route-table'
import { ActionDisassociateSubnetCidrBlockRouter } from './action-disassociate-subnet-cidr-block'
import { ActionDisassociateTransitGatewayMulticastDomainRouter } from './action-disassociate-transit-gateway-multicast-domain'
import { ActionDisassociateTransitGatewayPolicyTableRouter } from './action-disassociate-transit-gateway-policy-table'
import { ActionDisassociateTransitGatewayRouteTableRouter } from './action-disassociate-transit-gateway-route-table'
import { ActionDisassociateTrunkInterfaceRouter } from './action-disassociate-trunk-interface'
import { ActionDisassociateVpcCidrBlockRouter } from './action-disassociate-vpc-cidr-block'
import { ActionEnableAddressTransferRouter } from './action-enable-address-transfer'
import { ActionEnableAwsNetworkPerformanceMetricSubscriptionRouter } from './action-enable-aws-network-performance-metric-subscription'
import { ActionEnableEbsEncryptionByDefaultRouter } from './action-enable-ebs-encryption-by-default'
import { ActionEnableFastLaunchRouter } from './action-enable-fast-launch'
import { ActionEnableFastSnapshotRestoresRouter } from './action-enable-fast-snapshot-restores'
import { ActionEnableImageDeprecationRouter } from './action-enable-image-deprecation'
import { ActionEnableIpamOrganizationAdminAccountRouter } from './action-enable-ipam-organization-admin-account'
import { ActionEnableReachabilityAnalyzerOrganizationSharingRouter } from './action-enable-reachability-analyzer-organization-sharing'
import { ActionEnableSerialConsoleAccessRouter } from './action-enable-serial-console-access'
import { ActionEnableTransitGatewayRouteTablePropagationRouter } from './action-enable-transit-gateway-route-table-propagation'
import { ActionEnableVgwRoutePropagationRouter } from './action-enable-vgw-route-propagation'
import { ActionEnableVolumeIORouter } from './action-enable-volume-io'
import { ActionEnableVpcClassicLinkRouter } from './action-enable-vpc-classic-link'
import { ActionEnableVpcClassicLinkDnsSupportRouter } from './action-enable-vpc-classic-link-dns-support'
import { ActionExportClientVpnClientCertificateRevocationListRouter } from './action-export-client-vpn-client-certificate-revocation-list'
import { ActionExportClientVpnClientConfigurationRouter } from './action-export-client-vpn-client-configuration'
import { ActionExportImageRouter } from './action-export-image'
import { ActionExportTransitGatewayRoutesRouter } from './action-export-transit-gateway-routes'
import { ActionGetAssociatedEnclaveCertificateIamRolesRouter } from './action-get-associated-enclave-certificate-iam-roles'
import { ActionGetAssociatedIpv6PoolCidrsRouter } from './action-get-associated-ipv6-pool-cidrs'
import { ActionGetAwsNetworkPerformanceDataRouter } from './action-get-aws-network-performance-data'
import { ActionGetCapacityReservationUsageRouter } from './action-get-capacity-reservation-usage'
import { ActionGetCoipPoolUsageRouter } from './action-get-coip-pool-usage'
import { ActionGetConsoleOutputRouter } from './action-get-console-output'
import { ActionGetConsoleScreenshotRouter } from './action-get-console-screenshot'
import { ActionGetDefaultCreditSpecificationRouter } from './action-get-default-credit-specification'
import { ActionGetEbsDefaultKmsKeyIdRouter } from './action-get-ebs-default-kms-key-id'
import { ActionGetEbsEncryptionByDefaultRouter } from './action-get-ebs-encryption-by-default'
import { ActionGetFlowLogsIntegrationTemplateRouter } from './action-get-flow-logs-integration-template'
import { ActionGetGroupsForCapacityReservationRouter } from './action-get-groups-for-capacity-reservation'
import { ActionGetHostReservationPurchasePreviewRouter } from './action-get-host-reservation-purchase-preview'
import { ActionGetInstanceTypesFromInstanceRequirementsRouter } from './action-get-instance-types-from-instance-requirements'
import { ActionGetInstanceUefiDataRouter } from './action-get-instance-uefi-data'
import { ActionGetIpamAddressHistoryRouter } from './action-get-ipam-address-history'
import { ActionGetIpamDiscoveredAccountsRouter } from './action-get-ipam-discovered-accounts'
import { ActionGetIpamDiscoveredResourceCidrsRouter } from './action-get-ipam-discovered-resource-cidrs'
import { ActionGetIpamPoolAllocationsRouter } from './action-get-ipam-pool-allocations'
import { ActionGetIpamPoolCidrsRouter } from './action-get-ipam-pool-cidrs'
import { ActionGetIpamResourceCidrsRouter } from './action-get-ipam-resource-cidrs'
import { ActionGetLaunchTemplateDataRouter } from './action-get-launch-template-data'
import { ActionGetManagedPrefixListAssociationsRouter } from './action-get-managed-prefix-list-associations'
import { ActionGetManagedPrefixListEntriesRouter } from './action-get-managed-prefix-list-entries'
import { ActionGetNetworkInsightsAccessScopeAnalysisFindingsRouter } from './action-get-network-insights-access-scope-analysis-findings'
import { ActionGetNetworkInsightsAccessScopeContentRouter } from './action-get-network-insights-access-scope-content'
import { ActionGetPasswordDataRouter } from './action-get-password-data'
import { ActionGetReservedInstancesExchangeQuoteRouter } from './action-get-reserved-instances-exchange-quote'
import { ActionGetSerialConsoleAccessStatusRouter } from './action-get-serial-console-access-status'
import { ActionGetSpotPlacementScoresRouter } from './action-get-spot-placement-scores'
import { ActionGetSubnetCidrReservationsRouter } from './action-get-subnet-cidr-reservations'
import { ActionGetTransitGatewayAttachmentPropagationsRouter } from './action-get-transit-gateway-attachment-propagations'
import { ActionGetTransitGatewayMulticastDomainAssociationsRouter } from './action-get-transit-gateway-multicast-domain-associations'
import { ActionGetTransitGatewayPolicyTableAssociationsRouter } from './action-get-transit-gateway-policy-table-associations'
import { ActionGetTransitGatewayPolicyTableEntriesRouter } from './action-get-transit-gateway-policy-table-entries'
import { ActionGetTransitGatewayPrefixListReferencesRouter } from './action-get-transit-gateway-prefix-list-references'
import { ActionGetTransitGatewayRouteTableAssociationsRouter } from './action-get-transit-gateway-route-table-associations'
import { ActionGetTransitGatewayRouteTablePropagationsRouter } from './action-get-transit-gateway-route-table-propagations'
import { ActionGetVerifiedAccessEndpointPolicyRouter } from './action-get-verified-access-endpoint-policy'
import { ActionGetVerifiedAccessGroupPolicyRouter } from './action-get-verified-access-group-policy'
import { ActionGetVpnConnectionDeviceSampleConfigurationRouter } from './action-get-vpn-connection-device-sample-configuration'
import { ActionGetVpnConnectionDeviceTypesRouter } from './action-get-vpn-connection-device-types'
import { ActionGetVpnTunnelReplacementStatusRouter } from './action-get-vpn-tunnel-replacement-status'
import { ActionImportClientVpnClientCertificateRevocationListRouter } from './action-import-client-vpn-client-certificate-revocation-list'
import { ActionImportImageRouter } from './action-import-image'
import { ActionImportInstanceRouter } from './action-import-instance'
import { ActionImportKeyPairRouter } from './action-import-key-pair'
import { ActionImportSnapshotRouter } from './action-import-snapshot'
import { ActionImportVolumeRouter } from './action-import-volume'
import { ActionListImagesInRecycleBinRouter } from './action-list-images-in-recycle-bin'
import { ActionListSnapshotsInRecycleBinRouter } from './action-list-snapshots-in-recycle-bin'
import { ActionModifyAddressAttributeRouter } from './action-modify-address-attribute'
import { ActionModifyAvailabilityZoneGroupRouter } from './action-modify-availability-zone-group'
import { ActionModifyCapacityReservationRouter } from './action-modify-capacity-reservation'
import { ActionModifyCapacityReservationFleetRouter } from './action-modify-capacity-reservation-fleet'
import { ActionModifyClientVpnEndpointRouter } from './action-modify-client-vpn-endpoint'
import { ActionModifyDefaultCreditSpecificationRouter } from './action-modify-default-credit-specification'
import { ActionModifyEbsDefaultKmsKeyIdRouter } from './action-modify-ebs-default-kms-key-id'
import { ActionModifyFleetRouter } from './action-modify-fleet'
import { ActionModifyFpgaImageAttributeRouter } from './action-modify-fpga-image-attribute'
import { ActionModifyHostsRouter } from './action-modify-hosts'
import { ActionModifyIdFormatRouter } from './action-modify-id-format'
import { ActionModifyIdentityIdFormatRouter } from './action-modify-identity-id-format'
import { ActionModifyImageAttributeRouter } from './action-modify-image-attribute'
import { ActionModifyInstanceAttributeRouter } from './action-modify-instance-attribute'
import { ActionModifyInstanceCapacityReservationAttributesRouter } from './action-modify-instance-capacity-reservation-attributes'
import { ActionModifyInstanceCreditSpecificationRouter } from './action-modify-instance-credit-specification'
import { ActionModifyInstanceEventStartTimeRouter } from './action-modify-instance-event-start-time'
import { ActionModifyInstanceEventWindowRouter } from './action-modify-instance-event-window'
import { ActionModifyInstanceMaintenanceOptionsRouter } from './action-modify-instance-maintenance-options'
import { ActionModifyInstanceMetadataOptionsRouter } from './action-modify-instance-metadata-options'
import { ActionModifyInstancePlacementRouter } from './action-modify-instance-placement'
import { ActionModifyIpamRouter } from './action-modify-ipam'
import { ActionModifyIpamPoolRouter } from './action-modify-ipam-pool'
import { ActionModifyIpamResourceCidrRouter } from './action-modify-ipam-resource-cidr'
import { ActionModifyIpamResourceDiscoveryRouter } from './action-modify-ipam-resource-discovery'
import { ActionModifyIpamScopeRouter } from './action-modify-ipam-scope'
import { ActionModifyLaunchTemplateRouter } from './action-modify-launch-template'
import { ActionModifyLocalGatewayRouteRouter } from './action-modify-local-gateway-route'
import { ActionModifyManagedPrefixListRouter } from './action-modify-managed-prefix-list'
import { ActionModifyNetworkInterfaceAttributeRouter } from './action-modify-network-interface-attribute'
import { ActionModifyPrivateDnsNameOptionsRouter } from './action-modify-private-dns-name-options'
import { ActionModifyReservedInstancesRouter } from './action-modify-reserved-instances'
import { ActionModifySecurityGroupRulesRouter } from './action-modify-security-group-rules'
import { ActionModifySnapshotAttributeRouter } from './action-modify-snapshot-attribute'
import { ActionModifySnapshotTierRouter } from './action-modify-snapshot-tier'
import { ActionModifySpotFleetRequestRouter } from './action-modify-spot-fleet-request'
import { ActionModifySubnetAttributeRouter } from './action-modify-subnet-attribute'
import { ActionModifyTrafficMirrorFilterNetworkServicesRouter } from './action-modify-traffic-mirror-filter-network-services'
import { ActionModifyTrafficMirrorFilterRuleRouter } from './action-modify-traffic-mirror-filter-rule'
import { ActionModifyTrafficMirrorSessionRouter } from './action-modify-traffic-mirror-session'
import { ActionModifyTransitGatewayRouter } from './action-modify-transit-gateway'
import { ActionModifyTransitGatewayPrefixListReferenceRouter } from './action-modify-transit-gateway-prefix-list-reference'
import { ActionModifyTransitGatewayVpcAttachmentRouter } from './action-modify-transit-gateway-vpc-attachment'
import { ActionModifyVerifiedAccessEndpointRouter } from './action-modify-verified-access-endpoint'
import { ActionModifyVerifiedAccessEndpointPolicyRouter } from './action-modify-verified-access-endpoint-policy'
import { ActionModifyVerifiedAccessGroupRouter } from './action-modify-verified-access-group'
import { ActionModifyVerifiedAccessGroupPolicyRouter } from './action-modify-verified-access-group-policy'
import { ActionModifyVerifiedAccessInstanceRouter } from './action-modify-verified-access-instance'
import { ActionModifyVerifiedAccessInstanceLoggingConfigurationRouter } from './action-modify-verified-access-instance-logging-configuration'
import { ActionModifyVerifiedAccessTrustProviderRouter } from './action-modify-verified-access-trust-provider'
import { ActionModifyVolumeRouter } from './action-modify-volume'
import { ActionModifyVolumeAttributeRouter } from './action-modify-volume-attribute'
import { ActionModifyVpcAttributeRouter } from './action-modify-vpc-attribute'
import { ActionModifyVpcEndpointRouter } from './action-modify-vpc-endpoint'
import { ActionModifyVpcEndpointConnectionNotificationRouter } from './action-modify-vpc-endpoint-connection-notification'
import { ActionModifyVpcEndpointServiceConfigurationRouter } from './action-modify-vpc-endpoint-service-configuration'
import { ActionModifyVpcEndpointServicePayerResponsibilityRouter } from './action-modify-vpc-endpoint-service-payer-responsibility'
import { ActionModifyVpcEndpointServicePermissionsRouter } from './action-modify-vpc-endpoint-service-permissions'
import { ActionModifyVpcPeeringConnectionOptionsRouter } from './action-modify-vpc-peering-connection-options'
import { ActionModifyVpcTenancyRouter } from './action-modify-vpc-tenancy'
import { ActionModifyVpnConnectionRouter } from './action-modify-vpn-connection'
import { ActionModifyVpnConnectionOptionsRouter } from './action-modify-vpn-connection-options'
import { ActionModifyVpnTunnelCertificateRouter } from './action-modify-vpn-tunnel-certificate'
import { ActionModifyVpnTunnelOptionsRouter } from './action-modify-vpn-tunnel-options'
import { ActionMonitorInstancesRouter } from './action-monitor-instances'
import { ActionMoveAddressToVpcRouter } from './action-move-address-to-vpc'
import { ActionMoveByoipCidrToIpamRouter } from './action-move-byoip-cidr-to-ipam'
import { ActionProvisionByoipCidrRouter } from './action-provision-byoip-cidr'
import { ActionProvisionIpamPoolCidrRouter } from './action-provision-ipam-pool-cidr'
import { ActionProvisionPublicIpv4PoolCidrRouter } from './action-provision-public-ipv4-pool-cidr'
import { ActionPurchaseHostReservationRouter } from './action-purchase-host-reservation'
import { ActionPurchaseReservedInstancesOfferingRouter } from './action-purchase-reserved-instances-offering'
import { ActionPurchaseScheduledInstancesRouter } from './action-purchase-scheduled-instances'
import { ActionRebootInstancesRouter } from './action-reboot-instances'
import { ActionRegisterImageRouter } from './action-register-image'
import { ActionRegisterInstanceEventNotificationAttributesRouter } from './action-register-instance-event-notification-attributes'
import { ActionRegisterTransitGatewayMulticastGroupMembersRouter } from './action-register-transit-gateway-multicast-group-members'
import { ActionRegisterTransitGatewayMulticastGroupSourcesRouter } from './action-register-transit-gateway-multicast-group-sources'
import { ActionRejectTransitGatewayMulticastDomainAssociationsRouter } from './action-reject-transit-gateway-multicast-domain-associations'
import { ActionRejectTransitGatewayPeeringAttachmentRouter } from './action-reject-transit-gateway-peering-attachment'
import { ActionRejectTransitGatewayVpcAttachmentRouter } from './action-reject-transit-gateway-vpc-attachment'
import { ActionRejectVpcEndpointConnectionsRouter } from './action-reject-vpc-endpoint-connections'
import { ActionRejectVpcPeeringConnectionRouter } from './action-reject-vpc-peering-connection'
import { ActionReleaseAddressRouter } from './action-release-address'
import { ActionReleaseHostsRouter } from './action-release-hosts'
import { ActionReleaseIpamPoolAllocationRouter } from './action-release-ipam-pool-allocation'
import { ActionReplaceIamInstanceProfileAssociationRouter } from './action-replace-iam-instance-profile-association'
import { ActionReplaceNetworkAclAssociationRouter } from './action-replace-network-acl-association'
import { ActionReplaceNetworkAclEntryRouter } from './action-replace-network-acl-entry'
import { ActionReplaceRouteRouter } from './action-replace-route'
import { ActionReplaceRouteTableAssociationRouter } from './action-replace-route-table-association'
import { ActionReplaceTransitGatewayRouteRouter } from './action-replace-transit-gateway-route'
import { ActionReplaceVpnTunnelRouter } from './action-replace-vpn-tunnel'
import { ActionReportInstanceStatusRouter } from './action-report-instance-status'
import { ActionRequestSpotFleetRouter } from './action-request-spot-fleet'
import { ActionRequestSpotInstancesRouter } from './action-request-spot-instances'
import { ActionResetAddressAttributeRouter } from './action-reset-address-attribute'
import { ActionResetEbsDefaultKmsKeyIdRouter } from './action-reset-ebs-default-kms-key-id'
import { ActionResetFpgaImageAttributeRouter } from './action-reset-fpga-image-attribute'
import { ActionResetImageAttributeRouter } from './action-reset-image-attribute'
import { ActionResetInstanceAttributeRouter } from './action-reset-instance-attribute'
import { ActionResetNetworkInterfaceAttributeRouter } from './action-reset-network-interface-attribute'
import { ActionResetSnapshotAttributeRouter } from './action-reset-snapshot-attribute'
import { ActionRestoreAddressToClassicRouter } from './action-restore-address-to-classic'
import { ActionRestoreImageFromRecycleBinRouter } from './action-restore-image-from-recycle-bin'
import { ActionRestoreManagedPrefixListVersionRouter } from './action-restore-managed-prefix-list-version'
import { ActionRestoreSnapshotFromRecycleBinRouter } from './action-restore-snapshot-from-recycle-bin'
import { ActionRestoreSnapshotTierRouter } from './action-restore-snapshot-tier'
import { ActionRevokeClientVpnIngressRouter } from './action-revoke-client-vpn-ingress'
import { ActionRevokeSecurityGroupEgressRouter } from './action-revoke-security-group-egress'
import { ActionRevokeSecurityGroupIngressRouter } from './action-revoke-security-group-ingress'
import { ActionRunInstancesRouter } from './action-run-instances'
import { ActionRunScheduledInstancesRouter } from './action-run-scheduled-instances'
import { ActionSearchLocalGatewayRoutesRouter } from './action-search-local-gateway-routes'
import { ActionSearchTransitGatewayMulticastGroupsRouter } from './action-search-transit-gateway-multicast-groups'
import { ActionSearchTransitGatewayRoutesRouter } from './action-search-transit-gateway-routes'
import { ActionSendDiagnosticInterruptRouter } from './action-send-diagnostic-interrupt'
import { ActionStartInstancesRouter } from './action-start-instances'
import { ActionStartNetworkInsightsAccessScopeAnalysisRouter } from './action-start-network-insights-access-scope-analysis'
import { ActionStartNetworkInsightsAnalysisRouter } from './action-start-network-insights-analysis'
import { ActionStartVpcEndpointServicePrivateDnsVerificationRouter } from './action-start-vpc-endpoint-service-private-dns-verification'
import { ActionStopInstancesRouter } from './action-stop-instances'
import { ActionTerminateClientVpnConnectionsRouter } from './action-terminate-client-vpn-connections'
import { ActionTerminateInstancesRouter } from './action-terminate-instances'
import { ActionUnassignIpv6AddressesRouter } from './action-unassign-ipv6-addresses'
import { ActionUnassignPrivateIpAddressesRouter } from './action-unassign-private-ip-addresses'
import { ActionUnassignPrivateNatGatewayAddressRouter } from './action-unassign-private-nat-gateway-address'
import { ActionUnmonitorInstancesRouter } from './action-unmonitor-instances'
import { ActionUpdateSecurityGroupRuleDescriptionsEgressRouter } from './action-update-security-group-rule-descriptions-egress'
import { ActionUpdateSecurityGroupRuleDescriptionsIngressRouter } from './action-update-security-group-rule-descriptions-ingress'
import { ActionWithdrawByoipCidrRouter } from './action-withdraw-byoip-cidr'

const t = initTRPC.create()

export const appRouter = t.router({
  ActionAcceptAddressTransfer: ActionAcceptAddressTransferRouter,
  ActionAcceptReservedInstancesExchangeQuote: ActionAcceptReservedInstancesExchangeQuoteRouter,
  ActionAcceptTransitGatewayMulticastDomainAssociations:
    ActionAcceptTransitGatewayMulticastDomainAssociationsRouter,
  ActionAcceptTransitGatewayPeeringAttachment: ActionAcceptTransitGatewayPeeringAttachmentRouter,
  ActionAcceptTransitGatewayVpcAttachment: ActionAcceptTransitGatewayVpcAttachmentRouter,
  ActionAcceptVpcEndpointConnections: ActionAcceptVpcEndpointConnectionsRouter,
  ActionAcceptVpcPeeringConnection: ActionAcceptVpcPeeringConnectionRouter,
  ActionAdvertiseByoipCidr: ActionAdvertiseByoipCidrRouter,
  ActionAllocateAddress: ActionAllocateAddressRouter,
  ActionAllocateHosts: ActionAllocateHostsRouter,
  ActionAllocateIpamPoolCidr: ActionAllocateIpamPoolCidrRouter,
  ActionApplySecurityGroupsToClientVpnTargetNetwork:
    ActionApplySecurityGroupsToClientVpnTargetNetworkRouter,
  ActionAssignIpv6Addresses: ActionAssignIpv6AddressesRouter,
  ActionAssignPrivateIpAddresses: ActionAssignPrivateIpAddressesRouter,
  ActionAssignPrivateNatGatewayAddress: ActionAssignPrivateNatGatewayAddressRouter,
  ActionAssociateAddress: ActionAssociateAddressRouter,
  ActionAssociateClientVpnTargetNetwork: ActionAssociateClientVpnTargetNetworkRouter,
  ActionAssociateDhcpOptions: ActionAssociateDhcpOptionsRouter,
  ActionAssociateEnclaveCertificateIamRole: ActionAssociateEnclaveCertificateIamRoleRouter,
  ActionAssociateIamInstanceProfile: ActionAssociateIamInstanceProfileRouter,
  ActionAssociateInstanceEventWindow: ActionAssociateInstanceEventWindowRouter,
  ActionAssociateIpamResourceDiscovery: ActionAssociateIpamResourceDiscoveryRouter,
  ActionAssociateNatGatewayAddress: ActionAssociateNatGatewayAddressRouter,
  ActionAssociateRouteTable: ActionAssociateRouteTableRouter,
  ActionAssociateSubnetCidrBlock: ActionAssociateSubnetCidrBlockRouter,
  ActionAssociateTransitGatewayMulticastDomain: ActionAssociateTransitGatewayMulticastDomainRouter,
  ActionAssociateTransitGatewayPolicyTable: ActionAssociateTransitGatewayPolicyTableRouter,
  ActionAssociateTransitGatewayRouteTable: ActionAssociateTransitGatewayRouteTableRouter,
  ActionAssociateTrunkInterface: ActionAssociateTrunkInterfaceRouter,
  ActionAssociateVpcCidrBlock: ActionAssociateVpcCidrBlockRouter,
  ActionAttachClassicLinkVpc: ActionAttachClassicLinkVpcRouter,
  ActionAttachInternetGateway: ActionAttachInternetGatewayRouter,
  ActionAttachNetworkInterface: ActionAttachNetworkInterfaceRouter,
  ActionAttachVerifiedAccessTrustProvider: ActionAttachVerifiedAccessTrustProviderRouter,
  ActionAttachVolume: ActionAttachVolumeRouter,
  ActionAttachVpnGateway: ActionAttachVpnGatewayRouter,
  ActionAuthorizeClientVpnIngress: ActionAuthorizeClientVpnIngressRouter,
  ActionAuthorizeSecurityGroupEgress: ActionAuthorizeSecurityGroupEgressRouter,
  ActionAuthorizeSecurityGroupIngress: ActionAuthorizeSecurityGroupIngressRouter,
  ActionBundleInstance: ActionBundleInstanceRouter,
  ActionCancelBundleTask: ActionCancelBundleTaskRouter,
  ActionCancelCapacityReservation: ActionCancelCapacityReservationRouter,
  ActionCancelCapacityReservationFleets: ActionCancelCapacityReservationFleetsRouter,
  ActionCancelConversionTask: ActionCancelConversionTaskRouter,
  ActionCancelExportTask: ActionCancelExportTaskRouter,
  ActionCancelImageLaunchPermission: ActionCancelImageLaunchPermissionRouter,
  ActionCancelImportTask: ActionCancelImportTaskRouter,
  ActionCancelReservedInstancesListing: ActionCancelReservedInstancesListingRouter,
  ActionCancelSpotFleetRequests: ActionCancelSpotFleetRequestsRouter,
  ActionCancelSpotInstanceRequests: ActionCancelSpotInstanceRequestsRouter,
  ActionConfirmProductInstance: ActionConfirmProductInstanceRouter,
  ActionCopyFpgaImage: ActionCopyFpgaImageRouter,
  ActionCopyImage: ActionCopyImageRouter,
  ActionCopySnapshot: ActionCopySnapshotRouter,
  ActionCreateCapacityReservation: ActionCreateCapacityReservationRouter,
  ActionCreateCapacityReservationFleet: ActionCreateCapacityReservationFleetRouter,
  ActionCreateCarrierGateway: ActionCreateCarrierGatewayRouter,
  ActionCreateClientVpnEndpoint: ActionCreateClientVpnEndpointRouter,
  ActionCreateClientVpnRoute: ActionCreateClientVpnRouteRouter,
  ActionCreateCoipCidr: ActionCreateCoipCidrRouter,
  ActionCreateCoipPool: ActionCreateCoipPoolRouter,
  ActionCreateCustomerGateway: ActionCreateCustomerGatewayRouter,
  ActionCreateDefaultSubnet: ActionCreateDefaultSubnetRouter,
  ActionCreateDefaultVpc: ActionCreateDefaultVpcRouter,
  ActionCreateDhcpOptions: ActionCreateDhcpOptionsRouter,
  ActionCreateEgressOnlyInternetGateway: ActionCreateEgressOnlyInternetGatewayRouter,
  ActionCreateFleet: ActionCreateFleetRouter,
  ActionCreateFlowLogs: ActionCreateFlowLogsRouter,
  ActionCreateFpgaImage: ActionCreateFpgaImageRouter,
  ActionCreateImage: ActionCreateImageRouter,
  ActionCreateInstanceEventWindow: ActionCreateInstanceEventWindowRouter,
  ActionCreateInstanceExportTask: ActionCreateInstanceExportTaskRouter,
  ActionCreateInternetGateway: ActionCreateInternetGatewayRouter,
  ActionCreateIpam: ActionCreateIpamRouter,
  ActionCreateIpamPool: ActionCreateIpamPoolRouter,
  ActionCreateIpamResourceDiscovery: ActionCreateIpamResourceDiscoveryRouter,
  ActionCreateIpamScope: ActionCreateIpamScopeRouter,
  ActionCreateKeyPair: ActionCreateKeyPairRouter,
  ActionCreateLaunchTemplate: ActionCreateLaunchTemplateRouter,
  ActionCreateLaunchTemplateVersion: ActionCreateLaunchTemplateVersionRouter,
  ActionCreateLocalGatewayRoute: ActionCreateLocalGatewayRouteRouter,
  ActionCreateLocalGatewayRouteTable: ActionCreateLocalGatewayRouteTableRouter,
  ActionCreateLocalGatewayRouteTableVirtualInterfaceGroupAssociation:
    ActionCreateLocalGatewayRouteTableVirtualInterfaceGroupAssociationRouter,
  ActionCreateLocalGatewayRouteTableVpcAssociation:
    ActionCreateLocalGatewayRouteTableVpcAssociationRouter,
  ActionCreateManagedPrefixList: ActionCreateManagedPrefixListRouter,
  ActionCreateNatGateway: ActionCreateNatGatewayRouter,
  ActionCreateNetworkAcl: ActionCreateNetworkAclRouter,
  ActionCreateNetworkAclEntry: ActionCreateNetworkAclEntryRouter,
  ActionCreateNetworkInsightsAccessScope: ActionCreateNetworkInsightsAccessScopeRouter,
  ActionCreateNetworkInsightsPath: ActionCreateNetworkInsightsPathRouter,
  ActionCreateNetworkInterface: ActionCreateNetworkInterfaceRouter,
  ActionCreateNetworkInterfacePermission: ActionCreateNetworkInterfacePermissionRouter,
  ActionCreatePlacementGroup: ActionCreatePlacementGroupRouter,
  ActionCreatePublicIpv4Pool: ActionCreatePublicIpv4PoolRouter,
  ActionCreateReplaceRootVolumeTask: ActionCreateReplaceRootVolumeTaskRouter,
  ActionCreateReservedInstancesListing: ActionCreateReservedInstancesListingRouter,
  ActionCreateRestoreImageTask: ActionCreateRestoreImageTaskRouter,
  ActionCreateRoute: ActionCreateRouteRouter,
  ActionCreateRouteTable: ActionCreateRouteTableRouter,
  ActionCreateSecurityGroup: ActionCreateSecurityGroupRouter,
  ActionCreateSnapshot: ActionCreateSnapshotRouter,
  ActionCreateSnapshots: ActionCreateSnapshotsRouter,
  ActionCreateSpotDatafeedSubscription: ActionCreateSpotDatafeedSubscriptionRouter,
  ActionCreateStoreImageTask: ActionCreateStoreImageTaskRouter,
  ActionCreateSubnet: ActionCreateSubnetRouter,
  ActionCreateSubnetCidrReservation: ActionCreateSubnetCidrReservationRouter,
  ActionCreateTags: ActionCreateTagsRouter,
  ActionCreateTrafficMirrorFilter: ActionCreateTrafficMirrorFilterRouter,
  ActionCreateTrafficMirrorFilterRule: ActionCreateTrafficMirrorFilterRuleRouter,
  ActionCreateTrafficMirrorSession: ActionCreateTrafficMirrorSessionRouter,
  ActionCreateTrafficMirrorTarget: ActionCreateTrafficMirrorTargetRouter,
  ActionCreateTransitGateway: ActionCreateTransitGatewayRouter,
  ActionCreateTransitGatewayConnect: ActionCreateTransitGatewayConnectRouter,
  ActionCreateTransitGatewayConnectPeer: ActionCreateTransitGatewayConnectPeerRouter,
  ActionCreateTransitGatewayMulticastDomain: ActionCreateTransitGatewayMulticastDomainRouter,
  ActionCreateTransitGatewayPeeringAttachment: ActionCreateTransitGatewayPeeringAttachmentRouter,
  ActionCreateTransitGatewayPolicyTable: ActionCreateTransitGatewayPolicyTableRouter,
  ActionCreateTransitGatewayPrefixListReference:
    ActionCreateTransitGatewayPrefixListReferenceRouter,
  ActionCreateTransitGatewayRoute: ActionCreateTransitGatewayRouteRouter,
  ActionCreateTransitGatewayRouteTable: ActionCreateTransitGatewayRouteTableRouter,
  ActionCreateTransitGatewayRouteTableAnnouncement:
    ActionCreateTransitGatewayRouteTableAnnouncementRouter,
  ActionCreateTransitGatewayVpcAttachment: ActionCreateTransitGatewayVpcAttachmentRouter,
  ActionCreateVerifiedAccessEndpoint: ActionCreateVerifiedAccessEndpointRouter,
  ActionCreateVerifiedAccessGroup: ActionCreateVerifiedAccessGroupRouter,
  ActionCreateVerifiedAccessInstance: ActionCreateVerifiedAccessInstanceRouter,
  ActionCreateVerifiedAccessTrustProvider: ActionCreateVerifiedAccessTrustProviderRouter,
  ActionCreateVolume: ActionCreateVolumeRouter,
  ActionCreateVpc: ActionCreateVpcRouter,
  ActionCreateVpcEndpoint: ActionCreateVpcEndpointRouter,
  ActionCreateVpcEndpointConnectionNotification:
    ActionCreateVpcEndpointConnectionNotificationRouter,
  ActionCreateVpcEndpointServiceConfiguration: ActionCreateVpcEndpointServiceConfigurationRouter,
  ActionCreateVpcPeeringConnection: ActionCreateVpcPeeringConnectionRouter,
  ActionCreateVpnConnection: ActionCreateVpnConnectionRouter,
  ActionCreateVpnConnectionRoute: ActionCreateVpnConnectionRouteRouter,
  ActionCreateVpnGateway: ActionCreateVpnGatewayRouter,
  ActionDeleteCarrierGateway: ActionDeleteCarrierGatewayRouter,
  ActionDeleteClientVpnEndpoint: ActionDeleteClientVpnEndpointRouter,
  ActionDeleteClientVpnRoute: ActionDeleteClientVpnRouteRouter,
  ActionDeleteCoipCidr: ActionDeleteCoipCidrRouter,
  ActionDeleteCoipPool: ActionDeleteCoipPoolRouter,
  ActionDeleteCustomerGateway: ActionDeleteCustomerGatewayRouter,
  ActionDeleteDhcpOptions: ActionDeleteDhcpOptionsRouter,
  ActionDeleteEgressOnlyInternetGateway: ActionDeleteEgressOnlyInternetGatewayRouter,
  ActionDeleteFleets: ActionDeleteFleetsRouter,
  ActionDeleteFlowLogs: ActionDeleteFlowLogsRouter,
  ActionDeleteFpgaImage: ActionDeleteFpgaImageRouter,
  ActionDeleteInstanceEventWindow: ActionDeleteInstanceEventWindowRouter,
  ActionDeleteInternetGateway: ActionDeleteInternetGatewayRouter,
  ActionDeleteIpam: ActionDeleteIpamRouter,
  ActionDeleteIpamPool: ActionDeleteIpamPoolRouter,
  ActionDeleteIpamResourceDiscovery: ActionDeleteIpamResourceDiscoveryRouter,
  ActionDeleteIpamScope: ActionDeleteIpamScopeRouter,
  ActionDeleteKeyPair: ActionDeleteKeyPairRouter,
  ActionDeleteLaunchTemplate: ActionDeleteLaunchTemplateRouter,
  ActionDeleteLaunchTemplateVersions: ActionDeleteLaunchTemplateVersionsRouter,
  ActionDeleteLocalGatewayRoute: ActionDeleteLocalGatewayRouteRouter,
  ActionDeleteLocalGatewayRouteTable: ActionDeleteLocalGatewayRouteTableRouter,
  ActionDeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociation:
    ActionDeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociationRouter,
  ActionDeleteLocalGatewayRouteTableVpcAssociation:
    ActionDeleteLocalGatewayRouteTableVpcAssociationRouter,
  ActionDeleteManagedPrefixList: ActionDeleteManagedPrefixListRouter,
  ActionDeleteNatGateway: ActionDeleteNatGatewayRouter,
  ActionDeleteNetworkAcl: ActionDeleteNetworkAclRouter,
  ActionDeleteNetworkAclEntry: ActionDeleteNetworkAclEntryRouter,
  ActionDeleteNetworkInsightsAccessScope: ActionDeleteNetworkInsightsAccessScopeRouter,
  ActionDeleteNetworkInsightsAccessScopeAnalysis:
    ActionDeleteNetworkInsightsAccessScopeAnalysisRouter,
  ActionDeleteNetworkInsightsAnalysis: ActionDeleteNetworkInsightsAnalysisRouter,
  ActionDeleteNetworkInsightsPath: ActionDeleteNetworkInsightsPathRouter,
  ActionDeleteNetworkInterface: ActionDeleteNetworkInterfaceRouter,
  ActionDeleteNetworkInterfacePermission: ActionDeleteNetworkInterfacePermissionRouter,
  ActionDeletePlacementGroup: ActionDeletePlacementGroupRouter,
  ActionDeletePublicIpv4Pool: ActionDeletePublicIpv4PoolRouter,
  ActionDeleteQueuedReservedInstances: ActionDeleteQueuedReservedInstancesRouter,
  ActionDeleteRoute: ActionDeleteRouteRouter,
  ActionDeleteRouteTable: ActionDeleteRouteTableRouter,
  ActionDeleteSecurityGroup: ActionDeleteSecurityGroupRouter,
  ActionDeleteSnapshot: ActionDeleteSnapshotRouter,
  ActionDeleteSpotDatafeedSubscription: ActionDeleteSpotDatafeedSubscriptionRouter,
  ActionDeleteSubnet: ActionDeleteSubnetRouter,
  ActionDeleteSubnetCidrReservation: ActionDeleteSubnetCidrReservationRouter,
  ActionDeleteTags: ActionDeleteTagsRouter,
  ActionDeleteTrafficMirrorFilter: ActionDeleteTrafficMirrorFilterRouter,
  ActionDeleteTrafficMirrorFilterRule: ActionDeleteTrafficMirrorFilterRuleRouter,
  ActionDeleteTrafficMirrorSession: ActionDeleteTrafficMirrorSessionRouter,
  ActionDeleteTrafficMirrorTarget: ActionDeleteTrafficMirrorTargetRouter,
  ActionDeleteTransitGateway: ActionDeleteTransitGatewayRouter,
  ActionDeleteTransitGatewayConnect: ActionDeleteTransitGatewayConnectRouter,
  ActionDeleteTransitGatewayConnectPeer: ActionDeleteTransitGatewayConnectPeerRouter,
  ActionDeleteTransitGatewayMulticastDomain: ActionDeleteTransitGatewayMulticastDomainRouter,
  ActionDeleteTransitGatewayPeeringAttachment: ActionDeleteTransitGatewayPeeringAttachmentRouter,
  ActionDeleteTransitGatewayPolicyTable: ActionDeleteTransitGatewayPolicyTableRouter,
  ActionDeleteTransitGatewayPrefixListReference:
    ActionDeleteTransitGatewayPrefixListReferenceRouter,
  ActionDeleteTransitGatewayRoute: ActionDeleteTransitGatewayRouteRouter,
  ActionDeleteTransitGatewayRouteTable: ActionDeleteTransitGatewayRouteTableRouter,
  ActionDeleteTransitGatewayRouteTableAnnouncement:
    ActionDeleteTransitGatewayRouteTableAnnouncementRouter,
  ActionDeleteTransitGatewayVpcAttachment: ActionDeleteTransitGatewayVpcAttachmentRouter,
  ActionDeleteVerifiedAccessEndpoint: ActionDeleteVerifiedAccessEndpointRouter,
  ActionDeleteVerifiedAccessGroup: ActionDeleteVerifiedAccessGroupRouter,
  ActionDeleteVerifiedAccessInstance: ActionDeleteVerifiedAccessInstanceRouter,
  ActionDeleteVerifiedAccessTrustProvider: ActionDeleteVerifiedAccessTrustProviderRouter,
  ActionDeleteVolume: ActionDeleteVolumeRouter,
  ActionDeleteVpc: ActionDeleteVpcRouter,
  ActionDeleteVpcEndpointConnectionNotifications:
    ActionDeleteVpcEndpointConnectionNotificationsRouter,
  ActionDeleteVpcEndpointServiceConfigurations: ActionDeleteVpcEndpointServiceConfigurationsRouter,
  ActionDeleteVpcEndpoints: ActionDeleteVpcEndpointsRouter,
  ActionDeleteVpcPeeringConnection: ActionDeleteVpcPeeringConnectionRouter,
  ActionDeleteVpnConnection: ActionDeleteVpnConnectionRouter,
  ActionDeleteVpnConnectionRoute: ActionDeleteVpnConnectionRouteRouter,
  ActionDeleteVpnGateway: ActionDeleteVpnGatewayRouter,
  ActionDeprovisionByoipCidr: ActionDeprovisionByoipCidrRouter,
  ActionDeprovisionIpamPoolCidr: ActionDeprovisionIpamPoolCidrRouter,
  ActionDeprovisionPublicIpv4PoolCidr: ActionDeprovisionPublicIpv4PoolCidrRouter,
  ActionDeregisterImage: ActionDeregisterImageRouter,
  ActionDeregisterInstanceEventNotificationAttributes:
    ActionDeregisterInstanceEventNotificationAttributesRouter,
  ActionDeregisterTransitGatewayMulticastGroupMembers:
    ActionDeregisterTransitGatewayMulticastGroupMembersRouter,
  ActionDeregisterTransitGatewayMulticastGroupSources:
    ActionDeregisterTransitGatewayMulticastGroupSourcesRouter,
  ActionDescribeAccountAttributes: ActionDescribeAccountAttributesRouter,
  ActionDescribeAddressTransfers: ActionDescribeAddressTransfersRouter,
  ActionDescribeAddresses: ActionDescribeAddressesRouter,
  ActionDescribeAddressesAttribute: ActionDescribeAddressesAttributeRouter,
  ActionDescribeAggregateIdFormat: ActionDescribeAggregateIdFormatRouter,
  ActionDescribeAvailabilityZones: ActionDescribeAvailabilityZonesRouter,
  ActionDescribeAwsNetworkPerformanceMetricSubscriptions:
    ActionDescribeAwsNetworkPerformanceMetricSubscriptionsRouter,
  ActionDescribeBundleTasks: ActionDescribeBundleTasksRouter,
  ActionDescribeByoipCidrs: ActionDescribeByoipCidrsRouter,
  ActionDescribeCapacityReservationFleets: ActionDescribeCapacityReservationFleetsRouter,
  ActionDescribeCapacityReservations: ActionDescribeCapacityReservationsRouter,
  ActionDescribeCarrierGateways: ActionDescribeCarrierGatewaysRouter,
  ActionDescribeClassicLinkInstances: ActionDescribeClassicLinkInstancesRouter,
  ActionDescribeClientVpnAuthorizationRules: ActionDescribeClientVpnAuthorizationRulesRouter,
  ActionDescribeClientVpnConnections: ActionDescribeClientVpnConnectionsRouter,
  ActionDescribeClientVpnEndpoints: ActionDescribeClientVpnEndpointsRouter,
  ActionDescribeClientVpnRoutes: ActionDescribeClientVpnRoutesRouter,
  ActionDescribeClientVpnTargetNetworks: ActionDescribeClientVpnTargetNetworksRouter,
  ActionDescribeCoipPools: ActionDescribeCoipPoolsRouter,
  ActionDescribeConversionTasks: ActionDescribeConversionTasksRouter,
  ActionDescribeCustomerGateways: ActionDescribeCustomerGatewaysRouter,
  ActionDescribeDhcpOptions: ActionDescribeDhcpOptionsRouter,
  ActionDescribeEgressOnlyInternetGateways: ActionDescribeEgressOnlyInternetGatewaysRouter,
  ActionDescribeElasticGpus: ActionDescribeElasticGpusRouter,
  ActionDescribeExportImageTasks: ActionDescribeExportImageTasksRouter,
  ActionDescribeExportTasks: ActionDescribeExportTasksRouter,
  ActionDescribeFastLaunchImages: ActionDescribeFastLaunchImagesRouter,
  ActionDescribeFastSnapshotRestores: ActionDescribeFastSnapshotRestoresRouter,
  ActionDescribeFleetHistory: ActionDescribeFleetHistoryRouter,
  ActionDescribeFleetInstances: ActionDescribeFleetInstancesRouter,
  ActionDescribeFleets: ActionDescribeFleetsRouter,
  ActionDescribeFlowLogs: ActionDescribeFlowLogsRouter,
  ActionDescribeFpgaImageAttribute: ActionDescribeFpgaImageAttributeRouter,
  ActionDescribeFpgaImages: ActionDescribeFpgaImagesRouter,
  ActionDescribeHostReservationOfferings: ActionDescribeHostReservationOfferingsRouter,
  ActionDescribeHostReservations: ActionDescribeHostReservationsRouter,
  ActionDescribeHosts: ActionDescribeHostsRouter,
  ActionDescribeIamInstanceProfileAssociations: ActionDescribeIamInstanceProfileAssociationsRouter,
  ActionDescribeIdFormat: ActionDescribeIdFormatRouter,
  ActionDescribeIdentityIdFormat: ActionDescribeIdentityIdFormatRouter,
  ActionDescribeImageAttribute: ActionDescribeImageAttributeRouter,
  ActionDescribeImages: ActionDescribeImagesRouter,
  ActionDescribeImportImageTasks: ActionDescribeImportImageTasksRouter,
  ActionDescribeImportSnapshotTasks: ActionDescribeImportSnapshotTasksRouter,
  ActionDescribeInstanceAttribute: ActionDescribeInstanceAttributeRouter,
  ActionDescribeInstanceCreditSpecifications: ActionDescribeInstanceCreditSpecificationsRouter,
  ActionDescribeInstanceEventNotificationAttributes:
    ActionDescribeInstanceEventNotificationAttributesRouter,
  ActionDescribeInstanceEventWindows: ActionDescribeInstanceEventWindowsRouter,
  ActionDescribeInstanceStatus: ActionDescribeInstanceStatusRouter,
  ActionDescribeInstanceTypeOfferings: ActionDescribeInstanceTypeOfferingsRouter,
  ActionDescribeInstanceTypes: ActionDescribeInstanceTypesRouter,
  ActionDescribeInstances: ActionDescribeInstancesRouter,
  ActionDescribeInternetGateways: ActionDescribeInternetGatewaysRouter,
  ActionDescribeIpamPools: ActionDescribeIpamPoolsRouter,
  ActionDescribeIpamResourceDiscoveries: ActionDescribeIpamResourceDiscoveriesRouter,
  ActionDescribeIpamResourceDiscoveryAssociations:
    ActionDescribeIpamResourceDiscoveryAssociationsRouter,
  ActionDescribeIpamScopes: ActionDescribeIpamScopesRouter,
  ActionDescribeIpams: ActionDescribeIpamsRouter,
  ActionDescribeIpv6Pools: ActionDescribeIpv6PoolsRouter,
  ActionDescribeKeyPairs: ActionDescribeKeyPairsRouter,
  ActionDescribeLaunchTemplateVersions: ActionDescribeLaunchTemplateVersionsRouter,
  ActionDescribeLaunchTemplates: ActionDescribeLaunchTemplatesRouter,
  ActionDescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociations:
    ActionDescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsRouter,
  ActionDescribeLocalGatewayRouteTableVpcAssociations:
    ActionDescribeLocalGatewayRouteTableVpcAssociationsRouter,
  ActionDescribeLocalGatewayRouteTables: ActionDescribeLocalGatewayRouteTablesRouter,
  ActionDescribeLocalGatewayVirtualInterfaceGroups:
    ActionDescribeLocalGatewayVirtualInterfaceGroupsRouter,
  ActionDescribeLocalGatewayVirtualInterfaces: ActionDescribeLocalGatewayVirtualInterfacesRouter,
  ActionDescribeLocalGateways: ActionDescribeLocalGatewaysRouter,
  ActionDescribeManagedPrefixLists: ActionDescribeManagedPrefixListsRouter,
  ActionDescribeMovingAddresses: ActionDescribeMovingAddressesRouter,
  ActionDescribeNatGateways: ActionDescribeNatGatewaysRouter,
  ActionDescribeNetworkAcls: ActionDescribeNetworkAclsRouter,
  ActionDescribeNetworkInsightsAccessScopeAnalyses:
    ActionDescribeNetworkInsightsAccessScopeAnalysesRouter,
  ActionDescribeNetworkInsightsAccessScopes: ActionDescribeNetworkInsightsAccessScopesRouter,
  ActionDescribeNetworkInsightsAnalyses: ActionDescribeNetworkInsightsAnalysesRouter,
  ActionDescribeNetworkInsightsPaths: ActionDescribeNetworkInsightsPathsRouter,
  ActionDescribeNetworkInterfaceAttribute: ActionDescribeNetworkInterfaceAttributeRouter,
  ActionDescribeNetworkInterfacePermissions: ActionDescribeNetworkInterfacePermissionsRouter,
  ActionDescribeNetworkInterfaces: ActionDescribeNetworkInterfacesRouter,
  ActionDescribePlacementGroups: ActionDescribePlacementGroupsRouter,
  ActionDescribePrefixLists: ActionDescribePrefixListsRouter,
  ActionDescribePrincipalIdFormat: ActionDescribePrincipalIdFormatRouter,
  ActionDescribePublicIpv4Pools: ActionDescribePublicIpv4PoolsRouter,
  ActionDescribeRegions: ActionDescribeRegionsRouter,
  ActionDescribeReplaceRootVolumeTasks: ActionDescribeReplaceRootVolumeTasksRouter,
  ActionDescribeReservedInstances: ActionDescribeReservedInstancesRouter,
  ActionDescribeReservedInstancesListings: ActionDescribeReservedInstancesListingsRouter,
  ActionDescribeReservedInstancesModifications: ActionDescribeReservedInstancesModificationsRouter,
  ActionDescribeReservedInstancesOfferings: ActionDescribeReservedInstancesOfferingsRouter,
  ActionDescribeRouteTables: ActionDescribeRouteTablesRouter,
  ActionDescribeScheduledInstanceAvailability: ActionDescribeScheduledInstanceAvailabilityRouter,
  ActionDescribeScheduledInstances: ActionDescribeScheduledInstancesRouter,
  ActionDescribeSecurityGroupReferences: ActionDescribeSecurityGroupReferencesRouter,
  ActionDescribeSecurityGroupRules: ActionDescribeSecurityGroupRulesRouter,
  ActionDescribeSecurityGroups: ActionDescribeSecurityGroupsRouter,
  ActionDescribeSnapshotAttribute: ActionDescribeSnapshotAttributeRouter,
  ActionDescribeSnapshotTierStatus: ActionDescribeSnapshotTierStatusRouter,
  ActionDescribeSnapshots: ActionDescribeSnapshotsRouter,
  ActionDescribeSpotDatafeedSubscription: ActionDescribeSpotDatafeedSubscriptionRouter,
  ActionDescribeSpotFleetInstances: ActionDescribeSpotFleetInstancesRouter,
  ActionDescribeSpotFleetRequestHistory: ActionDescribeSpotFleetRequestHistoryRouter,
  ActionDescribeSpotFleetRequests: ActionDescribeSpotFleetRequestsRouter,
  ActionDescribeSpotInstanceRequests: ActionDescribeSpotInstanceRequestsRouter,
  ActionDescribeSpotPriceHistory: ActionDescribeSpotPriceHistoryRouter,
  ActionDescribeStaleSecurityGroups: ActionDescribeStaleSecurityGroupsRouter,
  ActionDescribeStoreImageTasks: ActionDescribeStoreImageTasksRouter,
  ActionDescribeSubnets: ActionDescribeSubnetsRouter,
  ActionDescribeTags: ActionDescribeTagsRouter,
  ActionDescribeTrafficMirrorFilters: ActionDescribeTrafficMirrorFiltersRouter,
  ActionDescribeTrafficMirrorSessions: ActionDescribeTrafficMirrorSessionsRouter,
  ActionDescribeTrafficMirrorTargets: ActionDescribeTrafficMirrorTargetsRouter,
  ActionDescribeTransitGatewayAttachments: ActionDescribeTransitGatewayAttachmentsRouter,
  ActionDescribeTransitGatewayConnectPeers: ActionDescribeTransitGatewayConnectPeersRouter,
  ActionDescribeTransitGatewayConnects: ActionDescribeTransitGatewayConnectsRouter,
  ActionDescribeTransitGatewayMulticastDomains: ActionDescribeTransitGatewayMulticastDomainsRouter,
  ActionDescribeTransitGatewayPeeringAttachments:
    ActionDescribeTransitGatewayPeeringAttachmentsRouter,
  ActionDescribeTransitGatewayPolicyTables: ActionDescribeTransitGatewayPolicyTablesRouter,
  ActionDescribeTransitGatewayRouteTableAnnouncements:
    ActionDescribeTransitGatewayRouteTableAnnouncementsRouter,
  ActionDescribeTransitGatewayRouteTables: ActionDescribeTransitGatewayRouteTablesRouter,
  ActionDescribeTransitGatewayVpcAttachments: ActionDescribeTransitGatewayVpcAttachmentsRouter,
  ActionDescribeTransitGateways: ActionDescribeTransitGatewaysRouter,
  ActionDescribeTrunkInterfaceAssociations: ActionDescribeTrunkInterfaceAssociationsRouter,
  ActionDescribeVerifiedAccessEndpoints: ActionDescribeVerifiedAccessEndpointsRouter,
  ActionDescribeVerifiedAccessGroups: ActionDescribeVerifiedAccessGroupsRouter,
  ActionDescribeVerifiedAccessInstanceLoggingConfigurations:
    ActionDescribeVerifiedAccessInstanceLoggingConfigurationsRouter,
  ActionDescribeVerifiedAccessInstances: ActionDescribeVerifiedAccessInstancesRouter,
  ActionDescribeVerifiedAccessTrustProviders: ActionDescribeVerifiedAccessTrustProvidersRouter,
  ActionDescribeVolumeAttribute: ActionDescribeVolumeAttributeRouter,
  ActionDescribeVolumeStatus: ActionDescribeVolumeStatusRouter,
  ActionDescribeVolumes: ActionDescribeVolumesRouter,
  ActionDescribeVolumesModifications: ActionDescribeVolumesModificationsRouter,
  ActionDescribeVpcAttribute: ActionDescribeVpcAttributeRouter,
  ActionDescribeVpcClassicLink: ActionDescribeVpcClassicLinkRouter,
  ActionDescribeVpcClassicLinkDnsSupport: ActionDescribeVpcClassicLinkDnsSupportRouter,
  ActionDescribeVpcEndpointConnectionNotifications:
    ActionDescribeVpcEndpointConnectionNotificationsRouter,
  ActionDescribeVpcEndpointConnections: ActionDescribeVpcEndpointConnectionsRouter,
  ActionDescribeVpcEndpointServiceConfigurations:
    ActionDescribeVpcEndpointServiceConfigurationsRouter,
  ActionDescribeVpcEndpointServicePermissions: ActionDescribeVpcEndpointServicePermissionsRouter,
  ActionDescribeVpcEndpointServices: ActionDescribeVpcEndpointServicesRouter,
  ActionDescribeVpcEndpoints: ActionDescribeVpcEndpointsRouter,
  ActionDescribeVpcPeeringConnections: ActionDescribeVpcPeeringConnectionsRouter,
  ActionDescribeVpcs: ActionDescribeVpcsRouter,
  ActionDescribeVpnConnections: ActionDescribeVpnConnectionsRouter,
  ActionDescribeVpnGateways: ActionDescribeVpnGatewaysRouter,
  ActionDetachClassicLinkVpc: ActionDetachClassicLinkVpcRouter,
  ActionDetachInternetGateway: ActionDetachInternetGatewayRouter,
  ActionDetachNetworkInterface: ActionDetachNetworkInterfaceRouter,
  ActionDetachVerifiedAccessTrustProvider: ActionDetachVerifiedAccessTrustProviderRouter,
  ActionDetachVolume: ActionDetachVolumeRouter,
  ActionDetachVpnGateway: ActionDetachVpnGatewayRouter,
  ActionDisableAddressTransfer: ActionDisableAddressTransferRouter,
  ActionDisableAwsNetworkPerformanceMetricSubscription:
    ActionDisableAwsNetworkPerformanceMetricSubscriptionRouter,
  ActionDisableEbsEncryptionByDefault: ActionDisableEbsEncryptionByDefaultRouter,
  ActionDisableFastLaunch: ActionDisableFastLaunchRouter,
  ActionDisableFastSnapshotRestores: ActionDisableFastSnapshotRestoresRouter,
  ActionDisableImageDeprecation: ActionDisableImageDeprecationRouter,
  ActionDisableIpamOrganizationAdminAccount: ActionDisableIpamOrganizationAdminAccountRouter,
  ActionDisableSerialConsoleAccess: ActionDisableSerialConsoleAccessRouter,
  ActionDisableTransitGatewayRouteTablePropagation:
    ActionDisableTransitGatewayRouteTablePropagationRouter,
  ActionDisableVgwRoutePropagation: ActionDisableVgwRoutePropagationRouter,
  ActionDisableVpcClassicLink: ActionDisableVpcClassicLinkRouter,
  ActionDisableVpcClassicLinkDnsSupport: ActionDisableVpcClassicLinkDnsSupportRouter,
  ActionDisassociateAddress: ActionDisassociateAddressRouter,
  ActionDisassociateClientVpnTargetNetwork: ActionDisassociateClientVpnTargetNetworkRouter,
  ActionDisassociateEnclaveCertificateIamRole: ActionDisassociateEnclaveCertificateIamRoleRouter,
  ActionDisassociateIamInstanceProfile: ActionDisassociateIamInstanceProfileRouter,
  ActionDisassociateInstanceEventWindow: ActionDisassociateInstanceEventWindowRouter,
  ActionDisassociateIpamResourceDiscovery: ActionDisassociateIpamResourceDiscoveryRouter,
  ActionDisassociateNatGatewayAddress: ActionDisassociateNatGatewayAddressRouter,
  ActionDisassociateRouteTable: ActionDisassociateRouteTableRouter,
  ActionDisassociateSubnetCidrBlock: ActionDisassociateSubnetCidrBlockRouter,
  ActionDisassociateTransitGatewayMulticastDomain:
    ActionDisassociateTransitGatewayMulticastDomainRouter,
  ActionDisassociateTransitGatewayPolicyTable: ActionDisassociateTransitGatewayPolicyTableRouter,
  ActionDisassociateTransitGatewayRouteTable: ActionDisassociateTransitGatewayRouteTableRouter,
  ActionDisassociateTrunkInterface: ActionDisassociateTrunkInterfaceRouter,
  ActionDisassociateVpcCidrBlock: ActionDisassociateVpcCidrBlockRouter,
  ActionEnableAddressTransfer: ActionEnableAddressTransferRouter,
  ActionEnableAwsNetworkPerformanceMetricSubscription:
    ActionEnableAwsNetworkPerformanceMetricSubscriptionRouter,
  ActionEnableEbsEncryptionByDefault: ActionEnableEbsEncryptionByDefaultRouter,
  ActionEnableFastLaunch: ActionEnableFastLaunchRouter,
  ActionEnableFastSnapshotRestores: ActionEnableFastSnapshotRestoresRouter,
  ActionEnableImageDeprecation: ActionEnableImageDeprecationRouter,
  ActionEnableIpamOrganizationAdminAccount: ActionEnableIpamOrganizationAdminAccountRouter,
  ActionEnableReachabilityAnalyzerOrganizationSharing:
    ActionEnableReachabilityAnalyzerOrganizationSharingRouter,
  ActionEnableSerialConsoleAccess: ActionEnableSerialConsoleAccessRouter,
  ActionEnableTransitGatewayRouteTablePropagation:
    ActionEnableTransitGatewayRouteTablePropagationRouter,
  ActionEnableVgwRoutePropagation: ActionEnableVgwRoutePropagationRouter,
  ActionEnableVolumeIO: ActionEnableVolumeIORouter,
  ActionEnableVpcClassicLink: ActionEnableVpcClassicLinkRouter,
  ActionEnableVpcClassicLinkDnsSupport: ActionEnableVpcClassicLinkDnsSupportRouter,
  ActionExportClientVpnClientCertificateRevocationList:
    ActionExportClientVpnClientCertificateRevocationListRouter,
  ActionExportClientVpnClientConfiguration: ActionExportClientVpnClientConfigurationRouter,
  ActionExportImage: ActionExportImageRouter,
  ActionExportTransitGatewayRoutes: ActionExportTransitGatewayRoutesRouter,
  ActionGetAssociatedEnclaveCertificateIamRoles:
    ActionGetAssociatedEnclaveCertificateIamRolesRouter,
  ActionGetAssociatedIpv6PoolCidrs: ActionGetAssociatedIpv6PoolCidrsRouter,
  ActionGetAwsNetworkPerformanceData: ActionGetAwsNetworkPerformanceDataRouter,
  ActionGetCapacityReservationUsage: ActionGetCapacityReservationUsageRouter,
  ActionGetCoipPoolUsage: ActionGetCoipPoolUsageRouter,
  ActionGetConsoleOutput: ActionGetConsoleOutputRouter,
  ActionGetConsoleScreenshot: ActionGetConsoleScreenshotRouter,
  ActionGetDefaultCreditSpecification: ActionGetDefaultCreditSpecificationRouter,
  ActionGetEbsDefaultKmsKeyId: ActionGetEbsDefaultKmsKeyIdRouter,
  ActionGetEbsEncryptionByDefault: ActionGetEbsEncryptionByDefaultRouter,
  ActionGetFlowLogsIntegrationTemplate: ActionGetFlowLogsIntegrationTemplateRouter,
  ActionGetGroupsForCapacityReservation: ActionGetGroupsForCapacityReservationRouter,
  ActionGetHostReservationPurchasePreview: ActionGetHostReservationPurchasePreviewRouter,
  ActionGetInstanceTypesFromInstanceRequirements:
    ActionGetInstanceTypesFromInstanceRequirementsRouter,
  ActionGetInstanceUefiData: ActionGetInstanceUefiDataRouter,
  ActionGetIpamAddressHistory: ActionGetIpamAddressHistoryRouter,
  ActionGetIpamDiscoveredAccounts: ActionGetIpamDiscoveredAccountsRouter,
  ActionGetIpamDiscoveredResourceCidrs: ActionGetIpamDiscoveredResourceCidrsRouter,
  ActionGetIpamPoolAllocations: ActionGetIpamPoolAllocationsRouter,
  ActionGetIpamPoolCidrs: ActionGetIpamPoolCidrsRouter,
  ActionGetIpamResourceCidrs: ActionGetIpamResourceCidrsRouter,
  ActionGetLaunchTemplateData: ActionGetLaunchTemplateDataRouter,
  ActionGetManagedPrefixListAssociations: ActionGetManagedPrefixListAssociationsRouter,
  ActionGetManagedPrefixListEntries: ActionGetManagedPrefixListEntriesRouter,
  ActionGetNetworkInsightsAccessScopeAnalysisFindings:
    ActionGetNetworkInsightsAccessScopeAnalysisFindingsRouter,
  ActionGetNetworkInsightsAccessScopeContent: ActionGetNetworkInsightsAccessScopeContentRouter,
  ActionGetPasswordData: ActionGetPasswordDataRouter,
  ActionGetReservedInstancesExchangeQuote: ActionGetReservedInstancesExchangeQuoteRouter,
  ActionGetSerialConsoleAccessStatus: ActionGetSerialConsoleAccessStatusRouter,
  ActionGetSpotPlacementScores: ActionGetSpotPlacementScoresRouter,
  ActionGetSubnetCidrReservations: ActionGetSubnetCidrReservationsRouter,
  ActionGetTransitGatewayAttachmentPropagations:
    ActionGetTransitGatewayAttachmentPropagationsRouter,
  ActionGetTransitGatewayMulticastDomainAssociations:
    ActionGetTransitGatewayMulticastDomainAssociationsRouter,
  ActionGetTransitGatewayPolicyTableAssociations:
    ActionGetTransitGatewayPolicyTableAssociationsRouter,
  ActionGetTransitGatewayPolicyTableEntries: ActionGetTransitGatewayPolicyTableEntriesRouter,
  ActionGetTransitGatewayPrefixListReferences: ActionGetTransitGatewayPrefixListReferencesRouter,
  ActionGetTransitGatewayRouteTableAssociations:
    ActionGetTransitGatewayRouteTableAssociationsRouter,
  ActionGetTransitGatewayRouteTablePropagations:
    ActionGetTransitGatewayRouteTablePropagationsRouter,
  ActionGetVerifiedAccessEndpointPolicy: ActionGetVerifiedAccessEndpointPolicyRouter,
  ActionGetVerifiedAccessGroupPolicy: ActionGetVerifiedAccessGroupPolicyRouter,
  ActionGetVpnConnectionDeviceSampleConfiguration:
    ActionGetVpnConnectionDeviceSampleConfigurationRouter,
  ActionGetVpnConnectionDeviceTypes: ActionGetVpnConnectionDeviceTypesRouter,
  ActionGetVpnTunnelReplacementStatus: ActionGetVpnTunnelReplacementStatusRouter,
  ActionImportClientVpnClientCertificateRevocationList:
    ActionImportClientVpnClientCertificateRevocationListRouter,
  ActionImportImage: ActionImportImageRouter,
  ActionImportInstance: ActionImportInstanceRouter,
  ActionImportKeyPair: ActionImportKeyPairRouter,
  ActionImportSnapshot: ActionImportSnapshotRouter,
  ActionImportVolume: ActionImportVolumeRouter,
  ActionListImagesInRecycleBin: ActionListImagesInRecycleBinRouter,
  ActionListSnapshotsInRecycleBin: ActionListSnapshotsInRecycleBinRouter,
  ActionModifyAddressAttribute: ActionModifyAddressAttributeRouter,
  ActionModifyAvailabilityZoneGroup: ActionModifyAvailabilityZoneGroupRouter,
  ActionModifyCapacityReservation: ActionModifyCapacityReservationRouter,
  ActionModifyCapacityReservationFleet: ActionModifyCapacityReservationFleetRouter,
  ActionModifyClientVpnEndpoint: ActionModifyClientVpnEndpointRouter,
  ActionModifyDefaultCreditSpecification: ActionModifyDefaultCreditSpecificationRouter,
  ActionModifyEbsDefaultKmsKeyId: ActionModifyEbsDefaultKmsKeyIdRouter,
  ActionModifyFleet: ActionModifyFleetRouter,
  ActionModifyFpgaImageAttribute: ActionModifyFpgaImageAttributeRouter,
  ActionModifyHosts: ActionModifyHostsRouter,
  ActionModifyIdFormat: ActionModifyIdFormatRouter,
  ActionModifyIdentityIdFormat: ActionModifyIdentityIdFormatRouter,
  ActionModifyImageAttribute: ActionModifyImageAttributeRouter,
  ActionModifyInstanceAttribute: ActionModifyInstanceAttributeRouter,
  ActionModifyInstanceCapacityReservationAttributes:
    ActionModifyInstanceCapacityReservationAttributesRouter,
  ActionModifyInstanceCreditSpecification: ActionModifyInstanceCreditSpecificationRouter,
  ActionModifyInstanceEventStartTime: ActionModifyInstanceEventStartTimeRouter,
  ActionModifyInstanceEventWindow: ActionModifyInstanceEventWindowRouter,
  ActionModifyInstanceMaintenanceOptions: ActionModifyInstanceMaintenanceOptionsRouter,
  ActionModifyInstanceMetadataOptions: ActionModifyInstanceMetadataOptionsRouter,
  ActionModifyInstancePlacement: ActionModifyInstancePlacementRouter,
  ActionModifyIpam: ActionModifyIpamRouter,
  ActionModifyIpamPool: ActionModifyIpamPoolRouter,
  ActionModifyIpamResourceCidr: ActionModifyIpamResourceCidrRouter,
  ActionModifyIpamResourceDiscovery: ActionModifyIpamResourceDiscoveryRouter,
  ActionModifyIpamScope: ActionModifyIpamScopeRouter,
  ActionModifyLaunchTemplate: ActionModifyLaunchTemplateRouter,
  ActionModifyLocalGatewayRoute: ActionModifyLocalGatewayRouteRouter,
  ActionModifyManagedPrefixList: ActionModifyManagedPrefixListRouter,
  ActionModifyNetworkInterfaceAttribute: ActionModifyNetworkInterfaceAttributeRouter,
  ActionModifyPrivateDnsNameOptions: ActionModifyPrivateDnsNameOptionsRouter,
  ActionModifyReservedInstances: ActionModifyReservedInstancesRouter,
  ActionModifySecurityGroupRules: ActionModifySecurityGroupRulesRouter,
  ActionModifySnapshotAttribute: ActionModifySnapshotAttributeRouter,
  ActionModifySnapshotTier: ActionModifySnapshotTierRouter,
  ActionModifySpotFleetRequest: ActionModifySpotFleetRequestRouter,
  ActionModifySubnetAttribute: ActionModifySubnetAttributeRouter,
  ActionModifyTrafficMirrorFilterNetworkServices:
    ActionModifyTrafficMirrorFilterNetworkServicesRouter,
  ActionModifyTrafficMirrorFilterRule: ActionModifyTrafficMirrorFilterRuleRouter,
  ActionModifyTrafficMirrorSession: ActionModifyTrafficMirrorSessionRouter,
  ActionModifyTransitGateway: ActionModifyTransitGatewayRouter,
  ActionModifyTransitGatewayPrefixListReference:
    ActionModifyTransitGatewayPrefixListReferenceRouter,
  ActionModifyTransitGatewayVpcAttachment: ActionModifyTransitGatewayVpcAttachmentRouter,
  ActionModifyVerifiedAccessEndpoint: ActionModifyVerifiedAccessEndpointRouter,
  ActionModifyVerifiedAccessEndpointPolicy: ActionModifyVerifiedAccessEndpointPolicyRouter,
  ActionModifyVerifiedAccessGroup: ActionModifyVerifiedAccessGroupRouter,
  ActionModifyVerifiedAccessGroupPolicy: ActionModifyVerifiedAccessGroupPolicyRouter,
  ActionModifyVerifiedAccessInstance: ActionModifyVerifiedAccessInstanceRouter,
  ActionModifyVerifiedAccessInstanceLoggingConfiguration:
    ActionModifyVerifiedAccessInstanceLoggingConfigurationRouter,
  ActionModifyVerifiedAccessTrustProvider: ActionModifyVerifiedAccessTrustProviderRouter,
  ActionModifyVolume: ActionModifyVolumeRouter,
  ActionModifyVolumeAttribute: ActionModifyVolumeAttributeRouter,
  ActionModifyVpcAttribute: ActionModifyVpcAttributeRouter,
  ActionModifyVpcEndpoint: ActionModifyVpcEndpointRouter,
  ActionModifyVpcEndpointConnectionNotification:
    ActionModifyVpcEndpointConnectionNotificationRouter,
  ActionModifyVpcEndpointServiceConfiguration: ActionModifyVpcEndpointServiceConfigurationRouter,
  ActionModifyVpcEndpointServicePayerResponsibility:
    ActionModifyVpcEndpointServicePayerResponsibilityRouter,
  ActionModifyVpcEndpointServicePermissions: ActionModifyVpcEndpointServicePermissionsRouter,
  ActionModifyVpcPeeringConnectionOptions: ActionModifyVpcPeeringConnectionOptionsRouter,
  ActionModifyVpcTenancy: ActionModifyVpcTenancyRouter,
  ActionModifyVpnConnection: ActionModifyVpnConnectionRouter,
  ActionModifyVpnConnectionOptions: ActionModifyVpnConnectionOptionsRouter,
  ActionModifyVpnTunnelCertificate: ActionModifyVpnTunnelCertificateRouter,
  ActionModifyVpnTunnelOptions: ActionModifyVpnTunnelOptionsRouter,
  ActionMonitorInstances: ActionMonitorInstancesRouter,
  ActionMoveAddressToVpc: ActionMoveAddressToVpcRouter,
  ActionMoveByoipCidrToIpam: ActionMoveByoipCidrToIpamRouter,
  ActionProvisionByoipCidr: ActionProvisionByoipCidrRouter,
  ActionProvisionIpamPoolCidr: ActionProvisionIpamPoolCidrRouter,
  ActionProvisionPublicIpv4PoolCidr: ActionProvisionPublicIpv4PoolCidrRouter,
  ActionPurchaseHostReservation: ActionPurchaseHostReservationRouter,
  ActionPurchaseReservedInstancesOffering: ActionPurchaseReservedInstancesOfferingRouter,
  ActionPurchaseScheduledInstances: ActionPurchaseScheduledInstancesRouter,
  ActionRebootInstances: ActionRebootInstancesRouter,
  ActionRegisterImage: ActionRegisterImageRouter,
  ActionRegisterInstanceEventNotificationAttributes:
    ActionRegisterInstanceEventNotificationAttributesRouter,
  ActionRegisterTransitGatewayMulticastGroupMembers:
    ActionRegisterTransitGatewayMulticastGroupMembersRouter,
  ActionRegisterTransitGatewayMulticastGroupSources:
    ActionRegisterTransitGatewayMulticastGroupSourcesRouter,
  ActionRejectTransitGatewayMulticastDomainAssociations:
    ActionRejectTransitGatewayMulticastDomainAssociationsRouter,
  ActionRejectTransitGatewayPeeringAttachment: ActionRejectTransitGatewayPeeringAttachmentRouter,
  ActionRejectTransitGatewayVpcAttachment: ActionRejectTransitGatewayVpcAttachmentRouter,
  ActionRejectVpcEndpointConnections: ActionRejectVpcEndpointConnectionsRouter,
  ActionRejectVpcPeeringConnection: ActionRejectVpcPeeringConnectionRouter,
  ActionReleaseAddress: ActionReleaseAddressRouter,
  ActionReleaseHosts: ActionReleaseHostsRouter,
  ActionReleaseIpamPoolAllocation: ActionReleaseIpamPoolAllocationRouter,
  ActionReplaceIamInstanceProfileAssociation: ActionReplaceIamInstanceProfileAssociationRouter,
  ActionReplaceNetworkAclAssociation: ActionReplaceNetworkAclAssociationRouter,
  ActionReplaceNetworkAclEntry: ActionReplaceNetworkAclEntryRouter,
  ActionReplaceRoute: ActionReplaceRouteRouter,
  ActionReplaceRouteTableAssociation: ActionReplaceRouteTableAssociationRouter,
  ActionReplaceTransitGatewayRoute: ActionReplaceTransitGatewayRouteRouter,
  ActionReplaceVpnTunnel: ActionReplaceVpnTunnelRouter,
  ActionReportInstanceStatus: ActionReportInstanceStatusRouter,
  ActionRequestSpotFleet: ActionRequestSpotFleetRouter,
  ActionRequestSpotInstances: ActionRequestSpotInstancesRouter,
  ActionResetAddressAttribute: ActionResetAddressAttributeRouter,
  ActionResetEbsDefaultKmsKeyId: ActionResetEbsDefaultKmsKeyIdRouter,
  ActionResetFpgaImageAttribute: ActionResetFpgaImageAttributeRouter,
  ActionResetImageAttribute: ActionResetImageAttributeRouter,
  ActionResetInstanceAttribute: ActionResetInstanceAttributeRouter,
  ActionResetNetworkInterfaceAttribute: ActionResetNetworkInterfaceAttributeRouter,
  ActionResetSnapshotAttribute: ActionResetSnapshotAttributeRouter,
  ActionRestoreAddressToClassic: ActionRestoreAddressToClassicRouter,
  ActionRestoreImageFromRecycleBin: ActionRestoreImageFromRecycleBinRouter,
  ActionRestoreManagedPrefixListVersion: ActionRestoreManagedPrefixListVersionRouter,
  ActionRestoreSnapshotFromRecycleBin: ActionRestoreSnapshotFromRecycleBinRouter,
  ActionRestoreSnapshotTier: ActionRestoreSnapshotTierRouter,
  ActionRevokeClientVpnIngress: ActionRevokeClientVpnIngressRouter,
  ActionRevokeSecurityGroupEgress: ActionRevokeSecurityGroupEgressRouter,
  ActionRevokeSecurityGroupIngress: ActionRevokeSecurityGroupIngressRouter,
  ActionRunInstances: ActionRunInstancesRouter,
  ActionRunScheduledInstances: ActionRunScheduledInstancesRouter,
  ActionSearchLocalGatewayRoutes: ActionSearchLocalGatewayRoutesRouter,
  ActionSearchTransitGatewayMulticastGroups: ActionSearchTransitGatewayMulticastGroupsRouter,
  ActionSearchTransitGatewayRoutes: ActionSearchTransitGatewayRoutesRouter,
  ActionSendDiagnosticInterrupt: ActionSendDiagnosticInterruptRouter,
  ActionStartInstances: ActionStartInstancesRouter,
  ActionStartNetworkInsightsAccessScopeAnalysis:
    ActionStartNetworkInsightsAccessScopeAnalysisRouter,
  ActionStartNetworkInsightsAnalysis: ActionStartNetworkInsightsAnalysisRouter,
  ActionStartVpcEndpointServicePrivateDnsVerification:
    ActionStartVpcEndpointServicePrivateDnsVerificationRouter,
  ActionStopInstances: ActionStopInstancesRouter,
  ActionTerminateClientVpnConnections: ActionTerminateClientVpnConnectionsRouter,
  ActionTerminateInstances: ActionTerminateInstancesRouter,
  ActionUnassignIpv6Addresses: ActionUnassignIpv6AddressesRouter,
  ActionUnassignPrivateIpAddresses: ActionUnassignPrivateIpAddressesRouter,
  ActionUnassignPrivateNatGatewayAddress: ActionUnassignPrivateNatGatewayAddressRouter,
  ActionUnmonitorInstances: ActionUnmonitorInstancesRouter,
  ActionUpdateSecurityGroupRuleDescriptionsEgress:
    ActionUpdateSecurityGroupRuleDescriptionsEgressRouter,
  ActionUpdateSecurityGroupRuleDescriptionsIngress:
    ActionUpdateSecurityGroupRuleDescriptionsIngressRouter,
  ActionWithdrawByoipCidr: ActionWithdrawByoipCidrRouter,
})

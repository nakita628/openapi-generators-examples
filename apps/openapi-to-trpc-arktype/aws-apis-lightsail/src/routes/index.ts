import { initTRPC } from '@trpc/server'
import { XAmzTargetLightsail20161128AllocateStaticIpRouter } from './x-amz-target-lightsail20161128-allocate-static-ip'
import { XAmzTargetLightsail20161128AttachCertificateToDistributionRouter } from './x-amz-target-lightsail20161128-attach-certificate-to-distribution'
import { XAmzTargetLightsail20161128AttachDiskRouter } from './x-amz-target-lightsail20161128-attach-disk'
import { XAmzTargetLightsail20161128AttachInstancesToLoadBalancerRouter } from './x-amz-target-lightsail20161128-attach-instances-to-load-balancer'
import { XAmzTargetLightsail20161128AttachLoadBalancerTlsCertificateRouter } from './x-amz-target-lightsail20161128-attach-load-balancer-tls-certificate'
import { XAmzTargetLightsail20161128AttachStaticIpRouter } from './x-amz-target-lightsail20161128-attach-static-ip'
import { XAmzTargetLightsail20161128CloseInstancePublicPortsRouter } from './x-amz-target-lightsail20161128-close-instance-public-ports'
import { XAmzTargetLightsail20161128CopySnapshotRouter } from './x-amz-target-lightsail20161128-copy-snapshot'
import { XAmzTargetLightsail20161128CreateBucketRouter } from './x-amz-target-lightsail20161128-create-bucket'
import { XAmzTargetLightsail20161128CreateBucketAccessKeyRouter } from './x-amz-target-lightsail20161128-create-bucket-access-key'
import { XAmzTargetLightsail20161128CreateCertificateRouter } from './x-amz-target-lightsail20161128-create-certificate'
import { XAmzTargetLightsail20161128CreateCloudFormationStackRouter } from './x-amz-target-lightsail20161128-create-cloud-formation-stack'
import { XAmzTargetLightsail20161128CreateContactMethodRouter } from './x-amz-target-lightsail20161128-create-contact-method'
import { XAmzTargetLightsail20161128CreateContainerServiceRouter } from './x-amz-target-lightsail20161128-create-container-service'
import { XAmzTargetLightsail20161128CreateContainerServiceDeploymentRouter } from './x-amz-target-lightsail20161128-create-container-service-deployment'
import { XAmzTargetLightsail20161128CreateContainerServiceRegistryLoginRouter } from './x-amz-target-lightsail20161128-create-container-service-registry-login'
import { XAmzTargetLightsail20161128CreateDiskRouter } from './x-amz-target-lightsail20161128-create-disk'
import { XAmzTargetLightsail20161128CreateDiskFromSnapshotRouter } from './x-amz-target-lightsail20161128-create-disk-from-snapshot'
import { XAmzTargetLightsail20161128CreateDiskSnapshotRouter } from './x-amz-target-lightsail20161128-create-disk-snapshot'
import { XAmzTargetLightsail20161128CreateDistributionRouter } from './x-amz-target-lightsail20161128-create-distribution'
import { XAmzTargetLightsail20161128CreateDomainRouter } from './x-amz-target-lightsail20161128-create-domain'
import { XAmzTargetLightsail20161128CreateDomainEntryRouter } from './x-amz-target-lightsail20161128-create-domain-entry'
import { XAmzTargetLightsail20161128CreateGUISessionAccessDetailsRouter } from './x-amz-target-lightsail20161128-create-gui-session-access-details'
import { XAmzTargetLightsail20161128CreateInstanceSnapshotRouter } from './x-amz-target-lightsail20161128-create-instance-snapshot'
import { XAmzTargetLightsail20161128CreateInstancesRouter } from './x-amz-target-lightsail20161128-create-instances'
import { XAmzTargetLightsail20161128CreateInstancesFromSnapshotRouter } from './x-amz-target-lightsail20161128-create-instances-from-snapshot'
import { XAmzTargetLightsail20161128CreateKeyPairRouter } from './x-amz-target-lightsail20161128-create-key-pair'
import { XAmzTargetLightsail20161128CreateLoadBalancerRouter } from './x-amz-target-lightsail20161128-create-load-balancer'
import { XAmzTargetLightsail20161128CreateLoadBalancerTlsCertificateRouter } from './x-amz-target-lightsail20161128-create-load-balancer-tls-certificate'
import { XAmzTargetLightsail20161128CreateRelationalDatabaseRouter } from './x-amz-target-lightsail20161128-create-relational-database'
import { XAmzTargetLightsail20161128CreateRelationalDatabaseFromSnapshotRouter } from './x-amz-target-lightsail20161128-create-relational-database-from-snapshot'
import { XAmzTargetLightsail20161128CreateRelationalDatabaseSnapshotRouter } from './x-amz-target-lightsail20161128-create-relational-database-snapshot'
import { XAmzTargetLightsail20161128DeleteAlarmRouter } from './x-amz-target-lightsail20161128-delete-alarm'
import { XAmzTargetLightsail20161128DeleteAutoSnapshotRouter } from './x-amz-target-lightsail20161128-delete-auto-snapshot'
import { XAmzTargetLightsail20161128DeleteBucketRouter } from './x-amz-target-lightsail20161128-delete-bucket'
import { XAmzTargetLightsail20161128DeleteBucketAccessKeyRouter } from './x-amz-target-lightsail20161128-delete-bucket-access-key'
import { XAmzTargetLightsail20161128DeleteCertificateRouter } from './x-amz-target-lightsail20161128-delete-certificate'
import { XAmzTargetLightsail20161128DeleteContactMethodRouter } from './x-amz-target-lightsail20161128-delete-contact-method'
import { XAmzTargetLightsail20161128DeleteContainerImageRouter } from './x-amz-target-lightsail20161128-delete-container-image'
import { XAmzTargetLightsail20161128DeleteContainerServiceRouter } from './x-amz-target-lightsail20161128-delete-container-service'
import { XAmzTargetLightsail20161128DeleteDiskRouter } from './x-amz-target-lightsail20161128-delete-disk'
import { XAmzTargetLightsail20161128DeleteDiskSnapshotRouter } from './x-amz-target-lightsail20161128-delete-disk-snapshot'
import { XAmzTargetLightsail20161128DeleteDistributionRouter } from './x-amz-target-lightsail20161128-delete-distribution'
import { XAmzTargetLightsail20161128DeleteDomainRouter } from './x-amz-target-lightsail20161128-delete-domain'
import { XAmzTargetLightsail20161128DeleteDomainEntryRouter } from './x-amz-target-lightsail20161128-delete-domain-entry'
import { XAmzTargetLightsail20161128DeleteInstanceRouter } from './x-amz-target-lightsail20161128-delete-instance'
import { XAmzTargetLightsail20161128DeleteInstanceSnapshotRouter } from './x-amz-target-lightsail20161128-delete-instance-snapshot'
import { XAmzTargetLightsail20161128DeleteKeyPairRouter } from './x-amz-target-lightsail20161128-delete-key-pair'
import { XAmzTargetLightsail20161128DeleteKnownHostKeysRouter } from './x-amz-target-lightsail20161128-delete-known-host-keys'
import { XAmzTargetLightsail20161128DeleteLoadBalancerRouter } from './x-amz-target-lightsail20161128-delete-load-balancer'
import { XAmzTargetLightsail20161128DeleteLoadBalancerTlsCertificateRouter } from './x-amz-target-lightsail20161128-delete-load-balancer-tls-certificate'
import { XAmzTargetLightsail20161128DeleteRelationalDatabaseRouter } from './x-amz-target-lightsail20161128-delete-relational-database'
import { XAmzTargetLightsail20161128DeleteRelationalDatabaseSnapshotRouter } from './x-amz-target-lightsail20161128-delete-relational-database-snapshot'
import { XAmzTargetLightsail20161128DetachCertificateFromDistributionRouter } from './x-amz-target-lightsail20161128-detach-certificate-from-distribution'
import { XAmzTargetLightsail20161128DetachDiskRouter } from './x-amz-target-lightsail20161128-detach-disk'
import { XAmzTargetLightsail20161128DetachInstancesFromLoadBalancerRouter } from './x-amz-target-lightsail20161128-detach-instances-from-load-balancer'
import { XAmzTargetLightsail20161128DetachStaticIpRouter } from './x-amz-target-lightsail20161128-detach-static-ip'
import { XAmzTargetLightsail20161128DisableAddOnRouter } from './x-amz-target-lightsail20161128-disable-add-on'
import { XAmzTargetLightsail20161128DownloadDefaultKeyPairRouter } from './x-amz-target-lightsail20161128-download-default-key-pair'
import { XAmzTargetLightsail20161128EnableAddOnRouter } from './x-amz-target-lightsail20161128-enable-add-on'
import { XAmzTargetLightsail20161128ExportSnapshotRouter } from './x-amz-target-lightsail20161128-export-snapshot'
import { XAmzTargetLightsail20161128GetActiveNamesRouter } from './x-amz-target-lightsail20161128-get-active-names'
import { XAmzTargetLightsail20161128GetAlarmsRouter } from './x-amz-target-lightsail20161128-get-alarms'
import { XAmzTargetLightsail20161128GetAutoSnapshotsRouter } from './x-amz-target-lightsail20161128-get-auto-snapshots'
import { XAmzTargetLightsail20161128GetBlueprintsRouter } from './x-amz-target-lightsail20161128-get-blueprints'
import { XAmzTargetLightsail20161128GetBucketAccessKeysRouter } from './x-amz-target-lightsail20161128-get-bucket-access-keys'
import { XAmzTargetLightsail20161128GetBucketBundlesRouter } from './x-amz-target-lightsail20161128-get-bucket-bundles'
import { XAmzTargetLightsail20161128GetBucketMetricDataRouter } from './x-amz-target-lightsail20161128-get-bucket-metric-data'
import { XAmzTargetLightsail20161128GetBucketsRouter } from './x-amz-target-lightsail20161128-get-buckets'
import { XAmzTargetLightsail20161128GetBundlesRouter } from './x-amz-target-lightsail20161128-get-bundles'
import { XAmzTargetLightsail20161128GetCertificatesRouter } from './x-amz-target-lightsail20161128-get-certificates'
import { XAmzTargetLightsail20161128GetCloudFormationStackRecordsRouter } from './x-amz-target-lightsail20161128-get-cloud-formation-stack-records'
import { XAmzTargetLightsail20161128GetContactMethodsRouter } from './x-amz-target-lightsail20161128-get-contact-methods'
import { XAmzTargetLightsail20161128GetContainerAPIMetadataRouter } from './x-amz-target-lightsail20161128-get-container-api-metadata'
import { XAmzTargetLightsail20161128GetContainerImagesRouter } from './x-amz-target-lightsail20161128-get-container-images'
import { XAmzTargetLightsail20161128GetContainerLogRouter } from './x-amz-target-lightsail20161128-get-container-log'
import { XAmzTargetLightsail20161128GetContainerServiceDeploymentsRouter } from './x-amz-target-lightsail20161128-get-container-service-deployments'
import { XAmzTargetLightsail20161128GetContainerServiceMetricDataRouter } from './x-amz-target-lightsail20161128-get-container-service-metric-data'
import { XAmzTargetLightsail20161128GetContainerServicePowersRouter } from './x-amz-target-lightsail20161128-get-container-service-powers'
import { XAmzTargetLightsail20161128GetContainerServicesRouter } from './x-amz-target-lightsail20161128-get-container-services'
import { XAmzTargetLightsail20161128GetCostEstimateRouter } from './x-amz-target-lightsail20161128-get-cost-estimate'
import { XAmzTargetLightsail20161128GetDiskRouter } from './x-amz-target-lightsail20161128-get-disk'
import { XAmzTargetLightsail20161128GetDiskSnapshotRouter } from './x-amz-target-lightsail20161128-get-disk-snapshot'
import { XAmzTargetLightsail20161128GetDiskSnapshotsRouter } from './x-amz-target-lightsail20161128-get-disk-snapshots'
import { XAmzTargetLightsail20161128GetDisksRouter } from './x-amz-target-lightsail20161128-get-disks'
import { XAmzTargetLightsail20161128GetDistributionBundlesRouter } from './x-amz-target-lightsail20161128-get-distribution-bundles'
import { XAmzTargetLightsail20161128GetDistributionLatestCacheResetRouter } from './x-amz-target-lightsail20161128-get-distribution-latest-cache-reset'
import { XAmzTargetLightsail20161128GetDistributionMetricDataRouter } from './x-amz-target-lightsail20161128-get-distribution-metric-data'
import { XAmzTargetLightsail20161128GetDistributionsRouter } from './x-amz-target-lightsail20161128-get-distributions'
import { XAmzTargetLightsail20161128GetDomainRouter } from './x-amz-target-lightsail20161128-get-domain'
import { XAmzTargetLightsail20161128GetDomainsRouter } from './x-amz-target-lightsail20161128-get-domains'
import { XAmzTargetLightsail20161128GetExportSnapshotRecordsRouter } from './x-amz-target-lightsail20161128-get-export-snapshot-records'
import { XAmzTargetLightsail20161128GetInstanceRouter } from './x-amz-target-lightsail20161128-get-instance'
import { XAmzTargetLightsail20161128GetInstanceAccessDetailsRouter } from './x-amz-target-lightsail20161128-get-instance-access-details'
import { XAmzTargetLightsail20161128GetInstanceMetricDataRouter } from './x-amz-target-lightsail20161128-get-instance-metric-data'
import { XAmzTargetLightsail20161128GetInstancePortStatesRouter } from './x-amz-target-lightsail20161128-get-instance-port-states'
import { XAmzTargetLightsail20161128GetInstanceSnapshotRouter } from './x-amz-target-lightsail20161128-get-instance-snapshot'
import { XAmzTargetLightsail20161128GetInstanceSnapshotsRouter } from './x-amz-target-lightsail20161128-get-instance-snapshots'
import { XAmzTargetLightsail20161128GetInstanceStateRouter } from './x-amz-target-lightsail20161128-get-instance-state'
import { XAmzTargetLightsail20161128GetInstancesRouter } from './x-amz-target-lightsail20161128-get-instances'
import { XAmzTargetLightsail20161128GetKeyPairRouter } from './x-amz-target-lightsail20161128-get-key-pair'
import { XAmzTargetLightsail20161128GetKeyPairsRouter } from './x-amz-target-lightsail20161128-get-key-pairs'
import { XAmzTargetLightsail20161128GetLoadBalancerRouter } from './x-amz-target-lightsail20161128-get-load-balancer'
import { XAmzTargetLightsail20161128GetLoadBalancerMetricDataRouter } from './x-amz-target-lightsail20161128-get-load-balancer-metric-data'
import { XAmzTargetLightsail20161128GetLoadBalancerTlsCertificatesRouter } from './x-amz-target-lightsail20161128-get-load-balancer-tls-certificates'
import { XAmzTargetLightsail20161128GetLoadBalancerTlsPoliciesRouter } from './x-amz-target-lightsail20161128-get-load-balancer-tls-policies'
import { XAmzTargetLightsail20161128GetLoadBalancersRouter } from './x-amz-target-lightsail20161128-get-load-balancers'
import { XAmzTargetLightsail20161128GetOperationRouter } from './x-amz-target-lightsail20161128-get-operation'
import { XAmzTargetLightsail20161128GetOperationsRouter } from './x-amz-target-lightsail20161128-get-operations'
import { XAmzTargetLightsail20161128GetOperationsForResourceRouter } from './x-amz-target-lightsail20161128-get-operations-for-resource'
import { XAmzTargetLightsail20161128GetRegionsRouter } from './x-amz-target-lightsail20161128-get-regions'
import { XAmzTargetLightsail20161128GetRelationalDatabaseRouter } from './x-amz-target-lightsail20161128-get-relational-database'
import { XAmzTargetLightsail20161128GetRelationalDatabaseBlueprintsRouter } from './x-amz-target-lightsail20161128-get-relational-database-blueprints'
import { XAmzTargetLightsail20161128GetRelationalDatabaseBundlesRouter } from './x-amz-target-lightsail20161128-get-relational-database-bundles'
import { XAmzTargetLightsail20161128GetRelationalDatabaseEventsRouter } from './x-amz-target-lightsail20161128-get-relational-database-events'
import { XAmzTargetLightsail20161128GetRelationalDatabaseLogEventsRouter } from './x-amz-target-lightsail20161128-get-relational-database-log-events'
import { XAmzTargetLightsail20161128GetRelationalDatabaseLogStreamsRouter } from './x-amz-target-lightsail20161128-get-relational-database-log-streams'
import { XAmzTargetLightsail20161128GetRelationalDatabaseMasterUserPasswordRouter } from './x-amz-target-lightsail20161128-get-relational-database-master-user-password'
import { XAmzTargetLightsail20161128GetRelationalDatabaseMetricDataRouter } from './x-amz-target-lightsail20161128-get-relational-database-metric-data'
import { XAmzTargetLightsail20161128GetRelationalDatabaseParametersRouter } from './x-amz-target-lightsail20161128-get-relational-database-parameters'
import { XAmzTargetLightsail20161128GetRelationalDatabaseSnapshotRouter } from './x-amz-target-lightsail20161128-get-relational-database-snapshot'
import { XAmzTargetLightsail20161128GetRelationalDatabaseSnapshotsRouter } from './x-amz-target-lightsail20161128-get-relational-database-snapshots'
import { XAmzTargetLightsail20161128GetRelationalDatabasesRouter } from './x-amz-target-lightsail20161128-get-relational-databases'
import { XAmzTargetLightsail20161128GetStaticIpRouter } from './x-amz-target-lightsail20161128-get-static-ip'
import { XAmzTargetLightsail20161128GetStaticIpsRouter } from './x-amz-target-lightsail20161128-get-static-ips'
import { XAmzTargetLightsail20161128ImportKeyPairRouter } from './x-amz-target-lightsail20161128-import-key-pair'
import { XAmzTargetLightsail20161128IsVpcPeeredRouter } from './x-amz-target-lightsail20161128-is-vpc-peered'
import { XAmzTargetLightsail20161128OpenInstancePublicPortsRouter } from './x-amz-target-lightsail20161128-open-instance-public-ports'
import { XAmzTargetLightsail20161128PeerVpcRouter } from './x-amz-target-lightsail20161128-peer-vpc'
import { XAmzTargetLightsail20161128PutAlarmRouter } from './x-amz-target-lightsail20161128-put-alarm'
import { XAmzTargetLightsail20161128PutInstancePublicPortsRouter } from './x-amz-target-lightsail20161128-put-instance-public-ports'
import { XAmzTargetLightsail20161128RebootInstanceRouter } from './x-amz-target-lightsail20161128-reboot-instance'
import { XAmzTargetLightsail20161128RebootRelationalDatabaseRouter } from './x-amz-target-lightsail20161128-reboot-relational-database'
import { XAmzTargetLightsail20161128RegisterContainerImageRouter } from './x-amz-target-lightsail20161128-register-container-image'
import { XAmzTargetLightsail20161128ReleaseStaticIpRouter } from './x-amz-target-lightsail20161128-release-static-ip'
import { XAmzTargetLightsail20161128ResetDistributionCacheRouter } from './x-amz-target-lightsail20161128-reset-distribution-cache'
import { XAmzTargetLightsail20161128SendContactMethodVerificationRouter } from './x-amz-target-lightsail20161128-send-contact-method-verification'
import { XAmzTargetLightsail20161128SetIpAddressTypeRouter } from './x-amz-target-lightsail20161128-set-ip-address-type'
import { XAmzTargetLightsail20161128SetResourceAccessForBucketRouter } from './x-amz-target-lightsail20161128-set-resource-access-for-bucket'
import { XAmzTargetLightsail20161128StartGUISessionRouter } from './x-amz-target-lightsail20161128-start-gui-session'
import { XAmzTargetLightsail20161128StartInstanceRouter } from './x-amz-target-lightsail20161128-start-instance'
import { XAmzTargetLightsail20161128StartRelationalDatabaseRouter } from './x-amz-target-lightsail20161128-start-relational-database'
import { XAmzTargetLightsail20161128StopGUISessionRouter } from './x-amz-target-lightsail20161128-stop-gui-session'
import { XAmzTargetLightsail20161128StopInstanceRouter } from './x-amz-target-lightsail20161128-stop-instance'
import { XAmzTargetLightsail20161128StopRelationalDatabaseRouter } from './x-amz-target-lightsail20161128-stop-relational-database'
import { XAmzTargetLightsail20161128TagResourceRouter } from './x-amz-target-lightsail20161128-tag-resource'
import { XAmzTargetLightsail20161128TestAlarmRouter } from './x-amz-target-lightsail20161128-test-alarm'
import { XAmzTargetLightsail20161128UnpeerVpcRouter } from './x-amz-target-lightsail20161128-unpeer-vpc'
import { XAmzTargetLightsail20161128UntagResourceRouter } from './x-amz-target-lightsail20161128-untag-resource'
import { XAmzTargetLightsail20161128UpdateBucketRouter } from './x-amz-target-lightsail20161128-update-bucket'
import { XAmzTargetLightsail20161128UpdateBucketBundleRouter } from './x-amz-target-lightsail20161128-update-bucket-bundle'
import { XAmzTargetLightsail20161128UpdateContainerServiceRouter } from './x-amz-target-lightsail20161128-update-container-service'
import { XAmzTargetLightsail20161128UpdateDistributionRouter } from './x-amz-target-lightsail20161128-update-distribution'
import { XAmzTargetLightsail20161128UpdateDistributionBundleRouter } from './x-amz-target-lightsail20161128-update-distribution-bundle'
import { XAmzTargetLightsail20161128UpdateDomainEntryRouter } from './x-amz-target-lightsail20161128-update-domain-entry'
import { XAmzTargetLightsail20161128UpdateInstanceMetadataOptionsRouter } from './x-amz-target-lightsail20161128-update-instance-metadata-options'
import { XAmzTargetLightsail20161128UpdateLoadBalancerAttributeRouter } from './x-amz-target-lightsail20161128-update-load-balancer-attribute'
import { XAmzTargetLightsail20161128UpdateRelationalDatabaseRouter } from './x-amz-target-lightsail20161128-update-relational-database'
import { XAmzTargetLightsail20161128UpdateRelationalDatabaseParametersRouter } from './x-amz-target-lightsail20161128-update-relational-database-parameters'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetLightsail20161128AllocateStaticIp: XAmzTargetLightsail20161128AllocateStaticIpRouter,
  XAmzTargetLightsail20161128AttachCertificateToDistribution:
    XAmzTargetLightsail20161128AttachCertificateToDistributionRouter,
  XAmzTargetLightsail20161128AttachDisk: XAmzTargetLightsail20161128AttachDiskRouter,
  XAmzTargetLightsail20161128AttachInstancesToLoadBalancer:
    XAmzTargetLightsail20161128AttachInstancesToLoadBalancerRouter,
  XAmzTargetLightsail20161128AttachLoadBalancerTlsCertificate:
    XAmzTargetLightsail20161128AttachLoadBalancerTlsCertificateRouter,
  XAmzTargetLightsail20161128AttachStaticIp: XAmzTargetLightsail20161128AttachStaticIpRouter,
  XAmzTargetLightsail20161128CloseInstancePublicPorts:
    XAmzTargetLightsail20161128CloseInstancePublicPortsRouter,
  XAmzTargetLightsail20161128CopySnapshot: XAmzTargetLightsail20161128CopySnapshotRouter,
  XAmzTargetLightsail20161128CreateBucket: XAmzTargetLightsail20161128CreateBucketRouter,
  XAmzTargetLightsail20161128CreateBucketAccessKey:
    XAmzTargetLightsail20161128CreateBucketAccessKeyRouter,
  XAmzTargetLightsail20161128CreateCertificate: XAmzTargetLightsail20161128CreateCertificateRouter,
  XAmzTargetLightsail20161128CreateCloudFormationStack:
    XAmzTargetLightsail20161128CreateCloudFormationStackRouter,
  XAmzTargetLightsail20161128CreateContactMethod:
    XAmzTargetLightsail20161128CreateContactMethodRouter,
  XAmzTargetLightsail20161128CreateContainerService:
    XAmzTargetLightsail20161128CreateContainerServiceRouter,
  XAmzTargetLightsail20161128CreateContainerServiceDeployment:
    XAmzTargetLightsail20161128CreateContainerServiceDeploymentRouter,
  XAmzTargetLightsail20161128CreateContainerServiceRegistryLogin:
    XAmzTargetLightsail20161128CreateContainerServiceRegistryLoginRouter,
  XAmzTargetLightsail20161128CreateDisk: XAmzTargetLightsail20161128CreateDiskRouter,
  XAmzTargetLightsail20161128CreateDiskFromSnapshot:
    XAmzTargetLightsail20161128CreateDiskFromSnapshotRouter,
  XAmzTargetLightsail20161128CreateDiskSnapshot:
    XAmzTargetLightsail20161128CreateDiskSnapshotRouter,
  XAmzTargetLightsail20161128CreateDistribution:
    XAmzTargetLightsail20161128CreateDistributionRouter,
  XAmzTargetLightsail20161128CreateDomain: XAmzTargetLightsail20161128CreateDomainRouter,
  XAmzTargetLightsail20161128CreateDomainEntry: XAmzTargetLightsail20161128CreateDomainEntryRouter,
  XAmzTargetLightsail20161128CreateGUISessionAccessDetails:
    XAmzTargetLightsail20161128CreateGUISessionAccessDetailsRouter,
  XAmzTargetLightsail20161128CreateInstanceSnapshot:
    XAmzTargetLightsail20161128CreateInstanceSnapshotRouter,
  XAmzTargetLightsail20161128CreateInstances: XAmzTargetLightsail20161128CreateInstancesRouter,
  XAmzTargetLightsail20161128CreateInstancesFromSnapshot:
    XAmzTargetLightsail20161128CreateInstancesFromSnapshotRouter,
  XAmzTargetLightsail20161128CreateKeyPair: XAmzTargetLightsail20161128CreateKeyPairRouter,
  XAmzTargetLightsail20161128CreateLoadBalancer:
    XAmzTargetLightsail20161128CreateLoadBalancerRouter,
  XAmzTargetLightsail20161128CreateLoadBalancerTlsCertificate:
    XAmzTargetLightsail20161128CreateLoadBalancerTlsCertificateRouter,
  XAmzTargetLightsail20161128CreateRelationalDatabase:
    XAmzTargetLightsail20161128CreateRelationalDatabaseRouter,
  XAmzTargetLightsail20161128CreateRelationalDatabaseFromSnapshot:
    XAmzTargetLightsail20161128CreateRelationalDatabaseFromSnapshotRouter,
  XAmzTargetLightsail20161128CreateRelationalDatabaseSnapshot:
    XAmzTargetLightsail20161128CreateRelationalDatabaseSnapshotRouter,
  XAmzTargetLightsail20161128DeleteAlarm: XAmzTargetLightsail20161128DeleteAlarmRouter,
  XAmzTargetLightsail20161128DeleteAutoSnapshot:
    XAmzTargetLightsail20161128DeleteAutoSnapshotRouter,
  XAmzTargetLightsail20161128DeleteBucket: XAmzTargetLightsail20161128DeleteBucketRouter,
  XAmzTargetLightsail20161128DeleteBucketAccessKey:
    XAmzTargetLightsail20161128DeleteBucketAccessKeyRouter,
  XAmzTargetLightsail20161128DeleteCertificate: XAmzTargetLightsail20161128DeleteCertificateRouter,
  XAmzTargetLightsail20161128DeleteContactMethod:
    XAmzTargetLightsail20161128DeleteContactMethodRouter,
  XAmzTargetLightsail20161128DeleteContainerImage:
    XAmzTargetLightsail20161128DeleteContainerImageRouter,
  XAmzTargetLightsail20161128DeleteContainerService:
    XAmzTargetLightsail20161128DeleteContainerServiceRouter,
  XAmzTargetLightsail20161128DeleteDisk: XAmzTargetLightsail20161128DeleteDiskRouter,
  XAmzTargetLightsail20161128DeleteDiskSnapshot:
    XAmzTargetLightsail20161128DeleteDiskSnapshotRouter,
  XAmzTargetLightsail20161128DeleteDistribution:
    XAmzTargetLightsail20161128DeleteDistributionRouter,
  XAmzTargetLightsail20161128DeleteDomain: XAmzTargetLightsail20161128DeleteDomainRouter,
  XAmzTargetLightsail20161128DeleteDomainEntry: XAmzTargetLightsail20161128DeleteDomainEntryRouter,
  XAmzTargetLightsail20161128DeleteInstance: XAmzTargetLightsail20161128DeleteInstanceRouter,
  XAmzTargetLightsail20161128DeleteInstanceSnapshot:
    XAmzTargetLightsail20161128DeleteInstanceSnapshotRouter,
  XAmzTargetLightsail20161128DeleteKeyPair: XAmzTargetLightsail20161128DeleteKeyPairRouter,
  XAmzTargetLightsail20161128DeleteKnownHostKeys:
    XAmzTargetLightsail20161128DeleteKnownHostKeysRouter,
  XAmzTargetLightsail20161128DeleteLoadBalancer:
    XAmzTargetLightsail20161128DeleteLoadBalancerRouter,
  XAmzTargetLightsail20161128DeleteLoadBalancerTlsCertificate:
    XAmzTargetLightsail20161128DeleteLoadBalancerTlsCertificateRouter,
  XAmzTargetLightsail20161128DeleteRelationalDatabase:
    XAmzTargetLightsail20161128DeleteRelationalDatabaseRouter,
  XAmzTargetLightsail20161128DeleteRelationalDatabaseSnapshot:
    XAmzTargetLightsail20161128DeleteRelationalDatabaseSnapshotRouter,
  XAmzTargetLightsail20161128DetachCertificateFromDistribution:
    XAmzTargetLightsail20161128DetachCertificateFromDistributionRouter,
  XAmzTargetLightsail20161128DetachDisk: XAmzTargetLightsail20161128DetachDiskRouter,
  XAmzTargetLightsail20161128DetachInstancesFromLoadBalancer:
    XAmzTargetLightsail20161128DetachInstancesFromLoadBalancerRouter,
  XAmzTargetLightsail20161128DetachStaticIp: XAmzTargetLightsail20161128DetachStaticIpRouter,
  XAmzTargetLightsail20161128DisableAddOn: XAmzTargetLightsail20161128DisableAddOnRouter,
  XAmzTargetLightsail20161128DownloadDefaultKeyPair:
    XAmzTargetLightsail20161128DownloadDefaultKeyPairRouter,
  XAmzTargetLightsail20161128EnableAddOn: XAmzTargetLightsail20161128EnableAddOnRouter,
  XAmzTargetLightsail20161128ExportSnapshot: XAmzTargetLightsail20161128ExportSnapshotRouter,
  XAmzTargetLightsail20161128GetActiveNames: XAmzTargetLightsail20161128GetActiveNamesRouter,
  XAmzTargetLightsail20161128GetAlarms: XAmzTargetLightsail20161128GetAlarmsRouter,
  XAmzTargetLightsail20161128GetAutoSnapshots: XAmzTargetLightsail20161128GetAutoSnapshotsRouter,
  XAmzTargetLightsail20161128GetBlueprints: XAmzTargetLightsail20161128GetBlueprintsRouter,
  XAmzTargetLightsail20161128GetBucketAccessKeys:
    XAmzTargetLightsail20161128GetBucketAccessKeysRouter,
  XAmzTargetLightsail20161128GetBucketBundles: XAmzTargetLightsail20161128GetBucketBundlesRouter,
  XAmzTargetLightsail20161128GetBucketMetricData:
    XAmzTargetLightsail20161128GetBucketMetricDataRouter,
  XAmzTargetLightsail20161128GetBuckets: XAmzTargetLightsail20161128GetBucketsRouter,
  XAmzTargetLightsail20161128GetBundles: XAmzTargetLightsail20161128GetBundlesRouter,
  XAmzTargetLightsail20161128GetCertificates: XAmzTargetLightsail20161128GetCertificatesRouter,
  XAmzTargetLightsail20161128GetCloudFormationStackRecords:
    XAmzTargetLightsail20161128GetCloudFormationStackRecordsRouter,
  XAmzTargetLightsail20161128GetContactMethods: XAmzTargetLightsail20161128GetContactMethodsRouter,
  XAmzTargetLightsail20161128GetContainerAPIMetadata:
    XAmzTargetLightsail20161128GetContainerAPIMetadataRouter,
  XAmzTargetLightsail20161128GetContainerImages:
    XAmzTargetLightsail20161128GetContainerImagesRouter,
  XAmzTargetLightsail20161128GetContainerLog: XAmzTargetLightsail20161128GetContainerLogRouter,
  XAmzTargetLightsail20161128GetContainerServiceDeployments:
    XAmzTargetLightsail20161128GetContainerServiceDeploymentsRouter,
  XAmzTargetLightsail20161128GetContainerServiceMetricData:
    XAmzTargetLightsail20161128GetContainerServiceMetricDataRouter,
  XAmzTargetLightsail20161128GetContainerServicePowers:
    XAmzTargetLightsail20161128GetContainerServicePowersRouter,
  XAmzTargetLightsail20161128GetContainerServices:
    XAmzTargetLightsail20161128GetContainerServicesRouter,
  XAmzTargetLightsail20161128GetCostEstimate: XAmzTargetLightsail20161128GetCostEstimateRouter,
  XAmzTargetLightsail20161128GetDisk: XAmzTargetLightsail20161128GetDiskRouter,
  XAmzTargetLightsail20161128GetDiskSnapshot: XAmzTargetLightsail20161128GetDiskSnapshotRouter,
  XAmzTargetLightsail20161128GetDiskSnapshots: XAmzTargetLightsail20161128GetDiskSnapshotsRouter,
  XAmzTargetLightsail20161128GetDisks: XAmzTargetLightsail20161128GetDisksRouter,
  XAmzTargetLightsail20161128GetDistributionBundles:
    XAmzTargetLightsail20161128GetDistributionBundlesRouter,
  XAmzTargetLightsail20161128GetDistributionLatestCacheReset:
    XAmzTargetLightsail20161128GetDistributionLatestCacheResetRouter,
  XAmzTargetLightsail20161128GetDistributionMetricData:
    XAmzTargetLightsail20161128GetDistributionMetricDataRouter,
  XAmzTargetLightsail20161128GetDistributions: XAmzTargetLightsail20161128GetDistributionsRouter,
  XAmzTargetLightsail20161128GetDomain: XAmzTargetLightsail20161128GetDomainRouter,
  XAmzTargetLightsail20161128GetDomains: XAmzTargetLightsail20161128GetDomainsRouter,
  XAmzTargetLightsail20161128GetExportSnapshotRecords:
    XAmzTargetLightsail20161128GetExportSnapshotRecordsRouter,
  XAmzTargetLightsail20161128GetInstance: XAmzTargetLightsail20161128GetInstanceRouter,
  XAmzTargetLightsail20161128GetInstanceAccessDetails:
    XAmzTargetLightsail20161128GetInstanceAccessDetailsRouter,
  XAmzTargetLightsail20161128GetInstanceMetricData:
    XAmzTargetLightsail20161128GetInstanceMetricDataRouter,
  XAmzTargetLightsail20161128GetInstancePortStates:
    XAmzTargetLightsail20161128GetInstancePortStatesRouter,
  XAmzTargetLightsail20161128GetInstanceSnapshot:
    XAmzTargetLightsail20161128GetInstanceSnapshotRouter,
  XAmzTargetLightsail20161128GetInstanceSnapshots:
    XAmzTargetLightsail20161128GetInstanceSnapshotsRouter,
  XAmzTargetLightsail20161128GetInstanceState: XAmzTargetLightsail20161128GetInstanceStateRouter,
  XAmzTargetLightsail20161128GetInstances: XAmzTargetLightsail20161128GetInstancesRouter,
  XAmzTargetLightsail20161128GetKeyPair: XAmzTargetLightsail20161128GetKeyPairRouter,
  XAmzTargetLightsail20161128GetKeyPairs: XAmzTargetLightsail20161128GetKeyPairsRouter,
  XAmzTargetLightsail20161128GetLoadBalancer: XAmzTargetLightsail20161128GetLoadBalancerRouter,
  XAmzTargetLightsail20161128GetLoadBalancerMetricData:
    XAmzTargetLightsail20161128GetLoadBalancerMetricDataRouter,
  XAmzTargetLightsail20161128GetLoadBalancerTlsCertificates:
    XAmzTargetLightsail20161128GetLoadBalancerTlsCertificatesRouter,
  XAmzTargetLightsail20161128GetLoadBalancerTlsPolicies:
    XAmzTargetLightsail20161128GetLoadBalancerTlsPoliciesRouter,
  XAmzTargetLightsail20161128GetLoadBalancers: XAmzTargetLightsail20161128GetLoadBalancersRouter,
  XAmzTargetLightsail20161128GetOperation: XAmzTargetLightsail20161128GetOperationRouter,
  XAmzTargetLightsail20161128GetOperations: XAmzTargetLightsail20161128GetOperationsRouter,
  XAmzTargetLightsail20161128GetOperationsForResource:
    XAmzTargetLightsail20161128GetOperationsForResourceRouter,
  XAmzTargetLightsail20161128GetRegions: XAmzTargetLightsail20161128GetRegionsRouter,
  XAmzTargetLightsail20161128GetRelationalDatabase:
    XAmzTargetLightsail20161128GetRelationalDatabaseRouter,
  XAmzTargetLightsail20161128GetRelationalDatabaseBlueprints:
    XAmzTargetLightsail20161128GetRelationalDatabaseBlueprintsRouter,
  XAmzTargetLightsail20161128GetRelationalDatabaseBundles:
    XAmzTargetLightsail20161128GetRelationalDatabaseBundlesRouter,
  XAmzTargetLightsail20161128GetRelationalDatabaseEvents:
    XAmzTargetLightsail20161128GetRelationalDatabaseEventsRouter,
  XAmzTargetLightsail20161128GetRelationalDatabaseLogEvents:
    XAmzTargetLightsail20161128GetRelationalDatabaseLogEventsRouter,
  XAmzTargetLightsail20161128GetRelationalDatabaseLogStreams:
    XAmzTargetLightsail20161128GetRelationalDatabaseLogStreamsRouter,
  XAmzTargetLightsail20161128GetRelationalDatabaseMasterUserPassword:
    XAmzTargetLightsail20161128GetRelationalDatabaseMasterUserPasswordRouter,
  XAmzTargetLightsail20161128GetRelationalDatabaseMetricData:
    XAmzTargetLightsail20161128GetRelationalDatabaseMetricDataRouter,
  XAmzTargetLightsail20161128GetRelationalDatabaseParameters:
    XAmzTargetLightsail20161128GetRelationalDatabaseParametersRouter,
  XAmzTargetLightsail20161128GetRelationalDatabaseSnapshot:
    XAmzTargetLightsail20161128GetRelationalDatabaseSnapshotRouter,
  XAmzTargetLightsail20161128GetRelationalDatabaseSnapshots:
    XAmzTargetLightsail20161128GetRelationalDatabaseSnapshotsRouter,
  XAmzTargetLightsail20161128GetRelationalDatabases:
    XAmzTargetLightsail20161128GetRelationalDatabasesRouter,
  XAmzTargetLightsail20161128GetStaticIp: XAmzTargetLightsail20161128GetStaticIpRouter,
  XAmzTargetLightsail20161128GetStaticIps: XAmzTargetLightsail20161128GetStaticIpsRouter,
  XAmzTargetLightsail20161128ImportKeyPair: XAmzTargetLightsail20161128ImportKeyPairRouter,
  XAmzTargetLightsail20161128IsVpcPeered: XAmzTargetLightsail20161128IsVpcPeeredRouter,
  XAmzTargetLightsail20161128OpenInstancePublicPorts:
    XAmzTargetLightsail20161128OpenInstancePublicPortsRouter,
  XAmzTargetLightsail20161128PeerVpc: XAmzTargetLightsail20161128PeerVpcRouter,
  XAmzTargetLightsail20161128PutAlarm: XAmzTargetLightsail20161128PutAlarmRouter,
  XAmzTargetLightsail20161128PutInstancePublicPorts:
    XAmzTargetLightsail20161128PutInstancePublicPortsRouter,
  XAmzTargetLightsail20161128RebootInstance: XAmzTargetLightsail20161128RebootInstanceRouter,
  XAmzTargetLightsail20161128RebootRelationalDatabase:
    XAmzTargetLightsail20161128RebootRelationalDatabaseRouter,
  XAmzTargetLightsail20161128RegisterContainerImage:
    XAmzTargetLightsail20161128RegisterContainerImageRouter,
  XAmzTargetLightsail20161128ReleaseStaticIp: XAmzTargetLightsail20161128ReleaseStaticIpRouter,
  XAmzTargetLightsail20161128ResetDistributionCache:
    XAmzTargetLightsail20161128ResetDistributionCacheRouter,
  XAmzTargetLightsail20161128SendContactMethodVerification:
    XAmzTargetLightsail20161128SendContactMethodVerificationRouter,
  XAmzTargetLightsail20161128SetIpAddressType: XAmzTargetLightsail20161128SetIpAddressTypeRouter,
  XAmzTargetLightsail20161128SetResourceAccessForBucket:
    XAmzTargetLightsail20161128SetResourceAccessForBucketRouter,
  XAmzTargetLightsail20161128StartGUISession: XAmzTargetLightsail20161128StartGUISessionRouter,
  XAmzTargetLightsail20161128StartInstance: XAmzTargetLightsail20161128StartInstanceRouter,
  XAmzTargetLightsail20161128StartRelationalDatabase:
    XAmzTargetLightsail20161128StartRelationalDatabaseRouter,
  XAmzTargetLightsail20161128StopGUISession: XAmzTargetLightsail20161128StopGUISessionRouter,
  XAmzTargetLightsail20161128StopInstance: XAmzTargetLightsail20161128StopInstanceRouter,
  XAmzTargetLightsail20161128StopRelationalDatabase:
    XAmzTargetLightsail20161128StopRelationalDatabaseRouter,
  XAmzTargetLightsail20161128TagResource: XAmzTargetLightsail20161128TagResourceRouter,
  XAmzTargetLightsail20161128TestAlarm: XAmzTargetLightsail20161128TestAlarmRouter,
  XAmzTargetLightsail20161128UnpeerVpc: XAmzTargetLightsail20161128UnpeerVpcRouter,
  XAmzTargetLightsail20161128UntagResource: XAmzTargetLightsail20161128UntagResourceRouter,
  XAmzTargetLightsail20161128UpdateBucket: XAmzTargetLightsail20161128UpdateBucketRouter,
  XAmzTargetLightsail20161128UpdateBucketBundle:
    XAmzTargetLightsail20161128UpdateBucketBundleRouter,
  XAmzTargetLightsail20161128UpdateContainerService:
    XAmzTargetLightsail20161128UpdateContainerServiceRouter,
  XAmzTargetLightsail20161128UpdateDistribution:
    XAmzTargetLightsail20161128UpdateDistributionRouter,
  XAmzTargetLightsail20161128UpdateDistributionBundle:
    XAmzTargetLightsail20161128UpdateDistributionBundleRouter,
  XAmzTargetLightsail20161128UpdateDomainEntry: XAmzTargetLightsail20161128UpdateDomainEntryRouter,
  XAmzTargetLightsail20161128UpdateInstanceMetadataOptions:
    XAmzTargetLightsail20161128UpdateInstanceMetadataOptionsRouter,
  XAmzTargetLightsail20161128UpdateLoadBalancerAttribute:
    XAmzTargetLightsail20161128UpdateLoadBalancerAttributeRouter,
  XAmzTargetLightsail20161128UpdateRelationalDatabase:
    XAmzTargetLightsail20161128UpdateRelationalDatabaseRouter,
  XAmzTargetLightsail20161128UpdateRelationalDatabaseParameters:
    XAmzTargetLightsail20161128UpdateRelationalDatabaseParametersRouter,
})

import { initTRPC } from '@trpc/server'
import { XAmzTargetDeviceFarm20150623CreateDevicePoolRouter } from './x-amz-target-device-farm20150623-create-device-pool'
import { XAmzTargetDeviceFarm20150623CreateInstanceProfileRouter } from './x-amz-target-device-farm20150623-create-instance-profile'
import { XAmzTargetDeviceFarm20150623CreateNetworkProfileRouter } from './x-amz-target-device-farm20150623-create-network-profile'
import { XAmzTargetDeviceFarm20150623CreateProjectRouter } from './x-amz-target-device-farm20150623-create-project'
import { XAmzTargetDeviceFarm20150623CreateRemoteAccessSessionRouter } from './x-amz-target-device-farm20150623-create-remote-access-session'
import { XAmzTargetDeviceFarm20150623CreateTestGridProjectRouter } from './x-amz-target-device-farm20150623-create-test-grid-project'
import { XAmzTargetDeviceFarm20150623CreateTestGridUrlRouter } from './x-amz-target-device-farm20150623-create-test-grid-url'
import { XAmzTargetDeviceFarm20150623CreateUploadRouter } from './x-amz-target-device-farm20150623-create-upload'
import { XAmzTargetDeviceFarm20150623CreateVPCEConfigurationRouter } from './x-amz-target-device-farm20150623-create-vpce-configuration'
import { XAmzTargetDeviceFarm20150623DeleteDevicePoolRouter } from './x-amz-target-device-farm20150623-delete-device-pool'
import { XAmzTargetDeviceFarm20150623DeleteInstanceProfileRouter } from './x-amz-target-device-farm20150623-delete-instance-profile'
import { XAmzTargetDeviceFarm20150623DeleteNetworkProfileRouter } from './x-amz-target-device-farm20150623-delete-network-profile'
import { XAmzTargetDeviceFarm20150623DeleteProjectRouter } from './x-amz-target-device-farm20150623-delete-project'
import { XAmzTargetDeviceFarm20150623DeleteRemoteAccessSessionRouter } from './x-amz-target-device-farm20150623-delete-remote-access-session'
import { XAmzTargetDeviceFarm20150623DeleteRunRouter } from './x-amz-target-device-farm20150623-delete-run'
import { XAmzTargetDeviceFarm20150623DeleteTestGridProjectRouter } from './x-amz-target-device-farm20150623-delete-test-grid-project'
import { XAmzTargetDeviceFarm20150623DeleteUploadRouter } from './x-amz-target-device-farm20150623-delete-upload'
import { XAmzTargetDeviceFarm20150623DeleteVPCEConfigurationRouter } from './x-amz-target-device-farm20150623-delete-vpce-configuration'
import { XAmzTargetDeviceFarm20150623GetAccountSettingsRouter } from './x-amz-target-device-farm20150623-get-account-settings'
import { XAmzTargetDeviceFarm20150623GetDeviceRouter } from './x-amz-target-device-farm20150623-get-device'
import { XAmzTargetDeviceFarm20150623GetDeviceInstanceRouter } from './x-amz-target-device-farm20150623-get-device-instance'
import { XAmzTargetDeviceFarm20150623GetDevicePoolRouter } from './x-amz-target-device-farm20150623-get-device-pool'
import { XAmzTargetDeviceFarm20150623GetDevicePoolCompatibilityRouter } from './x-amz-target-device-farm20150623-get-device-pool-compatibility'
import { XAmzTargetDeviceFarm20150623GetInstanceProfileRouter } from './x-amz-target-device-farm20150623-get-instance-profile'
import { XAmzTargetDeviceFarm20150623GetJobRouter } from './x-amz-target-device-farm20150623-get-job'
import { XAmzTargetDeviceFarm20150623GetNetworkProfileRouter } from './x-amz-target-device-farm20150623-get-network-profile'
import { XAmzTargetDeviceFarm20150623GetOfferingStatusRouter } from './x-amz-target-device-farm20150623-get-offering-status'
import { XAmzTargetDeviceFarm20150623GetProjectRouter } from './x-amz-target-device-farm20150623-get-project'
import { XAmzTargetDeviceFarm20150623GetRemoteAccessSessionRouter } from './x-amz-target-device-farm20150623-get-remote-access-session'
import { XAmzTargetDeviceFarm20150623GetRunRouter } from './x-amz-target-device-farm20150623-get-run'
import { XAmzTargetDeviceFarm20150623GetSuiteRouter } from './x-amz-target-device-farm20150623-get-suite'
import { XAmzTargetDeviceFarm20150623GetTestRouter } from './x-amz-target-device-farm20150623-get-test'
import { XAmzTargetDeviceFarm20150623GetTestGridProjectRouter } from './x-amz-target-device-farm20150623-get-test-grid-project'
import { XAmzTargetDeviceFarm20150623GetTestGridSessionRouter } from './x-amz-target-device-farm20150623-get-test-grid-session'
import { XAmzTargetDeviceFarm20150623GetUploadRouter } from './x-amz-target-device-farm20150623-get-upload'
import { XAmzTargetDeviceFarm20150623GetVPCEConfigurationRouter } from './x-amz-target-device-farm20150623-get-vpce-configuration'
import { XAmzTargetDeviceFarm20150623InstallToRemoteAccessSessionRouter } from './x-amz-target-device-farm20150623-install-to-remote-access-session'
import { XAmzTargetDeviceFarm20150623ListArtifactsRouter } from './x-amz-target-device-farm20150623-list-artifacts'
import { XAmzTargetDeviceFarm20150623ListDeviceInstancesRouter } from './x-amz-target-device-farm20150623-list-device-instances'
import { XAmzTargetDeviceFarm20150623ListDevicePoolsRouter } from './x-amz-target-device-farm20150623-list-device-pools'
import { XAmzTargetDeviceFarm20150623ListDevicesRouter } from './x-amz-target-device-farm20150623-list-devices'
import { XAmzTargetDeviceFarm20150623ListInstanceProfilesRouter } from './x-amz-target-device-farm20150623-list-instance-profiles'
import { XAmzTargetDeviceFarm20150623ListJobsRouter } from './x-amz-target-device-farm20150623-list-jobs'
import { XAmzTargetDeviceFarm20150623ListNetworkProfilesRouter } from './x-amz-target-device-farm20150623-list-network-profiles'
import { XAmzTargetDeviceFarm20150623ListOfferingPromotionsRouter } from './x-amz-target-device-farm20150623-list-offering-promotions'
import { XAmzTargetDeviceFarm20150623ListOfferingTransactionsRouter } from './x-amz-target-device-farm20150623-list-offering-transactions'
import { XAmzTargetDeviceFarm20150623ListOfferingsRouter } from './x-amz-target-device-farm20150623-list-offerings'
import { XAmzTargetDeviceFarm20150623ListProjectsRouter } from './x-amz-target-device-farm20150623-list-projects'
import { XAmzTargetDeviceFarm20150623ListRemoteAccessSessionsRouter } from './x-amz-target-device-farm20150623-list-remote-access-sessions'
import { XAmzTargetDeviceFarm20150623ListRunsRouter } from './x-amz-target-device-farm20150623-list-runs'
import { XAmzTargetDeviceFarm20150623ListSamplesRouter } from './x-amz-target-device-farm20150623-list-samples'
import { XAmzTargetDeviceFarm20150623ListSuitesRouter } from './x-amz-target-device-farm20150623-list-suites'
import { XAmzTargetDeviceFarm20150623ListTagsForResourceRouter } from './x-amz-target-device-farm20150623-list-tags-for-resource'
import { XAmzTargetDeviceFarm20150623ListTestGridProjectsRouter } from './x-amz-target-device-farm20150623-list-test-grid-projects'
import { XAmzTargetDeviceFarm20150623ListTestGridSessionActionsRouter } from './x-amz-target-device-farm20150623-list-test-grid-session-actions'
import { XAmzTargetDeviceFarm20150623ListTestGridSessionArtifactsRouter } from './x-amz-target-device-farm20150623-list-test-grid-session-artifacts'
import { XAmzTargetDeviceFarm20150623ListTestGridSessionsRouter } from './x-amz-target-device-farm20150623-list-test-grid-sessions'
import { XAmzTargetDeviceFarm20150623ListTestsRouter } from './x-amz-target-device-farm20150623-list-tests'
import { XAmzTargetDeviceFarm20150623ListUniqueProblemsRouter } from './x-amz-target-device-farm20150623-list-unique-problems'
import { XAmzTargetDeviceFarm20150623ListUploadsRouter } from './x-amz-target-device-farm20150623-list-uploads'
import { XAmzTargetDeviceFarm20150623ListVPCEConfigurationsRouter } from './x-amz-target-device-farm20150623-list-vpce-configurations'
import { XAmzTargetDeviceFarm20150623PurchaseOfferingRouter } from './x-amz-target-device-farm20150623-purchase-offering'
import { XAmzTargetDeviceFarm20150623RenewOfferingRouter } from './x-amz-target-device-farm20150623-renew-offering'
import { XAmzTargetDeviceFarm20150623ScheduleRunRouter } from './x-amz-target-device-farm20150623-schedule-run'
import { XAmzTargetDeviceFarm20150623StopJobRouter } from './x-amz-target-device-farm20150623-stop-job'
import { XAmzTargetDeviceFarm20150623StopRemoteAccessSessionRouter } from './x-amz-target-device-farm20150623-stop-remote-access-session'
import { XAmzTargetDeviceFarm20150623StopRunRouter } from './x-amz-target-device-farm20150623-stop-run'
import { XAmzTargetDeviceFarm20150623TagResourceRouter } from './x-amz-target-device-farm20150623-tag-resource'
import { XAmzTargetDeviceFarm20150623UntagResourceRouter } from './x-amz-target-device-farm20150623-untag-resource'
import { XAmzTargetDeviceFarm20150623UpdateDeviceInstanceRouter } from './x-amz-target-device-farm20150623-update-device-instance'
import { XAmzTargetDeviceFarm20150623UpdateDevicePoolRouter } from './x-amz-target-device-farm20150623-update-device-pool'
import { XAmzTargetDeviceFarm20150623UpdateInstanceProfileRouter } from './x-amz-target-device-farm20150623-update-instance-profile'
import { XAmzTargetDeviceFarm20150623UpdateNetworkProfileRouter } from './x-amz-target-device-farm20150623-update-network-profile'
import { XAmzTargetDeviceFarm20150623UpdateProjectRouter } from './x-amz-target-device-farm20150623-update-project'
import { XAmzTargetDeviceFarm20150623UpdateTestGridProjectRouter } from './x-amz-target-device-farm20150623-update-test-grid-project'
import { XAmzTargetDeviceFarm20150623UpdateUploadRouter } from './x-amz-target-device-farm20150623-update-upload'
import { XAmzTargetDeviceFarm20150623UpdateVPCEConfigurationRouter } from './x-amz-target-device-farm20150623-update-vpce-configuration'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetDeviceFarm20150623CreateDevicePool: XAmzTargetDeviceFarm20150623CreateDevicePoolRouter,
  XAmzTargetDeviceFarm20150623CreateInstanceProfile:
    XAmzTargetDeviceFarm20150623CreateInstanceProfileRouter,
  XAmzTargetDeviceFarm20150623CreateNetworkProfile:
    XAmzTargetDeviceFarm20150623CreateNetworkProfileRouter,
  XAmzTargetDeviceFarm20150623CreateProject: XAmzTargetDeviceFarm20150623CreateProjectRouter,
  XAmzTargetDeviceFarm20150623CreateRemoteAccessSession:
    XAmzTargetDeviceFarm20150623CreateRemoteAccessSessionRouter,
  XAmzTargetDeviceFarm20150623CreateTestGridProject:
    XAmzTargetDeviceFarm20150623CreateTestGridProjectRouter,
  XAmzTargetDeviceFarm20150623CreateTestGridUrl:
    XAmzTargetDeviceFarm20150623CreateTestGridUrlRouter,
  XAmzTargetDeviceFarm20150623CreateUpload: XAmzTargetDeviceFarm20150623CreateUploadRouter,
  XAmzTargetDeviceFarm20150623CreateVPCEConfiguration:
    XAmzTargetDeviceFarm20150623CreateVPCEConfigurationRouter,
  XAmzTargetDeviceFarm20150623DeleteDevicePool: XAmzTargetDeviceFarm20150623DeleteDevicePoolRouter,
  XAmzTargetDeviceFarm20150623DeleteInstanceProfile:
    XAmzTargetDeviceFarm20150623DeleteInstanceProfileRouter,
  XAmzTargetDeviceFarm20150623DeleteNetworkProfile:
    XAmzTargetDeviceFarm20150623DeleteNetworkProfileRouter,
  XAmzTargetDeviceFarm20150623DeleteProject: XAmzTargetDeviceFarm20150623DeleteProjectRouter,
  XAmzTargetDeviceFarm20150623DeleteRemoteAccessSession:
    XAmzTargetDeviceFarm20150623DeleteRemoteAccessSessionRouter,
  XAmzTargetDeviceFarm20150623DeleteRun: XAmzTargetDeviceFarm20150623DeleteRunRouter,
  XAmzTargetDeviceFarm20150623DeleteTestGridProject:
    XAmzTargetDeviceFarm20150623DeleteTestGridProjectRouter,
  XAmzTargetDeviceFarm20150623DeleteUpload: XAmzTargetDeviceFarm20150623DeleteUploadRouter,
  XAmzTargetDeviceFarm20150623DeleteVPCEConfiguration:
    XAmzTargetDeviceFarm20150623DeleteVPCEConfigurationRouter,
  XAmzTargetDeviceFarm20150623GetAccountSettings:
    XAmzTargetDeviceFarm20150623GetAccountSettingsRouter,
  XAmzTargetDeviceFarm20150623GetDevice: XAmzTargetDeviceFarm20150623GetDeviceRouter,
  XAmzTargetDeviceFarm20150623GetDeviceInstance:
    XAmzTargetDeviceFarm20150623GetDeviceInstanceRouter,
  XAmzTargetDeviceFarm20150623GetDevicePool: XAmzTargetDeviceFarm20150623GetDevicePoolRouter,
  XAmzTargetDeviceFarm20150623GetDevicePoolCompatibility:
    XAmzTargetDeviceFarm20150623GetDevicePoolCompatibilityRouter,
  XAmzTargetDeviceFarm20150623GetInstanceProfile:
    XAmzTargetDeviceFarm20150623GetInstanceProfileRouter,
  XAmzTargetDeviceFarm20150623GetJob: XAmzTargetDeviceFarm20150623GetJobRouter,
  XAmzTargetDeviceFarm20150623GetNetworkProfile:
    XAmzTargetDeviceFarm20150623GetNetworkProfileRouter,
  XAmzTargetDeviceFarm20150623GetOfferingStatus:
    XAmzTargetDeviceFarm20150623GetOfferingStatusRouter,
  XAmzTargetDeviceFarm20150623GetProject: XAmzTargetDeviceFarm20150623GetProjectRouter,
  XAmzTargetDeviceFarm20150623GetRemoteAccessSession:
    XAmzTargetDeviceFarm20150623GetRemoteAccessSessionRouter,
  XAmzTargetDeviceFarm20150623GetRun: XAmzTargetDeviceFarm20150623GetRunRouter,
  XAmzTargetDeviceFarm20150623GetSuite: XAmzTargetDeviceFarm20150623GetSuiteRouter,
  XAmzTargetDeviceFarm20150623GetTest: XAmzTargetDeviceFarm20150623GetTestRouter,
  XAmzTargetDeviceFarm20150623GetTestGridProject:
    XAmzTargetDeviceFarm20150623GetTestGridProjectRouter,
  XAmzTargetDeviceFarm20150623GetTestGridSession:
    XAmzTargetDeviceFarm20150623GetTestGridSessionRouter,
  XAmzTargetDeviceFarm20150623GetUpload: XAmzTargetDeviceFarm20150623GetUploadRouter,
  XAmzTargetDeviceFarm20150623GetVPCEConfiguration:
    XAmzTargetDeviceFarm20150623GetVPCEConfigurationRouter,
  XAmzTargetDeviceFarm20150623InstallToRemoteAccessSession:
    XAmzTargetDeviceFarm20150623InstallToRemoteAccessSessionRouter,
  XAmzTargetDeviceFarm20150623ListArtifacts: XAmzTargetDeviceFarm20150623ListArtifactsRouter,
  XAmzTargetDeviceFarm20150623ListDeviceInstances:
    XAmzTargetDeviceFarm20150623ListDeviceInstancesRouter,
  XAmzTargetDeviceFarm20150623ListDevicePools: XAmzTargetDeviceFarm20150623ListDevicePoolsRouter,
  XAmzTargetDeviceFarm20150623ListDevices: XAmzTargetDeviceFarm20150623ListDevicesRouter,
  XAmzTargetDeviceFarm20150623ListInstanceProfiles:
    XAmzTargetDeviceFarm20150623ListInstanceProfilesRouter,
  XAmzTargetDeviceFarm20150623ListJobs: XAmzTargetDeviceFarm20150623ListJobsRouter,
  XAmzTargetDeviceFarm20150623ListNetworkProfiles:
    XAmzTargetDeviceFarm20150623ListNetworkProfilesRouter,
  XAmzTargetDeviceFarm20150623ListOfferingPromotions:
    XAmzTargetDeviceFarm20150623ListOfferingPromotionsRouter,
  XAmzTargetDeviceFarm20150623ListOfferingTransactions:
    XAmzTargetDeviceFarm20150623ListOfferingTransactionsRouter,
  XAmzTargetDeviceFarm20150623ListOfferings: XAmzTargetDeviceFarm20150623ListOfferingsRouter,
  XAmzTargetDeviceFarm20150623ListProjects: XAmzTargetDeviceFarm20150623ListProjectsRouter,
  XAmzTargetDeviceFarm20150623ListRemoteAccessSessions:
    XAmzTargetDeviceFarm20150623ListRemoteAccessSessionsRouter,
  XAmzTargetDeviceFarm20150623ListRuns: XAmzTargetDeviceFarm20150623ListRunsRouter,
  XAmzTargetDeviceFarm20150623ListSamples: XAmzTargetDeviceFarm20150623ListSamplesRouter,
  XAmzTargetDeviceFarm20150623ListSuites: XAmzTargetDeviceFarm20150623ListSuitesRouter,
  XAmzTargetDeviceFarm20150623ListTagsForResource:
    XAmzTargetDeviceFarm20150623ListTagsForResourceRouter,
  XAmzTargetDeviceFarm20150623ListTestGridProjects:
    XAmzTargetDeviceFarm20150623ListTestGridProjectsRouter,
  XAmzTargetDeviceFarm20150623ListTestGridSessionActions:
    XAmzTargetDeviceFarm20150623ListTestGridSessionActionsRouter,
  XAmzTargetDeviceFarm20150623ListTestGridSessionArtifacts:
    XAmzTargetDeviceFarm20150623ListTestGridSessionArtifactsRouter,
  XAmzTargetDeviceFarm20150623ListTestGridSessions:
    XAmzTargetDeviceFarm20150623ListTestGridSessionsRouter,
  XAmzTargetDeviceFarm20150623ListTests: XAmzTargetDeviceFarm20150623ListTestsRouter,
  XAmzTargetDeviceFarm20150623ListUniqueProblems:
    XAmzTargetDeviceFarm20150623ListUniqueProblemsRouter,
  XAmzTargetDeviceFarm20150623ListUploads: XAmzTargetDeviceFarm20150623ListUploadsRouter,
  XAmzTargetDeviceFarm20150623ListVPCEConfigurations:
    XAmzTargetDeviceFarm20150623ListVPCEConfigurationsRouter,
  XAmzTargetDeviceFarm20150623PurchaseOffering: XAmzTargetDeviceFarm20150623PurchaseOfferingRouter,
  XAmzTargetDeviceFarm20150623RenewOffering: XAmzTargetDeviceFarm20150623RenewOfferingRouter,
  XAmzTargetDeviceFarm20150623ScheduleRun: XAmzTargetDeviceFarm20150623ScheduleRunRouter,
  XAmzTargetDeviceFarm20150623StopJob: XAmzTargetDeviceFarm20150623StopJobRouter,
  XAmzTargetDeviceFarm20150623StopRemoteAccessSession:
    XAmzTargetDeviceFarm20150623StopRemoteAccessSessionRouter,
  XAmzTargetDeviceFarm20150623StopRun: XAmzTargetDeviceFarm20150623StopRunRouter,
  XAmzTargetDeviceFarm20150623TagResource: XAmzTargetDeviceFarm20150623TagResourceRouter,
  XAmzTargetDeviceFarm20150623UntagResource: XAmzTargetDeviceFarm20150623UntagResourceRouter,
  XAmzTargetDeviceFarm20150623UpdateDeviceInstance:
    XAmzTargetDeviceFarm20150623UpdateDeviceInstanceRouter,
  XAmzTargetDeviceFarm20150623UpdateDevicePool: XAmzTargetDeviceFarm20150623UpdateDevicePoolRouter,
  XAmzTargetDeviceFarm20150623UpdateInstanceProfile:
    XAmzTargetDeviceFarm20150623UpdateInstanceProfileRouter,
  XAmzTargetDeviceFarm20150623UpdateNetworkProfile:
    XAmzTargetDeviceFarm20150623UpdateNetworkProfileRouter,
  XAmzTargetDeviceFarm20150623UpdateProject: XAmzTargetDeviceFarm20150623UpdateProjectRouter,
  XAmzTargetDeviceFarm20150623UpdateTestGridProject:
    XAmzTargetDeviceFarm20150623UpdateTestGridProjectRouter,
  XAmzTargetDeviceFarm20150623UpdateUpload: XAmzTargetDeviceFarm20150623UpdateUploadRouter,
  XAmzTargetDeviceFarm20150623UpdateVPCEConfiguration:
    XAmzTargetDeviceFarm20150623UpdateVPCEConfigurationRouter,
})

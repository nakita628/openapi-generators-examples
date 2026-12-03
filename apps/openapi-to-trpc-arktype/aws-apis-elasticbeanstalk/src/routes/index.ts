import { initTRPC } from '@trpc/server'
import { ActionAbortEnvironmentUpdateRouter } from './action-abort-environment-update'
import { ActionApplyEnvironmentManagedActionRouter } from './action-apply-environment-managed-action'
import { ActionAssociateEnvironmentOperationsRoleRouter } from './action-associate-environment-operations-role'
import { ActionCheckDNSAvailabilityRouter } from './action-check-dns-availability'
import { ActionComposeEnvironmentsRouter } from './action-compose-environments'
import { ActionCreateApplicationRouter } from './action-create-application'
import { ActionCreateApplicationVersionRouter } from './action-create-application-version'
import { ActionCreateConfigurationTemplateRouter } from './action-create-configuration-template'
import { ActionCreateEnvironmentRouter } from './action-create-environment'
import { ActionCreatePlatformVersionRouter } from './action-create-platform-version'
import { ActionCreateStorageLocationRouter } from './action-create-storage-location'
import { ActionDeleteApplicationRouter } from './action-delete-application'
import { ActionDeleteApplicationVersionRouter } from './action-delete-application-version'
import { ActionDeleteConfigurationTemplateRouter } from './action-delete-configuration-template'
import { ActionDeleteEnvironmentConfigurationRouter } from './action-delete-environment-configuration'
import { ActionDeletePlatformVersionRouter } from './action-delete-platform-version'
import { ActionDescribeAccountAttributesRouter } from './action-describe-account-attributes'
import { ActionDescribeApplicationVersionsRouter } from './action-describe-application-versions'
import { ActionDescribeApplicationsRouter } from './action-describe-applications'
import { ActionDescribeConfigurationOptionsRouter } from './action-describe-configuration-options'
import { ActionDescribeConfigurationSettingsRouter } from './action-describe-configuration-settings'
import { ActionDescribeEnvironmentHealthRouter } from './action-describe-environment-health'
import { ActionDescribeEnvironmentManagedActionHistoryRouter } from './action-describe-environment-managed-action-history'
import { ActionDescribeEnvironmentManagedActionsRouter } from './action-describe-environment-managed-actions'
import { ActionDescribeEnvironmentResourcesRouter } from './action-describe-environment-resources'
import { ActionDescribeEnvironmentsRouter } from './action-describe-environments'
import { ActionDescribeEventsRouter } from './action-describe-events'
import { ActionDescribeInstancesHealthRouter } from './action-describe-instances-health'
import { ActionDescribePlatformVersionRouter } from './action-describe-platform-version'
import { ActionDisassociateEnvironmentOperationsRoleRouter } from './action-disassociate-environment-operations-role'
import { ActionListAvailableSolutionStacksRouter } from './action-list-available-solution-stacks'
import { ActionListPlatformBranchesRouter } from './action-list-platform-branches'
import { ActionListPlatformVersionsRouter } from './action-list-platform-versions'
import { ActionListTagsForResourceRouter } from './action-list-tags-for-resource'
import { ActionRebuildEnvironmentRouter } from './action-rebuild-environment'
import { ActionRequestEnvironmentInfoRouter } from './action-request-environment-info'
import { ActionRestartAppServerRouter } from './action-restart-app-server'
import { ActionRetrieveEnvironmentInfoRouter } from './action-retrieve-environment-info'
import { ActionSwapEnvironmentCNAMEsRouter } from './action-swap-environment-cnam-es'
import { ActionTerminateEnvironmentRouter } from './action-terminate-environment'
import { ActionUpdateApplicationRouter } from './action-update-application'
import { ActionUpdateApplicationResourceLifecycleRouter } from './action-update-application-resource-lifecycle'
import { ActionUpdateApplicationVersionRouter } from './action-update-application-version'
import { ActionUpdateConfigurationTemplateRouter } from './action-update-configuration-template'
import { ActionUpdateEnvironmentRouter } from './action-update-environment'
import { ActionUpdateTagsForResourceRouter } from './action-update-tags-for-resource'
import { ActionValidateConfigurationSettingsRouter } from './action-validate-configuration-settings'

const t = initTRPC.create()

export const appRouter = t.router({
  ActionAbortEnvironmentUpdate: ActionAbortEnvironmentUpdateRouter,
  ActionApplyEnvironmentManagedAction: ActionApplyEnvironmentManagedActionRouter,
  ActionAssociateEnvironmentOperationsRole: ActionAssociateEnvironmentOperationsRoleRouter,
  ActionCheckDNSAvailability: ActionCheckDNSAvailabilityRouter,
  ActionComposeEnvironments: ActionComposeEnvironmentsRouter,
  ActionCreateApplication: ActionCreateApplicationRouter,
  ActionCreateApplicationVersion: ActionCreateApplicationVersionRouter,
  ActionCreateConfigurationTemplate: ActionCreateConfigurationTemplateRouter,
  ActionCreateEnvironment: ActionCreateEnvironmentRouter,
  ActionCreatePlatformVersion: ActionCreatePlatformVersionRouter,
  ActionCreateStorageLocation: ActionCreateStorageLocationRouter,
  ActionDeleteApplication: ActionDeleteApplicationRouter,
  ActionDeleteApplicationVersion: ActionDeleteApplicationVersionRouter,
  ActionDeleteConfigurationTemplate: ActionDeleteConfigurationTemplateRouter,
  ActionDeleteEnvironmentConfiguration: ActionDeleteEnvironmentConfigurationRouter,
  ActionDeletePlatformVersion: ActionDeletePlatformVersionRouter,
  ActionDescribeAccountAttributes: ActionDescribeAccountAttributesRouter,
  ActionDescribeApplicationVersions: ActionDescribeApplicationVersionsRouter,
  ActionDescribeApplications: ActionDescribeApplicationsRouter,
  ActionDescribeConfigurationOptions: ActionDescribeConfigurationOptionsRouter,
  ActionDescribeConfigurationSettings: ActionDescribeConfigurationSettingsRouter,
  ActionDescribeEnvironmentHealth: ActionDescribeEnvironmentHealthRouter,
  ActionDescribeEnvironmentManagedActionHistory:
    ActionDescribeEnvironmentManagedActionHistoryRouter,
  ActionDescribeEnvironmentManagedActions: ActionDescribeEnvironmentManagedActionsRouter,
  ActionDescribeEnvironmentResources: ActionDescribeEnvironmentResourcesRouter,
  ActionDescribeEnvironments: ActionDescribeEnvironmentsRouter,
  ActionDescribeEvents: ActionDescribeEventsRouter,
  ActionDescribeInstancesHealth: ActionDescribeInstancesHealthRouter,
  ActionDescribePlatformVersion: ActionDescribePlatformVersionRouter,
  ActionDisassociateEnvironmentOperationsRole: ActionDisassociateEnvironmentOperationsRoleRouter,
  ActionListAvailableSolutionStacks: ActionListAvailableSolutionStacksRouter,
  ActionListPlatformBranches: ActionListPlatformBranchesRouter,
  ActionListPlatformVersions: ActionListPlatformVersionsRouter,
  ActionListTagsForResource: ActionListTagsForResourceRouter,
  ActionRebuildEnvironment: ActionRebuildEnvironmentRouter,
  ActionRequestEnvironmentInfo: ActionRequestEnvironmentInfoRouter,
  ActionRestartAppServer: ActionRestartAppServerRouter,
  ActionRetrieveEnvironmentInfo: ActionRetrieveEnvironmentInfoRouter,
  ActionSwapEnvironmentCNAMEs: ActionSwapEnvironmentCNAMEsRouter,
  ActionTerminateEnvironment: ActionTerminateEnvironmentRouter,
  ActionUpdateApplication: ActionUpdateApplicationRouter,
  ActionUpdateApplicationResourceLifecycle: ActionUpdateApplicationResourceLifecycleRouter,
  ActionUpdateApplicationVersion: ActionUpdateApplicationVersionRouter,
  ActionUpdateConfigurationTemplate: ActionUpdateConfigurationTemplateRouter,
  ActionUpdateEnvironment: ActionUpdateEnvironmentRouter,
  ActionUpdateTagsForResource: ActionUpdateTagsForResourceRouter,
  ActionValidateConfigurationSettings: ActionValidateConfigurationSettingsRouter,
})

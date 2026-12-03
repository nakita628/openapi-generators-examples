import { initTRPC } from '@trpc/server'
import { ArchiveApplicationRouter } from './archive-application'
import { ArchiveWaveRouter } from './archive-wave'
import { AssociateApplicationsRouter } from './associate-applications'
import { AssociateSourceServersRouter } from './associate-source-servers'
import { ChangeServerLifeCycleStateRouter } from './change-server-life-cycle-state'
import { CreateApplicationRouter } from './create-application'
import { CreateLaunchConfigurationTemplateRouter } from './create-launch-configuration-template'
import { CreateReplicationConfigurationTemplateRouter } from './create-replication-configuration-template'
import { CreateWaveRouter } from './create-wave'
import { DeleteApplicationRouter } from './delete-application'
import { DeleteJobRouter } from './delete-job'
import { DeleteLaunchConfigurationTemplateRouter } from './delete-launch-configuration-template'
import { DeleteReplicationConfigurationTemplateRouter } from './delete-replication-configuration-template'
import { DeleteSourceServerRouter } from './delete-source-server'
import { DeleteVcenterClientRouter } from './delete-vcenter-client'
import { DeleteWaveRouter } from './delete-wave'
import { DescribeJobLogItemsRouter } from './describe-job-log-items'
import { DescribeJobsRouter } from './describe-jobs'
import { DescribeLaunchConfigurationTemplatesRouter } from './describe-launch-configuration-templates'
import { DescribeReplicationConfigurationTemplatesRouter } from './describe-replication-configuration-templates'
import { DescribeSourceServersRouter } from './describe-source-servers'
import { DescribeVcenterClientsRouter } from './describe-vcenter-clients'
import { DisassociateApplicationsRouter } from './disassociate-applications'
import { DisassociateSourceServersRouter } from './disassociate-source-servers'
import { DisconnectFromServiceRouter } from './disconnect-from-service'
import { FinalizeCutoverRouter } from './finalize-cutover'
import { GetLaunchConfigurationRouter } from './get-launch-configuration'
import { GetReplicationConfigurationRouter } from './get-replication-configuration'
import { InitializeServiceRouter } from './initialize-service'
import { ListApplicationsRouter } from './list-applications'
import { ListExportErrorsRouter } from './list-export-errors'
import { ListExportsRouter } from './list-exports'
import { ListImportErrorsRouter } from './list-import-errors'
import { ListImportsRouter } from './list-imports'
import { ListSourceServerActionsRouter } from './list-source-server-actions'
import { tagsRouter } from './tags'
import { ListTemplateActionsRouter } from './list-template-actions'
import { ListWavesRouter } from './list-waves'
import { MarkAsArchivedRouter } from './mark-as-archived'
import { PutSourceServerActionRouter } from './put-source-server-action'
import { PutTemplateActionRouter } from './put-template-action'
import { RemoveSourceServerActionRouter } from './remove-source-server-action'
import { RemoveTemplateActionRouter } from './remove-template-action'
import { RetryDataReplicationRouter } from './retry-data-replication'
import { StartCutoverRouter } from './start-cutover'
import { StartExportRouter } from './start-export'
import { StartImportRouter } from './start-import'
import { StartReplicationRouter } from './start-replication'
import { StartTestRouter } from './start-test'
import { TerminateTargetInstancesRouter } from './terminate-target-instances'
import { UnarchiveApplicationRouter } from './unarchive-application'
import { UnarchiveWaveRouter } from './unarchive-wave'
import { UpdateApplicationRouter } from './update-application'
import { UpdateLaunchConfigurationRouter } from './update-launch-configuration'
import { UpdateLaunchConfigurationTemplateRouter } from './update-launch-configuration-template'
import { UpdateReplicationConfigurationRouter } from './update-replication-configuration'
import { UpdateReplicationConfigurationTemplateRouter } from './update-replication-configuration-template'
import { UpdateSourceServerReplicationTypeRouter } from './update-source-server-replication-type'
import { UpdateWaveRouter } from './update-wave'

const t = initTRPC.create()

export const appRouter = t.router({
  ArchiveApplication: ArchiveApplicationRouter,
  ArchiveWave: ArchiveWaveRouter,
  AssociateApplications: AssociateApplicationsRouter,
  AssociateSourceServers: AssociateSourceServersRouter,
  ChangeServerLifeCycleState: ChangeServerLifeCycleStateRouter,
  CreateApplication: CreateApplicationRouter,
  CreateLaunchConfigurationTemplate: CreateLaunchConfigurationTemplateRouter,
  CreateReplicationConfigurationTemplate: CreateReplicationConfigurationTemplateRouter,
  CreateWave: CreateWaveRouter,
  DeleteApplication: DeleteApplicationRouter,
  DeleteJob: DeleteJobRouter,
  DeleteLaunchConfigurationTemplate: DeleteLaunchConfigurationTemplateRouter,
  DeleteReplicationConfigurationTemplate: DeleteReplicationConfigurationTemplateRouter,
  DeleteSourceServer: DeleteSourceServerRouter,
  DeleteVcenterClient: DeleteVcenterClientRouter,
  DeleteWave: DeleteWaveRouter,
  DescribeJobLogItems: DescribeJobLogItemsRouter,
  DescribeJobs: DescribeJobsRouter,
  DescribeLaunchConfigurationTemplates: DescribeLaunchConfigurationTemplatesRouter,
  DescribeReplicationConfigurationTemplates: DescribeReplicationConfigurationTemplatesRouter,
  DescribeSourceServers: DescribeSourceServersRouter,
  DescribeVcenterClients: DescribeVcenterClientsRouter,
  DisassociateApplications: DisassociateApplicationsRouter,
  DisassociateSourceServers: DisassociateSourceServersRouter,
  DisconnectFromService: DisconnectFromServiceRouter,
  FinalizeCutover: FinalizeCutoverRouter,
  GetLaunchConfiguration: GetLaunchConfigurationRouter,
  GetReplicationConfiguration: GetReplicationConfigurationRouter,
  InitializeService: InitializeServiceRouter,
  ListApplications: ListApplicationsRouter,
  ListExportErrors: ListExportErrorsRouter,
  ListExports: ListExportsRouter,
  ListImportErrors: ListImportErrorsRouter,
  ListImports: ListImportsRouter,
  ListSourceServerActions: ListSourceServerActionsRouter,
  tags: tagsRouter,
  ListTemplateActions: ListTemplateActionsRouter,
  ListWaves: ListWavesRouter,
  MarkAsArchived: MarkAsArchivedRouter,
  PutSourceServerAction: PutSourceServerActionRouter,
  PutTemplateAction: PutTemplateActionRouter,
  RemoveSourceServerAction: RemoveSourceServerActionRouter,
  RemoveTemplateAction: RemoveTemplateActionRouter,
  RetryDataReplication: RetryDataReplicationRouter,
  StartCutover: StartCutoverRouter,
  StartExport: StartExportRouter,
  StartImport: StartImportRouter,
  StartReplication: StartReplicationRouter,
  StartTest: StartTestRouter,
  TerminateTargetInstances: TerminateTargetInstancesRouter,
  UnarchiveApplication: UnarchiveApplicationRouter,
  UnarchiveWave: UnarchiveWaveRouter,
  UpdateApplication: UpdateApplicationRouter,
  UpdateLaunchConfiguration: UpdateLaunchConfigurationRouter,
  UpdateLaunchConfigurationTemplate: UpdateLaunchConfigurationTemplateRouter,
  UpdateReplicationConfiguration: UpdateReplicationConfigurationRouter,
  UpdateReplicationConfigurationTemplate: UpdateReplicationConfigurationTemplateRouter,
  UpdateSourceServerReplicationType: UpdateSourceServerReplicationTypeRouter,
  UpdateWave: UpdateWaveRouter,
})

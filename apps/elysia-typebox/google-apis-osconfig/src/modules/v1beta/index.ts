import { Elysia } from 'elysia'
import {
  AptRepositorySchema,
  AptSettingsSchema,
  AssignmentSchema,
  AssignmentGroupLabelSchema,
  AssignmentOsTypeSchema,
  EmptySchema,
  ExecStepSchema,
  ExecStepConfigSchema,
  ExecutePatchJobRequestSchema,
  FixedOrPercentSchema,
  GcsObjectSchema,
  GooRepositorySchema,
  GooSettingsSchema,
  GuestPolicySchema,
  ListGuestPoliciesResponseSchema,
  ListPatchDeploymentsResponseSchema,
  ListPatchJobInstanceDetailsResponseSchema,
  ListPatchJobsResponseSchema,
  MonthlyScheduleSchema,
  OneTimeScheduleSchema,
  PackageSchema,
  PackageRepositorySchema,
  PatchConfigSchema,
  PatchDeploymentSchema,
  PatchInstanceFilterSchema,
  PatchInstanceFilterGroupLabelSchema,
  PatchJobSchema,
  PatchJobInstanceDetailsSchema,
  PatchJobInstanceDetailsSummarySchema,
  PatchRolloutSchema,
  RecurringScheduleSchema,
  SoftwareRecipeSchema,
  SoftwareRecipeArtifactSchema,
  SoftwareRecipeArtifactGcsSchema,
  SoftwareRecipeArtifactRemoteSchema,
  SoftwareRecipeStepSchema,
  SoftwareRecipeStepCopyFileSchema,
  SoftwareRecipeStepExecFileSchema,
  SoftwareRecipeStepExtractArchiveSchema,
  SoftwareRecipeStepInstallDpkgSchema,
  SoftwareRecipeStepInstallMsiSchema,
  SoftwareRecipeStepInstallRpmSchema,
  SoftwareRecipeStepRunScriptSchema,
  TimeOfDaySchema,
  TimeZoneSchema,
  WeekDayOfMonthSchema,
  WeeklyScheduleSchema,
  WindowsUpdateSettingsSchema,
  YumRepositorySchema,
  YumSettingsSchema,
  ZypperRepositorySchema,
  ZypperSettingsSchema,
} from '../../components/schemas'
import { V1betaModel } from './model'

export const v1beta = new Elysia()
  .model({
    AptRepository: AptRepositorySchema,
    AptSettings: AptSettingsSchema,
    Assignment: AssignmentSchema,
    AssignmentGroupLabel: AssignmentGroupLabelSchema,
    AssignmentOsType: AssignmentOsTypeSchema,
    Empty: EmptySchema,
    ExecStep: ExecStepSchema,
    ExecStepConfig: ExecStepConfigSchema,
    ExecutePatchJobRequest: ExecutePatchJobRequestSchema,
    FixedOrPercent: FixedOrPercentSchema,
    GcsObject: GcsObjectSchema,
    GooRepository: GooRepositorySchema,
    GooSettings: GooSettingsSchema,
    GuestPolicy: GuestPolicySchema,
    ListGuestPoliciesResponse: ListGuestPoliciesResponseSchema,
    ListPatchDeploymentsResponse: ListPatchDeploymentsResponseSchema,
    ListPatchJobInstanceDetailsResponse: ListPatchJobInstanceDetailsResponseSchema,
    ListPatchJobsResponse: ListPatchJobsResponseSchema,
    MonthlySchedule: MonthlyScheduleSchema,
    OneTimeSchedule: OneTimeScheduleSchema,
    Package: PackageSchema,
    PackageRepository: PackageRepositorySchema,
    PatchConfig: PatchConfigSchema,
    PatchDeployment: PatchDeploymentSchema,
    PatchInstanceFilter: PatchInstanceFilterSchema,
    PatchInstanceFilterGroupLabel: PatchInstanceFilterGroupLabelSchema,
    PatchJob: PatchJobSchema,
    PatchJobInstanceDetails: PatchJobInstanceDetailsSchema,
    PatchJobInstanceDetailsSummary: PatchJobInstanceDetailsSummarySchema,
    PatchRollout: PatchRolloutSchema,
    RecurringSchedule: RecurringScheduleSchema,
    SoftwareRecipe: SoftwareRecipeSchema,
    SoftwareRecipeArtifact: SoftwareRecipeArtifactSchema,
    SoftwareRecipeArtifactGcs: SoftwareRecipeArtifactGcsSchema,
    SoftwareRecipeArtifactRemote: SoftwareRecipeArtifactRemoteSchema,
    SoftwareRecipeStep: SoftwareRecipeStepSchema,
    SoftwareRecipeStepCopyFile: SoftwareRecipeStepCopyFileSchema,
    SoftwareRecipeStepExecFile: SoftwareRecipeStepExecFileSchema,
    SoftwareRecipeStepExtractArchive: SoftwareRecipeStepExtractArchiveSchema,
    SoftwareRecipeStepInstallDpkg: SoftwareRecipeStepInstallDpkgSchema,
    SoftwareRecipeStepInstallMsi: SoftwareRecipeStepInstallMsiSchema,
    SoftwareRecipeStepInstallRpm: SoftwareRecipeStepInstallRpmSchema,
    SoftwareRecipeStepRunScript: SoftwareRecipeStepRunScriptSchema,
    TimeOfDay: TimeOfDaySchema,
    TimeZone: TimeZoneSchema,
    WeekDayOfMonth: WeekDayOfMonthSchema,
    WeeklySchedule: WeeklyScheduleSchema,
    WindowsUpdateSettings: WindowsUpdateSettingsSchema,
    YumRepository: YumRepositorySchema,
    YumSettings: YumSettingsSchema,
    ZypperRepository: ZypperRepositorySchema,
    ZypperSettings: ZypperSettingsSchema,
  })
  .get('/v1beta/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.osconfigProjectsPatchJobsGetParams,
    query: V1betaModel.osconfigProjectsPatchJobsGetQuery,
    response: { 200: 'PatchJob' },
    detail: {
      tags: ['projects'],
      description:
        'Get the patch job. This can be used to track the progress of an ongoing patch job or review the details of completed jobs.',
      operationId: 'osconfig.projects.patchJobs.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v1beta/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.osconfigProjectsPatchDeploymentsDeleteParams,
    query: V1betaModel.osconfigProjectsPatchDeploymentsDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['projects'],
      description: 'Delete an OS Config patch deployment.',
      operationId: 'osconfig.projects.patchDeployments.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/v1beta/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.osconfigProjectsPatchDeploymentsPatchParams,
    query: V1betaModel.osconfigProjectsPatchDeploymentsPatchQuery,
    body: 'PatchDeployment',
    response: { 200: 'PatchDeployment' },
    detail: {
      tags: ['projects'],
      description: 'Update an OS Config patch deployment.',
      operationId: 'osconfig.projects.patchDeployments.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta/:parent/guestPolicies', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.osconfigProjectsGuestPoliciesListParams,
    query: V1betaModel.osconfigProjectsGuestPoliciesListQuery,
    response: { 200: 'ListGuestPoliciesResponse' },
    detail: {
      tags: ['projects'],
      description: 'Get a page of OS Config guest policies.',
      operationId: 'osconfig.projects.guestPolicies.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta/:parent/guestPolicies', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.osconfigProjectsGuestPoliciesCreateParams,
    query: V1betaModel.osconfigProjectsGuestPoliciesCreateQuery,
    body: 'GuestPolicy',
    response: { 200: 'GuestPolicy' },
    detail: {
      tags: ['projects'],
      description: 'Create an OS Config guest policy.',
      operationId: 'osconfig.projects.guestPolicies.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta/:parent/instanceDetails', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.osconfigProjectsPatchJobsInstanceDetailsListParams,
    query: V1betaModel.osconfigProjectsPatchJobsInstanceDetailsListQuery,
    response: { 200: 'ListPatchJobInstanceDetailsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Get a list of instance details for a given patch job.',
      operationId: 'osconfig.projects.patchJobs.instanceDetails.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta/:parent/patchDeployments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.osconfigProjectsPatchDeploymentsListParams,
    query: V1betaModel.osconfigProjectsPatchDeploymentsListQuery,
    response: { 200: 'ListPatchDeploymentsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Get a page of OS Config patch deployments.',
      operationId: 'osconfig.projects.patchDeployments.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta/:parent/patchDeployments', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.osconfigProjectsPatchDeploymentsCreateParams,
    query: V1betaModel.osconfigProjectsPatchDeploymentsCreateQuery,
    body: 'PatchDeployment',
    response: { 200: 'PatchDeployment' },
    detail: {
      tags: ['projects'],
      description: 'Create an OS Config patch deployment.',
      operationId: 'osconfig.projects.patchDeployments.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta/:parent/patchJobs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.osconfigProjectsPatchJobsListParams,
    query: V1betaModel.osconfigProjectsPatchJobsListQuery,
    response: { 200: 'ListPatchJobsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Get a list of patch jobs.',
      operationId: 'osconfig.projects.patchJobs.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta/:parent/patchJobs:execute', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.osconfigProjectsPatchJobsExecuteParams,
    query: V1betaModel.osconfigProjectsPatchJobsExecuteQuery,
    body: 'ExecutePatchJobRequest',
    response: { 200: 'PatchJob' },
    detail: {
      tags: ['projects'],
      description: 'Patch VM instances by creating and running a patch job.',
      operationId: 'osconfig.projects.patchJobs.execute',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })

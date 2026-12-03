import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AssignmentSchema,
  EffectiveGuestPolicySchema,
  EmptySchema,
  GuestPolicySchema,
  ListGuestPoliciesResponseSchema,
  ListPatchDeploymentsResponseSchema,
  ListPatchJobInstanceDetailsResponseSchema,
  ListPatchJobsResponseSchema,
  OneTimeScheduleSchema,
  PackageRepositorySchema,
  PackageSchema,
  PatchConfigSchema,
  PatchDeploymentSchema,
  PatchInstanceFilterSchema,
  PatchJobSchema,
  PatchRolloutSchema,
  RecurringScheduleSchema,
  SoftwareRecipeSchema,
} from '../components'

const t = initTRPC.create()

export const v1betaRouter = t.router({
  postV1betaInstanceLookupEffectiveGuestPolicy: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        instance: 'string',
        'osArchitecture?': type('string').describe(
          'Architecture of OS running on the instance. The OS Config agent only provides this field for targeting if OS Inventory is enabled for that instance.',
        ),
        'osShortName?': type('string').describe(
          'Short name of the OS running on the instance. The OS Config agent only provides this field for targeting if OS Inventory is enabled for that instance.',
        ),
        'osVersion?': type('string').describe(
          'Version of the OS running on the instance. The OS Config agent only provides this field for targeting if OS Inventory is enabled for that VM instance.',
        ),
      }),
    )
    .output(EffectiveGuestPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1betaName: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(PatchJobSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1betaName: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1betaName: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'updateMask?': 'string',
        'createTime?': type('string').describe(
          'Output only. Time the patch deployment was created. Timestamp is in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.',
        ),
        'description?': type('string').describe(
          'Optional. Description of the patch deployment. Length of the description is limited to 1024 characters.',
        ),
        'duration?': type('string').describe(
          'Optional. Duration of the patch. After the duration ends, the patch times out.',
        ),
        'instanceFilter?': PatchInstanceFilterSchema.describe('Required. VM instances to patch.'),
        'lastExecuteTime?': type('string').describe(
          'Output only. The last time a patch job was started by this deployment. Timestamp is in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.',
        ),
        'oneTimeSchedule?': OneTimeScheduleSchema.describe(
          'Required. Schedule a one-time execution.',
        ),
        'patchConfig?': PatchConfigSchema.describe(
          'Optional. Patch configuration that is applied.',
        ),
        'recurringSchedule?': RecurringScheduleSchema.describe(
          'Required. Schedule recurring executions.',
        ),
        'rollout?': PatchRolloutSchema.describe('Optional. Rollout strategy of the patch job.'),
        'state?': type("'STATE_UNSPECIFIED' | 'ACTIVE' | 'PAUSED'").describe(
          'Output only. Current state of the patch deployment.',
        ),
        'updateTime?': type('string').describe(
          'Output only. Time the patch deployment was last updated. Timestamp is in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.',
        ),
      }),
    )
    .output(PatchDeploymentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaNameCancel: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(PatchJobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaNamePause: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(PatchDeploymentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaNameResume: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(PatchDeploymentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1betaParentGuestPolicies: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListGuestPoliciesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaParentGuestPolicies: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'guestPolicyId?': 'string',
        'assignment?': AssignmentSchema.describe(
          'Required. Specifies the VM instances that are assigned to this policy. This allows you to target sets or groups of VM instances by different parameters such as labels, names, OS, or zones. If left empty, all VM instances underneath this policy are targeted. At the same level in the resource hierarchy (that is within a project), the service prevents the creation of multiple policies that conflict with each other. For more information, see how the service [handles assignment conflicts](/compute/docs/os-config-management/create-guest-policy#handle-conflicts).',
        ),
        'createTime?': type('string').describe('Output only. Time this guest policy was created.'),
        'description?': type('string').describe(
          'Description of the guest policy. Length of the description is limited to 1024 characters.',
        ),
        'etag?': type('string').describe(
          "The etag for this guest policy. If this is provided on update, it must match the server's etag.",
        ),
        'name?': type('string').describe(
          'Required. Unique name of the resource in this project using one of the following forms: `projects/{project_number}/guestPolicies/{guest_policy_id}`.',
        ),
        'packageRepositories?': type(PackageRepositorySchema)
          .array()
          .describe(
            'A list of package repositories to configure on the VM instance. This is done before any other configs are applied so they can use these repos. Package repositories are only configured if the corresponding package manager(s) are available.',
          ),
        'packages?': type(PackageSchema)
          .array()
          .describe('The software packages to be managed by this policy.'),
        'recipes?': type(SoftwareRecipeSchema)
          .array()
          .describe('A list of Recipes to install on the VM instance.'),
        'updateTime?': type('string').describe(
          'Output only. Last time this guest policy was updated.',
        ),
      }),
    )
    .output(GuestPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1betaParentInstanceDetails: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'filter?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListPatchJobInstanceDetailsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1betaParentPatchDeployments: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListPatchDeploymentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaParentPatchDeployments: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'patchDeploymentId?': 'string',
        'createTime?': type('string').describe(
          'Output only. Time the patch deployment was created. Timestamp is in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.',
        ),
        'description?': type('string').describe(
          'Optional. Description of the patch deployment. Length of the description is limited to 1024 characters.',
        ),
        'duration?': type('string').describe(
          'Optional. Duration of the patch. After the duration ends, the patch times out.',
        ),
        'instanceFilter?': PatchInstanceFilterSchema.describe('Required. VM instances to patch.'),
        'lastExecuteTime?': type('string').describe(
          'Output only. The last time a patch job was started by this deployment. Timestamp is in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.',
        ),
        'name?': type('string').describe(
          'Unique name for the patch deployment resource in a project. The patch deployment name is in the form: `projects/{project_id}/patchDeployments/{patch_deployment_id}`. This field is ignored when you create a new patch deployment.',
        ),
        'oneTimeSchedule?': OneTimeScheduleSchema.describe(
          'Required. Schedule a one-time execution.',
        ),
        'patchConfig?': PatchConfigSchema.describe(
          'Optional. Patch configuration that is applied.',
        ),
        'recurringSchedule?': RecurringScheduleSchema.describe(
          'Required. Schedule recurring executions.',
        ),
        'rollout?': PatchRolloutSchema.describe('Optional. Rollout strategy of the patch job.'),
        'state?': type("'STATE_UNSPECIFIED' | 'ACTIVE' | 'PAUSED'").describe(
          'Output only. Current state of the patch deployment.',
        ),
        'updateTime?': type('string').describe(
          'Output only. Time the patch deployment was last updated. Timestamp is in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.',
        ),
      }),
    )
    .output(PatchDeploymentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1betaParentPatchJobs: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'filter?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListPatchJobsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaParentPatchJobsExecute: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'description?': type('string').describe(
          'Description of the patch job. Length of the description is limited to 1024 characters.',
        ),
        'displayName?': type('string').describe(
          'Display name for this patch job. This does not have to be unique.',
        ),
        'dryRun?': type('boolean').describe(
          'If this patch is a dry-run only, instances are contacted but will do nothing.',
        ),
        'duration?': type('string').describe(
          'Duration of the patch job. After the duration ends, the patch job times out.',
        ),
        'instanceFilter?': PatchInstanceFilterSchema.describe(
          'Required. Instances to patch, either explicitly or filtered by some criteria such as zone or labels.',
        ),
        'patchConfig?': PatchConfigSchema.describe(
          'Patch configuration being applied. If omitted, instances are patched using the default configurations.',
        ),
        'rollout?': PatchRolloutSchema.describe('Rollout strategy of the patch job.'),
      }),
    )
    .output(PatchJobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  TelemetryNamesSchema,
  SandboxRecordSchema,
  TeamStatusResponseSchema,
  TeamLimitsResponseSchema,
  ClusterTeamCountListSchema,
  ClusterTeamListResponseSchema,
  AdminSandboxBuildStatusGroupSchema,
  AdminSandboxBuildListSchema,
  AdminSandboxBuildRestoreRequestSchema,
  AdminSandboxBuildRestoreResultSchema,
  AdminSandboxOverviewSchema,
  AdminTeamListRequestSchema,
  AdminTeamListSchema,
  AdminTeamSchema,
  AdminTeamSchedulingLabelsSchema,
  AdminTeamBanResultSchema,
  AdminTeamsBanRequestSchema,
  AdminTeamsBanResultSchema,
  AdminTemplateAliasSchema,
  AdminTemplateAliasesSchema,
  AdminTemplateAliasResolveRequestSchema,
  AdminTemplateAliasResolveResponseSchema,
  AdminTemplateAliasCreateRequestSchema,
  AdminTemplateAliasDeletedSchema,
  AdminDefaultTemplateSchema,
  AdminDefaultTemplateCreateRequestSchema,
  AdminDefaultTemplateUpdateRequestSchema,
  AdminTemplateLookupSchema,
  TemplateSearchResponseSchema,
  BuildStatusSchema,
  BuildsListResponseSchema,
  BuildsStatusesResponseSchema,
  BuildInfoSchema,
  ErrorSchema,
  ManagementClusterProjectsSchema,
  ManagementProjectSettingsRequestSchema,
  ManagementProjectUpsertRequestSchema,
  ManagementProjectSchema,
  ManagementProjectMemberApplyRequestSchema,
  ManagementProjectBlockRequestSchema,
  ManagementProjectBanRequestSchema,
  ManagementProjectLimitsSchema,
  _400Response,
  _401Response,
  _403Response,
  _404Response,
  _409Response,
  _429Response,
  _500Response,
  _503Response,
} from '../components'

export const unstableHandler = new Hono()
  .get(
    '/unstable/teams/:teamID/status',
    describeRoute({
      summary: 'Team access status',
      description:
        'Returns whether the team is banned or blocked, and why it is blocked. A team-authenticated request may read only its own team.',
      tags: ['auth'],
      security: [
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [] },
        { AdminJWTAuth: [] },
      ],
      responses: {
        '200': {
          description: 'Successfully returned the team access status',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TeamStatusResponseSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ teamID: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/unstable/teams/:teamID/limits',
    describeRoute({
      summary: 'Team limits',
      description:
        "Returns the team's effective resource limits. A team-authenticated request may read only its own team.",
      tags: ['auth'],
      security: [
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [] },
        { AdminJWTAuth: [] },
      ],
      responses: {
        '200': {
          description: 'Successfully returned the team limits',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TeamLimitsResponseSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ teamID: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/unstable/sandboxes/:sandboxID/record',
    describeRoute({
      summary: 'Sandbox record',
      description:
        "Returns the team's latest recorded run of the sandbox, including runs that have already ended, and whether its monitoring, logs and events data are still retained. Returns 404 when the team has no recorded run of the sandbox.",
      tags: ['sandboxes'],
      security: [{ AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully returned the sandbox record',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SandboxRecordSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxID: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/unstable/templates/search',
    describeRoute({
      summary: 'Search templates',
      description:
        "Lists the team's templates together with the platform's public default templates, which carry `isDefault: true`, with search, a visibility filter and sorts. Default templates are not listed to teams on a dedicated cluster, and those owned by another team carry zero or null usage fields. Results are newest first unless `sort` says otherwise; `nextCursor` continues the listing and is only valid with the same `sort`. For E2B's own clients: it may change or disappear without notice.\n",
      tags: ['unstable'],
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
      responses: {
        '200': {
          description: 'Successfully returned the templates',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TemplateSearchResponseSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ),
          ),
          sort: Schema.Literals([
            'created_at_desc',
            'created_at_asc',
            'updated_at_desc',
            'updated_at_asc',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('created_at_desc'))),
          public: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/unstable/builds',
    describeRoute({
      summary: 'List team builds',
      description:
        "Lists the team's builds, newest first, with an optional filter by build ID, template ID or template alias and by status. `nextCursor` continues the listing. For E2B's own clients: it may change or disappear without notice.\n",
      tags: ['unstable'],
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
      responses: {
        '200': {
          description: 'Successfully returned paginated builds.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BuildsListResponseSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          build_id_or_template: Schema.optionalKey(Schema.String),
          statuses: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(BuildStatusSchema)),
            ),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/unstable/builds/statuses',
    describeRoute({
      summary: 'Build statuses',
      description:
        "Returns the statuses of the team's builds with the given IDs; IDs of other teams' builds are left out. For E2B's own clients: it may change or disappear without notice.\n",
      tags: ['unstable'],
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
      responses: {
        '200': {
          description: 'Successfully returned build statuses',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BuildsStatusesResponseSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          build_ids: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(Schema.String.check(Schema.isUUID())).check(Schema.isMaxLength(100)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/unstable/builds/:buildID',
    describeRoute({
      summary: 'Build details',
      description:
        "Returns a build of the team with the names of its template. For E2B's own clients: it may change or disappear without notice.\n",
      tags: ['unstable'],
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
      responses: {
        '200': {
          description: 'Successfully returned build details.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BuildInfoSchema)) },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ buildID: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/unstable/admin/sandboxes/:sandboxID/overview',
    describeRoute({
      summary: 'Sandbox overview',
      description:
        "Reads a sandbox's team, snapshot template, most recent pause and newest\ndefault-tag build from the database. The team comes from the\nstopped-sandbox log, or from the snapshot when the sandbox has not\nstopped. Returns 404 when neither knows the sandbox. A sandbox without\na snapshot returns null `snapshotTemplateId`, `lastPause` and\n`latestBuild`.\n",
      tags: ['admin'],
      security: [{ AdminApiKeyAuth: [] }, { AdminJWTAuth: [] }],
      responses: {
        '200': {
          description: 'The sandbox overview',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AdminSandboxOverviewSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxID: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/unstable/admin/sandboxes/:sandboxID/builds',
    describeRoute({
      summary: "List the builds of a sandbox's snapshot template",
      description:
        "Lists the build assignments of the template that holds the sandbox's\nsnapshot under one tag. Assignments without a creation time are left\nout. A sandbox without a snapshot returns no items and a null\n`snapshotTemplateID`; this route does not report whether the sandbox\nexists.\n",
      tags: ['admin'],
      security: [{ AdminApiKeyAuth: [] }, { AdminJWTAuth: [] }],
      responses: {
        '200': {
          description: "A page of the snapshot template's build assignments",
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AdminSandboxBuildListSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxID: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          statusGroup: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(AdminSandboxBuildStatusGroupSchema)),
            ),
          ),
          tag: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
          order: Schema.Literals(['asc', 'desc'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('desc')))
            .annotate({ description: 'Sort direction' }),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/unstable/admin/sandboxes/:sandboxID/builds/restore',
    describeRoute({
      summary: "Make a build the current build of a sandbox's snapshot",
      description:
        "Assigns a ready build of the sandbox's snapshot template to the template\nagain under the default tag, so the sandbox resumes from that build.\nThe snapshot takes the restored build's kind, filesystem-only or\nmemory.\nAnswers 404 when the sandbox has no snapshot, its snapshot template is\ndeleted, or the build is not assigned to that template under the\ndefault tag, and 409 when the build is not ready or is already the\ncurrent build.\n",
      tags: ['admin'],
      security: [{ AdminApiKeyAuth: [] }, { AdminJWTAuth: [] }],
      responses: {
        '200': {
          description: "The build is now the snapshot template's current default build",
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AdminSandboxBuildRestoreResultSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '409': _409Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxID: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(AdminSandboxBuildRestoreRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/unstable/management/telemetry/names',
    describeRoute({
      operationId: 'managementTelemetryNames',
      summary: 'Read team and cluster names for telemetry.',
      description:
        'Requires a direct mutual TLS connection from the configured telemetry reader service identity. Bearer tokens and forwarded identity headers are not accepted. Returns regional team and cluster names without connection credentials. Deleted projects and clusters being deleted are omitted.',
      tags: ['admin'],
      security: [],
      responses: {
        '200': {
          description: 'Current regional names.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TelemetryNamesSchema)),
            },
          },
        },
        '401': _401Response,
        '500': _500Response,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/unstable/management/clusters/:clusterID',
    describeRoute({
      operationId: 'managementDeleteCluster',
      summary: 'Delete a cluster and its environments.',
      description:
        "Deletes a cluster after all team assignments are detached. Deletion protection on the cluster rejects the deletion, and so does a live team assignment, before anything changes. In one transaction, which no team assignment can interleave with, it then soft-deletes every live template, snapshot template and paused sandbox snapshot on the cluster, releases their aliases, and releases all environment references while preserving environment and build history; the cluster service records the deletion and then deletes the cluster. An assignment requested meanwhile waits and is then refused. If the cluster service does not delete the cluster, nothing is soft-deleted and the cluster stays recorded as being deleted. Deleting an absent cluster still releases its templates, and is refused while a live team is assigned to it. The local cluster's nil ID is rejected. Repeating a completed deletion succeeds.",
      tags: ['admin'],
      security: [{ AdminJWTAuth: [] }],
      responses: {
        '204': { description: 'Cluster is absent.' },
        '400': _400Response,
        '401': _401Response,
        '409': _409Response,
        '500': _500Response,
        '503': _503Response,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ clusterID: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/unstable/management/clusters/:clusterID/registration',
    describeRoute({
      operationId: 'managementRemoveClusterRegistration',
      summary: 'Remove a cluster and leave surviving projects without a runtime.',
      tags: ['admin'],
      security: [{ AdminJWTAuth: [] }],
      responses: {
        '204': {
          description:
            'Surviving projects keep their original cluster and lose runtime access. To run on another cluster, create a project with a new ID. Deleting the old project releases its slug but does not transfer its templates or API keys.',
        },
        '409': _409Response,
        '500': _500Response,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ clusterID: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/unstable/management/clusters/:clusterID/projects',
    describeRoute({
      operationId: 'managementListClusterProjects',
      summary: 'List the projects assigned to a cluster.',
      description:
        'Returns the ID of every project whose team is assigned to the cluster, whichever way it was assigned. A deleted project is never assigned. An absent cluster has no projects.',
      tags: ['admin'],
      security: [{ AdminJWTAuth: [] }],
      responses: {
        '200': {
          description: 'The projects assigned to the cluster.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ManagementClusterProjectsSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '500': _500Response,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ clusterID: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/unstable/management/clusters/:clusterID/deletion',
    describeRoute({
      operationId: 'managementRequestClusterDeletion',
      summary: 'Record that a cluster is being deleted.',
      description:
        "Records that the caller is deleting the cluster, for a caller that deletes the cluster's teams before the cluster itself. Refused while the cluster has deletion protection turned on; a protection change in flight commits before or after the check, never between. Once recorded, deletion protection cannot be turned on, so the cluster delete that follows is not refused for protection, and no team can be newly assigned to the cluster. An assignment either commits before this request returns, where the caller's next project listing finds it, or is refused with a conflict. Succeeds when the cluster is absent. Repeating the request succeeds. The local cluster's nil ID is rejected.",
      tags: ['admin'],
      security: [{ AdminJWTAuth: [] }],
      responses: {
        '204': { description: 'The deletion is recorded, or the cluster is absent.' },
        '400': _400Response,
        '401': _401Response,
        '409': {
          description: 'The cluster has deletion protection turned on.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '500': _500Response,
        '503': _503Response,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ clusterID: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/unstable/management/clusters/:clusterID/destroy-readiness',
    describeRoute({
      operationId: 'managementClusterDestroyReadiness',
      summary: 'Check cluster destroy readiness.',
      description:
        "Checks whether the cluster has deletion protection turned on, or more than one team uses this exact cluster, either as an assigned team or as the owner of active templates or snapshots on it. One team's own templates and snapshots do not block this check, because deleting the cluster soft-deletes them. Soft-deleted history does not count. Returns success if the cluster is absent. This read does not change resources or prevent later assignments or template creation.",
      tags: ['admin'],
      security: [{ AdminJWTAuth: [] }],
      responses: {
        '204': { description: 'At most one team uses the cluster.' },
        '400': _400Response,
        '401': _401Response,
        '409': {
          description:
            'The cluster has deletion protection turned on, or more than one team still uses it.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '500': _500Response,
        '503': _503Response,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ clusterID: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/unstable/management/projects/:projectID',
    describeRoute({
      operationId: 'managementUpsertProject',
      summary: 'Create or reconcile a project.',
      tags: ['admin'],
      security: [{ AdminJWTAuth: [] }],
      responses: {
        '200': {
          description: 'Existing project reconciled.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ManagementProjectSchema)),
            },
          },
        },
        '201': {
          description: 'Project created.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ManagementProjectSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '409': _409Response,
        '500': _500Response,
        '503': {
          description: 'Cluster admission is unavailable. The project upsert can be retried.',
          headers: { 'Should-Retry': { $ref: '#/components/headers/ShouldRetry' } },
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectID: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(ManagementProjectUpsertRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/unstable/management/projects/:projectID',
    describeRoute({
      operationId: 'managementDeleteProject',
      summary: 'Soft-delete a project.',
      description:
        "Marks the project deleted and blocked, releases its cluster assignment, scrubs its name and email to DELETED and its slug to deleted-<project ID>, which releases the old slug for reuse, deletes its memberships and API keys, soft-deletes its templates and snapshots, and enqueues the teardown of its running sandboxes, all in one transaction. The project row remains. Afterwards the project answers 404 to other management writes. Repeating the call answers 204 and repeats every step except the deletion time: it re-blocks and re-scrubs the project, clears a cluster assignment written since, deletes any memberships, keys, templates or snapshots created since, and enqueues the teardown again. When webhooks are configured, the deletion transaction also queues retirement of the project's subscriptions.",
      tags: ['admin'],
      security: [{ AdminJWTAuth: [] }],
      responses: {
        '204': {
          description:
            'Project is deleted and cleanup is durably queued. Webhook retirement may still be pending.',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectID: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/unstable/management/projects/:projectID/members/:userID',
    describeRoute({
      operationId: 'managementApplyProjectMember',
      summary: 'Apply one versioned project member projection.',
      description:
        'Applies the newest desired presence for one project member. An older or duplicate revision is accepted without changing target state.',
      tags: ['admin'],
      security: [{ AdminJWTAuth: [] }],
      responses: {
        '204': { description: 'Membership projection is applied or already superseded.' },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '409': _409Response,
        '500': _500Response,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectID: Schema.String.check(Schema.isUUID()),
          userID: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ManagementProjectMemberApplyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/unstable/management/projects/:projectID/limits',
    describeRoute({
      operationId: 'managementUpsertProjectLimits',
      summary: 'Reconcile effective limits for a project.',
      tags: ['admin'],
      security: [{ AdminJWTAuth: [] }],
      responses: {
        '204': { description: 'Effective limits are synchronized.' },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectID: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(ManagementProjectLimitsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/unstable/management/projects/:projectID/settings',
    describeRoute({
      operationId: 'managementSetProjectSettings',
      summary: "Apply a project's settings revision.",
      description:
        'Replaces the complete project settings document when the revision is newer than the stored revision. Omitted settings are removed. Older and duplicate revisions leave the stored document unchanged. Every successful delivery invalidates the cached team. Answers 404 when the project is missing or deleted.',
      tags: ['admin'],
      security: [{ AdminJWTAuth: [] }],
      responses: {
        '204': { description: 'Project settings are applied or already superseded.' },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectID: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(ManagementProjectSettingsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/unstable/management/projects/:projectID/block',
    describeRoute({
      operationId: 'managementApplyProjectBlock',
      summary: "Apply a project's block state.",
      description:
        'Records whether the project is refused billable work, which the auth path reads before it lets a sandbox start. An older or duplicate revision is accepted without changing target state. Answers 404 when the project is missing or deleted.',
      tags: ['admin'],
      security: [{ AdminJWTAuth: [] }],
      responses: {
        '204': { description: 'Block state is applied or already superseded.' },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectID: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(ManagementProjectBlockRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/unstable/management/projects/:projectID/ban',
    describeRoute({
      operationId: 'managementApplyProjectBan',
      summary: "Apply a project's ban state.",
      description:
        "Records whether the project is banned. Authentication refuses a banned project's API keys and members. A revision that turns the ban on also kills the project's running sandboxes and cancels its builds in the background, and retries while the project stays banned and any of them remain. The newest revision wins: an older or duplicate revision is accepted without changing target state. Answers 404 when the project is missing or deleted.",
      tags: ['admin'],
      security: [{ AdminJWTAuth: [] }],
      responses: {
        '204': { description: 'Ban state is applied or already superseded.' },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectID: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(ManagementProjectBanRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/unstable/admin/teams/query',
    describeRoute({
      summary: 'List teams as admin',
      description:
        "Lists teams matching the filters in the request body, with each team's\nmember count, and its running sandbox count when sorted by running\nsandboxes. A read despite the POST: the body carries a project ID list\ntoo long for a query string.\n",
      tags: ['admin'],
      security: [{ AdminApiKeyAuth: [] }, { AdminJWTAuth: [] }],
      responses: {
        '200': {
          description: 'The page of matching teams and the number of all matching teams',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AdminTeamListSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AdminTeamListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/unstable/admin/teams/bans',
    describeRoute({
      operationId: 'adminBanTeams',
      summary: 'Ban teams',
      description:
        "Bans up to 100 teams at once, as\n`PUT /unstable/admin/teams/{teamID}/ban` does, except that every\nteam's ban is stored before any team's sandboxes are killed or builds\ncancelled, and the kills and cancellations of all teams share one time\nbudget. One team's failure does not stop the others; the response sorts\nevery requested team into banned, not found or failed. The work\ncontinues if the caller disconnects.\n",
      tags: ['admin'],
      security: [{ AdminApiKeyAuth: [] }, { AdminJWTAuth: [] }],
      responses: {
        '200': {
          description: 'The outcome for every requested team',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AdminTeamsBanResultSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AdminTeamsBanRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/unstable/admin/teams/:teamID',
    describeRoute({
      summary: 'Team as admin',
      description:
        'Returns a team with its sandbox scheduling labels and cluster. It also answers for a banned or blocked team.',
      tags: ['admin'],
      security: [{ AdminApiKeyAuth: [] }, { AdminJWTAuth: [] }],
      responses: {
        '200': {
          description: 'The team',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AdminTeamSchema)) },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ teamID: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/unstable/admin/teams/:teamID/scheduling-labels',
    describeRoute({
      summary: "Replace a team's sandbox scheduling labels",
      description:
        "Replaces the labels that place the team's new sandboxes on matching\nnodes. Labels are deduplicated, keeping the first occurrence of each.\n",
      tags: ['admin'],
      security: [{ AdminApiKeyAuth: [] }, { AdminJWTAuth: [] }],
      responses: {
        '200': {
          description: 'The labels as written',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AdminTeamSchedulingLabelsSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ teamID: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(AdminTeamSchedulingLabelsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/unstable/admin/teams/:teamID/ban',
    describeRoute({
      operationId: 'adminBanTeam',
      summary: 'Ban a team',
      description:
        'Marks the team as banned so its API keys stop authenticating, then\nkills its sandboxes and cancels its builds. The ban is stored first:\na failure to kill or cancel is reported in the result and does not\nundo it. Killing and cancelling stop after a fixed time budget, and a\nstep cut short is reported as failed. Banning an already banned team\nrepeats the kill and cancel. The work continues if the caller\ndisconnects.\n',
      tags: ['admin'],
      security: [{ AdminApiKeyAuth: [] }, { AdminJWTAuth: [] }],
      responses: {
        '200': {
          description: 'The team is banned',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AdminTeamBanResultSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ teamID: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/unstable/admin/teams/:teamID/ban',
    describeRoute({
      operationId: 'adminUnbanTeam',
      summary: 'Unban a team',
      description: "Clears the team's ban. Idempotent.",
      tags: ['admin'],
      security: [{ AdminApiKeyAuth: [] }, { AdminJWTAuth: [] }],
      responses: {
        '204': { description: 'The team is not banned' },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ teamID: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/unstable/admin/clusters/team-counts',
    describeRoute({
      operationId: 'adminListClusterTeamCounts',
      summary: "Count each cluster's teams as admin",
      description:
        'Returns the number of live teams assigned to each remote cluster. A cluster no live team is assigned to is absent. It reads only the teams, so it answers without a cluster service.',
      tags: ['admin'],
      security: [{ AdminApiKeyAuth: [] }, { AdminJWTAuth: [] }],
      responses: {
        '200': {
          description: 'The team count of every cluster a live team is assigned to',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ClusterTeamCountListSchema)),
            },
          },
        },
        '401': _401Response,
        '500': _500Response,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/unstable/admin/clusters/:clusterID/teams',
    describeRoute({
      operationId: 'adminListClusterTeams',
      summary: "List a cluster's teams as admin",
      description: 'Lists the teams assigned to the cluster.',
      tags: ['admin'],
      security: [{ AdminApiKeyAuth: [] }, { AdminJWTAuth: [] }],
      responses: {
        '200': {
          description: 'The page of teams assigned to the cluster',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ClusterTeamListResponseSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
        '503': _503Response,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ clusterID: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          sortBy: Schema.Literals(['createdAt', 'name']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('createdAt')),
          ),
          sortOrder: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/unstable/admin/templates/aliases',
    describeRoute({
      summary: 'Search template aliases as admin',
      description:
        "Finds the templates whose ID equals `search`, or that own an alias equal to `search` in any namespace, with their owning team and all their aliases. Deleted templates are left out. Results are ordered by template ID; the next page's token is returned in `X-Next-Token`.\n",
      tags: ['admin'],
      security: [{ AdminApiKeyAuth: [] }, { AdminJWTAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully returned the matching templates',
          headers: { 'X-Next-Token': { $ref: '#/components/headers/XNextToken' } },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(AdminTemplateAliasesSchema))),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '500': _500Response,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          nextToken: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/unstable/admin/templates/aliases',
    describeRoute({
      summary: 'Add a template alias without a namespace as admin',
      description:
        'Adds an alias without a namespace to a template, so the template resolves by that name for every team. The alias follows the rules of template names (lowercase letters, digits, `-` and `_`) and cannot equal a template ID. Returns 404 when the template does not exist and 409 when the alias is taken.\n',
      tags: ['admin'],
      security: [{ AdminApiKeyAuth: [] }, { AdminJWTAuth: [] }],
      responses: {
        '201': {
          description: 'The alias was added',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AdminTemplateAliasSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '409': _409Response,
        '500': _500Response,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AdminTemplateAliasCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/unstable/admin/templates/aliases/resolve',
    describeRoute({
      summary: 'Resolve template names as admin',
      description:
        'For each name, reports the template that holds it as an alias without a namespace and the template that holds it in `namespace`, each with whether the template is public. A name no template holds in that place answers null there. Each template found also lists every alias it has, in any namespace. Deleted templates are left out. Names are matched exactly and answered in the order given.\n',
      tags: ['admin'],
      security: [{ AdminApiKeyAuth: [] }, { AdminJWTAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully resolved the names',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AdminTemplateAliasResolveResponseSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '500': _500Response,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AdminTemplateAliasResolveRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/unstable/admin/templates/aliases/:aliasID',
    describeRoute({
      summary: 'Remove a template alias without a namespace as admin',
      description:
        'Removes an alias without a namespace. A namespaced alias is not removed and answers 404.\n',
      tags: ['admin'],
      security: [{ AdminApiKeyAuth: [] }, { AdminJWTAuth: [] }],
      responses: {
        '200': {
          description: 'The alias was removed',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AdminTemplateAliasDeletedSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ aliasID: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/unstable/admin/templates/defaults',
    describeRoute({
      summary: 'Add a default template as admin',
      description:
        "Makes a template one of the platform's default templates. Returns 404 when the template does not exist and 409 when it is already a default template.\n",
      tags: ['admin'],
      security: [{ AdminApiKeyAuth: [] }, { AdminJWTAuth: [] }],
      responses: {
        '201': {
          description: 'The template is now a default template',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AdminDefaultTemplateSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '409': _409Response,
        '500': _500Response,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AdminDefaultTemplateCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/unstable/admin/templates/defaults/:templateID',
    describeRoute({
      summary: 'Remove a default template as admin',
      description:
        "Stops a template being one of the platform's default templates. The template itself is not changed. Returns 404 when the template is not a default template.\n",
      tags: ['admin'],
      security: [{ AdminApiKeyAuth: [] }, { AdminJWTAuth: [] }],
      responses: {
        '204': { description: 'The template is no longer a default template' },
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ templateID: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/unstable/admin/templates/defaults/:templateID',
    describeRoute({
      summary: 'Update a default template as admin',
      description:
        'Updates the description of a default template. Returns 404 when the template is not a default template.',
      tags: ['admin'],
      security: [{ AdminApiKeyAuth: [] }, { AdminJWTAuth: [] }],
      responses: {
        '200': {
          description: 'The default template was updated',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AdminDefaultTemplateSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ templateID: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(AdminDefaultTemplateUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/unstable/admin/templates/lookup',
    describeRoute({
      summary: 'Look up a template as admin',
      description:
        "Resolves `query` as, in order: a build ID (a UUID, matched to the template of the build's newest assignment, with no fallback), a template ID, or a template name (`namespace/alias`, or an alias without a namespace). Returns the template with its owning team, its aliases and its newest builds. Deleted templates are not found.\n",
      tags: ['admin'],
      security: [{ AdminApiKeyAuth: [] }, { AdminJWTAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully resolved the template',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AdminTemplateLookupSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

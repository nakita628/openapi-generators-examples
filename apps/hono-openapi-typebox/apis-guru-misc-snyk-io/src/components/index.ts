import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const ASpecificEntitlementByOrganizationSchema = Type.Any({
  ref: 'A_specific_entitlement_by_organization',
})

export type ASpecificEntitlementByOrganization = Static<
  typeof ASpecificEntitlementByOrganizationSchema
>

export const ActivateAnIndividualProjectSchema = Type.Any({ ref: 'Activate_an_individual_project' })

export type ActivateAnIndividualProject = Static<typeof ActivateAnIndividualProjectSchema>

export const AddMemberBodySchema = Type.Object(
  {
    role: Type.Optional(
      Type.String({ description: 'The role of the user, "admin" or "collaborator".' }),
    ),
    userId: Type.Optional(Type.String({ description: 'The id of the user.' })),
  },
  { ref: 'Add_member_body' },
)

export type AddMemberBody = Static<typeof AddMemberBodySchema>

export const AggregatedProjectSnapshotIssuesSchema = Type.Any({
  ref: 'Aggregated_Project_Snapshot_Issues',
})

export type AggregatedProjectSnapshotIssues = Static<typeof AggregatedProjectSnapshotIssuesSchema>

export const AggregatedProjectIssuesSchema = Type.Any({ ref: 'Aggregated_Project_issues' })

export type AggregatedProjectIssues = Static<typeof AggregatedProjectIssuesSchema>

export const AggregatedProjectIssues2Schema = Type.Object(
  {
    issues: Type.Optional(
      Type.Array(
        Type.Object({
          fixInfo: Type.Optional(
            Type.Object(
              {
                fixedIn: Type.Optional(
                  Type.Array(Type.Any(), {
                    description:
                      'The set of versions in which this issue has been fixed. If the issue spanned multiple versions (i.e. `1.x` and `2.x`) then there will be multiple `fixedIn` entries',
                  }),
                ),
                isFixable: Type.Optional(
                  Type.Boolean({
                    description:
                      "Whether all of the issue's paths are fixable. Paths that are already patched are not considered fixable unless they have an alternative remediation (e.g. pinning or upgrading). An upgrade path where the only changes are in transitive dependencies is only considered fixable if the package manager supports it.",
                  }),
                ),
                isPartiallyFixable: Type.Optional(
                  Type.Boolean({
                    description:
                      "Whether any of the issue's paths can be fixed. Paths that are already patched are not considered fixable unless they have an alternative remediation (e.g. pinning or upgrading).  An upgrade path where the only changes are in transitive dependencies is only considered fixable if the package manager supports it.",
                  }),
                ),
                isPatchable: Type.Optional(
                  Type.Boolean({ description: "Whether all the of issue's paths are patchable" }),
                ),
                isPinnable: Type.Optional(
                  Type.Boolean({
                    description: 'Whether the issue can be fixed by pinning a transitive',
                  }),
                ),
                isUpgradable: Type.Optional(
                  Type.Boolean({ description: "Whether all of the issue's paths are upgradable" }),
                ),
                nearestFixedInVersion: Type.Optional(
                  Type.String({
                    description:
                      'Nearest version which includes a fix for the issue. This is populated for container projects only.',
                  }),
                ),
              },
              {
                description:
                  'Information about fix/upgrade/pinnable options for the issue (Non-IaC projects only)',
              },
            ),
          ),
          id: Type.String({ description: 'The identifier of the issue' }),
          ignoreReasons: Type.Optional(
            Type.Array(Type.Any(), {
              description: 'The list of reasons why the issue was ignored',
            }),
          ),
          introducedThrough: Type.Optional(
            Type.Array(Type.Any(), {
              description:
                'The list of what introduced the issue (it is available only for container project with Dockerfile)',
            }),
          ),
          isIgnored: Type.Boolean({ description: 'Whether the issue has been ignored' }),
          isPatched: Type.Boolean({
            description: 'Whether the issue has been patched (Non-IaC projects only)',
          }),
          issueData: Type.Object(
            {
              CVSSv3: Type.Optional(
                Type.String({
                  description:
                    'The CVSS v3 string that signifies how the CVSS score was calculated (Non-IaC projects only)',
                }),
              ),
              credit: Type.Optional(
                Type.Array(Type.Any(), {
                  description:
                    'The list of people responsible for first uncovering or reporting the issue (Non-IaC projects only)',
                }),
              ),
              cvssScore: Type.Optional(
                Type.Number({
                  description:
                    'The CVSS score that results from running the CVSSv3 string (Non-IaC projects only)',
                }),
              ),
              description: Type.Optional(Type.String()),
              disclosureTime: Type.Optional(
                Type.String({ description: 'The date that the vulnerability was first disclosed' }),
              ),
              exploitMaturity: Type.String({ description: 'The exploit maturity of the issue' }),
              id: Type.String({ description: 'The identifier of the issue' }),
              identifiers: Type.Optional(
                Type.Object(
                  {
                    CVE: Type.Optional(
                      Type.Array(Type.Any(), {
                        description: 'Common Vulnerability Enumeration identifiers',
                      }),
                    ),
                    CWE: Type.Optional(
                      Type.Array(Type.Any(), {
                        description: 'Common Weakness Enumeration identifiers',
                      }),
                    ),
                    OSVDB: Type.Optional(
                      Type.Array(Type.Any(), {
                        description:
                          'Identifiers assigned by the Open Source Vulnerability Database (OSVDB)',
                      }),
                    ),
                  },
                  {
                    description:
                      'External identifiers assigned to the issue (Non-IaC projects only)',
                  },
                ),
              ),
              isMaliciousPackage: Type.Optional(
                Type.Boolean({
                  description: 'Whether the issue is intentional, indicating a malicious package',
                }),
              ),
              language: Type.Optional(
                Type.String({ description: 'The language of the issue (Non-IaC projects only)' }),
              ),
              nearestFixedInVersion: Type.Optional(
                Type.String({
                  description:
                    'Nearest version which includes a fix for the issue. This is populated for container projects only. (Non-IaC projects only)',
                }),
              ),
              originalSeverity: Type.String({
                description:
                  'The original severity status of the issue, as retrieved from Snyk Vulnerability database, before policies are applied',
              }),
              patches: Type.Optional(
                Type.Array(Type.Any(), {
                  description:
                    'A list of patches available for the given issue (Non-IaC projects only)',
                }),
              ),
              path: Type.String({
                description:
                  'Path to the resource property violating the policy within the scanned project. (IaC projects only)',
              }),
              publicationTime: Type.Optional(
                Type.String({
                  description:
                    'The date that the vulnerability was first published by Snyk (Non-IaC projects only)',
                }),
              ),
              semver: Type.Optional(
                Type.Object(
                  {
                    unaffected: Type.Optional(
                      Type.String({ description: 'The ranges that are unaffected by the issue' }),
                    ),
                    vulnerable: Type.Optional(
                      Type.Array(Type.Any(), {
                        description:
                          'The ranges that are vulnerable to the issue. May be an array or a string.',
                      }),
                    ),
                  },
                  {
                    description:
                      'The ranges that are vulnerable and unaffected by the issue (Non-IaC projects only)',
                  },
                ),
              ),
              severity: Type.String({
                description: 'The severity status of the issue, after policies are applied',
              }),
              title: Type.String({ description: 'The issue title' }),
              url: Type.String({
                description: 'URL to a page containing information about the issue',
              }),
              violatedPolicyPublicId: Type.String({
                description: 'The ID of the violated policy in the issue (IaC projects only)',
              }),
            },
            { description: 'The details of the issue' },
          ),
          issueType: Type.String({
            description: "type of the issue ('vuln', 'license' or 'configuration')",
          }),
          links: Type.Optional(
            Type.Object(
              {
                paths: Type.Optional(
                  Type.String({
                    description: 'The URL for the dependency paths that introduce this issue',
                  }),
                ),
              },
              { description: 'Onward links from this record (Non-IaC projects only)' },
            ),
          ),
          pkgName: Type.String({ description: 'The package name (Non-IaC projects only)' }),
          pkgVersions: Type.Array(Type.String(), {
            description: 'List of affected package versions (Non-IaC projects only)',
          }),
          priority: Type.Optional(
            Type.Object(
              {
                factors: Type.Optional(
                  Type.Array(Type.Any(), {
                    description:
                      'The list of factors that contributed to the priority of the issue',
                  }),
                ),
                score: Type.Optional(
                  Type.Number({ description: 'The priority score of the issue' }),
                ),
              },
              {
                description: 'Information about the priority of the issue (Non-IaC projects only)',
              },
            ),
          ),
        }),
        { description: 'An array of identified issues' },
      ),
    ),
  },
  { ref: 'Aggregated_project_issues' },
)

export type AggregatedProjectIssues2 = Static<typeof AggregatedProjectIssues2Schema>

export const AggregatedProjectIssuesFiltersSchema = Type.Object(
  {
    filters: Type.Optional(
      Type.Object({
        exploitMaturity: Type.Optional(
          Type.Array(Type.Any(), {
            description:
              'The exploit maturity levels of issues to filter the results by (Non-IaC projects only)',
          }),
        ),
        ignored: Type.Optional(
          Type.Boolean({
            description:
              'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
          }),
        ),
        patched: Type.Optional(
          Type.Boolean({
            description:
              'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched (Non-IaC projects only)',
          }),
        ),
        priority: Type.Optional(
          Type.Object(
            {
              score: Type.Optional(
                Type.Object(
                  { max: Type.Optional(Type.Number()), min: Type.Optional(Type.Number()) },
                  { description: 'Include issues where the priority score is between min and max' },
                ),
              ),
            },
            { description: 'The priority to filter the issues by (Non-IaC projects only)' },
          ),
        ),
        severities: Type.Optional(
          Type.Array(Type.Any(), {
            description: 'The severity levels of issues to filter the results by',
          }),
        ),
        types: Type.Optional(
          Type.Array(Type.Any(), {
            description: 'The type of issues to filter the results by (Non-IaC projects only)',
          }),
        ),
      }),
    ),
    includeDescription: Type.Optional(
      Type.Boolean({
        description:
          "If set to `true`, Include issue's description, if set to `false` (by default), it won't (Non-IaC projects only)",
      }),
    ),
    includeIntroducedThrough: Type.Optional(
      Type.Boolean({
        description:
          "If set to `true`, Include issue's introducedThrough, if set to `false` (by default), it won't. It's for container only projects (Non-IaC projects only)",
      }),
    ),
  },
  { ref: 'Aggregated_project_issues_filters' },
)

export type AggregatedProjectIssuesFilters = Static<typeof AggregatedProjectIssuesFiltersSchema>

export const AllIgnoresSchema = Type.Object(
  { issueId: Type.Array(Type.Any(), { description: 'The issue ID that should be ignored.' }) },
  { ref: 'All_ignores' },
)

export type AllIgnores = Static<typeof AllIgnoresSchema>

export const AllJiraIssuesSchema = Type.Object(
  { issueId: Type.Array(Type.Any(), { description: 'The issue ID and relating jira issue.' }) },
  { ref: 'All_jira_issues' },
)

export type AllJiraIssues = Static<typeof AllJiraIssuesSchema>

export const AllProjectsSchema = Type.Any({ ref: 'All_projects' })

export type AllProjects = Static<typeof AllProjectsSchema>

export const AssignmentTypeSchema = Type.Union([Type.Literal('auto'), Type.Literal('manual')], {
  ref: 'AssignmentType',
})

export type AssignmentType = Static<typeof AssignmentTypeSchema>

export const AutoRemediationPrsSchema = Type.Object(
  {
    backlogPrsEnabled: Type.Optional(
      Type.Boolean({
        description:
          'If true, allows automatic remediation of newly identified issues, or older issues where a fix has been identified',
      }),
    ),
    freshPrsEnabled: Type.Optional(
      Type.Boolean({
        description: 'If true, allows automatic remediation of prioritized backlog issues',
      }),
    ),
    usePatchRemediation: Type.Optional(
      Type.Boolean({ description: 'If true, allows using patched remediation' }),
    ),
  },
  { ref: 'AutoRemediationPrs' },
)

export type AutoRemediationPrs = Static<typeof AutoRemediationPrsSchema>

export const BrokerSettingsSchema = Type.Object(
  { enabled: Type.Optional(Type.Boolean()) },
  { ref: 'BrokerSettings' },
)

export type BrokerSettings = Static<typeof BrokerSettingsSchema>

export const ComposerLockSchema = Type.Object(
  { contents: Type.Optional(Type.String()) },
  { ref: 'ComposerLock' },
)

export type ComposerLock = Static<typeof ComposerLockSchema>

export const CreateOrganizationSchema = Type.Any({ ref: 'Create_organization' })

export type CreateOrganization = Static<typeof CreateOrganizationSchema>

export const CreateOrganizationsBodySchema = Type.Object(
  {
    groupId: Type.Optional(
      Type.String({ description: 'The group ID. The `API_KEY` must have access to this group.' }),
    ),
    name: Type.String({ description: 'The name of the new organization' }),
    sourceOrgId: Type.Optional(
      Type.String({
        description:
          'The id of an organization to copy settings from.\n\nIf provided, this organization must be associated with the same group.\n\nThe items that will be copied are: \nSource control integrations (GitHub, GitLab, BitBucket)\n\\+ Container registries integrations (ACR, Docker Hub, ECR, GCR)\n\\+ Container orchestrators integrations (Kubernetes)\n\\+ PaaS and Serverless Integrations (Heroku, AWS Lambda)\n\\+ Notification integrations (Slack, Jira)\n\\+ Policies\n\\+ Ignore settings\n\\+ Language settings\n\\+ Infrastructure as Code settings\n\\+ Snyk Code settings\n\nThe following will not be copied across:\nService accounts\n\\+ Members\n\\+ Projects\n\\+ Notification preferences',
      }),
    ),
  },
  { ref: 'Create_organizations_body' },
)

export type CreateOrganizationsBody = Static<typeof CreateOrganizationsBodySchema>

export const DeactivateAnIndividualProjectSchema = Type.Any({
  ref: 'Deactivate_an_individual_project',
})

export type DeactivateAnIndividualProject = Static<typeof DeactivateAnIndividualProjectSchema>

export const DeleteTagFromGroupSchema = Type.Any({ ref: 'Delete_Tag_From_Group' })

export type DeleteTagFromGroup = Static<typeof DeleteTagFromGroupSchema>

export const DeleteTagBodySchema = Type.Object(
  {
    force: Type.Optional(
      Type.Boolean({ description: 'force delete tag that has entities (default is `false`).' }),
    ),
    key: Type.Optional(Type.String({ description: 'Valid tag key.' })),
    value: Type.Optional(Type.String({ description: 'Valid tag value.' })),
  },
  { ref: 'Delete_tag_body' },
)

export type DeleteTagBody = Static<typeof DeleteTagBodySchema>

export const DepGraphSchema = Type.Any({ ref: 'DepGraph' })

export type DepGraph = Static<typeof DepGraphSchema>

export const GraphSchema = Type.Object(
  {
    nodes: Type.Array(Type.Any(), { description: 'Array of node objects.' }),
    rootNodeId: Type.String({ description: 'Root node id.' }),
  },
  { ref: 'Graph' },
)

export type Graph = Static<typeof GraphSchema>

export const PkgManagerSchema = Type.Object(
  {
    name: Type.String({ description: 'Package manager name.' }),
    repositories: Type.Optional(
      Type.Array(Type.Any(), {
        description:
          'A list of package repositories (i.e. maven-central, or npm) that defaults to the canonical package registry for the given package manager.',
      }),
    ),
  },
  { ref: 'PkgManager' },
)

export type PkgManager = Static<typeof PkgManagerSchema>

export const DepGraphDataSchema = Type.Object(
  {
    graph: GraphSchema,
    pkgManager: PkgManagerSchema,
    pkgs: Type.Array(Type.Any(), { description: 'Array of package dependencies.' }),
    schemaVersion: Type.String({ description: 'Snyk DepGraph library schema version.' }),
  },
  { ref: 'DepGraphData' },
)

export type DepGraphData = Static<typeof DepGraphDataSchema>

export const DepGraph2Schema = Type.Any({ ref: 'Dep_Graph' })

export type DepGraph2 = Static<typeof DepGraph2Schema>

export const DependenciesSchema = Type.Object(
  {
    results: Type.Array(
      Type.Object({
        copyright: Type.Optional(
          Type.Array(Type.Any(), { description: 'The copyright notices for the package' }),
        ),
        dependenciesWithIssues: Type.Optional(
          Type.Array(Type.Any(), {
            description:
              'The identifiers of dependencies with issues that are depended upon as a result of this dependency',
          }),
        ),
        deprecatedVersions: Type.Optional(
          Type.Array(Type.Any(), {
            description: 'The numbers for those versions that are marked as deprecated',
          }),
        ),
        firstPublishedDate: Type.Optional(
          Type.String({
            description: 'The timestamp for when the specified package was first published.',
          }),
        ),
        id: Type.String({ description: 'The identifier of the package' }),
        isDeprecated: Type.Optional(
          Type.Boolean({
            description:
              'True if the latest version of the package is marked as deprecated; False otherwise.',
          }),
        ),
        issuesCritical: Type.Optional(
          Type.Number({ description: 'The number of critical severity issues in this dependency' }),
        ),
        issuesHigh: Type.Optional(
          Type.Number({ description: 'The number of high severity issues in this dependency' }),
        ),
        issuesLow: Type.Optional(
          Type.Number({ description: 'The number of low severity issues in this dependency' }),
        ),
        issuesMedium: Type.Optional(
          Type.Number({ description: 'The number of medium severity issues in this dependency' }),
        ),
        latestVersion: Type.Optional(
          Type.String({ description: 'The latest version available for the specified package' }),
        ),
        latestVersionPublishedDate: Type.Optional(
          Type.String({
            description:
              'The timestamp for when the latest version of the specified package was published.',
          }),
        ),
        licenses: Type.Array(
          Type.Object({
            id: Type.String({ description: 'The identifier of the license' }),
            license: Type.String({ description: 'The type of the license' }),
            title: Type.String({ description: 'The title of the license' }),
          }),
          { description: 'The licenses of the dependency' },
        ),
        name: Type.String({ description: 'The name of the package' }),
        projects: Type.Array(
          Type.Object({
            id: Type.String({ description: 'The identifier of the project' }),
            name: Type.String({ description: 'The name of the project' }),
          }),
          { description: 'The projects which depend on the dependency' },
        ),
        type: Type.String({ description: 'The package type of the dependency' }),
        version: Type.String({ description: 'The version of the package' }),
      }),
      { description: 'A list of issues' },
    ),
    total: Type.Optional(Type.Number({ description: 'The number of results returned' })),
  },
  { ref: 'Dependencies' },
)

export type Dependencies = Static<typeof DependenciesSchema>

export const DependenciesByOrganizationSchema = Type.Any({ ref: 'Dependencies_by_organization' })

export type DependenciesByOrganization = Static<typeof DependenciesByOrganizationSchema>

export const DependenciesFiltersSchema = Type.Object(
  {
    filters: Type.Optional(
      Type.Object({
        depStatus: Type.Optional(
          Type.String({
            description:
              'Status of the dependency. Requires reporting entitlement. Options: `deprecated` - Include only deprecated packages; `notDeprecated` - Include all packages that are not marked as deprecated; `any` - Include all packages (default)',
          }),
        ),
        dependencies: Type.Optional(
          Type.Array(Type.Any(), {
            description:
              'The list of dependency IDs to filter the results by (i.e amdefine@1.0.1 or org.javassist:javassist@3.18.1-GA)',
          }),
        ),
        languages: Type.Optional(
          Type.Array(Type.Any(), { description: 'The type of languages to filter the results by' }),
        ),
        licenses: Type.Optional(
          Type.Array(Type.Any(), {
            description: 'The list of license IDs to filter the results by',
          }),
        ),
        projects: Type.Optional(
          Type.Array(Type.Any(), {
            description: 'The list of project IDs to filter the results by',
          }),
        ),
        severity: Type.Optional(
          Type.Array(Type.Any(), { description: 'The severities to filter the results by' }),
        ),
      }),
    ),
  },
  { ref: 'Dependencies_filters' },
)

export type DependenciesFilters = Static<typeof DependenciesFiltersSchema>

export const EntitlementsByOrganizationSchema = Type.Any({ ref: 'Entitlements_by_organization' })

export type EntitlementsByOrganization = Static<typeof EntitlementsByOrganizationSchema>

export const ErrorResponseSchema = Type.Object(
  {
    code: Type.Number({ description: 'The error response code' }),
    error: Type.Object({
      innerErrors: Type.Optional(
        Type.Array(Type.Any(), {
          description: 'A list of additional reasons why the error occurred',
        }),
      ),
      name: Type.String({ description: 'A descriptive message of the error' }),
    }),
    ok: Type.Boolean(),
  },
  { ref: 'Error_Response' },
)

export type ErrorResponse = Static<typeof ErrorResponseSchema>

export const FunctionIdSchema = Type.Object(
  {
    'className?': Type.Optional(Type.String({ description: 'Class name (Java only).' })),
    'filePath?': Type.Optional(Type.String({ description: 'Path to file (Javascript only).' })),
    functionName: Type.Optional(Type.String({ description: 'Function name.' })),
  },
  { ref: 'FunctionId' },
)

export type FunctionId = Static<typeof FunctionIdSchema>

export const FunctionSchema = Type.Object(
  {
    functionId: Type.Optional(FunctionIdSchema),
    version: Type.Optional(
      Type.Array(Type.Any(), { description: 'Versions this function relates to.' }),
    ),
  },
  { ref: 'Function' },
)

export type Function = Static<typeof FunctionSchema>

export const GoPkgLockSchema = Type.Object(
  { contents: Type.Optional(Type.String()) },
  { ref: 'GoPkgLock' },
)

export type GoPkgLock = Static<typeof GoPkgLockSchema>

export const GradleSchema = Type.Any({ ref: 'Gradle' })

export type Gradle = Static<typeof GradleSchema>

export const GradleFileSchema = Type.Object(
  {
    contents: Type.String({
      description: 'The contents of the file, encoded according to the `encoding` field.',
    }),
  },
  { ref: 'GradleFile' },
)

export type GradleFile = Static<typeof GradleFileSchema>

export const GradleRequestPayloadSchema = Type.Object(
  {
    encoding: Type.Optional(
      Type.Union([Type.Literal('plain'), Type.Literal('base64')], {
        description: 'the encoding for the manifest files sent.',
      }),
    ),
    files: Type.Object({ target: GradleFileSchema }, { description: 'The manifest files:' }),
  },
  { ref: 'Gradle_request_payload' },
)

export type GradleRequestPayload = Static<typeof GradleRequestPayloadSchema>

export const GraphDependencySchema = Type.Object(
  { nodeId: Type.String({ description: 'Node id unique across the graph.' }) },
  { ref: 'GraphDependency' },
)

export type GraphDependency = Static<typeof GraphDependencySchema>

export const GroupLevelAuditLogsSchema = Type.Any({ ref: 'Group_level_audit_logs' })

export type GroupLevelAuditLogs = Static<typeof GroupLevelAuditLogsSchema>

export const GroupSettingsSchema = Type.Object(
  {
    requestAccess: Type.Optional(
      Type.Object(
        {
          enabled: Type.Boolean({
            description:
              'Choose whether a user may request access to Snyk orgs in this group that they are not a member of.',
          }),
        },
        {
          description:
            'Can only be updated if `API_KEY` has edit access to request access settings.',
        },
      ),
    ),
    sessionLength: Type.Optional(
      Type.Number({
        description:
          'The new session length for the group in minutes. This must be an integer between 1 and 43200 (30 days). Setting this value to null will result in this group inheriting from the global default of 30 days.',
      }),
    ),
  },
  { ref: 'Group_settings' },
)

export type GroupSettings = Static<typeof GroupSettingsSchema>

export const GroupsAuditLogsFiltersSchema = Type.Object(
  {
    filters: Type.Optional(
      Type.Object({
        email: Type.Optional(
          Type.String({
            description:
              "User email address. Will fetch only audit logs originated from this user's actions. Ignored if the userId filter is set.",
          }),
        ),
        event: Type.Optional(
          Type.Union(
            [
              Type.Literal('api.access'),
              Type.Literal('group.cloud_config.settings.edit'),
              Type.Literal('group.create'),
              Type.Literal('group.delete'),
              Type.Literal('group.edit'),
              Type.Literal('group.feature_flags.edit'),
              Type.Literal('group.notification_settings.edit'),
              Type.Literal('group.org.add'),
              Type.Literal('group.org.remove'),
              Type.Literal('group.policy.create'),
              Type.Literal('group.policy.delete'),
              Type.Literal('group.policy.edit'),
              Type.Literal('group.request_access_settings.edit'),
              Type.Literal('group.role.create'),
              Type.Literal('group.role.edit'),
              Type.Literal('group.service_account.create'),
              Type.Literal('group.service_account.delete'),
              Type.Literal('group.service_account.edit'),
              Type.Literal('group.settings.edit'),
              Type.Literal('group.settings.feature_flag.edit'),
              Type.Literal('group.sso.auth0_connection.create'),
              Type.Literal('group.sso.auth0_connection.edit'),
              Type.Literal('group.sso.create'),
              Type.Literal('group.sso.edit'),
              Type.Literal('group.tag.create'),
              Type.Literal('group.tag.delete'),
              Type.Literal('group.user.add'),
              Type.Literal('group.user.provision.accept'),
              Type.Literal('group.user.provision.create'),
              Type.Literal('group.user.provision.delete'),
              Type.Literal('group.user.remove'),
              Type.Literal('group.user.role.edit'),
            ],
            {
              description:
                'Will return only logs for this specific event. Only one of event and excludeEvent may be specified in a request.',
            },
          ),
        ),
        excludeEvent: Type.Optional(
          Type.Union(
            [
              Type.Literal('api.access'),
              Type.Literal('group.cloud_config.settings.edit'),
              Type.Literal('group.create'),
              Type.Literal('group.delete'),
              Type.Literal('group.edit'),
              Type.Literal('group.feature_flags.edit'),
              Type.Literal('group.notification_settings.edit'),
              Type.Literal('group.org.add'),
              Type.Literal('group.org.remove'),
              Type.Literal('group.policy.create'),
              Type.Literal('group.policy.delete'),
              Type.Literal('group.policy.edit'),
              Type.Literal('group.request_access_settings.edit'),
              Type.Literal('group.role.create'),
              Type.Literal('group.role.edit'),
              Type.Literal('group.service_account.create'),
              Type.Literal('group.service_account.delete'),
              Type.Literal('group.service_account.edit'),
              Type.Literal('group.settings.edit'),
              Type.Literal('group.settings.feature_flag.edit'),
              Type.Literal('group.sso.auth0_connection.create'),
              Type.Literal('group.sso.auth0_connection.edit'),
              Type.Literal('group.sso.create'),
              Type.Literal('group.sso.edit'),
              Type.Literal('group.tag.create'),
              Type.Literal('group.tag.delete'),
              Type.Literal('group.user.add'),
              Type.Literal('group.user.provision.accept'),
              Type.Literal('group.user.provision.create'),
              Type.Literal('group.user.provision.delete'),
              Type.Literal('group.user.remove'),
              Type.Literal('group.user.role.edit'),
            ],
            {
              description:
                'Will return logs except logs for this event. Only one of event and excludeEvent may be specified in a request.',
            },
          ),
        ),
        projectId: Type.Optional(
          Type.String({ description: 'Will return only logs for this specific project.' }),
        ),
        userId: Type.Optional(
          Type.String({
            description:
              "User public ID. Will fetch only audit logs originated from this user's actions.",
          }),
        ),
      }),
    ),
  },
  { ref: 'Groups_Audit_logs_filters' },
)

export type GroupsAuditLogsFilters = Static<typeof GroupsAuditLogsFiltersSchema>

export const IgnoreSchema = Type.Object(
  {
    ignorePath: Type.Object(
      {
        created: Type.Optional(
          Type.String({ description: 'The timestamp that the issue was ignored.' }),
        ),
        disregardIfFixable: Type.Optional(
          Type.Boolean({
            description: 'Only ignore the issue if no upgrade or patch is available.',
          }),
        ),
        expires: Type.Optional(
          Type.String({ description: 'The timestamp that the issue will no longer be ignored.' }),
        ),
        ignoredBy: Type.Optional(
          Type.Object(
            {
              email: Type.String({ description: 'The email of the person who ignored the issue.' }),
              id: Type.Optional(
                Type.String({ description: 'The user ID of the person who ignored the issue.' }),
              ),
              name: Type.String({ description: 'The name of the person who ignored the issue.' }),
            },
            { description: 'The person who ignored the issue.' },
          ),
        ),
        reason: Type.Optional(
          Type.String({ description: 'The reason that the issue was ignored.' }),
        ),
        reasonType: Type.Optional(
          Type.Union(
            [
              Type.Literal('not-vulnerable'),
              Type.Literal('wont-fix'),
              Type.Literal('temporary-ignore'),
            ],
            { description: 'The classification of the ignore.' },
          ),
        ),
      },
      { description: 'The path that should be ignored. Wildcards can be specified with a `*`.' },
    ),
  },
  { ref: 'Ignore' },
)

export type Ignore = Static<typeof IgnoreSchema>

export const IgnoreRuleSchema = Type.Object(
  {
    disregardIfFixable: Type.Boolean({
      description: 'Only ignore the issue if no upgrade or patch is available.',
    }),
    expires: Type.Optional(
      Type.String({ description: 'The timestamp that the issue will no longer be ignored.' }),
    ),
    ignorePath: Type.Optional(
      Type.String({
        description: 'The path to ignore (default is `*` which represents all paths).',
      }),
    ),
    reason: Type.Optional(Type.String({ description: 'The reason that the issue was ignored.' })),
    reasonType: Type.Union(
      [Type.Literal('not-vulnerable'), Type.Literal('wont-fix'), Type.Literal('temporary-ignore')],
      { description: 'The classification of the ignore.' },
    ),
  },
  { ref: 'Ignore_rule' },
)

export type IgnoreRule = Static<typeof IgnoreRuleSchema>

export const IgnoreRulesSchema = Type.Array(Type.Any(), { ref: 'Ignore_rules' })

export type IgnoreRules = Static<typeof IgnoreRulesSchema>

export const IgnoredIssuesSchema = Type.Any({ ref: 'Ignored_issues' })

export type IgnoredIssues = Static<typeof IgnoredIssuesSchema>

export const IgnoresSchema = Type.Array(Type.Any(), { ref: 'Ignores' })

export type Ignores = Static<typeof IgnoresSchema>

export const ImportSchema = Type.Any({ ref: 'Import' })

export type Import = Static<typeof ImportSchema>

export const ImportJobSchema = Type.Any({ ref: 'Import_job' })

export type ImportJob = Static<typeof ImportJobSchema>

export const IndividualProjectSchema = Type.Any({ ref: 'Individual_project' })

export type IndividualProject = Static<typeof IndividualProjectSchema>

export const IntegrationSchema = Type.Any({ ref: 'Integration' })

export type Integration = Static<typeof IntegrationSchema>

export const IntegrationCredentialsSchema = Type.Object({}, { ref: 'IntegrationCredentials' })

export type IntegrationCredentials = Static<typeof IntegrationCredentialsSchema>

export const IntegrationTypeSchema = Type.Union(
  [
    Type.Literal('acr'),
    Type.Literal('artifactory-cr'),
    Type.Literal('azure-repos'),
    Type.Literal('bitbucket-cloud'),
    Type.Literal('bitbucket-server'),
    Type.Literal('digitalocean-cr'),
    Type.Literal('docker-hub'),
    Type.Literal('ecr'),
    Type.Literal('gcr'),
    Type.Literal('github'),
    Type.Literal('github-cr'),
    Type.Literal('github-enterprise'),
    Type.Literal('gitlab'),
    Type.Literal('gitlab-cr'),
    Type.Literal('google-artifact-cr'),
    Type.Literal('harbor-cr'),
    Type.Literal('nexus-cr'),
    Type.Literal('quay-cr'),
  ],
  { ref: 'IntegrationType' },
)

export type IntegrationType = Static<typeof IntegrationTypeSchema>

export const IntegrationAuthenticationSchema = Type.Any({ ref: 'Integration_authentication' })

export type IntegrationAuthentication = Static<typeof IntegrationAuthenticationSchema>

export const IntegrationBrokerTokenProvisioningSchema = Type.Any({
  ref: 'Integration_broker_token_provisioning',
})

export type IntegrationBrokerTokenProvisioning = Static<
  typeof IntegrationBrokerTokenProvisioningSchema
>

export const IntegrationBrokerTokenSwitchingSchema = Type.Any({
  ref: 'Integration_broker_token_switching',
})

export type IntegrationBrokerTokenSwitching = Static<typeof IntegrationBrokerTokenSwitchingSchema>

export const IntegrationByTypeSchema = Type.Any({ ref: 'Integration_by_type' })

export type IntegrationByType = Static<typeof IntegrationByTypeSchema>

export const IntegrationCloningSchema = Type.Any({ ref: 'Integration_cloning' })

export type IntegrationCloning = Static<typeof IntegrationCloningSchema>

export const PullRequestAssignmentSchema = Type.Object(
  {
    assignees: Type.Optional(
      Type.Array(Type.Any(), {
        description:
          "an array of usernames that have contributed to the organization's project(s).",
      }),
    ),
    enabled: Type.Optional(
      Type.Boolean({
        description: "if the organization's project(s) will assign Snyk pull requests.",
      }),
    ),
    type: Type.Optional(AssignmentTypeSchema),
  },
  { ref: 'PullRequestAssignment' },
)

export type PullRequestAssignment = Static<typeof PullRequestAssignmentSchema>

export const IntegrationSettingsSchema = Type.Object(
  {
    autoDepUpgradeEnabled: Type.Optional(
      Type.Boolean({ description: 'Defines if the functionality is enabled' }),
    ),
    autoDepUpgradeIgnoredDependencies: Type.Optional(
      Type.Array(Type.Any(), {
        description: 'A list of strings defining what dependencies should be ignored',
      }),
    ),
    autoDepUpgradeLimit: Type.Optional(
      Type.Number({
        description:
          'A limit on how many automatic dependency upgrade PRs can be opened simultaneously',
      }),
    ),
    autoDepUpgradeMinAge: Type.Optional(
      Type.Number({
        description: 'The age (in days) that an automatic dependency check is valid for',
      }),
    ),
    autoRemediationPrs: Type.Optional(
      Type.Object(
        {
          backlogPrsEnabled: Type.Optional(
            Type.Boolean({
              description: 'If true, allows automatic remediation of prioritized backlog issues',
            }),
          ),
          freshPrsEnabled: Type.Optional(
            Type.Boolean({
              description:
                'If true, allows automatic remediation of newly identified issues, or older issues where a fix has been identified',
            }),
          ),
          usePatchRemediation: Type.Optional(
            Type.Boolean({ description: 'If true, allows using patched remediation' }),
          ),
        },
        { description: 'Defines automatic remediation policies' },
      ),
    ),
    dockerfileSCMEnabled: Type.Optional(
      Type.Boolean({
        description:
          'If true, will automatically detect and scan Dockerfiles in your Git repositories, surface base image vulnerabilities and recommend possible fixes',
      }),
    ),
    manualRemediationPrs: Type.Optional(
      Type.Object(
        {
          usePatchRemediation: Type.Optional(
            Type.Boolean({ description: 'If true, allows using patched remediation' }),
          ),
        },
        { description: 'Defines manual remediation policies' },
      ),
    ),
    pullRequestAssignment: Type.Optional(PullRequestAssignmentSchema),
    pullRequestFailOnAnyVulns: Type.Optional(
      Type.Boolean({
        description:
          'If an opened PR should fail to be validated if any vulnerable dependencies have been detected',
      }),
    ),
    pullRequestFailOnlyForHighSeverity: Type.Optional(
      Type.Boolean({
        description:
          'If an opened PR only should fail its validation if any dependencies are marked as being of high severity',
      }),
    ),
    pullRequestTestEnabled: Type.Optional(
      Type.Boolean({ description: 'If opened PRs should be tested' }),
    ),
  },
  { ref: 'Integration_settings' },
)

export type IntegrationSettings = Static<typeof IntegrationSettingsSchema>

export const IntegrationsSchema = Type.Object(
  {
    key: Type.Optional(Type.String({ description: 'The name of an integration' })),
    value: Type.Optional(
      Type.String({ description: 'Alphanumeric UUID including - with a limit of 36 characters' }),
    ),
  },
  { ref: 'Integrations' },
)

export type Integrations = Static<typeof IntegrationsSchema>

export const IntegrationsBodySchema = Type.Object({}, { ref: 'Integrations_body' })

export type IntegrationsBody = Static<typeof IntegrationsBodySchema>

export const IssueCountsSchema = Type.Object(
  {
    results: Type.Array(
      Type.Object({
        count: Type.Number({ description: 'The number of issues' }),
        day: Type.String({ description: 'The date in the format `YYYY-MM-DD`' }),
        fixable: Type.Optional(
          Type.Object({
            false: Type.Optional(Type.Number({ description: 'The number of non-fixable issues' })),
            true: Type.Optional(Type.Number({ description: 'The number of fixable issues' })),
          }),
        ),
        severity: Type.Optional(
          Type.Object({
            critical: Type.Optional(
              Type.Number({ description: 'The number of critical severity issues' }),
            ),
            high: Type.Optional(Type.Number({ description: 'The number of high severity issues' })),
            low: Type.Optional(Type.Number({ description: 'The number of low severity issues' })),
            medium: Type.Optional(
              Type.Number({ description: 'The number of medium severity issues' }),
            ),
          }),
        ),
      }),
      { description: 'A list of issue counts by day' },
    ),
  },
  { ref: 'Issue_Counts' },
)

export type IssueCounts = Static<typeof IssueCountsSchema>

export const PriorityScoreSchema = Type.Object(
  { max: Type.Optional(Type.Number()), min: Type.Optional(Type.Number()) },
  { ref: 'PriorityScore' },
)

export type PriorityScore = Static<typeof PriorityScoreSchema>

export const IssueCountsFiltersSchema = Type.Object(
  {
    filters: Type.Optional(
      Type.Object({
        fixable: Type.Optional(
          Type.Boolean({
            description:
              'If set to `true`, only include issues which are fixable, if set to `false`, only include issues which are not fixable. An issue is fixable if it is either upgradable, patchable or pinnable. Also see isUpgradable, isPatchable and isPinnable filters.',
          }),
        ),
        ignored: Type.Optional(
          Type.Boolean({
            description:
              'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
          }),
        ),
        isPatchable: Type.Optional(
          Type.Boolean({
            description:
              'If set to `true`, only include issues which are patchable, if set to `false`, only include issues which are not patchable',
          }),
        ),
        isPinnable: Type.Optional(
          Type.Boolean({
            description:
              'If set to `true`, only include issues which are pinnable, if set to `false`, only include issues which are not pinnable',
          }),
        ),
        isUpgradable: Type.Optional(
          Type.Boolean({
            description:
              'If set to `true`, only include issues which are upgradable, if set to `false`, only include issues which are not upgradable',
          }),
        ),
        languages: Type.Optional(
          Type.Array(Type.Any(), { description: 'The type of languages to filter the results by' }),
        ),
        orgs: Type.Array(Type.Any(), {
          description: 'The list of org IDs to filter the results by',
        }),
        patched: Type.Optional(
          Type.Boolean({
            description:
              'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched',
          }),
        ),
        priorityScore: Type.Optional(PriorityScoreSchema),
        projects: Type.Optional(
          Type.Array(Type.Any(), {
            description:
              'The list of project IDs to filter issues by, max projects allowed is 1000',
          }),
        ),
        severity: Type.Optional(
          Type.Array(Type.Any(), {
            description: 'The severity levels of issues to filter the results by',
          }),
        ),
        types: Type.Optional(
          Type.Array(Type.Any(), { description: 'The type of issues to filter the results by' }),
        ),
      }),
    ),
  },
  { ref: 'Issue_Counts_Filters' },
)

export type IssueCountsFilters = Static<typeof IssueCountsFiltersSchema>

export const IssueCountsOverTimeSchema = Type.Any({ ref: 'Issue_counts_over_time' })

export type IssueCountsOverTime = Static<typeof IssueCountsOverTimeSchema>

export const IssuePathsSchema = Type.Object(
  {
    links: Type.Optional(
      Type.Object(
        {
          last: Type.Optional(
            Type.String({ description: 'The URL of the last page of paths for the issue' }),
          ),
          next: Type.Optional(
            Type.String({
              description:
                'The URL of the next page of paths for the issue, if not on the last page',
            }),
          ),
          prev: Type.Optional(
            Type.String({
              description:
                'The URL of the previous page of paths for the issue, if not on the first page',
            }),
          ),
        },
        { description: 'Onward links from this record' },
      ),
    ),
    paths: Type.Optional(
      Type.Array(
        Type.Array(
          Type.Object({
            fixVersion: Type.Optional(
              Type.String({
                description:
                  'The version to upgrade the package to in order to resolve the issue. This will only appear on the first element of the path, and only if the issue can be fixed by upgrading packages. Note that if the fix requires upgrading transitive dependencies, `fixVersion` will be the same as `version`.',
              }),
            ),
            name: Type.Optional(Type.String({ description: 'The package name' })),
            version: Type.Optional(Type.String({ description: 'The package version' })),
          }),
        ),
        { description: 'A list of the dependency paths that introduce the issue' },
      ),
    ),
    snapshotId: Type.Optional(
      Type.String({
        description: 'The identifier of the snapshot for which the paths have been found',
      }),
    ),
    total: Type.Optional(Type.Number({ description: 'The total number of results' })),
  },
  { ref: 'Issue_paths' },
)

export type IssuePaths = Static<typeof IssuePathsSchema>

export const IssuesSchema = Type.Object(
  {
    results: Type.Array(
      Type.Object({
        fixedDate: Type.Optional(Type.String({ description: 'The date that the issue was fixed' })),
        introducedDate: Type.String({
          description: 'The date that the issue was introduced into the project',
        }),
        isFixed: Type.Boolean({ description: 'Whether the issue has been fixed' }),
        issue: Type.Object({
          CVSSv3: Type.Optional(
            Type.String({
              description:
                'The CVSS v3 string that signifies how the CVSS score was calculated (not applicable to licenses)',
            }),
          ),
          credit: Type.Optional(
            Type.Array(Type.Any(), {
              description:
                'The list of people responsible for first uncovering or reporting the issue (not applicable to licenses)',
            }),
          ),
          cvssScore: Type.Optional(
            Type.Number({
              description:
                'The CVSS score that results from running the CVSSv3 string (not applicable to licenses)',
            }),
          ),
          disclosureTime: Type.Optional(
            Type.String({
              description:
                'The date that the vulnerability was first disclosed (not applicable to licenses)',
            }),
          ),
          exploitMaturity: Type.String({ description: 'The exploit maturity of the issue' }),
          id: Type.String({ description: 'The identifier of the issue' }),
          identifiers: Type.Optional(
            Type.Object(
              {
                CVE: Type.Optional(
                  Type.Array(Type.Any(), {
                    description: 'Common Vulnerability Enumeration identifiers',
                  }),
                ),
                CWE: Type.Optional(
                  Type.Array(Type.Any(), {
                    description: 'Common Weakness Enumeration identifiers',
                  }),
                ),
                OSVDB: Type.Optional(
                  Type.Array(Type.Any(), {
                    description:
                      'Identifiers assigned by the Open Source Vulnerability Database (OSVDB)',
                  }),
                ),
              },
              {
                description:
                  'External identifiers assigned to the issue (not applicable to licenses)',
              },
            ),
          ),
          ignored: Type.Optional(
            Type.Array(Type.Any(), {
              description:
                'The list of ignore rules that were applied to the issue (only present if issue was ignored and no `groupBy` in the API request)',
            }),
          ),
          isIgnored: Type.Optional(
            Type.Boolean({
              description:
                'Whether the issue has been ignored (only present if there is no `groupBy` in the API request)',
            }),
          ),
          isPatchable: Type.Optional(
            Type.Boolean({ description: 'Whether the issue can be patched' }),
          ),
          isPatched: Type.Optional(
            Type.Boolean({
              description:
                'Whether the issue has been patched (not applicable to licenses and only present if there is no `groupBy` in the API request)',
            }),
          ),
          isPinnable: Type.Optional(
            Type.Boolean({ description: 'Whether the issue can be pinned' }),
          ),
          isUpgradable: Type.Optional(
            Type.Boolean({
              description:
                'Whether the issue can be fixed by upgrading to a later version of the dependency',
            }),
          ),
          jiraIssueUrl: Type.Optional(
            Type.String({
              description: 'The link to the Jira issue attached to the vulnerability',
            }),
          ),
          language: Type.Optional(Type.String({ description: 'The language of the issue' })),
          originalSeverity: Type.String({
            description:
              'The original severity status of the issue, as retrieved from Snyk Vulnerability database, before policies are applied',
          }),
          package: Type.String({
            description: 'The name of the package that the issue relates to',
          }),
          packageManager: Type.Optional(
            Type.String({ description: 'The package manager of the issue' }),
          ),
          patches: Type.Optional(
            Type.Array(Type.Any(), {
              description:
                'A list of patches available for the given issue (not applicable to licenses)',
            }),
          ),
          priorityScore: Type.Optional(
            Type.Number({ description: 'The priority score ranging between 0-1000' }),
          ),
          publicationTime: Type.Optional(
            Type.String({
              description:
                'The date that the vulnerability was first published by Snyk (not applicable to licenses)',
            }),
          ),
          semver: Type.Optional(
            Type.Object(
              {
                unaffected: Type.Optional(
                  Type.String({ description: 'The ranges that are unaffected by the issue' }),
                ),
                vulnerable: Type.Optional(
                  Type.Array(Type.Any(), {
                    description: 'The ranges that are vulnerable to the issue',
                  }),
                ),
              },
              { description: 'The ranges that are vulnerable and unaffected by the issue' },
            ),
          ),
          severity: Type.String({
            description: 'The severity status of the issue, after policies are applied',
          }),
          title: Type.String({ description: 'The issue title' }),
          type: Type.String({ description: 'The issue type, can be "vuln", "license"' }),
          uniqueSeveritiesList: Type.Optional(
            Type.Array(Type.Any(), {
              description: 'A list of all severities in issue per projects',
            }),
          ),
          url: Type.String({ description: 'URL to a page containing information about the issue' }),
          version: Type.String({
            description: 'The version of the package that the issue relates to',
          }),
        }),
        patchedDate: Type.Optional(
          Type.String({ description: 'The date that the issue was patched' }),
        ),
      }),
      { description: 'A list of issues' },
    ),
    total: Type.Number({ description: 'The total number of results found' }),
  },
  { ref: 'Issues' },
)

export type Issues = Static<typeof IssuesSchema>

export const IssuesFiltersSchema = Type.Object(
  {
    filters: Type.Optional(
      Type.Object({
        exploitMaturity: Type.Optional(
          Type.Array(Type.Any(), {
            description: 'The exploit maturity levels of issues to filter the results by',
          }),
        ),
        fixable: Type.Optional(
          Type.Boolean({
            description:
              'If set to `true`, only include issues which are fixable, if set to `false`, only include issues which are not fixable. An issue is fixable if it is either upgradable, patchable or pinnable. Also see isUpgradable, isPatchable and isPinnable filters.',
          }),
        ),
        identifier: Type.Optional(
          Type.String({
            description: 'Search term to filter issue name by, or an exact CVE or CWE',
          }),
        ),
        ignored: Type.Optional(
          Type.Boolean({
            description:
              'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
          }),
        ),
        isFixed: Type.Optional(
          Type.Boolean({
            description:
              'If set to `true`, only include issues which are fixed, if set to `false`, only include issues which are not fixed',
          }),
        ),
        isPatchable: Type.Optional(
          Type.Boolean({
            description:
              'If set to `true`, only include issues which are patchable, if set to `false`, only include issues which are not patchable',
          }),
        ),
        isPinnable: Type.Optional(
          Type.Boolean({
            description:
              'If set to `true`, only include issues which are pinnable, if set to `false`, only include issues which are not pinnable',
          }),
        ),
        isUpgradable: Type.Optional(
          Type.Boolean({
            description:
              'If set to `true`, only include issues which are upgradable, if set to `false`, only include issues which are not upgradable',
          }),
        ),
        issues: Type.Optional(
          Type.Array(Type.Any(), { description: 'The list of issue IDs to filter issues by' }),
        ),
        languages: Type.Optional(
          Type.Array(Type.Any(), { description: 'The type of languages to filter the results by' }),
        ),
        orgs: Type.Array(Type.Any(), {
          description: 'The list of org IDs to filter the results by',
        }),
        patched: Type.Optional(
          Type.Boolean({
            description:
              'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched',
          }),
        ),
        priorityScore: Type.Optional(PriorityScoreSchema),
        projects: Type.Optional(
          Type.Array(Type.Any(), {
            description:
              'The list of project IDs to filter issues by, max projects allowed is 1000',
          }),
        ),
        severity: Type.Optional(
          Type.Array(Type.Any(), {
            description: 'The severity levels of issues to filter the results by',
          }),
        ),
        types: Type.Optional(
          Type.Array(Type.Any(), { description: 'The type of issues to filter the results by' }),
        ),
      }),
    ),
  },
  { ref: 'Issues_Filters' },
)

export type IssuesFilters = Static<typeof IssuesFiltersSchema>

export const JiraIssueSchema = Type.Object(
  {
    jiraIssue: Type.Optional(
      Type.Object(
        {
          id: Type.Optional(Type.String({ description: 'The id of the issue in Jira.' })),
          key: Type.Optional(Type.String({ description: 'The key of the issue in Jira.' })),
        },
        { description: 'The details about the jira issue.' },
      ),
    ),
  },
  { ref: 'Jira_issue' },
)

export type JiraIssue = Static<typeof JiraIssueSchema>

export const JiraIssueRequestSchema = Type.Object(
  {
    fields: Type.Optional(
      Type.Object({
        issuetype: Type.Optional(
          Type.Object(
            {},
            {
              description:
                'See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/#api-rest-api-3-issue-post for details of what to send as fields.',
            },
          ),
        ),
        project: Type.Optional(
          Type.Object(
            {},
            {
              description:
                'See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/#api-rest-api-3-issue-post for details of what to send as fields.',
            },
          ),
        ),
        summary: Type.Optional(
          Type.String({
            description:
              'See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/#api-rest-api-3-issue-post for details of what to send as fields.',
          }),
        ),
      }),
    ),
  },
  { ref: 'Jira_issue_request' },
)

export type JiraIssueRequest = Static<typeof JiraIssueRequestSchema>

export const LatestIssuesSchema = Type.Any({ ref: 'Latest_Issues' })

export type LatestIssues = Static<typeof LatestIssuesSchema>

export const LatestIssueCountsSchema = Type.Any({ ref: 'Latest_issue_counts' })

export type LatestIssueCounts = Static<typeof LatestIssueCountsSchema>

export const LatestProjectCountsSchema = Type.Any({ ref: 'Latest_project_counts' })

export type LatestProjectCounts = Static<typeof LatestProjectCountsSchema>

export const LicensesSchema = Type.Object(
  {
    results: Type.Array(
      Type.Object({
        dependencies: Type.Array(
          Type.Object({
            id: Type.String({ description: 'The identifier of the package' }),
            name: Type.String({ description: 'The name of the package' }),
            packageManager: Type.String({ description: 'The package manager of the dependency' }),
            version: Type.String({ description: 'The version of the package' }),
          }),
          {
            description: 'The dependencies of projects in the organization which have the license',
          },
        ),
        id: Type.String({ description: 'The identifier of the license' }),
        instructions: Type.Optional(
          Type.String({ description: 'Custom instructions assigned to this license' }),
        ),
        projects: Type.Array(
          Type.Object({
            id: Type.String({ description: 'The identifier of the project' }),
            name: Type.String({ description: 'The name of the project' }),
          }),
          { description: 'The projects which contain the license' },
        ),
        severity: Type.Optional(
          Type.Union(
            [
              Type.Literal('none'),
              Type.Literal('high'),
              Type.Literal('medium'),
              Type.Literal('low'),
            ],
            { description: 'The severity assigned to this license' },
          ),
        ),
      }),
      { description: 'A list of licenses' },
    ),
    total: Type.Optional(Type.Number({ description: 'The number of results returned' })),
  },
  { ref: 'Licenses' },
)

export type Licenses = Static<typeof LicensesSchema>

export const LicensesByOrganizationSchema = Type.Any({ ref: 'Licenses_by_organization' })

export type LicensesByOrganization = Static<typeof LicensesByOrganizationSchema>

export const LicensesFiltersSchema = Type.Object(
  {
    filters: Type.Optional(
      Type.Object({
        dependencies: Type.Optional(
          Type.Array(Type.Any(), {
            description: 'The list of dependency IDs to filter the results by',
          }),
        ),
        languages: Type.Optional(
          Type.Array(Type.Any(), { description: 'The type of languages to filter the results by' }),
        ),
        licenses: Type.Optional(
          Type.Array(Type.Any(), {
            description: 'The list of license IDs to filter the results by',
          }),
        ),
        projects: Type.Optional(
          Type.Array(Type.Any(), {
            description: 'The list of project IDs to filter the results by',
          }),
        ),
        severity: Type.Optional(
          Type.Array(Type.Any(), { description: 'The severities to filter the results by' }),
        ),
      }),
    ),
  },
  { ref: 'Licenses_filters' },
)

export type LicensesFilters = Static<typeof LicensesFiltersSchema>

export const ListAllOrganizationsInAGroupSchema = Type.Any({
  ref: 'List_all_organizations_in_a_group',
})

export type ListAllOrganizationsInAGroup = Static<typeof ListAllOrganizationsInAGroupSchema>

export const ProjectAttributes2Schema = Type.Object(
  {
    criticality: Type.Optional(Type.Array(Type.Any())),
    environment: Type.Optional(Type.Array(Type.Any())),
    lifecycle: Type.Optional(Type.Array(Type.Any())),
  },
  { ref: 'Project_attributes' },
)

export type ProjectAttributes2 = Static<typeof ProjectAttributes2Schema>

export const ProjectWithoutRemediationSchema = Type.Object(
  {
    attributes: Type.Optional(ProjectAttributes2Schema),
    branch: Type.Optional(
      Type.Union([
        Type.String({ description: 'The monitored branch (if available)' }),
        Type.Null(),
      ]),
    ),
    browseUrl: Type.Optional(Type.String({ description: 'URL with project overview' })),
    created: Type.Optional(
      Type.String({ description: 'The date that the project was created on' }),
    ),
    id: Type.Optional(Type.String({ description: 'The project identifier' })),
    imageBaseImage: Type.Optional(
      Type.String({ description: 'For docker projects shows the base image' }),
    ),
    imageCluster: Type.Optional(
      Type.String({ description: 'For Kubernetes projects shows the origin cluster name' }),
    ),
    imageId: Type.Optional(
      Type.String({ description: 'For docker projects shows the ID of the image' }),
    ),
    imagePlatform: Type.Optional(
      Type.String({ description: 'For docker projects shows the platform of the image' }),
    ),
    imageTag: Type.Optional(
      Type.String({ description: 'For docker projects shows the tag of the image' }),
    ),
    importingUser: Type.Optional(
      Type.Object(
        {
          email: Type.Optional(Type.String({ description: 'The email of the user.' })),
          id: Type.Optional(Type.String({ description: 'The ID of the user.' })),
          name: Type.Optional(Type.String({ description: 'The name of the user.' })),
          username: Type.Optional(Type.String({ description: 'The username of the user.' })),
        },
        { description: 'The user who imported the project' },
      ),
    ),
    isMonitored: Type.Optional(
      Type.Boolean({
        description: 'Describes if a project is currently monitored or it is de-activated',
      }),
    ),
    issueCountsBySeverity: Type.Optional(
      Type.Object(
        {
          critical: Type.Optional(
            Type.Number({ description: 'Number of critical severity vulnerabilities' }),
          ),
          high: Type.Optional(
            Type.Number({ description: 'Number of high severity vulnerabilities' }),
          ),
          low: Type.Optional(
            Type.Number({ description: 'Number of low severity vulnerabilities' }),
          ),
          medium: Type.Optional(
            Type.Number({ description: 'Number of medium severity vulnerabilities' }),
          ),
        },
        {
          description:
            'Number of known vulnerabilities in the project, not including ignored issues',
        },
      ),
    ),
    lastTestedDate: Type.Optional(
      Type.String({
        description: 'The date on which the most recent test was conducted for this project',
      }),
    ),
    name: Type.Optional(Type.String()),
    origin: Type.Optional(Type.String({ description: 'The origin the project was added from' })),
    owner: Type.Optional(
      Type.Union([
        Type.Object(
          {},
          {
            description:
              'The user who owns the project, null if not set\n\n{\n    "id": "e713cf94-bb02-4ea0-89d9-613cce0caed2",\n    "name": "example-user@snyk.io",\n    "username": "exampleUser",\n    "email": "example-user@snyk.io"\n}',
          },
        ),
        Type.Null(),
      ]),
    ),
    readOnly: Type.Optional(Type.Boolean({ description: 'Whether the project is read-only' })),
    remoteRepoUrl: Type.Optional(
      Type.String({
        description:
          'The project remote repository url. Only set for projects imported via the Snyk CLI tool.',
      }),
    ),
    tags: Type.Optional(Type.Array(Type.Any(), { description: 'List of applied tags' })),
    targetReference: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The identifier for which revision of the resource is scanned by Snyk. For example this may be a branch for SCM project, or a tag for a container image',
        }),
        Type.Null(),
      ]),
    ),
    testFrequency: Type.Optional(
      Type.String({
        description: "The frequency of automated Snyk re-test. Can be 'daily', 'weekly or 'never'",
      }),
    ),
    totalDependencies: Type.Optional(
      Type.Number({ description: 'Number of dependencies of the project' }),
    ),
    type: Type.Optional(Type.String({ description: 'The package manager of the project' })),
  },
  { ref: 'Project_without_remediation' },
)

export type ProjectWithoutRemediation = Static<typeof ProjectWithoutRemediationSchema>

export const ListAllProjectsSchema = Type.Object(
  {
    org: Type.Optional(
      Type.Object({
        id: Type.Optional(Type.String({ description: 'The identifier of the org' })),
        name: Type.Optional(Type.String()),
      }),
    ),
    projects: Type.Optional(
      Type.Array(ProjectWithoutRemediationSchema, { description: "A list of org's projects" }),
    ),
  },
  { ref: 'List_all_projects' },
)

export type ListAllProjects = Static<typeof ListAllProjectsSchema>

export const ListAllRolesInAGroupSchema = Type.Any({ ref: 'List_all_roles_in_a_group' })

export type ListAllRolesInAGroup = Static<typeof ListAllRolesInAGroupSchema>

export const ListAllTagsInAGroupSchema = Type.Any({ ref: 'List_all_tags_in_a_group' })

export type ListAllTagsInAGroup = Static<typeof ListAllTagsInAGroupSchema>

export const ListMembersInAGroupSchema = Type.Any({ ref: 'List_members_in_a_group' })

export type ListMembersInAGroup = Static<typeof ListMembersInAGroupSchema>

export const ManageOrganizationSchema = Type.Any({ ref: 'Manage_organization' })

export type ManageOrganization = Static<typeof ManageOrganizationSchema>

export const ManageRolesInOrganizationSchema = Type.Any({ ref: 'Manage_roles_in_organization' })

export type ManageRolesInOrganization = Static<typeof ManageRolesInOrganizationSchema>

export const MavenSchema = Type.Any({ ref: 'Maven' })

export type Maven = Static<typeof MavenSchema>

export const MavenAdditionalFileSchema = Type.Object(
  {
    contents: Type.String({
      description: 'The contents of the file, encoded according to the `encoding` field.',
    }),
  },
  { ref: 'MavenAdditionalFile' },
)

export type MavenAdditionalFile = Static<typeof MavenAdditionalFileSchema>

export const MavenFileSchema = Type.Object(
  {
    contents: Type.String({
      description: 'The contents of the file, encoded according to the `encoding` field.',
    }),
  },
  { ref: 'MavenFile' },
)

export type MavenFile = Static<typeof MavenFileSchema>

export const MavenRequestPayloadSchema = Type.Object(
  {
    encoding: Type.Optional(
      Type.Union([Type.Literal('plain'), Type.Literal('base64')], {
        description: 'the encoding for the manifest files sent.',
      }),
    ),
    files: Type.Object(
      {
        additional: Type.Optional(
          Type.Array(Type.Any(), {
            description:
              'additional manifest files (if needed), encoded according the the "encoding" field.',
          }),
        ),
        target: MavenFileSchema,
      },
      { description: 'The manifest files:' },
    ),
  },
  { ref: 'Maven_request_payload' },
)

export type MavenRequestPayload = Static<typeof MavenRequestPayloadSchema>

export const MembersInAnOrganizationOfAGroupSchema = Type.Any({
  ref: 'Members_in_an_organization_of_a_group',
})

export type MembersInAnOrganizationOfAGroup = Static<typeof MembersInAnOrganizationOfAGroupSchema>

export const MembersInOrganizationSchema = Type.Any({ ref: 'Members_in_organization' })

export type MembersInOrganization = Static<typeof MembersInOrganizationSchema>

export const MonitorGraphSchema = Type.Object(
  {
    nodes: Type.Array(Type.Any(), { description: 'Array of node objects.' }),
    rootNodeId: Type.String({
      description: 'Root node id. Note the root node name is used as your project name.',
    }),
  },
  { ref: 'MonitorGraph' },
)

export type MonitorGraph = Static<typeof MonitorGraphSchema>

export const MonitorPkgManagerSchema = Type.Object(
  {
    name: Type.String({ description: 'Package manager name.' }),
    repositories: Type.Optional(
      Type.Array(Type.Any(), {
        description:
          'A list of package repositories (i.e. maven-central, or npm) that defaults to the canonical package registry for the given package manager.',
      }),
    ),
  },
  { ref: 'MonitorPkgManager' },
)

export type MonitorPkgManager = Static<typeof MonitorPkgManagerSchema>

export const MonitorDepGraphDataSchema = Type.Object(
  {
    graph: MonitorGraphSchema,
    pkgManager: MonitorPkgManagerSchema,
    pkgs: Type.Array(Type.Any(), { description: 'Array of package dependencies.' }),
    schemaVersion: Type.String({ description: 'Snyk DepGraph library schema version.' }),
  },
  { ref: 'MonitorDepGraphData' },
)

export type MonitorDepGraphData = Static<typeof MonitorDepGraphDataSchema>

export const MonitorGraphDependencySchema = Type.Object(
  { nodeId: Type.String({ description: 'Node id unique across the graph.' }) },
  { ref: 'MonitorGraphDependency' },
)

export type MonitorGraphDependency = Static<typeof MonitorGraphDependencySchema>

export const MonitorMetaDataSchema = Type.Object(
  {
    targetFramework: Type.Optional(
      Type.String({
        description:
          'Required for a NuGet or Paket DepGraph only. Specify the target framework in your project file using Target Framework Monikers (TFMs). For example, netstandard1.0, netcoreapp1.0 or net452. Test each framework separately if you have multiple defined.',
      }),
    ),
  },
  { ref: 'MonitorMetaData' },
)

export type MonitorMetaData = Static<typeof MonitorMetaDataSchema>

export const MonitorNodeSchema = Type.Object(
  {
    deps: Type.Optional(
      Type.Array(Type.Any(), { description: 'An array of package ids this package depends on.' }),
    ),
    nodeId: Type.String({ description: 'Node id unique across the graph.' }),
    pkgId: Type.String({
      description:
        'Package id reference should match id in pkg array and take the format name@version.',
    }),
  },
  { ref: 'MonitorNode' },
)

export type MonitorNode = Static<typeof MonitorNodeSchema>

export const MonitorPackageInfoSchema = Type.Object(
  {
    name: Type.String({ description: 'Package name.' }),
    version: Type.String({ description: 'Package version.' }),
  },
  { ref: 'MonitorPackageInfo' },
)

export type MonitorPackageInfo = Static<typeof MonitorPackageInfoSchema>

export const MonitorPackageSchema = Type.Object(
  {
    id: Type.String({
      description: 'Unique package identifier, should take the format name@version.',
    }),
    info: MonitorPackageInfoSchema,
  },
  { ref: 'MonitorPackage' },
)

export type MonitorPackage = Static<typeof MonitorPackageSchema>

export const MonitorRepositorySchema = Type.Object(
  {
    alias: Type.Optional(
      Type.String({
        description:
          "deb, apk and rpm package managers should use an alias to indicate the target Operating System, for example 'debian:10'.",
      }),
    ),
  },
  { ref: 'MonitorRepository' },
)

export type MonitorRepository = Static<typeof MonitorRepositorySchema>

export const MoveProjectSchema = Type.Any({ ref: 'Move_project' })

export type MoveProject = Static<typeof MoveProjectSchema>

export const MyUserDetailsSchema = Type.Any({ ref: 'My_User_Details' })

export type MyUserDetails = Static<typeof MyUserDetailsSchema>

export const NewIssuesNotificationSettingRequestSchema = Type.Object(
  {
    enabled: Type.Boolean({ description: 'Whether notifications should be sent' }),
    issueSeverity: Type.Union([Type.Literal('all'), Type.Literal('high')], {
      description:
        'The severity levels of issues to send notifications for (only applicable for `new-remediations-vulnerabilities` notificationType)',
    }),
    issueType: Type.Union(
      [Type.Literal('all'), Type.Literal('vuln'), Type.Literal('license'), Type.Literal('none')],
      {
        description:
          'Filter the types of issue to include in notifications (only applicable for `new-remediations-vulnerabilities` notificationType)',
      },
    ),
  },
  { ref: 'New_issues_notification_setting_request' },
)

export type NewIssuesNotificationSettingRequest = Static<
  typeof NewIssuesNotificationSettingRequestSchema
>

export const NodeSchema = Type.Object(
  {
    deps: Type.Optional(
      Type.Array(Type.Any(), { description: 'An array of package ids this package depends on.' }),
    ),
    nodeId: Type.String({ description: 'Node id unique across the graph.' }),
    pkgId: Type.String({
      description:
        'Package id reference should match id in pkg array and take the format name@version.',
    }),
  },
  { ref: 'Node' },
)

export type Node = Static<typeof NodeSchema>

export const NotificationSettingResponseSchema = Type.Intersect(
  [
    NewIssuesNotificationSettingRequestSchema,
    Type.Object({
      inherited: Type.Optional(
        Type.Boolean({
          description:
            'Whether the setting was found on the requested context directly or inherited from a parent',
        }),
      ),
    }),
  ],
  { ref: 'Notification_setting_response' },
)

export type NotificationSettingResponse = Static<typeof NotificationSettingResponseSchema>

export const NotificationSettingsSchema = Type.Any({ ref: 'Notification_settings' })

export type NotificationSettings = Static<typeof NotificationSettingsSchema>

export const SimpleNotificationSettingRequestSchema = Type.Object(
  { enabled: Type.Boolean({ description: 'Whether notifications should be sent' }) },
  { ref: 'Simple_notification_setting_request' },
)

export type SimpleNotificationSettingRequest = Static<typeof SimpleNotificationSettingRequestSchema>

export const NotificationSettingsRequestSchema = Type.Object(
  {
    'new-issues-remediations': Type.Optional(NewIssuesNotificationSettingRequestSchema),
    'project-imported': Type.Optional(SimpleNotificationSettingRequestSchema),
    'test-limit': Type.Optional(SimpleNotificationSettingRequestSchema),
    'weekly-report': Type.Optional(SimpleNotificationSettingRequestSchema),
  },
  { ref: 'Notification_settings_request' },
)

export type NotificationSettingsRequest = Static<typeof NotificationSettingsRequestSchema>

export const SimpleNotificationSettingResponseSchema = Type.Intersect(
  [
    SimpleNotificationSettingRequestSchema,
    Type.Object({
      inherited: Type.Optional(
        Type.Boolean({
          description:
            'Whether the setting was found on the requested context directly or inherited from a parent',
        }),
      ),
    }),
  ],
  { ref: 'Simple_notification_setting_response' },
)

export type SimpleNotificationSettingResponse = Static<
  typeof SimpleNotificationSettingResponseSchema
>

export const NotificationSettingsResponseSchema = Type.Object(
  {
    'new-issues-remediations': Type.Optional(NotificationSettingResponseSchema),
    'project-imported': Type.Optional(SimpleNotificationSettingResponseSchema),
    'test-limit': Type.Optional(SimpleNotificationSettingResponseSchema),
    'weekly-report': Type.Optional(SimpleNotificationSettingResponseSchema),
  },
  { ref: 'Notification_settings_response' },
)

export type NotificationSettingsResponse = Static<typeof NotificationSettingsResponseSchema>

export const OrgAuditLogsFiltersSchema = Type.Object(
  {
    filters: Type.Optional(
      Type.Object({
        email: Type.Optional(
          Type.String({
            description:
              "User email address. Will fetch only audit logs originated from this user's actions. Ignored if the userId filter is set.",
          }),
        ),
        event: Type.Optional(
          Type.Union(
            [
              Type.Literal('api.access'),
              Type.Literal('org.billing.info.edit'),
              Type.Literal('org.billing.subscription.edit'),
              Type.Literal('org.cloud_config.settings.edit'),
              Type.Literal('org.create'),
              Type.Literal('org.delete'),
              Type.Literal('org.edit'),
              Type.Literal('org.ignore_policy.edit'),
              Type.Literal('org.integration.create'),
              Type.Literal('org.integration.delete'),
              Type.Literal('org.integration.edit'),
              Type.Literal('org.integration.settings.edit'),
              Type.Literal('org.language_settings.edit'),
              Type.Literal('org.license_rule.create'),
              Type.Literal('org.license_rule.delete'),
              Type.Literal('org.license_rule.edit'),
              Type.Literal('org.notification_settings.edit'),
              Type.Literal('org.policy.edit'),
              Type.Literal('org.project.add'),
              Type.Literal('org.project.attributes.edit'),
              Type.Literal('org.project.delete'),
              Type.Literal('org.project.edit'),
              Type.Literal('org.project.fix_pr.auto_open'),
              Type.Literal('org.project.fix_pr.manual_open'),
              Type.Literal('org.project.ignore.create'),
              Type.Literal('org.project.ignore.delete'),
              Type.Literal('org.project.ignore.edit'),
              Type.Literal('org.project.monitor'),
              Type.Literal('org.project.pr_check.edit'),
              Type.Literal('org.project.remove'),
              Type.Literal('org.project.settings.delete'),
              Type.Literal('org.project.settings.edit'),
              Type.Literal('org.project.stop_monitor'),
              Type.Literal('org.project.tag.add'),
              Type.Literal('org.project.tag.remove'),
              Type.Literal('org.project.test'),
              Type.Literal('org.request_access_settings.edit'),
              Type.Literal('org.sast_settings.edit'),
              Type.Literal('org.service_account.create'),
              Type.Literal('org.service_account.delete'),
              Type.Literal('org.service_account.edit'),
              Type.Literal('org.service_account.membership.upsert'),
              Type.Literal('org.settings.feature_flag.edit'),
              Type.Literal('org.target.create'),
              Type.Literal('org.target.delete'),
              Type.Literal('org.user.add'),
              Type.Literal('org.user.invite'),
              Type.Literal('org.user.invite.accept'),
              Type.Literal('org.user.invite.revoke'),
              Type.Literal('org.user.invite_link.accept'),
              Type.Literal('org.user.invite_link.create'),
              Type.Literal('org.user.invite_link.revoke'),
              Type.Literal('org.user.leave'),
              Type.Literal('org.user.provision.accept'),
              Type.Literal('org.user.provision.create'),
              Type.Literal('org.user.provision.delete'),
              Type.Literal('org.user.remove'),
              Type.Literal('org.user.role.create'),
              Type.Literal('org.user.role.delete'),
              Type.Literal('org.user.role.details.edit'),
              Type.Literal('org.user.role.edit'),
              Type.Literal('org.user.role.permissions.edit'),
              Type.Literal('org.webhook.add'),
              Type.Literal('org.webhook.delete'),
            ],
            {
              description:
                'Will return only logs for this specific event. Only one of event and excludeEvent may be specified in a request.',
            },
          ),
        ),
        excludeEvent: Type.Optional(
          Type.Union(
            [
              Type.Literal('api.access'),
              Type.Literal('org.billing.info.edit'),
              Type.Literal('org.billing.subscription.edit'),
              Type.Literal('org.cloud_config.settings.edit'),
              Type.Literal('org.create'),
              Type.Literal('org.delete'),
              Type.Literal('org.edit'),
              Type.Literal('org.ignore_policy.edit'),
              Type.Literal('org.integration.create'),
              Type.Literal('org.integration.delete'),
              Type.Literal('org.integration.edit'),
              Type.Literal('org.integration.settings.edit'),
              Type.Literal('org.language_settings.edit'),
              Type.Literal('org.license_rule.create'),
              Type.Literal('org.license_rule.delete'),
              Type.Literal('org.license_rule.edit'),
              Type.Literal('org.notification_settings.edit'),
              Type.Literal('org.policy.edit'),
              Type.Literal('org.project.add'),
              Type.Literal('org.project.attributes.edit'),
              Type.Literal('org.project.delete'),
              Type.Literal('org.project.edit'),
              Type.Literal('org.project.fix_pr.auto_open'),
              Type.Literal('org.project.fix_pr.manual_open'),
              Type.Literal('org.project.ignore.create'),
              Type.Literal('org.project.ignore.delete'),
              Type.Literal('org.project.ignore.edit'),
              Type.Literal('org.project.monitor'),
              Type.Literal('org.project.pr_check.edit'),
              Type.Literal('org.project.remove'),
              Type.Literal('org.project.settings.delete'),
              Type.Literal('org.project.settings.edit'),
              Type.Literal('org.project.stop_monitor'),
              Type.Literal('org.project.tag.add'),
              Type.Literal('org.project.tag.remove'),
              Type.Literal('org.project.test'),
              Type.Literal('org.request_access_settings.edit'),
              Type.Literal('org.sast_settings.edit'),
              Type.Literal('org.service_account.create'),
              Type.Literal('org.service_account.delete'),
              Type.Literal('org.service_account.edit'),
              Type.Literal('org.service_account.membership.upsert'),
              Type.Literal('org.settings.feature_flag.edit'),
              Type.Literal('org.target.create'),
              Type.Literal('org.target.delete'),
              Type.Literal('org.user.add'),
              Type.Literal('org.user.invite'),
              Type.Literal('org.user.invite.accept'),
              Type.Literal('org.user.invite.revoke'),
              Type.Literal('org.user.invite_link.accept'),
              Type.Literal('org.user.invite_link.create'),
              Type.Literal('org.user.invite_link.revoke'),
              Type.Literal('org.user.leave'),
              Type.Literal('org.user.provision.accept'),
              Type.Literal('org.user.provision.create'),
              Type.Literal('org.user.provision.delete'),
              Type.Literal('org.user.remove'),
              Type.Literal('org.user.role.create'),
              Type.Literal('org.user.role.delete'),
              Type.Literal('org.user.role.details.edit'),
              Type.Literal('org.user.role.edit'),
              Type.Literal('org.user.role.permissions.edit'),
              Type.Literal('org.webhook.add'),
              Type.Literal('org.webhook.delete'),
            ],
            {
              description:
                'Will return logs except logs for this event. Only one of event and excludeEvent may be specified in a request.',
            },
          ),
        ),
        projectId: Type.Optional(
          Type.String({ description: 'Will return only logs for this specific project.' }),
        ),
        userId: Type.Optional(
          Type.String({
            description:
              "User public ID. Will fetch only audit logs originated from this user's actions.",
          }),
        ),
      }),
    ),
  },
  { ref: 'Org_Audit_logs_filters' },
)

export type OrgAuditLogsFilters = Static<typeof OrgAuditLogsFiltersSchema>

export const OrgSettingsRequestSchema = Type.Object(
  {
    requestAccess: Type.Optional(
      Type.Object(
        {
          enabled: Type.Boolean({
            description: 'Whether requesting access to the organization is enabled.',
          }),
        },
        {
          description:
            'Can only be updated if `API_KEY` has edit access to request access settings.',
        },
      ),
    ),
  },
  { ref: 'Org_settings_request' },
)

export type OrgSettingsRequest = Static<typeof OrgSettingsRequestSchema>

export const OrgSettingsResponseSchema = Type.Object(
  {
    requestAccess: Type.Optional(
      Type.Object(
        {
          enabled: Type.Boolean({
            description: 'Whether requesting access to the organization is enabled.',
          }),
        },
        {
          description:
            'Will only be returned if `API_KEY` has read access to request access settings.',
        },
      ),
    ),
  },
  { ref: 'Org_settings_response' },
)

export type OrgSettingsResponse = Static<typeof OrgSettingsResponseSchema>

export const OrganizationLevelAuditLogsSchema = Type.Any({ ref: 'Organization_level_audit_logs' })

export type OrganizationLevelAuditLogs = Static<typeof OrganizationLevelAuditLogsSchema>

export const OrganizationSettingsSchema = Type.Any({ ref: 'Organization_settings' })

export type OrganizationSettings = Static<typeof OrganizationSettingsSchema>

export const OrganizationsInAGroupSchema = Type.Any({ ref: 'Organizations_in_a_group' })

export type OrganizationsInAGroup = Static<typeof OrganizationsInAGroupSchema>

export const PackageInfoSchema = Type.Object(
  {
    name: Type.String({ description: 'Package name.' }),
    version: Type.String({ description: 'Package version.' }),
  },
  { ref: 'PackageInfo' },
)

export type PackageInfo = Static<typeof PackageInfoSchema>

export const PackageSchema = Type.Object(
  {
    id: Type.String({
      description: 'Unique package identifier, should take the format name@version.',
    }),
    info: PackageInfoSchema,
  },
  { ref: 'Package' },
)

export type Package = Static<typeof PackageSchema>

export const PackageLockJsonFileSchema = Type.Object(
  {
    contents: Type.Optional(
      Type.String({
        description: 'The contents of the file, encoded according to the `encoding` field.',
      }),
    ),
  },
  { ref: 'PackageLockJsonFile' },
)

export type PackageLockJsonFile = Static<typeof PackageLockJsonFileSchema>

export const PatchSchema = Type.Object(
  {
    comments: Type.Optional(Type.Array(Type.Any())),
    id: Type.Optional(Type.String()),
    modificationTime: Type.Optional(Type.String()),
    urls: Type.Optional(
      Type.Array(Type.Any(), { description: 'Links to patch files to fix an issue.' }),
    ),
    version: Type.Optional(
      Type.String({ description: 'Versions this patch is applicable to, in semver format.' }),
    ),
  },
  { ref: 'Patch' },
)

export type Patch = Static<typeof PatchSchema>

export const PingSchema = Type.Any({ ref: 'Ping' })

export type Ping = Static<typeof PingSchema>

export const ProjectSchema = Type.Object(
  {
    attributes: Type.Optional(ProjectAttributes2Schema),
    branch: Type.Optional(
      Type.Union([
        Type.String({ description: 'The monitored branch (if available)' }),
        Type.Null(),
      ]),
    ),
    browseUrl: Type.Optional(Type.String({ description: 'URL with project overview' })),
    created: Type.Optional(
      Type.String({ description: 'The date that the project was created on' }),
    ),
    hostname: Type.Optional(
      Type.Union([
        Type.String({ description: 'The hostname for a CLI project, null if not set' }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(Type.String({ description: 'The project identifier' })),
    imageBaseImage: Type.Optional(
      Type.String({ description: 'For docker projects shows the base image' }),
    ),
    imageCluster: Type.Optional(
      Type.String({ description: 'For Kubernetes projects shows the origin cluster name' }),
    ),
    imageId: Type.Optional(
      Type.String({ description: 'For docker projects shows the ID of the image' }),
    ),
    imagePlatform: Type.Optional(
      Type.String({ description: 'For docker projects shows the platform of the image' }),
    ),
    imageTag: Type.Optional(
      Type.String({ description: 'For docker projects shows the tag of the image' }),
    ),
    importingUser: Type.Optional(
      Type.Object(
        {
          email: Type.Optional(Type.String({ description: 'The email of the user.' })),
          id: Type.Optional(Type.String({ description: 'The ID of the user.' })),
          name: Type.Optional(Type.String({ description: 'The name of the user.' })),
          username: Type.Optional(Type.String({ description: 'The username of the user.' })),
        },
        { description: 'The user who imported the project' },
      ),
    ),
    isMonitored: Type.Optional(
      Type.Boolean({
        description: 'Describes if a project is currently monitored or it is de-activated',
      }),
    ),
    issueCountsBySeverity: Type.Optional(
      Type.Object(
        {
          critical: Type.Optional(
            Type.Number({ description: 'Number of critical severity vulnerabilities' }),
          ),
          high: Type.Optional(
            Type.Number({ description: 'Number of high severity vulnerabilities' }),
          ),
          low: Type.Optional(
            Type.Number({ description: 'Number of low severity vulnerabilities' }),
          ),
          medium: Type.Optional(
            Type.Number({ description: 'Number of medium severity vulnerabilities' }),
          ),
        },
        {
          description:
            'Number of known vulnerabilities in the project, not including ignored issues',
        },
      ),
    ),
    lastTestedDate: Type.Optional(
      Type.String({
        description: 'The date on which the most recent test was conducted for this project',
      }),
    ),
    name: Type.Optional(Type.String()),
    origin: Type.Optional(Type.String({ description: 'The origin the project was added from' })),
    owner: Type.Optional(
      Type.Union([
        Type.Object(
          {},
          {
            description:
              'The user who owns the project, null if not set\n\n{\n    "id": "e713cf94-bb02-4ea0-89d9-613cce0caed2",\n    "name": "example-user@snyk.io",\n    "username": "exampleUser",\n    "email": "example-user@snyk.io"\n}',
          },
        ),
        Type.Null(),
      ]),
    ),
    readOnly: Type.Optional(Type.Boolean({ description: 'Whether the project is read-only' })),
    remediation: Type.Optional(
      Type.Object(
        {
          patch: Type.Optional(
            Type.Object(
              {},
              {
                description:
                  'Recommended patches to apply to the project\n\n(object)\n   paths (array) - List of paths to the vulnerable dependency that can be patched',
              },
            ),
          ),
          pin: Type.Optional(
            Type.Object(
              {},
              {
                description:
                  'Recommended pins to apply to the project (Python only)\n\n(object)\n    + upgradeTo (string, required) - `package@version` to upgrade to\n    + vulns (array[string], required) - List of vulnerability ids that will be fixed as part of this upgrade\n    + isTransitive (boolean) - Describes if the dependency to be pinned is a transitive dependency',
              },
            ),
          ),
          upgrade: Type.Optional(
            Type.Object(
              {},
              {
                description:
                  'Recommended upgrades to apply to the project\n\n(object)\n    + upgradeTo (string, required) - `package@version` to upgrade to\n    + upgrades (array[string], required) -  List of `package@version` that will be upgraded as part of this upgrade\n    + vulns (array[string], required) - List of vulnerability ids that will be fixed as part of this upgrade',
              },
            ),
          ),
        },
        { description: 'Remediation data (if available)' },
      ),
    ),
    remoteRepoUrl: Type.Optional(
      Type.String({
        description:
          'The project remote repository url. Only set for projects imported via the Snyk CLI tool.',
      }),
    ),
    tags: Type.Optional(Type.Array(Type.Any(), { description: 'List of applied tags' })),
    targetReference: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The identifier for which revision of the resource is scanned by Snyk. For example this may be a branch for SCM project, or a tag for a container image',
        }),
        Type.Null(),
      ]),
    ),
    testFrequency: Type.Optional(
      Type.String({
        description: "The frequency of automated Snyk re-test. Can be 'daily', 'weekly or 'never'",
      }),
    ),
    totalDependencies: Type.Optional(
      Type.Number({ description: 'Number of dependencies of the project' }),
    ),
    type: Type.Optional(Type.String({ description: 'The package manager of the project' })),
  },
  { ref: 'Project' },
)

export type Project = Static<typeof ProjectSchema>

export const ProjectAttributesSchema = Type.Any({ ref: 'Project_Attributes' })

export type ProjectAttributes = Static<typeof ProjectAttributesSchema>

export const ProjectCountsSchema = Type.Object(
  {
    results: Type.Array(
      Type.Object({
        count: Type.Number({ description: 'The number of projects' }),
        day: Type.String({ description: 'The date in the format `YYYY-MM-DD`' }),
      }),
      { description: 'A list of project counts by day' },
    ),
  },
  { ref: 'Project_Counts' },
)

export type ProjectCounts = Static<typeof ProjectCountsSchema>

export const ProjectCountsFiltersSchema = Type.Object(
  {
    filters: Type.Optional(
      Type.Object({
        languages: Type.Optional(
          Type.Array(Type.Any(), { description: 'The type of languages to filter the results by' }),
        ),
        orgs: Type.Array(Type.Any(), {
          description: 'The list of org IDs to filter the results by',
        }),
        projects: Type.Optional(
          Type.Array(Type.Any(), {
            description:
              'The list of project IDs to filter the results by, max projects allowed is 1000',
          }),
        ),
      }),
    ),
  },
  { ref: 'Project_Counts_Filters' },
)

export type ProjectCountsFilters = Static<typeof ProjectCountsFiltersSchema>

export const ProjectHistorySchema = Type.Any({ ref: 'Project_History' })

export type ProjectHistory = Static<typeof ProjectHistorySchema>

export const ProjectIssuePathsSchema = Type.Any({ ref: 'Project_Issue_Paths' })

export type ProjectIssuePaths = Static<typeof ProjectIssuePathsSchema>

export const ProjectSnapshotIssuePathsSchema = Type.Any({ ref: 'Project_Snapshot_Issue_Paths' })

export type ProjectSnapshotIssuePaths = Static<typeof ProjectSnapshotIssuePathsSchema>

export const ProjectCountsOverTimeSchema = Type.Any({ ref: 'Project_counts_over_time' })

export type ProjectCountsOverTime = Static<typeof ProjectCountsOverTimeSchema>

export const ProjectDependencyGraphSchema = Type.Object(
  {
    depGraph: Type.Object(
      {
        graph: Type.Object(
          {
            nodes: Type.Optional(
              Type.Array(
                Type.Object({
                  deps: Type.Array(
                    Type.Object({ nodeId: Type.String({ description: 'The id of the node' }) }),
                    { description: 'A list of the direct dependencies of the package' },
                  ),
                  nodeId: Type.String({ description: 'The internal id of the node' }),
                  pkgId: Type.String({ description: 'The id of the package' }),
                }),
                { description: 'A list of the first-level packages' },
              ),
            ),
            rootNodeId: Type.String({ description: 'The internal id of the root node' }),
          },
          { description: 'A directional graph of the packages in the project' },
        ),
        pkgManager: Type.Object(
          {
            name: Type.String({ description: 'The name of the package manager' }),
            repositories: Type.Optional(Type.Array(Type.Object({ alias: Type.String() }))),
            version: Type.Optional(
              Type.String({ description: 'The version of the package manager' }),
            ),
          },
          { description: 'The package manager of the project' },
        ),
        pkgs: Type.Array(
          Type.Object({
            id: Type.String({ description: 'The internal id of the package' }),
            info: Type.Object({
              name: Type.String({ description: 'The name of the package' }),
              version: Type.Optional(Type.String({ description: 'The version of the package' })),
            }),
          }),
          { description: 'A list of dependencies in the project' },
        ),
        schemaVersion: Type.String({ description: 'The scheme version of the depGraph object' }),
      },
      { description: 'The dependency-graph object' },
    ),
  },
  { ref: 'Project_dependency_graph' },
)

export type ProjectDependencyGraph = Static<typeof ProjectDependencyGraphSchema>

export const ProjectIgnoresSchema = Type.Any({ ref: 'Project_ignores' })

export type ProjectIgnores = Static<typeof ProjectIgnoresSchema>

export const ProjectIssuesFiltersSchema = Type.Object(
  {
    filters: Type.Optional(
      Type.Object({
        exploitMaturity: Type.Optional(
          Type.Array(Type.Any(), {
            description: 'The exploit maturity levels of issues to filter the results by',
          }),
        ),
        ignored: Type.Optional(
          Type.Boolean({
            description:
              'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
          }),
        ),
        patched: Type.Optional(
          Type.Boolean({
            description:
              'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched',
          }),
        ),
        priorityScore: Type.Optional(
          Type.Object(
            { max: Type.Optional(Type.Number()), min: Type.Optional(Type.Number()) },
            { description: 'Include issues that have a priority score between `min` and `max`' },
          ),
        ),
        severities: Type.Optional(
          Type.Array(Type.Any(), {
            description: 'The severity levels of issues to filter the results by',
          }),
        ),
        types: Type.Optional(
          Type.Array(Type.Any(), { description: 'The type of issues to filter the results by' }),
        ),
      }),
    ),
  },
  { ref: 'Project_issues_filters' },
)

export type ProjectIssuesFilters = Static<typeof ProjectIssuesFiltersSchema>

export const ProjectJiraIssuesSchema = Type.Any({ ref: 'Project_jira_issues' })

export type ProjectJiraIssues = Static<typeof ProjectJiraIssuesSchema>

export const ProjectMoveSchema = Type.Object(
  {
    targetOrgId: Type.Optional(
      Type.String({
        description:
          'The ID of the organization that the project should be moved to. The API_KEY must have group admin permissions. If the project is moved to a new group, a personal level API key is needed.',
      }),
    ),
  },
  { ref: 'Project_move' },
)

export type ProjectMove = Static<typeof ProjectMoveSchema>

export const ProjectSettingsSchema = Type.Object(
  {
    autoDepUpgradeEnabled: Type.Optional(
      Type.Boolean({
        description: 'If set to `true`, Snyk will raise dependency upgrade PRs automatically.',
      }),
    ),
    autoDepUpgradeIgnoredDependencies: Type.Optional(
      Type.Array(Type.Any(), {
        description:
          'An array of comma-separated strings with names of dependencies you wish Snyk to ignore to upgrade.',
      }),
    ),
    autoDepUpgradeLimit: Type.Optional(
      Type.Number({ description: 'The limit on auto dependency upgrade PRs.' }),
    ),
    autoDepUpgradeMinAge: Type.Optional(
      Type.Number({
        description: 'The age (in days) that an automatic dependency check is valid for',
      }),
    ),
    autoRemediationPrs: Type.Optional(AutoRemediationPrsSchema),
    pullRequestAssignment: Type.Optional(PullRequestAssignmentSchema),
    pullRequestFailOnAnyVulns: Type.Optional(
      Type.Boolean({
        description:
          'If set to `true`, fail Snyk Test if the repo has any vulnerabilities. Otherwise, fail only when the PR is adding a vulnerable dependency.',
      }),
    ),
    pullRequestFailOnlyForHighSeverity: Type.Optional(
      Type.Boolean({
        description:
          'If set to `true`, fail Snyk Test only for high and critical severity vulnerabilities',
      }),
    ),
    pullRequestTestEnabled: Type.Optional(
      Type.Boolean({
        description: 'If set to `true`, Snyk Test checks PRs for vulnerabilities.:cq',
      }),
    ),
  },
  { ref: 'Project_settings' },
)

export type ProjectSettings = Static<typeof ProjectSettingsSchema>

export const ProjectSnapshotsSchema = Type.Object(
  {
    snapshots: Type.Optional(
      Type.Array(
        Type.Object({
          created: Type.String({ description: 'The date that the snapshot was taken' }),
          id: Type.String({ description: 'The snapshot identifier' }),
          imageBaseImage: Type.Optional(Type.String()),
          imageId: Type.Optional(Type.String()),
          imagePlatform: Type.Optional(Type.String()),
          imageTag: Type.Optional(Type.String()),
          issueCounts: Type.Object(
            {
              license: Type.Optional(
                Type.Object({
                  critical: Type.Number({
                    description: 'Number of critical severity vulnerabilities',
                  }),
                  high: Type.Number({ description: 'Number of high severity vulnerabilities' }),
                  low: Type.Number({ description: 'Number of low severity vulnerabilities' }),
                  medium: Type.Number({ description: 'Number of medium severity vulnerabilities' }),
                }),
              ),
              sast: Type.Optional(
                Type.Object({
                  critical: Type.Number({
                    description: 'Number of critical severity vulnerabilities',
                  }),
                  high: Type.Number({ description: 'Number of high severity vulnerabilities' }),
                  low: Type.Number({ description: 'Number of low severity vulnerabilities' }),
                  medium: Type.Number({ description: 'Number of medium severity vulnerabilities' }),
                }),
              ),
              vuln: Type.Optional(
                Type.Object({
                  critical: Type.Number({
                    description: 'Number of critical severity vulnerabilities',
                  }),
                  high: Type.Number({ description: 'Number of high severity vulnerabilities' }),
                  low: Type.Number({ description: 'Number of low severity vulnerabilities' }),
                  medium: Type.Number({ description: 'Number of medium severity vulnerabilities' }),
                }),
              ),
            },
            {
              description:
                'Number of known vulnerabilities in the project, not including ignored issues',
            },
          ),
          method: Type.Optional(
            Type.Union(
              [
                Type.Literal('api'),
                Type.Literal('cli'),
                Type.Literal('recurring'),
                Type.Literal('web'),
                Type.Literal('web-test'),
                Type.Literal('wizard'),
              ],
              { description: 'The method by which this snapshot was created.' },
            ),
          ),
          totalDependencies: Type.Number({ description: 'Number of dependencies of the project' }),
        }),
        {
          description:
            "A list of the project's snapshots, ordered according to date (latest first).",
        },
      ),
    ),
    total: Type.Optional(Type.Number({ description: 'The total number of results' })),
  },
  { ref: 'Project_snapshots' },
)

export type ProjectSnapshots = Static<typeof ProjectSnapshotsSchema>

export const ProjectSnapshotsFiltersSchema = Type.Object(
  {
    filters: Type.Optional(
      Type.Object({
        imageId: Type.Optional(
          Type.String({ description: 'For container projects, filter by the ID of the image' }),
        ),
      }),
    ),
  },
  { ref: 'Project_snapshots_filters' },
)

export type ProjectSnapshotsFilters = Static<typeof ProjectSnapshotsFiltersSchema>

export const ProjectTagsSchema = Type.Any({ ref: 'Project_tags' })

export type ProjectTags = Static<typeof ProjectTagsSchema>

export const ProjectsFiltersSchema = Type.Object(
  {
    filters: Type.Optional(
      Type.Object({
        attributes: Type.Optional(ProjectAttributes2Schema),
        isMonitored: Type.Optional(
          Type.Boolean({
            description:
              'If set to `true`, only include projects which are monitored, if set to `false`, only include projects which are not monitored',
          }),
        ),
        name: Type.Optional(
          Type.String({
            description:
              'If supplied, only projects that have a name that **starts with** this value will be returned',
          }),
        ),
        origin: Type.Optional(
          Type.String({
            description:
              'If supplied, only projects that exactly match this origin will be returned',
          }),
        ),
        tags: Type.Optional(
          Type.Object({
            includes: Type.Optional(
              Type.Array(Type.Any(), {
                description:
                  'A project must have all provided tags in order to be included in the response. A maximum of 3 tags can be supplied.',
              }),
            ),
          }),
        ),
        type: Type.Optional(
          Type.String({
            description: 'If supplied, only projects that exactly match this type will be returned',
          }),
        ),
      }),
    ),
  },
  { ref: 'Projects_filters' },
)

export type ProjectsFilters = Static<typeof ProjectsFiltersSchema>

export const ProvisionUserSchema = Type.Any({ ref: 'Provision_user' })

export type ProvisionUser = Static<typeof ProvisionUserSchema>

export const RemoveProjectTagSchema = Type.Any({ ref: 'Remove_project_tag' })

export type RemoveProjectTag = Static<typeof RemoveProjectTagSchema>

export const RepositorySchema = Type.Object(
  {
    alias: Type.Optional(
      Type.String({
        description:
          "deb, apk and rpm package managers should use an alias to indicate the target Operating System, for example 'debian:10'.",
      }),
    ),
  },
  { ref: 'Repository' },
)

export type Repository = Static<typeof RepositorySchema>

export const SBTFileSchema = Type.Object(
  {
    contents: Type.String({
      description: 'The contents of the file, encoded according to the `encoding` field.',
    }),
  },
  { ref: 'SBTFile' },
)

export type SBTFile = Static<typeof SBTFileSchema>

export const SemverObjectSchema = Type.Object(
  {
    unaffected: Type.Optional(
      Type.String({
        description:
          'The (semver) range of versions NOT vulnerable to this issue. *Deprecated* and should not be used.',
      }),
    ),
    vulnerable: Type.Optional(
      Type.String({ description: 'The (semver) range of versions vulnerable to this issue.' }),
    ),
  },
  { ref: 'SemverObject' },
)

export type SemverObject = Static<typeof SemverObjectSchema>

export const TagSchema = Type.Object(
  {
    key: Type.Optional(
      Type.String({ description: 'Alphanumeric including - and _ with a limit of 30 characters' }),
    ),
    value: Type.Optional(
      Type.String({ description: 'Alphanumeric including - and _ with a limit of 50 characters' }),
    ),
  },
  { ref: 'Tag' },
)

export type Tag = Static<typeof TagSchema>

export const TagBodySchema = Type.Object(
  {
    key: Type.Optional(Type.String({ description: 'Valid tag key.' })),
    value: Type.Optional(Type.String({ description: 'Valid tag value.' })),
  },
  { ref: 'Tag_body' },
)

export type TagBody = Static<typeof TagBodySchema>

export const TestCountsSchema = Type.Object(
  {
    results: Type.Array(
      Type.Object({
        count: Type.Number({ description: 'The number of tests conducted' }),
        isPrivate: Type.Optional(
          Type.Object({
            false: Type.Optional(
              Type.Number({ description: 'The number of tests conducted against public projects' }),
            ),
            true: Type.Optional(
              Type.Number({
                description: 'The number of tests conducted against private projects',
              }),
            ),
          }),
        ),
        issuesPrevented: Type.Optional(
          Type.Object({
            false: Type.Optional(
              Type.Number({
                description:
                  'The number of tests that did not prevent issues from being introduced',
              }),
            ),
            true: Type.Optional(
              Type.Number({
                description: 'The number of tests that prevented issues from being introduced',
              }),
            ),
          }),
        ),
      }),
      { description: 'A list of test counts' },
    ),
  },
  { ref: 'Test_Counts' },
)

export type TestCounts = Static<typeof TestCountsSchema>

export const TestCounts2Schema = Type.Any({ ref: 'Test_counts' })

export type TestCounts2 = Static<typeof TestCounts2Schema>

export const TestsFiltersSchema = Type.Object(
  {
    filters: Type.Optional(
      Type.Object({
        isPrivate: Type.Optional(
          Type.Boolean({
            description:
              'If set to `true`, only include tests which were conducted against private projects, if set to `false` only include tests which were conducted against public projects',
          }),
        ),
        issuesPrevented: Type.Optional(
          Type.Boolean({
            description:
              'If set to `true`, only include tests which prevented issues from being introduced, if set to `false` only include tests which did not prevent issues from being introduced',
          }),
        ),
        orgs: Type.Array(Type.Any(), {
          description: 'The list of org IDs to filter the results by',
        }),
        projects: Type.Optional(
          Type.Array(Type.Any(), {
            description:
              'The list of project IDs to filter issues by, max projects allowed is 1000',
          }),
        ),
      }),
    ),
  },
  { ref: 'Tests_Filters' },
)

export type TestsFilters = Static<typeof TestsFiltersSchema>

export const TheSnykOrganizationForARequestSchema = Type.Any({
  ref: 'The_Snyk_organization_for_a_request',
})

export type TheSnykOrganizationForARequest = Static<typeof TheSnykOrganizationForARequestSchema>

export const UpdateMemberRolesInYourOrganizationSchema = Type.Any({
  ref: 'Update_member_roles_in_your_organization',
})

export type UpdateMemberRolesInYourOrganization = Static<
  typeof UpdateMemberRolesInYourOrganizationSchema
>

export const UserDetailsSchema = Type.Any({ ref: 'User_Details' })

export type UserDetails = Static<typeof UserDetailsSchema>

export const UserInvitationToOrganizationSchema = Type.Any({
  ref: 'User_invitation_to_organization',
})

export type UserInvitationToOrganization = Static<typeof UserInvitationToOrganizationSchema>

export const UserOrganizationNotificationSettingsSchema = Type.Any({
  ref: 'User_organization_notification_settings',
})

export type UserOrganizationNotificationSettings = Static<
  typeof UserOrganizationNotificationSettingsSchema
>

export const UserProjectNotificationSettingsSchema = Type.Any({
  ref: 'User_project_notification_settings',
})

export type UserProjectNotificationSettings = Static<typeof UserProjectNotificationSettingsSchema>

export const VulnerabilitySchema = Type.Object(
  {
    CVSSv3: Type.Optional(
      Type.String({
        description:
          'Common Vulnerability Scoring System (CVSS) provides a way to capture the principal characteristics of a vulnerability, and produce a numerical score reflecting its severity, as well as a textual representation of that score.',
      }),
    ),
    alternativeIds: Type.Optional(Type.Object({})),
    creationTime: Type.Optional(Type.String()),
    credit: Type.Optional(Type.Object({}, { description: 'The reporter of the vulnerability' })),
    cvssScore: Type.Optional(Type.Number({ description: 'CVSS Score.' })),
    description: Type.Optional(
      Type.String({ description: 'The description of the vulnerability' }),
    ),
    disclosureTime: Type.Optional(Type.String()),
    exploitMaturity: Type.Optional(
      Type.String({
        description:
          'Snyk exploit maturity for this issue. One of: `mature`, `proof-of-concept`, `no-known-exploit` or `no-data`.',
      }),
    ),
    from: Type.Optional(
      Type.Object(
        {},
        { description: 'Paths from which the vulnerable package is required in the code base.' },
      ),
    ),
    functions: Type.Optional(
      Type.Array(Type.Any(), {
        description: 'List of vulnerable functions inside the vulnerable packages.',
      }),
    ),
    identifiers: Type.Optional(
      Type.Object({}, { description: 'Additional identifiers for this issue (CVE, CWE, etc).' }),
    ),
    isPatchable: Type.Optional(
      Type.Boolean({ description: 'Is a patch by Snyk available to fix this vulnerability?' }),
    ),
    isPinnable: Type.Optional(
      Type.Boolean({
        description: 'Will pinning this package to a newer version fix the vulnerability?',
      }),
    ),
    isUpgradable: Type.Optional(
      Type.Boolean({ description: 'Will upgrading a top-level dependency fix the vulnerability?' }),
    ),
    language: Type.Optional(
      Type.String({ description: 'The programming language for this package.' }),
    ),
    modificationTime: Type.Optional(Type.String()),
    'packageManager `npm`': Type.Optional(Type.String()),
    packageName: Type.Optional(Type.String({ description: 'The name of the vulnerable package.' })),
    patches: Type.Optional(
      Type.Array(Type.Any(), { description: 'Patches to fix this issue, by Snyk.' }),
    ),
    publicationTime: Type.Optional(Type.String()),
    semver: Type.Optional(SemverObjectSchema),
    severity: Type.Optional(
      Type.String({
        description:
          'Snyk severity for this issue. One of: `critical`, `medium`, `high`, `medium` or `low`.',
      }),
    ),
    title: Type.Optional(Type.String({ description: 'The title of the vulnerability' })),
    upgradePath: Type.Optional(Type.Object({})),
  },
  { ref: 'Vulnerability' },
)

export type Vulnerability = Static<typeof VulnerabilitySchema>

export const WebhookSchema = Type.Any({ ref: 'Webhook' })

export type Webhook = Static<typeof WebhookSchema>

export const WebhookCollectionSchema = Type.Any({ ref: 'Webhook_Collection' })

export type WebhookCollection = Static<typeof WebhookCollectionSchema>

export const YarnLockFileSchema = Type.Object(
  { contents: Type.Optional(Type.String()) },
  { ref: 'YarnLockFile' },
)

export type YarnLockFile = Static<typeof YarnLockFileSchema>

export const ComposerSchema = Type.Any({ ref: 'composer' })

export type Composer = Static<typeof ComposerSchema>

export const ComposerRequestPayloadSchema = Type.Object(
  {
    encoding: Type.Optional(
      Type.Union([Type.Literal('plain'), Type.Literal('base64')], {
        description: 'the encoding for the manifest files sent.',
      }),
    ),
    files: Type.Object(
      {
        additional: Type.Array(Type.Any(), {
          description: 'a lockfile encoded according the the "encoding" field.',
        }),
        target: Type.Object(
          { contents: Type.Optional(Type.String()) },
          { description: 'the `composer.json` file, encoded according the the "encoding" field.' },
        ),
      },
      { description: 'The manifest files:' },
    ),
  },
  { ref: 'composer_request_payload' },
)

export type ComposerRequestPayload = Static<typeof ComposerRequestPayloadSchema>

export const DepSchema = Type.Any({ ref: 'dep' })

export type Dep = Static<typeof DepSchema>

export const GolangdepRequestPayloadSchema = Type.Object(
  {
    encoding: Type.Optional(
      Type.Union([Type.Literal('plain'), Type.Literal('base64')], {
        description: 'the encoding for the manifest files sent.',
      }),
    ),
    files: Type.Object(
      {
        additional: Type.Array(Type.Any(), {
          description: 'a lockfile encoded according the the "encoding" field.',
        }),
        target: Type.Object(
          { contents: Type.Optional(Type.String()) },
          { description: 'the `Gopkg.toml` file, encoded according the the "encoding" field.' },
        ),
      },
      { description: 'The manifest files:' },
    ),
  },
  { ref: 'golangdep_request_payload' },
)

export type GolangdepRequestPayload = Static<typeof GolangdepRequestPayloadSchema>

export const GovendorRequestPayloadSchema = Type.Object(
  {
    encoding: Type.Optional(
      Type.Union([Type.Literal('plain'), Type.Literal('base64')], {
        description: 'the encoding for the manifest files sent.',
      }),
    ),
    files: Type.Object(
      {
        target: Type.Object(
          { contents: Type.Optional(Type.String()) },
          { description: 'the `vendor.json` file, encoded according the the "encoding" field.' },
        ),
      },
      { description: 'The manifest files:' },
    ),
  },
  { ref: 'govendor_request_payload' },
)

export type GovendorRequestPayload = Static<typeof GovendorRequestPayloadSchema>

export const GraphRequestPayloadSchema = Type.Object(
  { depGraph: DepGraphDataSchema },
  { ref: 'graph_request_payload' },
)

export type GraphRequestPayload = Static<typeof GraphRequestPayloadSchema>

export const IgnorePathSchema = Type.Any({ ref: 'ignorePath' })

export type IgnorePath = Static<typeof IgnorePathSchema>

export const IssueIdSchema = Type.Any({ ref: 'issueId' })

export type IssueId = Static<typeof IssueIdSchema>

export const MonitorGraphPayloadSchema = Type.Object(
  { depGraph: MonitorDepGraphDataSchema, meta: Type.Optional(MonitorMetaDataSchema) },
  { ref: 'monitor_graph_payload' },
)

export type MonitorGraphPayload = Static<typeof MonitorGraphPayloadSchema>

export const NpmSchema = Type.Any({ ref: 'npm' })

export type Npm = Static<typeof NpmSchema>

export const NpmRequestPayloadSchema = Type.Object(
  {
    encoding: Type.Optional(
      Type.Union([Type.Literal('plain'), Type.Literal('base64')], {
        description: 'the encoding for the manifest files sent.',
      }),
    ),
    files: Type.Object(
      {
        additional: Type.Optional(
          Type.Array(Type.Any(), {
            description:
              'a lockfile can be sent (if needed), encoded according the the "encoding" field.',
          }),
        ),
        target: Type.Object(
          { contents: Type.String({ description: 'the contents of `package.json` as a string.' }) },
          { description: 'the `package.json` file, encoded according the the "encoding" field.' },
        ),
      },
      { description: 'The manifest files:' },
    ),
  },
  { ref: 'npm_request_payload' },
)

export type NpmRequestPayload = Static<typeof NpmRequestPayloadSchema>

export const PipSchema = Type.Any({ ref: 'pip' })

export type Pip = Static<typeof PipSchema>

export const PipRequestPayloadSchema = Type.Object(
  {
    encoding: Type.Optional(
      Type.Union([Type.Literal('plain'), Type.Literal('base64')], {
        description: 'the encoding for the manifest files sent.',
      }),
    ),
    files: Type.Object(
      {
        target: Type.Object(
          {
            contents: Type.String({
              description:
                'the contents of `requirements.txt` as a string, encoded according to `encoding` above.',
            }),
          },
          {
            description: 'the `requirements.txt` file, encoded according the the "encoding" field.',
          },
        ),
      },
      { description: 'The manifest files:' },
    ),
  },
  { ref: 'pip_request_payload' },
)

export type PipRequestPayload = Static<typeof PipRequestPayloadSchema>

export const RubygemsSchema = Type.Any({ ref: 'rubygems' })

export type Rubygems = Static<typeof RubygemsSchema>

export const RubygemsRequestPayloadSchema = Type.Object(
  {
    encoding: Type.Optional(
      Type.Union([Type.Literal('plain'), Type.Literal('base64')], {
        description: 'the encoding for the manifest files sent.',
      }),
    ),
    files: Type.Object(
      {
        target: Type.Object(
          { contents: Type.String({ description: 'the contents of `Gemfile.lock` as a string.' }) },
          { description: 'the `Gemfile.lock` file, encoded according the the "encoding" field.' },
        ),
      },
      { description: 'The manifest files:' },
    ),
  },
  { ref: 'rubygems_request_payload' },
)

export type RubygemsRequestPayload = Static<typeof RubygemsRequestPayloadSchema>

export const SbtSchema = Type.Any({ ref: 'sbt' })

export type Sbt = Static<typeof SbtSchema>

export const SbtRequestPayloadSchema = Type.Object(
  {
    encoding: Type.Optional(
      Type.Union([Type.Literal('plain'), Type.Literal('base64')], {
        description: 'the encoding for the manifest files sent.',
      }),
    ),
    files: Type.Object({ target: SBTFileSchema }, { description: 'The manifest files:' }),
  },
  { ref: 'sbt_request_payload' },
)

export type SbtRequestPayload = Static<typeof SbtRequestPayloadSchema>

export const VendorSchema = Type.Any({ ref: 'vendor' })

export type Vendor = Static<typeof VendorSchema>

export const YarnSchema = Type.Any({ ref: 'yarn' })

export type Yarn = Static<typeof YarnSchema>

export const YarnRequestPayloadSchema = Type.Object(
  {
    encoding: Type.Optional(
      Type.Union([Type.Literal('plain'), Type.Literal('base64')], {
        description: 'the encoding for the manifest files sent.',
      }),
    ),
    files: Type.Object(
      {
        additional: Type.Optional(
          Type.Array(Type.Any(), {
            description:
              'a lockfile can be sent (if needed), encoded according the the "encoding" field.',
          }),
        ),
        target: Type.Object(
          { contents: Type.String({ description: 'the contents of `package.json` as a string.' }) },
          { description: 'the `package.json` file, encoded according the the "encoding" field.' },
        ),
      },
      { description: 'The manifest files:' },
    ),
  },
  { ref: 'yarn_request_payload' },
)

export type YarnRequestPayload = Static<typeof YarnRequestPayloadSchema>

export const AddATagToAProjectBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object(
            {
              key: Type.Optional(
                Type.String({
                  description: 'Alphanumeric including - and _ with a limit of 30 characters',
                }),
              ),
              value: Type.Optional(
                Type.String({
                  description: 'Alphanumeric including - and _ with a limit of 50 characters',
                }),
              ),
            },
            { examples: [{ key: 'example-tag-key', value: 'example-tag-value' }] },
          ),
        ),
      ),
    },
  },
}
export const GetLatestIssueCountsBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object(
            {
              filters: Type.Optional(
                Type.Object({
                  fixable: Type.Optional(
                    Type.Boolean({
                      description:
                        'If set to `true`, only include issues which are fixable, if set to `false`, only include issues which are not fixable. An issue is fixable if it is either upgradable, patchable or pinnable. Also see isUpgradable, isPatchable and isPinnable filters.',
                    }),
                  ),
                  ignored: Type.Optional(
                    Type.Boolean({
                      description:
                        'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
                    }),
                  ),
                  isPatchable: Type.Optional(
                    Type.Boolean({
                      description:
                        'If set to `true`, only include issues which are patchable, if set to `false`, only include issues which are not patchable',
                    }),
                  ),
                  isPinnable: Type.Optional(
                    Type.Boolean({
                      description:
                        'If set to `true`, only include issues which are pinnable, if set to `false`, only include issues which are not pinnable',
                    }),
                  ),
                  isUpgradable: Type.Optional(
                    Type.Boolean({
                      description:
                        'If set to `true`, only include issues which are upgradable, if set to `false`, only include issues which are not upgradable',
                    }),
                  ),
                  languages: Type.Optional(
                    Type.Array(Type.Any(), {
                      description: 'The type of languages to filter the results by',
                    }),
                  ),
                  orgs: Type.Any({ description: 'The list of org IDs to filter the results by' }),
                  patched: Type.Optional(
                    Type.Boolean({
                      description:
                        'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched',
                    }),
                  ),
                  priorityScore: Type.Optional(
                    Type.Object(
                      { max: Type.Optional(Type.Number()), min: Type.Optional(Type.Number()) },
                      { description: 'The priority score ranging between 0-1000' },
                    ),
                  ),
                  projects: Type.Optional(
                    Type.Any({
                      description:
                        'The list of project IDs to filter issues by, max projects allowed is 1000',
                    }),
                  ),
                  severity: Type.Optional(
                    Type.Array(Type.Any(), {
                      description: 'The severity levels of issues to filter the results by',
                    }),
                  ),
                  types: Type.Optional(
                    Type.Array(Type.Any(), {
                      description: 'The type of issues to filter the results by',
                    }),
                  ),
                }),
              ),
            },
            {
              examples: [
                {
                  filters: {
                    fixable: false,
                    ignored: false,
                    isPatchable: false,
                    isPinnable: false,
                    isUpgradable: false,
                    languages: [
                      'node',
                      'javascript',
                      'ruby',
                      'java',
                      'scala',
                      'python',
                      'golang',
                      'php',
                      'dotnet',
                      'swift-objective-c',
                      'elixir',
                      'docker',
                      'linux',
                      'dockerfile',
                      'terraform',
                      'kubernetes',
                      'helm',
                      'cloudformation',
                    ],
                    orgs: [],
                    patched: false,
                    priorityScore: { max: 1000, min: 0 },
                    projects: [],
                    severity: ['critical', 'high', 'medium', 'low'],
                    types: ['vuln', 'license', 'configuration'],
                  },
                },
              ],
            },
          ),
        ),
      ),
    },
  },
}
export const GetLatestProjectCountsBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object(
            {
              filters: Type.Optional(
                Type.Object({
                  languages: Type.Optional(
                    Type.Array(Type.Any(), {
                      description: 'The type of languages to filter the results by',
                    }),
                  ),
                  orgs: Type.Any({ description: 'The list of org IDs to filter the results by' }),
                  projects: Type.Optional(
                    Type.Any({
                      description:
                        'The list of project IDs to filter the results by, max projects allowed is 1000',
                    }),
                  ),
                }),
              ),
            },
            {
              examples: [
                {
                  filters: {
                    languages: [
                      'node',
                      'javascript',
                      'ruby',
                      'java',
                      'scala',
                      'python',
                      'golang',
                      'php',
                      'dotnet',
                      'swift-objective-c',
                      'elixir',
                      'docker',
                      'linux',
                      'dockerfile',
                      'terraform',
                      'kubernetes',
                      'helm',
                      'cloudformation',
                    ],
                    orgs: [],
                    projects: [],
                  },
                },
              ],
            },
          ),
        ),
      ),
    },
  },
}
export const GetListOfLatestIssuesBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object(
            {
              filters: Type.Optional(
                Type.Object({
                  exploitMaturity: Type.Optional(
                    Type.Array(Type.Any(), {
                      description: 'The exploit maturity levels of issues to filter the results by',
                    }),
                  ),
                  fixable: Type.Optional(
                    Type.Boolean({
                      description:
                        'If set to `true`, only include issues which are fixable, if set to `false`, only include issues which are not fixable. An issue is fixable if it is either upgradable, patchable or pinnable. Also see isUpgradable, isPatchable and isPinnable filters.',
                    }),
                  ),
                  identifier: Type.Optional(
                    Type.String({
                      description: 'Search term to filter issue name by, or an exact CVE or CWE',
                    }),
                  ),
                  ignored: Type.Optional(
                    Type.Boolean({
                      description:
                        'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
                    }),
                  ),
                  isFixed: Type.Optional(
                    Type.Boolean({
                      description:
                        'If set to `true`, only include issues which are fixed, if set to `false`, only include issues which are not fixed',
                    }),
                  ),
                  isPatchable: Type.Optional(
                    Type.Boolean({
                      description:
                        'If set to `true`, only include issues which are patchable, if set to `false`, only include issues which are not patchable',
                    }),
                  ),
                  isPinnable: Type.Optional(
                    Type.Boolean({
                      description:
                        'If set to `true`, only include issues which are pinnable, if set to `false`, only include issues which are not pinnable',
                    }),
                  ),
                  isUpgradable: Type.Optional(
                    Type.Boolean({
                      description:
                        'If set to `true`, only include issues which are upgradable, if set to `false`, only include issues which are not upgradable',
                    }),
                  ),
                  issues: Type.Optional(
                    Type.Any({ description: 'The list of issue IDs to filter issues by' }),
                  ),
                  languages: Type.Optional(
                    Type.Array(Type.Any(), {
                      description: 'The type of languages to filter the results by',
                    }),
                  ),
                  orgs: Type.Any({ description: 'The list of org IDs to filter the results by' }),
                  patched: Type.Optional(
                    Type.Boolean({
                      description:
                        'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched',
                    }),
                  ),
                  priorityScore: Type.Optional(
                    Type.Object(
                      { max: Type.Optional(Type.Number()), min: Type.Optional(Type.Number()) },
                      { description: 'The priority score ranging between 0-1000' },
                    ),
                  ),
                  projects: Type.Optional(
                    Type.Any({
                      description:
                        'The list of project IDs to filter issues by, max projects allowed is 1000',
                    }),
                  ),
                  severity: Type.Optional(
                    Type.Array(Type.Any(), {
                      description: 'The severity levels of issues to filter the results by',
                    }),
                  ),
                  types: Type.Optional(
                    Type.Array(Type.Any(), {
                      description: 'The type of issues to filter the results by',
                    }),
                  ),
                }),
              ),
            },
            {
              examples: [
                {
                  filters: {
                    exploitMaturity: ['mature', 'proof-of-concept', 'no-known-exploit', 'no-data'],
                    fixable: false,
                    identifier: '',
                    ignored: false,
                    isFixed: false,
                    isPatchable: false,
                    isPinnable: false,
                    isUpgradable: false,
                    issues: [],
                    languages: [
                      'node',
                      'javascript',
                      'ruby',
                      'java',
                      'scala',
                      'python',
                      'golang',
                      'php',
                      'dotnet',
                      'swift-objective-c',
                      'elixir',
                      'docker',
                      'linux',
                      'dockerfile',
                      'terraform',
                      'kubernetes',
                      'helm',
                      'cloudformation',
                      'arm',
                    ],
                    orgs: [],
                    patched: false,
                    priorityScore: { max: 1000, min: 0 },
                    projects: [],
                    severity: ['critical', 'high', 'medium', 'low'],
                    types: ['vuln', 'license', 'configuration'],
                  },
                },
              ],
            },
          ),
        ),
      ),
    },
  },
}
export const ListAllAggregatedIssuesBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object(
            {
              filters: Type.Optional(
                Type.Object({
                  exploitMaturity: Type.Optional(
                    Type.Array(Type.Any(), {
                      description:
                        'The exploit maturity levels of issues to filter the results by (Non-IaC projects only)',
                    }),
                  ),
                  ignored: Type.Optional(
                    Type.Boolean({
                      description:
                        'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
                    }),
                  ),
                  patched: Type.Optional(
                    Type.Boolean({
                      description:
                        'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched (Non-IaC projects only)',
                    }),
                  ),
                  priority: Type.Optional(
                    Type.Object(
                      {
                        score: Type.Optional(
                          Type.Object(
                            {
                              max: Type.Optional(Type.Number()),
                              min: Type.Optional(Type.Number()),
                            },
                            {
                              description:
                                'Include issues where the priority score is between min and max',
                            },
                          ),
                        ),
                      },
                      {
                        description: 'The priority to filter the issues by (Non-IaC projects only)',
                      },
                    ),
                  ),
                  severities: Type.Optional(
                    Type.Array(Type.Any(), {
                      description: 'The severity levels of issues to filter the results by',
                    }),
                  ),
                  types: Type.Optional(
                    Type.Array(Type.Any(), {
                      description:
                        'The type of issues to filter the results by (Non-IaC projects only)',
                    }),
                  ),
                }),
              ),
              includeDescription: Type.Optional(
                Type.Boolean({
                  description:
                    "If set to `true`, Include issue's description, if set to `false` (by default), it won't (Non-IaC projects only)",
                }),
              ),
              includeIntroducedThrough: Type.Optional(
                Type.Boolean({
                  description:
                    "If set to `true`, Include issue's introducedThrough, if set to `false` (by default), it won't. It's for container only projects (Non-IaC projects only)",
                }),
              ),
            },
            { examples: [{ includeDescription: false, includeIntroducedThrough: false }] },
          ),
        ),
      ),
    },
  },
}
export const ModifyOrganizationNotificationSettingsBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object(
            {
              'new-issues-remediations': Type.Optional(
                Type.Object({
                  enabled: Type.Boolean({ description: 'Whether notifications should be sent' }),
                  issueSeverity: Type.Union([Type.Literal('all'), Type.Literal('high')], {
                    description:
                      'The severity levels of issues to send notifications for (only applicable for `new-remediations-vulnerabilities` notificationType)',
                  }),
                  issueType: Type.Union(
                    [
                      Type.Literal('all'),
                      Type.Literal('vuln'),
                      Type.Literal('license'),
                      Type.Literal('none'),
                    ],
                    {
                      description:
                        'Filter the types of issue to include in notifications (only applicable for `new-remediations-vulnerabilities` notificationType)',
                    },
                  ),
                }),
              ),
              'project-imported': Type.Optional(
                Type.Object({
                  enabled: Type.Boolean({ description: 'Whether notifications should be sent' }),
                }),
              ),
              'test-limit': Type.Optional(
                Type.Object({
                  enabled: Type.Boolean({ description: 'Whether notifications should be sent' }),
                }),
              ),
              'weekly-report': Type.Optional(
                Type.Object({
                  enabled: Type.Boolean({ description: 'Whether notifications should be sent' }),
                }),
              ),
            },
            {
              examples: [
                {
                  'new-issues-remediations': {
                    enabled: true,
                    issueSeverity: 'high',
                    issueType: 'vuln',
                  },
                  'project-imported': { enabled: true },
                  'test-limit': { enabled: true },
                  'weekly-report': { enabled: true },
                },
              ],
            },
          ),
        ),
      ),
    },
  },
}

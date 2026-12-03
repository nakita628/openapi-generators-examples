import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const ASpecificEntitlementByOrganizationSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'A_specific_entitlement_by_organization' }),
)

export type ASpecificEntitlementByOrganization = v.InferOutput<
  typeof ASpecificEntitlementByOrganizationSchema
>

export const ActivateAnIndividualProjectSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'Activate_an_individual_project' }),
)

export type ActivateAnIndividualProject = v.InferOutput<typeof ActivateAnIndividualProjectSchema>

export const AddMemberBodySchema = v.pipe(
  v.partial(
    v.object({
      role: v.pipe(v.string(), v.description('The role of the user, "admin" or "collaborator".')),
      userId: v.pipe(v.string(), v.description('The id of the user.')),
    }),
  ),
  v.metadata({ ref: 'Add_member_body' }),
)

export type AddMemberBody = v.InferOutput<typeof AddMemberBodySchema>

export const AggregatedProjectSnapshotIssuesSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'Aggregated_Project_Snapshot_Issues' }),
)

export type AggregatedProjectSnapshotIssues = v.InferOutput<
  typeof AggregatedProjectSnapshotIssuesSchema
>

export const AggregatedProjectIssuesSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'Aggregated_Project_issues' }),
)

export type AggregatedProjectIssues = v.InferOutput<typeof AggregatedProjectIssuesSchema>

export const AggregatedProjectIssues2Schema = v.pipe(
  v.partial(
    v.object({
      issues: v.pipe(
        v.array(
          v.object({
            fixInfo: v.optional(
              v.pipe(
                v.partial(
                  v.object({
                    fixedIn: v.pipe(
                      v.array(v.any()),
                      v.description(
                        'The set of versions in which this issue has been fixed. If the issue spanned multiple versions (i.e. `1.x` and `2.x`) then there will be multiple `fixedIn` entries',
                      ),
                    ),
                    isFixable: v.pipe(
                      v.boolean(),
                      v.description(
                        "Whether all of the issue's paths are fixable. Paths that are already patched are not considered fixable unless they have an alternative remediation (e.g. pinning or upgrading). An upgrade path where the only changes are in transitive dependencies is only considered fixable if the package manager supports it.",
                      ),
                    ),
                    isPartiallyFixable: v.pipe(
                      v.boolean(),
                      v.description(
                        "Whether any of the issue's paths can be fixed. Paths that are already patched are not considered fixable unless they have an alternative remediation (e.g. pinning or upgrading).  An upgrade path where the only changes are in transitive dependencies is only considered fixable if the package manager supports it.",
                      ),
                    ),
                    isPatchable: v.pipe(
                      v.boolean(),
                      v.description("Whether all the of issue's paths are patchable"),
                    ),
                    isPinnable: v.pipe(
                      v.boolean(),
                      v.description('Whether the issue can be fixed by pinning a transitive'),
                    ),
                    isUpgradable: v.pipe(
                      v.boolean(),
                      v.description("Whether all of the issue's paths are upgradable"),
                    ),
                    nearestFixedInVersion: v.pipe(
                      v.string(),
                      v.description(
                        'Nearest version which includes a fix for the issue. This is populated for container projects only.',
                      ),
                    ),
                  }),
                ),
                v.description(
                  'Information about fix/upgrade/pinnable options for the issue (Non-IaC projects only)',
                ),
              ),
            ),
            id: v.pipe(v.string(), v.description('The identifier of the issue')),
            ignoreReasons: v.optional(
              v.pipe(
                v.array(v.any()),
                v.description('The list of reasons why the issue was ignored'),
              ),
            ),
            introducedThrough: v.optional(
              v.pipe(
                v.array(v.any()),
                v.description(
                  'The list of what introduced the issue (it is available only for container project with Dockerfile)',
                ),
              ),
            ),
            isIgnored: v.pipe(v.boolean(), v.description('Whether the issue has been ignored')),
            isPatched: v.pipe(
              v.boolean(),
              v.description('Whether the issue has been patched (Non-IaC projects only)'),
            ),
            issueData: v.pipe(
              v.object({
                CVSSv3: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'The CVSS v3 string that signifies how the CVSS score was calculated (Non-IaC projects only)',
                    ),
                  ),
                ),
                credit: v.optional(
                  v.pipe(
                    v.array(v.any()),
                    v.description(
                      'The list of people responsible for first uncovering or reporting the issue (Non-IaC projects only)',
                    ),
                  ),
                ),
                cvssScore: v.optional(
                  v.pipe(
                    v.number(),
                    v.description(
                      'The CVSS score that results from running the CVSSv3 string (Non-IaC projects only)',
                    ),
                  ),
                ),
                description: v.optional(v.string()),
                disclosureTime: v.optional(
                  v.pipe(
                    v.string(),
                    v.description('The date that the vulnerability was first disclosed'),
                  ),
                ),
                exploitMaturity: v.pipe(
                  v.string(),
                  v.description('The exploit maturity of the issue'),
                ),
                id: v.pipe(v.string(), v.description('The identifier of the issue')),
                identifiers: v.optional(
                  v.pipe(
                    v.partial(
                      v.object({
                        CVE: v.pipe(
                          v.array(v.any()),
                          v.description('Common Vulnerability Enumeration identifiers'),
                        ),
                        CWE: v.pipe(
                          v.array(v.any()),
                          v.description('Common Weakness Enumeration identifiers'),
                        ),
                        OSVDB: v.pipe(
                          v.array(v.any()),
                          v.description(
                            'Identifiers assigned by the Open Source Vulnerability Database (OSVDB)',
                          ),
                        ),
                      }),
                    ),
                    v.description(
                      'External identifiers assigned to the issue (Non-IaC projects only)',
                    ),
                  ),
                ),
                isMaliciousPackage: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Whether the issue is intentional, indicating a malicious package',
                    ),
                  ),
                ),
                language: v.optional(
                  v.pipe(
                    v.string(),
                    v.description('The language of the issue (Non-IaC projects only)'),
                  ),
                ),
                nearestFixedInVersion: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'Nearest version which includes a fix for the issue. This is populated for container projects only. (Non-IaC projects only)',
                    ),
                  ),
                ),
                originalSeverity: v.pipe(
                  v.string(),
                  v.description(
                    'The original severity status of the issue, as retrieved from Snyk Vulnerability database, before policies are applied',
                  ),
                ),
                patches: v.optional(
                  v.pipe(
                    v.array(v.any()),
                    v.description(
                      'A list of patches available for the given issue (Non-IaC projects only)',
                    ),
                  ),
                ),
                path: v.pipe(
                  v.string(),
                  v.description(
                    'Path to the resource property violating the policy within the scanned project. (IaC projects only)',
                  ),
                ),
                publicationTime: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'The date that the vulnerability was first published by Snyk (Non-IaC projects only)',
                    ),
                  ),
                ),
                semver: v.optional(
                  v.pipe(
                    v.partial(
                      v.object({
                        unaffected: v.pipe(
                          v.string(),
                          v.description('The ranges that are unaffected by the issue'),
                        ),
                        vulnerable: v.pipe(
                          v.array(v.any()),
                          v.description(
                            'The ranges that are vulnerable to the issue. May be an array or a string.',
                          ),
                        ),
                      }),
                    ),
                    v.description(
                      'The ranges that are vulnerable and unaffected by the issue (Non-IaC projects only)',
                    ),
                  ),
                ),
                severity: v.pipe(
                  v.string(),
                  v.description('The severity status of the issue, after policies are applied'),
                ),
                title: v.pipe(v.string(), v.description('The issue title')),
                url: v.pipe(
                  v.string(),
                  v.description('URL to a page containing information about the issue'),
                ),
                violatedPolicyPublicId: v.pipe(
                  v.string(),
                  v.description('The ID of the violated policy in the issue (IaC projects only)'),
                ),
              }),
              v.description('The details of the issue'),
            ),
            issueType: v.pipe(
              v.string(),
              v.description("type of the issue ('vuln', 'license' or 'configuration')"),
            ),
            links: v.optional(
              v.pipe(
                v.partial(
                  v.object({
                    paths: v.pipe(
                      v.string(),
                      v.description('The URL for the dependency paths that introduce this issue'),
                    ),
                  }),
                ),
                v.description('Onward links from this record (Non-IaC projects only)'),
              ),
            ),
            pkgName: v.pipe(v.string(), v.description('The package name (Non-IaC projects only)')),
            pkgVersions: v.pipe(
              v.array(v.string()),
              v.description('List of affected package versions (Non-IaC projects only)'),
            ),
            priority: v.optional(
              v.pipe(
                v.partial(
                  v.object({
                    factors: v.pipe(
                      v.array(v.any()),
                      v.description(
                        'The list of factors that contributed to the priority of the issue',
                      ),
                    ),
                    score: v.pipe(v.number(), v.description('The priority score of the issue')),
                  }),
                ),
                v.description(
                  'Information about the priority of the issue (Non-IaC projects only)',
                ),
              ),
            ),
          }),
        ),
        v.description('An array of identified issues'),
      ),
    }),
  ),
  v.metadata({ ref: 'Aggregated_project_issues' }),
)

export type AggregatedProjectIssues2 = v.InferOutput<typeof AggregatedProjectIssues2Schema>

export const AggregatedProjectIssuesFiltersSchema = v.pipe(
  v.partial(
    v.object({
      filters: v.partial(
        v.object({
          exploitMaturity: v.pipe(
            v.array(v.any()),
            v.description(
              'The exploit maturity levels of issues to filter the results by (Non-IaC projects only)',
            ),
          ),
          ignored: v.pipe(
            v.boolean(),
            v.description(
              'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
            ),
          ),
          patched: v.pipe(
            v.boolean(),
            v.description(
              'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched (Non-IaC projects only)',
            ),
          ),
          priority: v.pipe(
            v.partial(
              v.object({
                score: v.pipe(
                  v.partial(v.object({ max: v.number(), min: v.number() })),
                  v.description('Include issues where the priority score is between min and max'),
                ),
              }),
            ),
            v.description('The priority to filter the issues by (Non-IaC projects only)'),
          ),
          severities: v.pipe(
            v.array(v.any()),
            v.description('The severity levels of issues to filter the results by'),
          ),
          types: v.pipe(
            v.array(v.any()),
            v.description('The type of issues to filter the results by (Non-IaC projects only)'),
          ),
        }),
      ),
      includeDescription: v.pipe(
        v.boolean(),
        v.description(
          "If set to `true`, Include issue's description, if set to `false` (by default), it won't (Non-IaC projects only)",
        ),
      ),
      includeIntroducedThrough: v.pipe(
        v.boolean(),
        v.description(
          "If set to `true`, Include issue's introducedThrough, if set to `false` (by default), it won't. It's for container only projects (Non-IaC projects only)",
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'Aggregated_project_issues_filters' }),
)

export type AggregatedProjectIssuesFilters = v.InferOutput<
  typeof AggregatedProjectIssuesFiltersSchema
>

export const AllIgnoresSchema = v.pipe(
  v.object({
    issueId: v.pipe(v.array(v.any()), v.description('The issue ID that should be ignored.')),
  }),
  v.metadata({ ref: 'All_ignores' }),
)

export type AllIgnores = v.InferOutput<typeof AllIgnoresSchema>

export const AllJiraIssuesSchema = v.pipe(
  v.object({
    issueId: v.pipe(v.array(v.any()), v.description('The issue ID and relating jira issue.')),
  }),
  v.metadata({ ref: 'All_jira_issues' }),
)

export type AllJiraIssues = v.InferOutput<typeof AllJiraIssuesSchema>

export const AllProjectsSchema = v.pipe(v.any(), v.metadata({ ref: 'All_projects' }))

export type AllProjects = v.InferOutput<typeof AllProjectsSchema>

export const AssignmentTypeSchema = v.pipe(
  v.picklist(['auto', 'manual']),
  v.metadata({ ref: 'AssignmentType' }),
)

export type AssignmentType = v.InferOutput<typeof AssignmentTypeSchema>

export const AutoRemediationPrsSchema = v.pipe(
  v.partial(
    v.object({
      backlogPrsEnabled: v.pipe(
        v.boolean(),
        v.description(
          'If true, allows automatic remediation of newly identified issues, or older issues where a fix has been identified',
        ),
      ),
      freshPrsEnabled: v.pipe(
        v.boolean(),
        v.description('If true, allows automatic remediation of prioritized backlog issues'),
      ),
      usePatchRemediation: v.pipe(
        v.boolean(),
        v.description('If true, allows using patched remediation'),
      ),
    }),
  ),
  v.metadata({ ref: 'AutoRemediationPrs' }),
)

export type AutoRemediationPrs = v.InferOutput<typeof AutoRemediationPrsSchema>

export const BrokerSettingsSchema = v.pipe(
  v.partial(v.object({ enabled: v.boolean() })),
  v.metadata({ ref: 'BrokerSettings' }),
)

export type BrokerSettings = v.InferOutput<typeof BrokerSettingsSchema>

export const ComposerLockSchema = v.pipe(
  v.partial(v.object({ contents: v.string() })),
  v.metadata({ ref: 'ComposerLock' }),
)

export type ComposerLock = v.InferOutput<typeof ComposerLockSchema>

export const CreateOrganizationSchema = v.pipe(v.any(), v.metadata({ ref: 'Create_organization' }))

export type CreateOrganization = v.InferOutput<typeof CreateOrganizationSchema>

export const CreateOrganizationsBodySchema = v.pipe(
  v.object({
    groupId: v.optional(
      v.pipe(
        v.string(),
        v.description('The group ID. The `API_KEY` must have access to this group.'),
      ),
    ),
    name: v.pipe(v.string(), v.description('The name of the new organization')),
    sourceOrgId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The id of an organization to copy settings from.\n\nIf provided, this organization must be associated with the same group.\n\nThe items that will be copied are: \nSource control integrations (GitHub, GitLab, BitBucket)\n\\+ Container registries integrations (ACR, Docker Hub, ECR, GCR)\n\\+ Container orchestrators integrations (Kubernetes)\n\\+ PaaS and Serverless Integrations (Heroku, AWS Lambda)\n\\+ Notification integrations (Slack, Jira)\n\\+ Policies\n\\+ Ignore settings\n\\+ Language settings\n\\+ Infrastructure as Code settings\n\\+ Snyk Code settings\n\nThe following will not be copied across:\nService accounts\n\\+ Members\n\\+ Projects\n\\+ Notification preferences',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'Create_organizations_body' }),
)

export type CreateOrganizationsBody = v.InferOutput<typeof CreateOrganizationsBodySchema>

export const DeactivateAnIndividualProjectSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'Deactivate_an_individual_project' }),
)

export type DeactivateAnIndividualProject = v.InferOutput<
  typeof DeactivateAnIndividualProjectSchema
>

export const DeleteTagFromGroupSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'Delete_Tag_From_Group' }),
)

export type DeleteTagFromGroup = v.InferOutput<typeof DeleteTagFromGroupSchema>

export const DeleteTagBodySchema = v.pipe(
  v.partial(
    v.object({
      force: v.pipe(
        v.boolean(),
        v.description('force delete tag that has entities (default is `false`).'),
      ),
      key: v.pipe(v.string(), v.description('Valid tag key.')),
      value: v.pipe(v.string(), v.description('Valid tag value.')),
    }),
  ),
  v.metadata({ ref: 'Delete_tag_body' }),
)

export type DeleteTagBody = v.InferOutput<typeof DeleteTagBodySchema>

export const DepGraphSchema = v.pipe(v.any(), v.metadata({ ref: 'DepGraph' }))

export type DepGraph = v.InferOutput<typeof DepGraphSchema>

export const GraphSchema = v.pipe(
  v.object({
    nodes: v.pipe(v.array(v.any()), v.description('Array of node objects.')),
    rootNodeId: v.pipe(v.string(), v.description('Root node id.')),
  }),
  v.metadata({ ref: 'Graph' }),
)

export type Graph = v.InferOutput<typeof GraphSchema>

export const PkgManagerSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description('Package manager name.')),
    repositories: v.optional(
      v.pipe(
        v.array(v.any()),
        v.description(
          'A list of package repositories (i.e. maven-central, or npm) that defaults to the canonical package registry for the given package manager.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'PkgManager' }),
)

export type PkgManager = v.InferOutput<typeof PkgManagerSchema>

export const DepGraphDataSchema = v.pipe(
  v.object({
    graph: GraphSchema,
    pkgManager: PkgManagerSchema,
    pkgs: v.pipe(v.array(v.any()), v.description('Array of package dependencies.')),
    schemaVersion: v.pipe(v.string(), v.description('Snyk DepGraph library schema version.')),
  }),
  v.metadata({ ref: 'DepGraphData' }),
)

export type DepGraphData = v.InferOutput<typeof DepGraphDataSchema>

export const DepGraph2Schema = v.pipe(v.any(), v.metadata({ ref: 'Dep_Graph' }))

export type DepGraph2 = v.InferOutput<typeof DepGraph2Schema>

export const DependenciesSchema = v.pipe(
  v.object({
    results: v.pipe(
      v.array(
        v.object({
          copyright: v.optional(
            v.pipe(v.array(v.any()), v.description('The copyright notices for the package')),
          ),
          dependenciesWithIssues: v.optional(
            v.pipe(
              v.array(v.any()),
              v.description(
                'The identifiers of dependencies with issues that are depended upon as a result of this dependency',
              ),
            ),
          ),
          deprecatedVersions: v.optional(
            v.pipe(
              v.array(v.any()),
              v.description('The numbers for those versions that are marked as deprecated'),
            ),
          ),
          firstPublishedDate: v.optional(
            v.pipe(
              v.string(),
              v.description('The timestamp for when the specified package was first published.'),
            ),
          ),
          id: v.pipe(v.string(), v.description('The identifier of the package')),
          isDeprecated: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'True if the latest version of the package is marked as deprecated; False otherwise.',
              ),
            ),
          ),
          issuesCritical: v.optional(
            v.pipe(
              v.number(),
              v.description('The number of critical severity issues in this dependency'),
            ),
          ),
          issuesHigh: v.optional(
            v.pipe(
              v.number(),
              v.description('The number of high severity issues in this dependency'),
            ),
          ),
          issuesLow: v.optional(
            v.pipe(
              v.number(),
              v.description('The number of low severity issues in this dependency'),
            ),
          ),
          issuesMedium: v.optional(
            v.pipe(
              v.number(),
              v.description('The number of medium severity issues in this dependency'),
            ),
          ),
          latestVersion: v.optional(
            v.pipe(
              v.string(),
              v.description('The latest version available for the specified package'),
            ),
          ),
          latestVersionPublishedDate: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The timestamp for when the latest version of the specified package was published.',
              ),
            ),
          ),
          licenses: v.pipe(
            v.array(
              v.object({
                id: v.pipe(v.string(), v.description('The identifier of the license')),
                license: v.pipe(v.string(), v.description('The type of the license')),
                title: v.pipe(v.string(), v.description('The title of the license')),
              }),
            ),
            v.description('The licenses of the dependency'),
          ),
          name: v.pipe(v.string(), v.description('The name of the package')),
          projects: v.pipe(
            v.array(
              v.object({
                id: v.pipe(v.string(), v.description('The identifier of the project')),
                name: v.pipe(v.string(), v.description('The name of the project')),
              }),
            ),
            v.description('The projects which depend on the dependency'),
          ),
          type: v.pipe(v.string(), v.description('The package type of the dependency')),
          version: v.pipe(v.string(), v.description('The version of the package')),
        }),
      ),
      v.description('A list of issues'),
    ),
    total: v.optional(v.pipe(v.number(), v.description('The number of results returned'))),
  }),
  v.metadata({ ref: 'Dependencies' }),
)

export type Dependencies = v.InferOutput<typeof DependenciesSchema>

export const DependenciesByOrganizationSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'Dependencies_by_organization' }),
)

export type DependenciesByOrganization = v.InferOutput<typeof DependenciesByOrganizationSchema>

export const DependenciesFiltersSchema = v.pipe(
  v.partial(
    v.object({
      filters: v.partial(
        v.object({
          depStatus: v.pipe(
            v.string(),
            v.description(
              'Status of the dependency. Requires reporting entitlement. Options: `deprecated` - Include only deprecated packages; `notDeprecated` - Include all packages that are not marked as deprecated; `any` - Include all packages (default)',
            ),
          ),
          dependencies: v.pipe(
            v.array(v.any()),
            v.description(
              'The list of dependency IDs to filter the results by (i.e amdefine@1.0.1 or org.javassist:javassist@3.18.1-GA)',
            ),
          ),
          languages: v.pipe(
            v.array(v.any()),
            v.description('The type of languages to filter the results by'),
          ),
          licenses: v.pipe(
            v.array(v.any()),
            v.description('The list of license IDs to filter the results by'),
          ),
          projects: v.pipe(
            v.array(v.any()),
            v.description('The list of project IDs to filter the results by'),
          ),
          severity: v.pipe(
            v.array(v.any()),
            v.description('The severities to filter the results by'),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'Dependencies_filters' }),
)

export type DependenciesFilters = v.InferOutput<typeof DependenciesFiltersSchema>

export const EntitlementsByOrganizationSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'Entitlements_by_organization' }),
)

export type EntitlementsByOrganization = v.InferOutput<typeof EntitlementsByOrganizationSchema>

export const ErrorResponseSchema = v.pipe(
  v.object({
    code: v.pipe(v.number(), v.description('The error response code')),
    error: v.object({
      innerErrors: v.optional(
        v.pipe(
          v.array(v.any()),
          v.description('A list of additional reasons why the error occurred'),
        ),
      ),
      name: v.pipe(v.string(), v.description('A descriptive message of the error')),
    }),
    ok: v.boolean(),
  }),
  v.metadata({ ref: 'Error_Response' }),
)

export type ErrorResponse = v.InferOutput<typeof ErrorResponseSchema>

export const FunctionIdSchema = v.pipe(
  v.partial(
    v.object({
      'className?': v.pipe(v.string(), v.description('Class name (Java only).')),
      'filePath?': v.pipe(v.string(), v.description('Path to file (Javascript only).')),
      functionName: v.pipe(v.string(), v.description('Function name.')),
    }),
  ),
  v.metadata({ ref: 'FunctionId' }),
)

export type FunctionId = v.InferOutput<typeof FunctionIdSchema>

export const FunctionSchema = v.pipe(
  v.partial(
    v.object({
      functionId: FunctionIdSchema,
      version: v.pipe(v.array(v.any()), v.description('Versions this function relates to.')),
    }),
  ),
  v.metadata({ ref: 'Function' }),
)

export type Function = v.InferOutput<typeof FunctionSchema>

export const GoPkgLockSchema = v.pipe(
  v.partial(v.object({ contents: v.string() })),
  v.metadata({ ref: 'GoPkgLock' }),
)

export type GoPkgLock = v.InferOutput<typeof GoPkgLockSchema>

export const GradleSchema = v.pipe(v.any(), v.metadata({ ref: 'Gradle' }))

export type Gradle = v.InferOutput<typeof GradleSchema>

export const GradleFileSchema = v.pipe(
  v.object({
    contents: v.pipe(
      v.string(),
      v.description('The contents of the file, encoded according to the `encoding` field.'),
    ),
  }),
  v.metadata({ ref: 'GradleFile' }),
)

export type GradleFile = v.InferOutput<typeof GradleFileSchema>

export const GradleRequestPayloadSchema = v.pipe(
  v.object({
    encoding: v.optional(
      v.pipe(
        v.picklist(['plain', 'base64']),
        v.description('the encoding for the manifest files sent.'),
      ),
    ),
    files: v.pipe(v.object({ target: GradleFileSchema }), v.description('The manifest files:')),
  }),
  v.metadata({ ref: 'Gradle_request_payload' }),
)

export type GradleRequestPayload = v.InferOutput<typeof GradleRequestPayloadSchema>

export const GraphDependencySchema = v.pipe(
  v.object({ nodeId: v.pipe(v.string(), v.description('Node id unique across the graph.')) }),
  v.metadata({ ref: 'GraphDependency' }),
)

export type GraphDependency = v.InferOutput<typeof GraphDependencySchema>

export const GroupLevelAuditLogsSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'Group_level_audit_logs' }),
)

export type GroupLevelAuditLogs = v.InferOutput<typeof GroupLevelAuditLogsSchema>

export const GroupSettingsSchema = v.pipe(
  v.partial(
    v.object({
      requestAccess: v.pipe(
        v.object({
          enabled: v.pipe(
            v.boolean(),
            v.description(
              'Choose whether a user may request access to Snyk orgs in this group that they are not a member of.',
            ),
          ),
        }),
        v.description(
          'Can only be updated if `API_KEY` has edit access to request access settings.',
        ),
      ),
      sessionLength: v.pipe(
        v.number(),
        v.description(
          'The new session length for the group in minutes. This must be an integer between 1 and 43200 (30 days). Setting this value to null will result in this group inheriting from the global default of 30 days.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'Group_settings' }),
)

export type GroupSettings = v.InferOutput<typeof GroupSettingsSchema>

export const GroupsAuditLogsFiltersSchema = v.pipe(
  v.partial(
    v.object({
      filters: v.partial(
        v.object({
          email: v.pipe(
            v.string(),
            v.description(
              "User email address. Will fetch only audit logs originated from this user's actions. Ignored if the userId filter is set.",
            ),
          ),
          event: v.pipe(
            v.picklist([
              'api.access',
              'group.cloud_config.settings.edit',
              'group.create',
              'group.delete',
              'group.edit',
              'group.feature_flags.edit',
              'group.notification_settings.edit',
              'group.org.add',
              'group.org.remove',
              'group.policy.create',
              'group.policy.delete',
              'group.policy.edit',
              'group.request_access_settings.edit',
              'group.role.create',
              'group.role.edit',
              'group.service_account.create',
              'group.service_account.delete',
              'group.service_account.edit',
              'group.settings.edit',
              'group.settings.feature_flag.edit',
              'group.sso.auth0_connection.create',
              'group.sso.auth0_connection.edit',
              'group.sso.create',
              'group.sso.edit',
              'group.tag.create',
              'group.tag.delete',
              'group.user.add',
              'group.user.provision.accept',
              'group.user.provision.create',
              'group.user.provision.delete',
              'group.user.remove',
              'group.user.role.edit',
            ]),
            v.description(
              'Will return only logs for this specific event. Only one of event and excludeEvent may be specified in a request.',
            ),
          ),
          excludeEvent: v.pipe(
            v.picklist([
              'api.access',
              'group.cloud_config.settings.edit',
              'group.create',
              'group.delete',
              'group.edit',
              'group.feature_flags.edit',
              'group.notification_settings.edit',
              'group.org.add',
              'group.org.remove',
              'group.policy.create',
              'group.policy.delete',
              'group.policy.edit',
              'group.request_access_settings.edit',
              'group.role.create',
              'group.role.edit',
              'group.service_account.create',
              'group.service_account.delete',
              'group.service_account.edit',
              'group.settings.edit',
              'group.settings.feature_flag.edit',
              'group.sso.auth0_connection.create',
              'group.sso.auth0_connection.edit',
              'group.sso.create',
              'group.sso.edit',
              'group.tag.create',
              'group.tag.delete',
              'group.user.add',
              'group.user.provision.accept',
              'group.user.provision.create',
              'group.user.provision.delete',
              'group.user.remove',
              'group.user.role.edit',
            ]),
            v.description(
              'Will return logs except logs for this event. Only one of event and excludeEvent may be specified in a request.',
            ),
          ),
          projectId: v.pipe(
            v.string(),
            v.description('Will return only logs for this specific project.'),
          ),
          userId: v.pipe(
            v.string(),
            v.description(
              "User public ID. Will fetch only audit logs originated from this user's actions.",
            ),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'Groups_Audit_logs_filters' }),
)

export type GroupsAuditLogsFilters = v.InferOutput<typeof GroupsAuditLogsFiltersSchema>

export const IgnoreSchema = v.pipe(
  v.object({
    ignorePath: v.pipe(
      v.partial(
        v.object({
          created: v.pipe(v.string(), v.description('The timestamp that the issue was ignored.')),
          disregardIfFixable: v.pipe(
            v.boolean(),
            v.description('Only ignore the issue if no upgrade or patch is available.'),
          ),
          expires: v.pipe(
            v.string(),
            v.description('The timestamp that the issue will no longer be ignored.'),
          ),
          ignoredBy: v.pipe(
            v.object({
              email: v.pipe(
                v.string(),
                v.description('The email of the person who ignored the issue.'),
              ),
              id: v.optional(
                v.pipe(
                  v.string(),
                  v.description('The user ID of the person who ignored the issue.'),
                ),
              ),
              name: v.pipe(
                v.string(),
                v.description('The name of the person who ignored the issue.'),
              ),
            }),
            v.description('The person who ignored the issue.'),
          ),
          reason: v.pipe(v.string(), v.description('The reason that the issue was ignored.')),
          reasonType: v.pipe(
            v.picklist(['not-vulnerable', 'wont-fix', 'temporary-ignore']),
            v.description('The classification of the ignore.'),
          ),
        }),
      ),
      v.description('The path that should be ignored. Wildcards can be specified with a `*`.'),
    ),
  }),
  v.metadata({ ref: 'Ignore' }),
)

export type Ignore = v.InferOutput<typeof IgnoreSchema>

export const IgnoreRuleSchema = v.pipe(
  v.object({
    disregardIfFixable: v.pipe(
      v.boolean(),
      v.description('Only ignore the issue if no upgrade or patch is available.'),
    ),
    expires: v.optional(
      v.pipe(v.string(), v.description('The timestamp that the issue will no longer be ignored.')),
    ),
    ignorePath: v.optional(
      v.pipe(
        v.string(),
        v.description('The path to ignore (default is `*` which represents all paths).'),
      ),
    ),
    reason: v.optional(v.pipe(v.string(), v.description('The reason that the issue was ignored.'))),
    reasonType: v.pipe(
      v.picklist(['not-vulnerable', 'wont-fix', 'temporary-ignore']),
      v.description('The classification of the ignore.'),
    ),
  }),
  v.metadata({ ref: 'Ignore_rule' }),
)

export type IgnoreRule = v.InferOutput<typeof IgnoreRuleSchema>

export const IgnoreRulesSchema = v.pipe(v.array(v.any()), v.metadata({ ref: 'Ignore_rules' }))

export type IgnoreRules = v.InferOutput<typeof IgnoreRulesSchema>

export const IgnoredIssuesSchema = v.pipe(v.any(), v.metadata({ ref: 'Ignored_issues' }))

export type IgnoredIssues = v.InferOutput<typeof IgnoredIssuesSchema>

export const IgnoresSchema = v.pipe(v.array(v.any()), v.metadata({ ref: 'Ignores' }))

export type Ignores = v.InferOutput<typeof IgnoresSchema>

export const ImportSchema = v.pipe(v.any(), v.metadata({ ref: 'Import' }))

export type Import = v.InferOutput<typeof ImportSchema>

export const ImportJobSchema = v.pipe(v.any(), v.metadata({ ref: 'Import_job' }))

export type ImportJob = v.InferOutput<typeof ImportJobSchema>

export const IndividualProjectSchema = v.pipe(v.any(), v.metadata({ ref: 'Individual_project' }))

export type IndividualProject = v.InferOutput<typeof IndividualProjectSchema>

export const IntegrationSchema = v.pipe(v.any(), v.metadata({ ref: 'Integration' }))

export type Integration = v.InferOutput<typeof IntegrationSchema>

export const IntegrationCredentialsSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'IntegrationCredentials' }),
)

export type IntegrationCredentials = v.InferOutput<typeof IntegrationCredentialsSchema>

export const IntegrationTypeSchema = v.pipe(
  v.picklist([
    'acr',
    'artifactory-cr',
    'azure-repos',
    'bitbucket-cloud',
    'bitbucket-server',
    'digitalocean-cr',
    'docker-hub',
    'ecr',
    'gcr',
    'github',
    'github-cr',
    'github-enterprise',
    'gitlab',
    'gitlab-cr',
    'google-artifact-cr',
    'harbor-cr',
    'nexus-cr',
    'quay-cr',
  ]),
  v.metadata({ ref: 'IntegrationType' }),
)

export type IntegrationType = v.InferOutput<typeof IntegrationTypeSchema>

export const IntegrationAuthenticationSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'Integration_authentication' }),
)

export type IntegrationAuthentication = v.InferOutput<typeof IntegrationAuthenticationSchema>

export const IntegrationBrokerTokenProvisioningSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'Integration_broker_token_provisioning' }),
)

export type IntegrationBrokerTokenProvisioning = v.InferOutput<
  typeof IntegrationBrokerTokenProvisioningSchema
>

export const IntegrationBrokerTokenSwitchingSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'Integration_broker_token_switching' }),
)

export type IntegrationBrokerTokenSwitching = v.InferOutput<
  typeof IntegrationBrokerTokenSwitchingSchema
>

export const IntegrationByTypeSchema = v.pipe(v.any(), v.metadata({ ref: 'Integration_by_type' }))

export type IntegrationByType = v.InferOutput<typeof IntegrationByTypeSchema>

export const IntegrationCloningSchema = v.pipe(v.any(), v.metadata({ ref: 'Integration_cloning' }))

export type IntegrationCloning = v.InferOutput<typeof IntegrationCloningSchema>

export const PullRequestAssignmentSchema = v.pipe(
  v.partial(
    v.object({
      assignees: v.pipe(
        v.array(v.any()),
        v.description(
          "an array of usernames that have contributed to the organization's project(s).",
        ),
      ),
      enabled: v.pipe(
        v.boolean(),
        v.description("if the organization's project(s) will assign Snyk pull requests."),
      ),
      type: AssignmentTypeSchema,
    }),
  ),
  v.metadata({ ref: 'PullRequestAssignment' }),
)

export type PullRequestAssignment = v.InferOutput<typeof PullRequestAssignmentSchema>

export const IntegrationSettingsSchema = v.pipe(
  v.partial(
    v.object({
      autoDepUpgradeEnabled: v.pipe(
        v.boolean(),
        v.description('Defines if the functionality is enabled'),
      ),
      autoDepUpgradeIgnoredDependencies: v.pipe(
        v.array(v.any()),
        v.description('A list of strings defining what dependencies should be ignored'),
      ),
      autoDepUpgradeLimit: v.pipe(
        v.number(),
        v.description(
          'A limit on how many automatic dependency upgrade PRs can be opened simultaneously',
        ),
      ),
      autoDepUpgradeMinAge: v.pipe(
        v.number(),
        v.description('The age (in days) that an automatic dependency check is valid for'),
      ),
      autoRemediationPrs: v.pipe(
        v.partial(
          v.object({
            backlogPrsEnabled: v.pipe(
              v.boolean(),
              v.description('If true, allows automatic remediation of prioritized backlog issues'),
            ),
            freshPrsEnabled: v.pipe(
              v.boolean(),
              v.description(
                'If true, allows automatic remediation of newly identified issues, or older issues where a fix has been identified',
              ),
            ),
            usePatchRemediation: v.pipe(
              v.boolean(),
              v.description('If true, allows using patched remediation'),
            ),
          }),
        ),
        v.description('Defines automatic remediation policies'),
      ),
      dockerfileSCMEnabled: v.pipe(
        v.boolean(),
        v.description(
          'If true, will automatically detect and scan Dockerfiles in your Git repositories, surface base image vulnerabilities and recommend possible fixes',
        ),
      ),
      manualRemediationPrs: v.pipe(
        v.partial(
          v.object({
            usePatchRemediation: v.pipe(
              v.boolean(),
              v.description('If true, allows using patched remediation'),
            ),
          }),
        ),
        v.description('Defines manual remediation policies'),
      ),
      pullRequestAssignment: PullRequestAssignmentSchema,
      pullRequestFailOnAnyVulns: v.pipe(
        v.boolean(),
        v.description(
          'If an opened PR should fail to be validated if any vulnerable dependencies have been detected',
        ),
      ),
      pullRequestFailOnlyForHighSeverity: v.pipe(
        v.boolean(),
        v.description(
          'If an opened PR only should fail its validation if any dependencies are marked as being of high severity',
        ),
      ),
      pullRequestTestEnabled: v.pipe(v.boolean(), v.description('If opened PRs should be tested')),
    }),
  ),
  v.metadata({ ref: 'Integration_settings' }),
)

export type IntegrationSettings = v.InferOutput<typeof IntegrationSettingsSchema>

export const IntegrationsSchema = v.pipe(
  v.partial(
    v.object({
      key: v.pipe(v.string(), v.description('The name of an integration')),
      value: v.pipe(
        v.string(),
        v.description('Alphanumeric UUID including - with a limit of 36 characters'),
      ),
    }),
  ),
  v.metadata({ ref: 'Integrations' }),
)

export type Integrations = v.InferOutput<typeof IntegrationsSchema>

export const IntegrationsBodySchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'Integrations_body' }),
)

export type IntegrationsBody = v.InferOutput<typeof IntegrationsBodySchema>

export const IssueCountsSchema = v.pipe(
  v.object({
    results: v.pipe(
      v.array(
        v.object({
          count: v.pipe(v.number(), v.description('The number of issues')),
          day: v.pipe(v.string(), v.description('The date in the format `YYYY-MM-DD`')),
          fixable: v.optional(
            v.partial(
              v.object({
                false: v.pipe(v.number(), v.description('The number of non-fixable issues')),
                true: v.pipe(v.number(), v.description('The number of fixable issues')),
              }),
            ),
          ),
          severity: v.optional(
            v.partial(
              v.object({
                critical: v.pipe(
                  v.number(),
                  v.description('The number of critical severity issues'),
                ),
                high: v.pipe(v.number(), v.description('The number of high severity issues')),
                low: v.pipe(v.number(), v.description('The number of low severity issues')),
                medium: v.pipe(v.number(), v.description('The number of medium severity issues')),
              }),
            ),
          ),
        }),
      ),
      v.description('A list of issue counts by day'),
    ),
  }),
  v.metadata({ ref: 'Issue_Counts' }),
)

export type IssueCounts = v.InferOutput<typeof IssueCountsSchema>

export const PriorityScoreSchema = v.pipe(
  v.partial(v.object({ max: v.number(), min: v.number() })),
  v.metadata({ ref: 'PriorityScore' }),
)

export type PriorityScore = v.InferOutput<typeof PriorityScoreSchema>

export const IssueCountsFiltersSchema = v.pipe(
  v.partial(
    v.object({
      filters: v.object({
        fixable: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If set to `true`, only include issues which are fixable, if set to `false`, only include issues which are not fixable. An issue is fixable if it is either upgradable, patchable or pinnable. Also see isUpgradable, isPatchable and isPinnable filters.',
            ),
          ),
        ),
        ignored: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
            ),
          ),
        ),
        isPatchable: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If set to `true`, only include issues which are patchable, if set to `false`, only include issues which are not patchable',
            ),
          ),
        ),
        isPinnable: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If set to `true`, only include issues which are pinnable, if set to `false`, only include issues which are not pinnable',
            ),
          ),
        ),
        isUpgradable: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If set to `true`, only include issues which are upgradable, if set to `false`, only include issues which are not upgradable',
            ),
          ),
        ),
        languages: v.optional(
          v.pipe(v.array(v.any()), v.description('The type of languages to filter the results by')),
        ),
        orgs: v.pipe(
          v.array(v.any()),
          v.description('The list of org IDs to filter the results by'),
        ),
        patched: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched',
            ),
          ),
        ),
        priorityScore: v.optional(PriorityScoreSchema),
        projects: v.optional(
          v.pipe(
            v.array(v.any()),
            v.description(
              'The list of project IDs to filter issues by, max projects allowed is 1000',
            ),
          ),
        ),
        severity: v.optional(
          v.pipe(
            v.array(v.any()),
            v.description('The severity levels of issues to filter the results by'),
          ),
        ),
        types: v.optional(
          v.pipe(v.array(v.any()), v.description('The type of issues to filter the results by')),
        ),
      }),
    }),
  ),
  v.metadata({ ref: 'Issue_Counts_Filters' }),
)

export type IssueCountsFilters = v.InferOutput<typeof IssueCountsFiltersSchema>

export const IssueCountsOverTimeSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'Issue_counts_over_time' }),
)

export type IssueCountsOverTime = v.InferOutput<typeof IssueCountsOverTimeSchema>

export const IssuePathsSchema = v.pipe(
  v.partial(
    v.object({
      links: v.pipe(
        v.partial(
          v.object({
            last: v.pipe(
              v.string(),
              v.description('The URL of the last page of paths for the issue'),
            ),
            next: v.pipe(
              v.string(),
              v.description(
                'The URL of the next page of paths for the issue, if not on the last page',
              ),
            ),
            prev: v.pipe(
              v.string(),
              v.description(
                'The URL of the previous page of paths for the issue, if not on the first page',
              ),
            ),
          }),
        ),
        v.description('Onward links from this record'),
      ),
      paths: v.pipe(
        v.array(
          v.array(
            v.partial(
              v.object({
                fixVersion: v.pipe(
                  v.string(),
                  v.description(
                    'The version to upgrade the package to in order to resolve the issue. This will only appear on the first element of the path, and only if the issue can be fixed by upgrading packages. Note that if the fix requires upgrading transitive dependencies, `fixVersion` will be the same as `version`.',
                  ),
                ),
                name: v.pipe(v.string(), v.description('The package name')),
                version: v.pipe(v.string(), v.description('The package version')),
              }),
            ),
          ),
        ),
        v.description('A list of the dependency paths that introduce the issue'),
      ),
      snapshotId: v.pipe(
        v.string(),
        v.description('The identifier of the snapshot for which the paths have been found'),
      ),
      total: v.pipe(v.number(), v.description('The total number of results')),
    }),
  ),
  v.metadata({ ref: 'Issue_paths' }),
)

export type IssuePaths = v.InferOutput<typeof IssuePathsSchema>

export const IssuesSchema = v.pipe(
  v.object({
    results: v.pipe(
      v.array(
        v.object({
          fixedDate: v.optional(
            v.pipe(v.string(), v.description('The date that the issue was fixed')),
          ),
          introducedDate: v.pipe(
            v.string(),
            v.description('The date that the issue was introduced into the project'),
          ),
          isFixed: v.pipe(v.boolean(), v.description('Whether the issue has been fixed')),
          issue: v.object({
            CVSSv3: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The CVSS v3 string that signifies how the CVSS score was calculated (not applicable to licenses)',
                ),
              ),
            ),
            credit: v.optional(
              v.pipe(
                v.array(v.any()),
                v.description(
                  'The list of people responsible for first uncovering or reporting the issue (not applicable to licenses)',
                ),
              ),
            ),
            cvssScore: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'The CVSS score that results from running the CVSSv3 string (not applicable to licenses)',
                ),
              ),
            ),
            disclosureTime: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The date that the vulnerability was first disclosed (not applicable to licenses)',
                ),
              ),
            ),
            exploitMaturity: v.pipe(v.string(), v.description('The exploit maturity of the issue')),
            id: v.pipe(v.string(), v.description('The identifier of the issue')),
            identifiers: v.optional(
              v.pipe(
                v.partial(
                  v.object({
                    CVE: v.pipe(
                      v.array(v.any()),
                      v.description('Common Vulnerability Enumeration identifiers'),
                    ),
                    CWE: v.pipe(
                      v.array(v.any()),
                      v.description('Common Weakness Enumeration identifiers'),
                    ),
                    OSVDB: v.pipe(
                      v.array(v.any()),
                      v.description(
                        'Identifiers assigned by the Open Source Vulnerability Database (OSVDB)',
                      ),
                    ),
                  }),
                ),
                v.description(
                  'External identifiers assigned to the issue (not applicable to licenses)',
                ),
              ),
            ),
            ignored: v.optional(
              v.pipe(
                v.array(v.any()),
                v.description(
                  'The list of ignore rules that were applied to the issue (only present if issue was ignored and no `groupBy` in the API request)',
                ),
              ),
            ),
            isIgnored: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Whether the issue has been ignored (only present if there is no `groupBy` in the API request)',
                ),
              ),
            ),
            isPatchable: v.optional(
              v.pipe(v.boolean(), v.description('Whether the issue can be patched')),
            ),
            isPatched: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Whether the issue has been patched (not applicable to licenses and only present if there is no `groupBy` in the API request)',
                ),
              ),
            ),
            isPinnable: v.optional(
              v.pipe(v.boolean(), v.description('Whether the issue can be pinned')),
            ),
            isUpgradable: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Whether the issue can be fixed by upgrading to a later version of the dependency',
                ),
              ),
            ),
            jiraIssueUrl: v.optional(
              v.pipe(
                v.string(),
                v.description('The link to the Jira issue attached to the vulnerability'),
              ),
            ),
            language: v.optional(v.pipe(v.string(), v.description('The language of the issue'))),
            originalSeverity: v.pipe(
              v.string(),
              v.description(
                'The original severity status of the issue, as retrieved from Snyk Vulnerability database, before policies are applied',
              ),
            ),
            package: v.pipe(
              v.string(),
              v.description('The name of the package that the issue relates to'),
            ),
            packageManager: v.optional(
              v.pipe(v.string(), v.description('The package manager of the issue')),
            ),
            patches: v.optional(
              v.pipe(
                v.array(v.any()),
                v.description(
                  'A list of patches available for the given issue (not applicable to licenses)',
                ),
              ),
            ),
            priorityScore: v.optional(
              v.pipe(v.number(), v.description('The priority score ranging between 0-1000')),
            ),
            publicationTime: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The date that the vulnerability was first published by Snyk (not applicable to licenses)',
                ),
              ),
            ),
            semver: v.optional(
              v.pipe(
                v.partial(
                  v.object({
                    unaffected: v.pipe(
                      v.string(),
                      v.description('The ranges that are unaffected by the issue'),
                    ),
                    vulnerable: v.pipe(
                      v.array(v.any()),
                      v.description('The ranges that are vulnerable to the issue'),
                    ),
                  }),
                ),
                v.description('The ranges that are vulnerable and unaffected by the issue'),
              ),
            ),
            severity: v.pipe(
              v.string(),
              v.description('The severity status of the issue, after policies are applied'),
            ),
            title: v.pipe(v.string(), v.description('The issue title')),
            type: v.pipe(v.string(), v.description('The issue type, can be "vuln", "license"')),
            uniqueSeveritiesList: v.optional(
              v.pipe(
                v.array(v.any()),
                v.description('A list of all severities in issue per projects'),
              ),
            ),
            url: v.pipe(
              v.string(),
              v.description('URL to a page containing information about the issue'),
            ),
            version: v.pipe(
              v.string(),
              v.description('The version of the package that the issue relates to'),
            ),
          }),
          patchedDate: v.optional(
            v.pipe(v.string(), v.description('The date that the issue was patched')),
          ),
        }),
      ),
      v.description('A list of issues'),
    ),
    total: v.pipe(v.number(), v.description('The total number of results found')),
  }),
  v.metadata({ ref: 'Issues' }),
)

export type Issues = v.InferOutput<typeof IssuesSchema>

export const IssuesFiltersSchema = v.pipe(
  v.partial(
    v.object({
      filters: v.object({
        exploitMaturity: v.optional(
          v.pipe(
            v.array(v.any()),
            v.description('The exploit maturity levels of issues to filter the results by'),
          ),
        ),
        fixable: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If set to `true`, only include issues which are fixable, if set to `false`, only include issues which are not fixable. An issue is fixable if it is either upgradable, patchable or pinnable. Also see isUpgradable, isPatchable and isPinnable filters.',
            ),
          ),
        ),
        identifier: v.optional(
          v.pipe(
            v.string(),
            v.description('Search term to filter issue name by, or an exact CVE or CWE'),
          ),
        ),
        ignored: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
            ),
          ),
        ),
        isFixed: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If set to `true`, only include issues which are fixed, if set to `false`, only include issues which are not fixed',
            ),
          ),
        ),
        isPatchable: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If set to `true`, only include issues which are patchable, if set to `false`, only include issues which are not patchable',
            ),
          ),
        ),
        isPinnable: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If set to `true`, only include issues which are pinnable, if set to `false`, only include issues which are not pinnable',
            ),
          ),
        ),
        isUpgradable: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If set to `true`, only include issues which are upgradable, if set to `false`, only include issues which are not upgradable',
            ),
          ),
        ),
        issues: v.optional(
          v.pipe(v.array(v.any()), v.description('The list of issue IDs to filter issues by')),
        ),
        languages: v.optional(
          v.pipe(v.array(v.any()), v.description('The type of languages to filter the results by')),
        ),
        orgs: v.pipe(
          v.array(v.any()),
          v.description('The list of org IDs to filter the results by'),
        ),
        patched: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched',
            ),
          ),
        ),
        priorityScore: v.optional(PriorityScoreSchema),
        projects: v.optional(
          v.pipe(
            v.array(v.any()),
            v.description(
              'The list of project IDs to filter issues by, max projects allowed is 1000',
            ),
          ),
        ),
        severity: v.optional(
          v.pipe(
            v.array(v.any()),
            v.description('The severity levels of issues to filter the results by'),
          ),
        ),
        types: v.optional(
          v.pipe(v.array(v.any()), v.description('The type of issues to filter the results by')),
        ),
      }),
    }),
  ),
  v.metadata({ ref: 'Issues_Filters' }),
)

export type IssuesFilters = v.InferOutput<typeof IssuesFiltersSchema>

export const JiraIssueSchema = v.pipe(
  v.partial(
    v.object({
      jiraIssue: v.pipe(
        v.partial(
          v.object({
            id: v.pipe(v.string(), v.description('The id of the issue in Jira.')),
            key: v.pipe(v.string(), v.description('The key of the issue in Jira.')),
          }),
        ),
        v.description('The details about the jira issue.'),
      ),
    }),
  ),
  v.metadata({ ref: 'Jira_issue' }),
)

export type JiraIssue = v.InferOutput<typeof JiraIssueSchema>

export const JiraIssueRequestSchema = v.pipe(
  v.partial(
    v.object({
      fields: v.partial(
        v.object({
          issuetype: v.pipe(
            v.partial(v.object({})),
            v.description(
              'See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/#api-rest-api-3-issue-post for details of what to send as fields.',
            ),
          ),
          project: v.pipe(
            v.partial(v.object({})),
            v.description(
              'See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/#api-rest-api-3-issue-post for details of what to send as fields.',
            ),
          ),
          summary: v.pipe(
            v.string(),
            v.description(
              'See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/#api-rest-api-3-issue-post for details of what to send as fields.',
            ),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'Jira_issue_request' }),
)

export type JiraIssueRequest = v.InferOutput<typeof JiraIssueRequestSchema>

export const LatestIssuesSchema = v.pipe(v.any(), v.metadata({ ref: 'Latest_Issues' }))

export type LatestIssues = v.InferOutput<typeof LatestIssuesSchema>

export const LatestIssueCountsSchema = v.pipe(v.any(), v.metadata({ ref: 'Latest_issue_counts' }))

export type LatestIssueCounts = v.InferOutput<typeof LatestIssueCountsSchema>

export const LatestProjectCountsSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'Latest_project_counts' }),
)

export type LatestProjectCounts = v.InferOutput<typeof LatestProjectCountsSchema>

export const LicensesSchema = v.pipe(
  v.object({
    results: v.pipe(
      v.array(
        v.object({
          dependencies: v.pipe(
            v.array(
              v.object({
                id: v.pipe(v.string(), v.description('The identifier of the package')),
                name: v.pipe(v.string(), v.description('The name of the package')),
                packageManager: v.pipe(
                  v.string(),
                  v.description('The package manager of the dependency'),
                ),
                version: v.pipe(v.string(), v.description('The version of the package')),
              }),
            ),
            v.description(
              'The dependencies of projects in the organization which have the license',
            ),
          ),
          id: v.pipe(v.string(), v.description('The identifier of the license')),
          instructions: v.optional(
            v.pipe(v.string(), v.description('Custom instructions assigned to this license')),
          ),
          projects: v.pipe(
            v.array(
              v.object({
                id: v.pipe(v.string(), v.description('The identifier of the project')),
                name: v.pipe(v.string(), v.description('The name of the project')),
              }),
            ),
            v.description('The projects which contain the license'),
          ),
          severity: v.optional(
            v.pipe(
              v.picklist(['none', 'high', 'medium', 'low']),
              v.description('The severity assigned to this license'),
            ),
          ),
        }),
      ),
      v.description('A list of licenses'),
    ),
    total: v.optional(v.pipe(v.number(), v.description('The number of results returned'))),
  }),
  v.metadata({ ref: 'Licenses' }),
)

export type Licenses = v.InferOutput<typeof LicensesSchema>

export const LicensesByOrganizationSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'Licenses_by_organization' }),
)

export type LicensesByOrganization = v.InferOutput<typeof LicensesByOrganizationSchema>

export const LicensesFiltersSchema = v.pipe(
  v.partial(
    v.object({
      filters: v.partial(
        v.object({
          dependencies: v.pipe(
            v.array(v.any()),
            v.description('The list of dependency IDs to filter the results by'),
          ),
          languages: v.pipe(
            v.array(v.any()),
            v.description('The type of languages to filter the results by'),
          ),
          licenses: v.pipe(
            v.array(v.any()),
            v.description('The list of license IDs to filter the results by'),
          ),
          projects: v.pipe(
            v.array(v.any()),
            v.description('The list of project IDs to filter the results by'),
          ),
          severity: v.pipe(
            v.array(v.any()),
            v.description('The severities to filter the results by'),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'Licenses_filters' }),
)

export type LicensesFilters = v.InferOutput<typeof LicensesFiltersSchema>

export const ListAllOrganizationsInAGroupSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'List_all_organizations_in_a_group' }),
)

export type ListAllOrganizationsInAGroup = v.InferOutput<typeof ListAllOrganizationsInAGroupSchema>

export const ProjectAttributes2Schema = v.pipe(
  v.partial(
    v.object({
      criticality: v.array(v.any()),
      environment: v.array(v.any()),
      lifecycle: v.array(v.any()),
    }),
  ),
  v.metadata({ ref: 'Project_attributes' }),
)

export type ProjectAttributes2 = v.InferOutput<typeof ProjectAttributes2Schema>

export const ProjectWithoutRemediationSchema = v.pipe(
  v.partial(
    v.object({
      attributes: ProjectAttributes2Schema,
      branch: v.pipe(v.nullable(v.string()), v.description('The monitored branch (if available)')),
      browseUrl: v.pipe(v.string(), v.description('URL with project overview')),
      created: v.pipe(v.string(), v.description('The date that the project was created on')),
      id: v.pipe(v.string(), v.description('The project identifier')),
      imageBaseImage: v.pipe(v.string(), v.description('For docker projects shows the base image')),
      imageCluster: v.pipe(
        v.string(),
        v.description('For Kubernetes projects shows the origin cluster name'),
      ),
      imageId: v.pipe(v.string(), v.description('For docker projects shows the ID of the image')),
      imagePlatform: v.pipe(
        v.string(),
        v.description('For docker projects shows the platform of the image'),
      ),
      imageTag: v.pipe(v.string(), v.description('For docker projects shows the tag of the image')),
      importingUser: v.pipe(
        v.partial(
          v.object({
            email: v.pipe(v.string(), v.description('The email of the user.')),
            id: v.pipe(v.string(), v.description('The ID of the user.')),
            name: v.pipe(v.string(), v.description('The name of the user.')),
            username: v.pipe(v.string(), v.description('The username of the user.')),
          }),
        ),
        v.description('The user who imported the project'),
      ),
      isMonitored: v.pipe(
        v.boolean(),
        v.description('Describes if a project is currently monitored or it is de-activated'),
      ),
      issueCountsBySeverity: v.pipe(
        v.partial(
          v.object({
            critical: v.pipe(
              v.number(),
              v.description('Number of critical severity vulnerabilities'),
            ),
            high: v.pipe(v.number(), v.description('Number of high severity vulnerabilities')),
            low: v.pipe(v.number(), v.description('Number of low severity vulnerabilities')),
            medium: v.pipe(v.number(), v.description('Number of medium severity vulnerabilities')),
          }),
        ),
        v.description(
          'Number of known vulnerabilities in the project, not including ignored issues',
        ),
      ),
      lastTestedDate: v.pipe(
        v.string(),
        v.description('The date on which the most recent test was conducted for this project'),
      ),
      name: v.string(),
      origin: v.pipe(v.string(), v.description('The origin the project was added from')),
      owner: v.pipe(
        v.nullable(v.partial(v.object({}))),
        v.description(
          'The user who owns the project, null if not set\n\n{\n    "id": "e713cf94-bb02-4ea0-89d9-613cce0caed2",\n    "name": "example-user@snyk.io",\n    "username": "exampleUser",\n    "email": "example-user@snyk.io"\n}',
        ),
      ),
      readOnly: v.pipe(v.boolean(), v.description('Whether the project is read-only')),
      remoteRepoUrl: v.pipe(
        v.string(),
        v.description(
          'The project remote repository url. Only set for projects imported via the Snyk CLI tool.',
        ),
      ),
      tags: v.pipe(v.array(v.any()), v.description('List of applied tags')),
      targetReference: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The identifier for which revision of the resource is scanned by Snyk. For example this may be a branch for SCM project, or a tag for a container image',
        ),
      ),
      testFrequency: v.pipe(
        v.string(),
        v.description(
          "The frequency of automated Snyk re-test. Can be 'daily', 'weekly or 'never'",
        ),
      ),
      totalDependencies: v.pipe(v.number(), v.description('Number of dependencies of the project')),
      type: v.pipe(v.string(), v.description('The package manager of the project')),
    }),
  ),
  v.metadata({ ref: 'Project_without_remediation' }),
)

export type ProjectWithoutRemediation = v.InferOutput<typeof ProjectWithoutRemediationSchema>

export const ListAllProjectsSchema = v.pipe(
  v.partial(
    v.object({
      org: v.partial(
        v.object({
          id: v.pipe(v.string(), v.description('The identifier of the org')),
          name: v.string(),
        }),
      ),
      projects: v.pipe(
        v.array(ProjectWithoutRemediationSchema),
        v.description("A list of org's projects"),
      ),
    }),
  ),
  v.metadata({ ref: 'List_all_projects' }),
)

export type ListAllProjects = v.InferOutput<typeof ListAllProjectsSchema>

export const ListAllRolesInAGroupSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'List_all_roles_in_a_group' }),
)

export type ListAllRolesInAGroup = v.InferOutput<typeof ListAllRolesInAGroupSchema>

export const ListAllTagsInAGroupSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'List_all_tags_in_a_group' }),
)

export type ListAllTagsInAGroup = v.InferOutput<typeof ListAllTagsInAGroupSchema>

export const ListMembersInAGroupSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'List_members_in_a_group' }),
)

export type ListMembersInAGroup = v.InferOutput<typeof ListMembersInAGroupSchema>

export const ManageOrganizationSchema = v.pipe(v.any(), v.metadata({ ref: 'Manage_organization' }))

export type ManageOrganization = v.InferOutput<typeof ManageOrganizationSchema>

export const ManageRolesInOrganizationSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'Manage_roles_in_organization' }),
)

export type ManageRolesInOrganization = v.InferOutput<typeof ManageRolesInOrganizationSchema>

export const MavenSchema = v.pipe(v.any(), v.metadata({ ref: 'Maven' }))

export type Maven = v.InferOutput<typeof MavenSchema>

export const MavenAdditionalFileSchema = v.pipe(
  v.object({
    contents: v.pipe(
      v.string(),
      v.description('The contents of the file, encoded according to the `encoding` field.'),
    ),
  }),
  v.metadata({ ref: 'MavenAdditionalFile' }),
)

export type MavenAdditionalFile = v.InferOutput<typeof MavenAdditionalFileSchema>

export const MavenFileSchema = v.pipe(
  v.object({
    contents: v.pipe(
      v.string(),
      v.description('The contents of the file, encoded according to the `encoding` field.'),
    ),
  }),
  v.metadata({ ref: 'MavenFile' }),
)

export type MavenFile = v.InferOutput<typeof MavenFileSchema>

export const MavenRequestPayloadSchema = v.pipe(
  v.object({
    encoding: v.optional(
      v.pipe(
        v.picklist(['plain', 'base64']),
        v.description('the encoding for the manifest files sent.'),
      ),
    ),
    files: v.pipe(
      v.object({
        additional: v.optional(
          v.pipe(
            v.array(v.any()),
            v.description(
              'additional manifest files (if needed), encoded according the the "encoding" field.',
            ),
          ),
        ),
        target: MavenFileSchema,
      }),
      v.description('The manifest files:'),
    ),
  }),
  v.metadata({ ref: 'Maven_request_payload' }),
)

export type MavenRequestPayload = v.InferOutput<typeof MavenRequestPayloadSchema>

export const MembersInAnOrganizationOfAGroupSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'Members_in_an_organization_of_a_group' }),
)

export type MembersInAnOrganizationOfAGroup = v.InferOutput<
  typeof MembersInAnOrganizationOfAGroupSchema
>

export const MembersInOrganizationSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'Members_in_organization' }),
)

export type MembersInOrganization = v.InferOutput<typeof MembersInOrganizationSchema>

export const MonitorGraphSchema = v.pipe(
  v.object({
    nodes: v.pipe(v.array(v.any()), v.description('Array of node objects.')),
    rootNodeId: v.pipe(
      v.string(),
      v.description('Root node id. Note the root node name is used as your project name.'),
    ),
  }),
  v.metadata({ ref: 'MonitorGraph' }),
)

export type MonitorGraph = v.InferOutput<typeof MonitorGraphSchema>

export const MonitorPkgManagerSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description('Package manager name.')),
    repositories: v.optional(
      v.pipe(
        v.array(v.any()),
        v.description(
          'A list of package repositories (i.e. maven-central, or npm) that defaults to the canonical package registry for the given package manager.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'MonitorPkgManager' }),
)

export type MonitorPkgManager = v.InferOutput<typeof MonitorPkgManagerSchema>

export const MonitorDepGraphDataSchema = v.pipe(
  v.object({
    graph: MonitorGraphSchema,
    pkgManager: MonitorPkgManagerSchema,
    pkgs: v.pipe(v.array(v.any()), v.description('Array of package dependencies.')),
    schemaVersion: v.pipe(v.string(), v.description('Snyk DepGraph library schema version.')),
  }),
  v.metadata({ ref: 'MonitorDepGraphData' }),
)

export type MonitorDepGraphData = v.InferOutput<typeof MonitorDepGraphDataSchema>

export const MonitorGraphDependencySchema = v.pipe(
  v.object({ nodeId: v.pipe(v.string(), v.description('Node id unique across the graph.')) }),
  v.metadata({ ref: 'MonitorGraphDependency' }),
)

export type MonitorGraphDependency = v.InferOutput<typeof MonitorGraphDependencySchema>

export const MonitorMetaDataSchema = v.pipe(
  v.partial(
    v.object({
      targetFramework: v.pipe(
        v.string(),
        v.description(
          'Required for a NuGet or Paket DepGraph only. Specify the target framework in your project file using Target Framework Monikers (TFMs). For example, netstandard1.0, netcoreapp1.0 or net452. Test each framework separately if you have multiple defined.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'MonitorMetaData' }),
)

export type MonitorMetaData = v.InferOutput<typeof MonitorMetaDataSchema>

export const MonitorNodeSchema = v.pipe(
  v.object({
    deps: v.optional(
      v.pipe(v.array(v.any()), v.description('An array of package ids this package depends on.')),
    ),
    nodeId: v.pipe(v.string(), v.description('Node id unique across the graph.')),
    pkgId: v.pipe(
      v.string(),
      v.description(
        'Package id reference should match id in pkg array and take the format name@version.',
      ),
    ),
  }),
  v.metadata({ ref: 'MonitorNode' }),
)

export type MonitorNode = v.InferOutput<typeof MonitorNodeSchema>

export const MonitorPackageInfoSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description('Package name.')),
    version: v.pipe(v.string(), v.description('Package version.')),
  }),
  v.metadata({ ref: 'MonitorPackageInfo' }),
)

export type MonitorPackageInfo = v.InferOutput<typeof MonitorPackageInfoSchema>

export const MonitorPackageSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('Unique package identifier, should take the format name@version.'),
    ),
    info: MonitorPackageInfoSchema,
  }),
  v.metadata({ ref: 'MonitorPackage' }),
)

export type MonitorPackage = v.InferOutput<typeof MonitorPackageSchema>

export const MonitorRepositorySchema = v.pipe(
  v.partial(
    v.object({
      alias: v.pipe(
        v.string(),
        v.description(
          "deb, apk and rpm package managers should use an alias to indicate the target Operating System, for example 'debian:10'.",
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'MonitorRepository' }),
)

export type MonitorRepository = v.InferOutput<typeof MonitorRepositorySchema>

export const MoveProjectSchema = v.pipe(v.any(), v.metadata({ ref: 'Move_project' }))

export type MoveProject = v.InferOutput<typeof MoveProjectSchema>

export const MyUserDetailsSchema = v.pipe(v.any(), v.metadata({ ref: 'My_User_Details' }))

export type MyUserDetails = v.InferOutput<typeof MyUserDetailsSchema>

export const NewIssuesNotificationSettingRequestSchema = v.pipe(
  v.object({
    enabled: v.pipe(v.boolean(), v.description('Whether notifications should be sent')),
    issueSeverity: v.pipe(
      v.picklist(['all', 'high']),
      v.description(
        'The severity levels of issues to send notifications for (only applicable for `new-remediations-vulnerabilities` notificationType)',
      ),
    ),
    issueType: v.pipe(
      v.picklist(['all', 'vuln', 'license', 'none']),
      v.description(
        'Filter the types of issue to include in notifications (only applicable for `new-remediations-vulnerabilities` notificationType)',
      ),
    ),
  }),
  v.metadata({ ref: 'New_issues_notification_setting_request' }),
)

export type NewIssuesNotificationSettingRequest = v.InferOutput<
  typeof NewIssuesNotificationSettingRequestSchema
>

export const NodeSchema = v.pipe(
  v.object({
    deps: v.optional(
      v.pipe(v.array(v.any()), v.description('An array of package ids this package depends on.')),
    ),
    nodeId: v.pipe(v.string(), v.description('Node id unique across the graph.')),
    pkgId: v.pipe(
      v.string(),
      v.description(
        'Package id reference should match id in pkg array and take the format name@version.',
      ),
    ),
  }),
  v.metadata({ ref: 'Node' }),
)

export type Node = v.InferOutput<typeof NodeSchema>

export const NotificationSettingResponseSchema = v.pipe(
  v.intersect([
    NewIssuesNotificationSettingRequestSchema,
    v.partial(
      v.object({
        inherited: v.pipe(
          v.boolean(),
          v.description(
            'Whether the setting was found on the requested context directly or inherited from a parent',
          ),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'Notification_setting_response' }),
)

export type NotificationSettingResponse = v.InferOutput<typeof NotificationSettingResponseSchema>

export const NotificationSettingsSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'Notification_settings' }),
)

export type NotificationSettings = v.InferOutput<typeof NotificationSettingsSchema>

export const SimpleNotificationSettingRequestSchema = v.pipe(
  v.object({ enabled: v.pipe(v.boolean(), v.description('Whether notifications should be sent')) }),
  v.metadata({ ref: 'Simple_notification_setting_request' }),
)

export type SimpleNotificationSettingRequest = v.InferOutput<
  typeof SimpleNotificationSettingRequestSchema
>

export const NotificationSettingsRequestSchema = v.pipe(
  v.partial(
    v.object({
      'new-issues-remediations': NewIssuesNotificationSettingRequestSchema,
      'project-imported': SimpleNotificationSettingRequestSchema,
      'test-limit': SimpleNotificationSettingRequestSchema,
      'weekly-report': SimpleNotificationSettingRequestSchema,
    }),
  ),
  v.metadata({ ref: 'Notification_settings_request' }),
)

export type NotificationSettingsRequest = v.InferOutput<typeof NotificationSettingsRequestSchema>

export const SimpleNotificationSettingResponseSchema = v.pipe(
  v.intersect([
    SimpleNotificationSettingRequestSchema,
    v.partial(
      v.object({
        inherited: v.pipe(
          v.boolean(),
          v.description(
            'Whether the setting was found on the requested context directly or inherited from a parent',
          ),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'Simple_notification_setting_response' }),
)

export type SimpleNotificationSettingResponse = v.InferOutput<
  typeof SimpleNotificationSettingResponseSchema
>

export const NotificationSettingsResponseSchema = v.pipe(
  v.partial(
    v.object({
      'new-issues-remediations': NotificationSettingResponseSchema,
      'project-imported': SimpleNotificationSettingResponseSchema,
      'test-limit': SimpleNotificationSettingResponseSchema,
      'weekly-report': SimpleNotificationSettingResponseSchema,
    }),
  ),
  v.metadata({ ref: 'Notification_settings_response' }),
)

export type NotificationSettingsResponse = v.InferOutput<typeof NotificationSettingsResponseSchema>

export const OrgAuditLogsFiltersSchema = v.pipe(
  v.partial(
    v.object({
      filters: v.partial(
        v.object({
          email: v.pipe(
            v.string(),
            v.description(
              "User email address. Will fetch only audit logs originated from this user's actions. Ignored if the userId filter is set.",
            ),
          ),
          event: v.pipe(
            v.picklist([
              'api.access',
              'org.billing.info.edit',
              'org.billing.subscription.edit',
              'org.cloud_config.settings.edit',
              'org.create',
              'org.delete',
              'org.edit',
              'org.ignore_policy.edit',
              'org.integration.create',
              'org.integration.delete',
              'org.integration.edit',
              'org.integration.settings.edit',
              'org.language_settings.edit',
              'org.license_rule.create',
              'org.license_rule.delete',
              'org.license_rule.edit',
              'org.notification_settings.edit',
              'org.policy.edit',
              'org.project.add',
              'org.project.attributes.edit',
              'org.project.delete',
              'org.project.edit',
              'org.project.fix_pr.auto_open',
              'org.project.fix_pr.manual_open',
              'org.project.ignore.create',
              'org.project.ignore.delete',
              'org.project.ignore.edit',
              'org.project.monitor',
              'org.project.pr_check.edit',
              'org.project.remove',
              'org.project.settings.delete',
              'org.project.settings.edit',
              'org.project.stop_monitor',
              'org.project.tag.add',
              'org.project.tag.remove',
              'org.project.test',
              'org.request_access_settings.edit',
              'org.sast_settings.edit',
              'org.service_account.create',
              'org.service_account.delete',
              'org.service_account.edit',
              'org.service_account.membership.upsert',
              'org.settings.feature_flag.edit',
              'org.target.create',
              'org.target.delete',
              'org.user.add',
              'org.user.invite',
              'org.user.invite.accept',
              'org.user.invite.revoke',
              'org.user.invite_link.accept',
              'org.user.invite_link.create',
              'org.user.invite_link.revoke',
              'org.user.leave',
              'org.user.provision.accept',
              'org.user.provision.create',
              'org.user.provision.delete',
              'org.user.remove',
              'org.user.role.create',
              'org.user.role.delete',
              'org.user.role.details.edit',
              'org.user.role.edit',
              'org.user.role.permissions.edit',
              'org.webhook.add',
              'org.webhook.delete',
            ]),
            v.description(
              'Will return only logs for this specific event. Only one of event and excludeEvent may be specified in a request.',
            ),
          ),
          excludeEvent: v.pipe(
            v.picklist([
              'api.access',
              'org.billing.info.edit',
              'org.billing.subscription.edit',
              'org.cloud_config.settings.edit',
              'org.create',
              'org.delete',
              'org.edit',
              'org.ignore_policy.edit',
              'org.integration.create',
              'org.integration.delete',
              'org.integration.edit',
              'org.integration.settings.edit',
              'org.language_settings.edit',
              'org.license_rule.create',
              'org.license_rule.delete',
              'org.license_rule.edit',
              'org.notification_settings.edit',
              'org.policy.edit',
              'org.project.add',
              'org.project.attributes.edit',
              'org.project.delete',
              'org.project.edit',
              'org.project.fix_pr.auto_open',
              'org.project.fix_pr.manual_open',
              'org.project.ignore.create',
              'org.project.ignore.delete',
              'org.project.ignore.edit',
              'org.project.monitor',
              'org.project.pr_check.edit',
              'org.project.remove',
              'org.project.settings.delete',
              'org.project.settings.edit',
              'org.project.stop_monitor',
              'org.project.tag.add',
              'org.project.tag.remove',
              'org.project.test',
              'org.request_access_settings.edit',
              'org.sast_settings.edit',
              'org.service_account.create',
              'org.service_account.delete',
              'org.service_account.edit',
              'org.service_account.membership.upsert',
              'org.settings.feature_flag.edit',
              'org.target.create',
              'org.target.delete',
              'org.user.add',
              'org.user.invite',
              'org.user.invite.accept',
              'org.user.invite.revoke',
              'org.user.invite_link.accept',
              'org.user.invite_link.create',
              'org.user.invite_link.revoke',
              'org.user.leave',
              'org.user.provision.accept',
              'org.user.provision.create',
              'org.user.provision.delete',
              'org.user.remove',
              'org.user.role.create',
              'org.user.role.delete',
              'org.user.role.details.edit',
              'org.user.role.edit',
              'org.user.role.permissions.edit',
              'org.webhook.add',
              'org.webhook.delete',
            ]),
            v.description(
              'Will return logs except logs for this event. Only one of event and excludeEvent may be specified in a request.',
            ),
          ),
          projectId: v.pipe(
            v.string(),
            v.description('Will return only logs for this specific project.'),
          ),
          userId: v.pipe(
            v.string(),
            v.description(
              "User public ID. Will fetch only audit logs originated from this user's actions.",
            ),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'Org_Audit_logs_filters' }),
)

export type OrgAuditLogsFilters = v.InferOutput<typeof OrgAuditLogsFiltersSchema>

export const OrgSettingsRequestSchema = v.pipe(
  v.partial(
    v.object({
      requestAccess: v.pipe(
        v.object({
          enabled: v.pipe(
            v.boolean(),
            v.description('Whether requesting access to the organization is enabled.'),
          ),
        }),
        v.description(
          'Can only be updated if `API_KEY` has edit access to request access settings.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'Org_settings_request' }),
)

export type OrgSettingsRequest = v.InferOutput<typeof OrgSettingsRequestSchema>

export const OrgSettingsResponseSchema = v.pipe(
  v.partial(
    v.object({
      requestAccess: v.pipe(
        v.object({
          enabled: v.pipe(
            v.boolean(),
            v.description('Whether requesting access to the organization is enabled.'),
          ),
        }),
        v.description(
          'Will only be returned if `API_KEY` has read access to request access settings.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'Org_settings_response' }),
)

export type OrgSettingsResponse = v.InferOutput<typeof OrgSettingsResponseSchema>

export const OrganizationLevelAuditLogsSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'Organization_level_audit_logs' }),
)

export type OrganizationLevelAuditLogs = v.InferOutput<typeof OrganizationLevelAuditLogsSchema>

export const OrganizationSettingsSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'Organization_settings' }),
)

export type OrganizationSettings = v.InferOutput<typeof OrganizationSettingsSchema>

export const OrganizationsInAGroupSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'Organizations_in_a_group' }),
)

export type OrganizationsInAGroup = v.InferOutput<typeof OrganizationsInAGroupSchema>

export const PackageInfoSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description('Package name.')),
    version: v.pipe(v.string(), v.description('Package version.')),
  }),
  v.metadata({ ref: 'PackageInfo' }),
)

export type PackageInfo = v.InferOutput<typeof PackageInfoSchema>

export const PackageSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('Unique package identifier, should take the format name@version.'),
    ),
    info: PackageInfoSchema,
  }),
  v.metadata({ ref: 'Package' }),
)

export type Package = v.InferOutput<typeof PackageSchema>

export const PackageLockJsonFileSchema = v.pipe(
  v.partial(
    v.object({
      contents: v.pipe(
        v.string(),
        v.description('The contents of the file, encoded according to the `encoding` field.'),
      ),
    }),
  ),
  v.metadata({ ref: 'PackageLockJsonFile' }),
)

export type PackageLockJsonFile = v.InferOutput<typeof PackageLockJsonFileSchema>

export const PatchSchema = v.pipe(
  v.partial(
    v.object({
      comments: v.array(v.any()),
      id: v.string(),
      modificationTime: v.string(),
      urls: v.pipe(v.array(v.any()), v.description('Links to patch files to fix an issue.')),
      version: v.pipe(
        v.string(),
        v.description('Versions this patch is applicable to, in semver format.'),
      ),
    }),
  ),
  v.metadata({ ref: 'Patch' }),
)

export type Patch = v.InferOutput<typeof PatchSchema>

export const PingSchema = v.pipe(v.any(), v.metadata({ ref: 'Ping' }))

export type Ping = v.InferOutput<typeof PingSchema>

export const ProjectSchema = v.pipe(
  v.partial(
    v.object({
      attributes: ProjectAttributes2Schema,
      branch: v.pipe(v.nullable(v.string()), v.description('The monitored branch (if available)')),
      browseUrl: v.pipe(v.string(), v.description('URL with project overview')),
      created: v.pipe(v.string(), v.description('The date that the project was created on')),
      hostname: v.pipe(
        v.nullable(v.string()),
        v.description('The hostname for a CLI project, null if not set'),
      ),
      id: v.pipe(v.string(), v.description('The project identifier')),
      imageBaseImage: v.pipe(v.string(), v.description('For docker projects shows the base image')),
      imageCluster: v.pipe(
        v.string(),
        v.description('For Kubernetes projects shows the origin cluster name'),
      ),
      imageId: v.pipe(v.string(), v.description('For docker projects shows the ID of the image')),
      imagePlatform: v.pipe(
        v.string(),
        v.description('For docker projects shows the platform of the image'),
      ),
      imageTag: v.pipe(v.string(), v.description('For docker projects shows the tag of the image')),
      importingUser: v.pipe(
        v.partial(
          v.object({
            email: v.pipe(v.string(), v.description('The email of the user.')),
            id: v.pipe(v.string(), v.description('The ID of the user.')),
            name: v.pipe(v.string(), v.description('The name of the user.')),
            username: v.pipe(v.string(), v.description('The username of the user.')),
          }),
        ),
        v.description('The user who imported the project'),
      ),
      isMonitored: v.pipe(
        v.boolean(),
        v.description('Describes if a project is currently monitored or it is de-activated'),
      ),
      issueCountsBySeverity: v.pipe(
        v.partial(
          v.object({
            critical: v.pipe(
              v.number(),
              v.description('Number of critical severity vulnerabilities'),
            ),
            high: v.pipe(v.number(), v.description('Number of high severity vulnerabilities')),
            low: v.pipe(v.number(), v.description('Number of low severity vulnerabilities')),
            medium: v.pipe(v.number(), v.description('Number of medium severity vulnerabilities')),
          }),
        ),
        v.description(
          'Number of known vulnerabilities in the project, not including ignored issues',
        ),
      ),
      lastTestedDate: v.pipe(
        v.string(),
        v.description('The date on which the most recent test was conducted for this project'),
      ),
      name: v.string(),
      origin: v.pipe(v.string(), v.description('The origin the project was added from')),
      owner: v.pipe(
        v.nullable(v.partial(v.object({}))),
        v.description(
          'The user who owns the project, null if not set\n\n{\n    "id": "e713cf94-bb02-4ea0-89d9-613cce0caed2",\n    "name": "example-user@snyk.io",\n    "username": "exampleUser",\n    "email": "example-user@snyk.io"\n}',
        ),
      ),
      readOnly: v.pipe(v.boolean(), v.description('Whether the project is read-only')),
      remediation: v.pipe(
        v.partial(
          v.object({
            patch: v.pipe(
              v.partial(v.object({})),
              v.description(
                'Recommended patches to apply to the project\n\n(object)\n   paths (array) - List of paths to the vulnerable dependency that can be patched',
              ),
            ),
            pin: v.pipe(
              v.partial(v.object({})),
              v.description(
                'Recommended pins to apply to the project (Python only)\n\n(object)\n    + upgradeTo (string, required) - `package@version` to upgrade to\n    + vulns (array[string], required) - List of vulnerability ids that will be fixed as part of this upgrade\n    + isTransitive (boolean) - Describes if the dependency to be pinned is a transitive dependency',
              ),
            ),
            upgrade: v.pipe(
              v.partial(v.object({})),
              v.description(
                'Recommended upgrades to apply to the project\n\n(object)\n    + upgradeTo (string, required) - `package@version` to upgrade to\n    + upgrades (array[string], required) -  List of `package@version` that will be upgraded as part of this upgrade\n    + vulns (array[string], required) - List of vulnerability ids that will be fixed as part of this upgrade',
              ),
            ),
          }),
        ),
        v.description('Remediation data (if available)'),
      ),
      remoteRepoUrl: v.pipe(
        v.string(),
        v.description(
          'The project remote repository url. Only set for projects imported via the Snyk CLI tool.',
        ),
      ),
      tags: v.pipe(v.array(v.any()), v.description('List of applied tags')),
      targetReference: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The identifier for which revision of the resource is scanned by Snyk. For example this may be a branch for SCM project, or a tag for a container image',
        ),
      ),
      testFrequency: v.pipe(
        v.string(),
        v.description(
          "The frequency of automated Snyk re-test. Can be 'daily', 'weekly or 'never'",
        ),
      ),
      totalDependencies: v.pipe(v.number(), v.description('Number of dependencies of the project')),
      type: v.pipe(v.string(), v.description('The package manager of the project')),
    }),
  ),
  v.metadata({ ref: 'Project' }),
)

export type Project = v.InferOutput<typeof ProjectSchema>

export const ProjectAttributesSchema = v.pipe(v.any(), v.metadata({ ref: 'Project_Attributes' }))

export type ProjectAttributes = v.InferOutput<typeof ProjectAttributesSchema>

export const ProjectCountsSchema = v.pipe(
  v.object({
    results: v.pipe(
      v.array(
        v.object({
          count: v.pipe(v.number(), v.description('The number of projects')),
          day: v.pipe(v.string(), v.description('The date in the format `YYYY-MM-DD`')),
        }),
      ),
      v.description('A list of project counts by day'),
    ),
  }),
  v.metadata({ ref: 'Project_Counts' }),
)

export type ProjectCounts = v.InferOutput<typeof ProjectCountsSchema>

export const ProjectCountsFiltersSchema = v.pipe(
  v.partial(
    v.object({
      filters: v.object({
        languages: v.optional(
          v.pipe(v.array(v.any()), v.description('The type of languages to filter the results by')),
        ),
        orgs: v.pipe(
          v.array(v.any()),
          v.description('The list of org IDs to filter the results by'),
        ),
        projects: v.optional(
          v.pipe(
            v.array(v.any()),
            v.description(
              'The list of project IDs to filter the results by, max projects allowed is 1000',
            ),
          ),
        ),
      }),
    }),
  ),
  v.metadata({ ref: 'Project_Counts_Filters' }),
)

export type ProjectCountsFilters = v.InferOutput<typeof ProjectCountsFiltersSchema>

export const ProjectHistorySchema = v.pipe(v.any(), v.metadata({ ref: 'Project_History' }))

export type ProjectHistory = v.InferOutput<typeof ProjectHistorySchema>

export const ProjectIssuePathsSchema = v.pipe(v.any(), v.metadata({ ref: 'Project_Issue_Paths' }))

export type ProjectIssuePaths = v.InferOutput<typeof ProjectIssuePathsSchema>

export const ProjectSnapshotIssuePathsSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'Project_Snapshot_Issue_Paths' }),
)

export type ProjectSnapshotIssuePaths = v.InferOutput<typeof ProjectSnapshotIssuePathsSchema>

export const ProjectCountsOverTimeSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'Project_counts_over_time' }),
)

export type ProjectCountsOverTime = v.InferOutput<typeof ProjectCountsOverTimeSchema>

export const ProjectDependencyGraphSchema = v.pipe(
  v.object({
    depGraph: v.pipe(
      v.object({
        graph: v.pipe(
          v.object({
            nodes: v.optional(
              v.pipe(
                v.array(
                  v.object({
                    deps: v.pipe(
                      v.array(
                        v.object({
                          nodeId: v.pipe(v.string(), v.description('The id of the node')),
                        }),
                      ),
                      v.description('A list of the direct dependencies of the package'),
                    ),
                    nodeId: v.pipe(v.string(), v.description('The internal id of the node')),
                    pkgId: v.pipe(v.string(), v.description('The id of the package')),
                  }),
                ),
                v.description('A list of the first-level packages'),
              ),
            ),
            rootNodeId: v.pipe(v.string(), v.description('The internal id of the root node')),
          }),
          v.description('A directional graph of the packages in the project'),
        ),
        pkgManager: v.pipe(
          v.object({
            name: v.pipe(v.string(), v.description('The name of the package manager')),
            repositories: v.optional(v.array(v.object({ alias: v.string() }))),
            version: v.optional(
              v.pipe(v.string(), v.description('The version of the package manager')),
            ),
          }),
          v.description('The package manager of the project'),
        ),
        pkgs: v.pipe(
          v.array(
            v.object({
              id: v.pipe(v.string(), v.description('The internal id of the package')),
              info: v.object({
                name: v.pipe(v.string(), v.description('The name of the package')),
                version: v.optional(
                  v.pipe(v.string(), v.description('The version of the package')),
                ),
              }),
            }),
          ),
          v.description('A list of dependencies in the project'),
        ),
        schemaVersion: v.pipe(
          v.string(),
          v.description('The scheme version of the depGraph object'),
        ),
      }),
      v.description('The dependency-graph object'),
    ),
  }),
  v.metadata({ ref: 'Project_dependency_graph' }),
)

export type ProjectDependencyGraph = v.InferOutput<typeof ProjectDependencyGraphSchema>

export const ProjectIgnoresSchema = v.pipe(v.any(), v.metadata({ ref: 'Project_ignores' }))

export type ProjectIgnores = v.InferOutput<typeof ProjectIgnoresSchema>

export const ProjectIssuesFiltersSchema = v.pipe(
  v.partial(
    v.object({
      filters: v.partial(
        v.object({
          exploitMaturity: v.pipe(
            v.array(v.any()),
            v.description('The exploit maturity levels of issues to filter the results by'),
          ),
          ignored: v.pipe(
            v.boolean(),
            v.description(
              'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
            ),
          ),
          patched: v.pipe(
            v.boolean(),
            v.description(
              'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched',
            ),
          ),
          priorityScore: v.pipe(
            v.partial(v.object({ max: v.number(), min: v.number() })),
            v.description('Include issues that have a priority score between `min` and `max`'),
          ),
          severities: v.pipe(
            v.array(v.any()),
            v.description('The severity levels of issues to filter the results by'),
          ),
          types: v.pipe(
            v.array(v.any()),
            v.description('The type of issues to filter the results by'),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'Project_issues_filters' }),
)

export type ProjectIssuesFilters = v.InferOutput<typeof ProjectIssuesFiltersSchema>

export const ProjectJiraIssuesSchema = v.pipe(v.any(), v.metadata({ ref: 'Project_jira_issues' }))

export type ProjectJiraIssues = v.InferOutput<typeof ProjectJiraIssuesSchema>

export const ProjectMoveSchema = v.pipe(
  v.partial(
    v.object({
      targetOrgId: v.pipe(
        v.string(),
        v.description(
          'The ID of the organization that the project should be moved to. The API_KEY must have group admin permissions. If the project is moved to a new group, a personal level API key is needed.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'Project_move' }),
)

export type ProjectMove = v.InferOutput<typeof ProjectMoveSchema>

export const ProjectSettingsSchema = v.pipe(
  v.partial(
    v.object({
      autoDepUpgradeEnabled: v.pipe(
        v.boolean(),
        v.description('If set to `true`, Snyk will raise dependency upgrade PRs automatically.'),
      ),
      autoDepUpgradeIgnoredDependencies: v.pipe(
        v.array(v.any()),
        v.description(
          'An array of comma-separated strings with names of dependencies you wish Snyk to ignore to upgrade.',
        ),
      ),
      autoDepUpgradeLimit: v.pipe(
        v.number(),
        v.description('The limit on auto dependency upgrade PRs.'),
      ),
      autoDepUpgradeMinAge: v.pipe(
        v.number(),
        v.description('The age (in days) that an automatic dependency check is valid for'),
      ),
      autoRemediationPrs: AutoRemediationPrsSchema,
      pullRequestAssignment: PullRequestAssignmentSchema,
      pullRequestFailOnAnyVulns: v.pipe(
        v.boolean(),
        v.description(
          'If set to `true`, fail Snyk Test if the repo has any vulnerabilities. Otherwise, fail only when the PR is adding a vulnerable dependency.',
        ),
      ),
      pullRequestFailOnlyForHighSeverity: v.pipe(
        v.boolean(),
        v.description(
          'If set to `true`, fail Snyk Test only for high and critical severity vulnerabilities',
        ),
      ),
      pullRequestTestEnabled: v.pipe(
        v.boolean(),
        v.description('If set to `true`, Snyk Test checks PRs for vulnerabilities.:cq'),
      ),
    }),
  ),
  v.metadata({ ref: 'Project_settings' }),
)

export type ProjectSettings = v.InferOutput<typeof ProjectSettingsSchema>

export const ProjectSnapshotsSchema = v.pipe(
  v.partial(
    v.object({
      snapshots: v.pipe(
        v.array(
          v.object({
            created: v.pipe(v.string(), v.description('The date that the snapshot was taken')),
            id: v.pipe(v.string(), v.description('The snapshot identifier')),
            imageBaseImage: v.optional(v.string()),
            imageId: v.optional(v.string()),
            imagePlatform: v.optional(v.string()),
            imageTag: v.optional(v.string()),
            issueCounts: v.pipe(
              v.partial(
                v.object({
                  license: v.object({
                    critical: v.pipe(
                      v.number(),
                      v.description('Number of critical severity vulnerabilities'),
                    ),
                    high: v.pipe(
                      v.number(),
                      v.description('Number of high severity vulnerabilities'),
                    ),
                    low: v.pipe(
                      v.number(),
                      v.description('Number of low severity vulnerabilities'),
                    ),
                    medium: v.pipe(
                      v.number(),
                      v.description('Number of medium severity vulnerabilities'),
                    ),
                  }),
                  sast: v.object({
                    critical: v.pipe(
                      v.number(),
                      v.description('Number of critical severity vulnerabilities'),
                    ),
                    high: v.pipe(
                      v.number(),
                      v.description('Number of high severity vulnerabilities'),
                    ),
                    low: v.pipe(
                      v.number(),
                      v.description('Number of low severity vulnerabilities'),
                    ),
                    medium: v.pipe(
                      v.number(),
                      v.description('Number of medium severity vulnerabilities'),
                    ),
                  }),
                  vuln: v.object({
                    critical: v.pipe(
                      v.number(),
                      v.description('Number of critical severity vulnerabilities'),
                    ),
                    high: v.pipe(
                      v.number(),
                      v.description('Number of high severity vulnerabilities'),
                    ),
                    low: v.pipe(
                      v.number(),
                      v.description('Number of low severity vulnerabilities'),
                    ),
                    medium: v.pipe(
                      v.number(),
                      v.description('Number of medium severity vulnerabilities'),
                    ),
                  }),
                }),
              ),
              v.description(
                'Number of known vulnerabilities in the project, not including ignored issues',
              ),
            ),
            method: v.optional(
              v.pipe(
                v.picklist(['api', 'cli', 'recurring', 'web', 'web-test', 'wizard']),
                v.description('The method by which this snapshot was created.'),
              ),
            ),
            totalDependencies: v.pipe(
              v.number(),
              v.description('Number of dependencies of the project'),
            ),
          }),
        ),
        v.description(
          "A list of the project's snapshots, ordered according to date (latest first).",
        ),
      ),
      total: v.pipe(v.number(), v.description('The total number of results')),
    }),
  ),
  v.metadata({ ref: 'Project_snapshots' }),
)

export type ProjectSnapshots = v.InferOutput<typeof ProjectSnapshotsSchema>

export const ProjectSnapshotsFiltersSchema = v.pipe(
  v.partial(
    v.object({
      filters: v.partial(
        v.object({
          imageId: v.pipe(
            v.string(),
            v.description('For container projects, filter by the ID of the image'),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'Project_snapshots_filters' }),
)

export type ProjectSnapshotsFilters = v.InferOutput<typeof ProjectSnapshotsFiltersSchema>

export const ProjectTagsSchema = v.pipe(v.any(), v.metadata({ ref: 'Project_tags' }))

export type ProjectTags = v.InferOutput<typeof ProjectTagsSchema>

export const ProjectsFiltersSchema = v.pipe(
  v.partial(
    v.object({
      filters: v.partial(
        v.object({
          attributes: ProjectAttributes2Schema,
          isMonitored: v.pipe(
            v.boolean(),
            v.description(
              'If set to `true`, only include projects which are monitored, if set to `false`, only include projects which are not monitored',
            ),
          ),
          name: v.pipe(
            v.string(),
            v.description(
              'If supplied, only projects that have a name that **starts with** this value will be returned',
            ),
          ),
          origin: v.pipe(
            v.string(),
            v.description(
              'If supplied, only projects that exactly match this origin will be returned',
            ),
          ),
          tags: v.partial(
            v.object({
              includes: v.pipe(
                v.array(v.any()),
                v.description(
                  'A project must have all provided tags in order to be included in the response. A maximum of 3 tags can be supplied.',
                ),
              ),
            }),
          ),
          type: v.pipe(
            v.string(),
            v.description(
              'If supplied, only projects that exactly match this type will be returned',
            ),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'Projects_filters' }),
)

export type ProjectsFilters = v.InferOutput<typeof ProjectsFiltersSchema>

export const ProvisionUserSchema = v.pipe(v.any(), v.metadata({ ref: 'Provision_user' }))

export type ProvisionUser = v.InferOutput<typeof ProvisionUserSchema>

export const RemoveProjectTagSchema = v.pipe(v.any(), v.metadata({ ref: 'Remove_project_tag' }))

export type RemoveProjectTag = v.InferOutput<typeof RemoveProjectTagSchema>

export const RepositorySchema = v.pipe(
  v.partial(
    v.object({
      alias: v.pipe(
        v.string(),
        v.description(
          "deb, apk and rpm package managers should use an alias to indicate the target Operating System, for example 'debian:10'.",
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'Repository' }),
)

export type Repository = v.InferOutput<typeof RepositorySchema>

export const SBTFileSchema = v.pipe(
  v.object({
    contents: v.pipe(
      v.string(),
      v.description('The contents of the file, encoded according to the `encoding` field.'),
    ),
  }),
  v.metadata({ ref: 'SBTFile' }),
)

export type SBTFile = v.InferOutput<typeof SBTFileSchema>

export const SemverObjectSchema = v.pipe(
  v.partial(
    v.object({
      unaffected: v.pipe(
        v.string(),
        v.description(
          'The (semver) range of versions NOT vulnerable to this issue. *Deprecated* and should not be used.',
        ),
      ),
      vulnerable: v.pipe(
        v.string(),
        v.description('The (semver) range of versions vulnerable to this issue.'),
      ),
    }),
  ),
  v.metadata({ ref: 'SemverObject' }),
)

export type SemverObject = v.InferOutput<typeof SemverObjectSchema>

export const TagSchema = v.pipe(
  v.partial(
    v.object({
      key: v.pipe(
        v.string(),
        v.description('Alphanumeric including - and _ with a limit of 30 characters'),
      ),
      value: v.pipe(
        v.string(),
        v.description('Alphanumeric including - and _ with a limit of 50 characters'),
      ),
    }),
  ),
  v.metadata({ ref: 'Tag' }),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagBodySchema = v.pipe(
  v.partial(
    v.object({
      key: v.pipe(v.string(), v.description('Valid tag key.')),
      value: v.pipe(v.string(), v.description('Valid tag value.')),
    }),
  ),
  v.metadata({ ref: 'Tag_body' }),
)

export type TagBody = v.InferOutput<typeof TagBodySchema>

export const TestCountsSchema = v.pipe(
  v.object({
    results: v.pipe(
      v.array(
        v.object({
          count: v.pipe(v.number(), v.description('The number of tests conducted')),
          isPrivate: v.optional(
            v.partial(
              v.object({
                false: v.pipe(
                  v.number(),
                  v.description('The number of tests conducted against public projects'),
                ),
                true: v.pipe(
                  v.number(),
                  v.description('The number of tests conducted against private projects'),
                ),
              }),
            ),
          ),
          issuesPrevented: v.optional(
            v.partial(
              v.object({
                false: v.pipe(
                  v.number(),
                  v.description(
                    'The number of tests that did not prevent issues from being introduced',
                  ),
                ),
                true: v.pipe(
                  v.number(),
                  v.description('The number of tests that prevented issues from being introduced'),
                ),
              }),
            ),
          ),
        }),
      ),
      v.description('A list of test counts'),
    ),
  }),
  v.metadata({ ref: 'Test_Counts' }),
)

export type TestCounts = v.InferOutput<typeof TestCountsSchema>

export const TestCounts2Schema = v.pipe(v.any(), v.metadata({ ref: 'Test_counts' }))

export type TestCounts2 = v.InferOutput<typeof TestCounts2Schema>

export const TestsFiltersSchema = v.pipe(
  v.partial(
    v.object({
      filters: v.object({
        isPrivate: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If set to `true`, only include tests which were conducted against private projects, if set to `false` only include tests which were conducted against public projects',
            ),
          ),
        ),
        issuesPrevented: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If set to `true`, only include tests which prevented issues from being introduced, if set to `false` only include tests which did not prevent issues from being introduced',
            ),
          ),
        ),
        orgs: v.pipe(
          v.array(v.any()),
          v.description('The list of org IDs to filter the results by'),
        ),
        projects: v.optional(
          v.pipe(
            v.array(v.any()),
            v.description(
              'The list of project IDs to filter issues by, max projects allowed is 1000',
            ),
          ),
        ),
      }),
    }),
  ),
  v.metadata({ ref: 'Tests_Filters' }),
)

export type TestsFilters = v.InferOutput<typeof TestsFiltersSchema>

export const TheSnykOrganizationForARequestSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'The_Snyk_organization_for_a_request' }),
)

export type TheSnykOrganizationForARequest = v.InferOutput<
  typeof TheSnykOrganizationForARequestSchema
>

export const UpdateMemberRolesInYourOrganizationSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'Update_member_roles_in_your_organization' }),
)

export type UpdateMemberRolesInYourOrganization = v.InferOutput<
  typeof UpdateMemberRolesInYourOrganizationSchema
>

export const UserDetailsSchema = v.pipe(v.any(), v.metadata({ ref: 'User_Details' }))

export type UserDetails = v.InferOutput<typeof UserDetailsSchema>

export const UserInvitationToOrganizationSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'User_invitation_to_organization' }),
)

export type UserInvitationToOrganization = v.InferOutput<typeof UserInvitationToOrganizationSchema>

export const UserOrganizationNotificationSettingsSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'User_organization_notification_settings' }),
)

export type UserOrganizationNotificationSettings = v.InferOutput<
  typeof UserOrganizationNotificationSettingsSchema
>

export const UserProjectNotificationSettingsSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'User_project_notification_settings' }),
)

export type UserProjectNotificationSettings = v.InferOutput<
  typeof UserProjectNotificationSettingsSchema
>

export const VulnerabilitySchema = v.pipe(
  v.partial(
    v.object({
      CVSSv3: v.pipe(
        v.string(),
        v.description(
          'Common Vulnerability Scoring System (CVSS) provides a way to capture the principal characteristics of a vulnerability, and produce a numerical score reflecting its severity, as well as a textual representation of that score.',
        ),
      ),
      alternativeIds: v.partial(v.object({})),
      creationTime: v.string(),
      credit: v.pipe(v.partial(v.object({})), v.description('The reporter of the vulnerability')),
      cvssScore: v.pipe(v.number(), v.description('CVSS Score.')),
      description: v.pipe(v.string(), v.description('The description of the vulnerability')),
      disclosureTime: v.string(),
      exploitMaturity: v.pipe(
        v.string(),
        v.description(
          'Snyk exploit maturity for this issue. One of: `mature`, `proof-of-concept`, `no-known-exploit` or `no-data`.',
        ),
      ),
      from: v.pipe(
        v.partial(v.object({})),
        v.description('Paths from which the vulnerable package is required in the code base.'),
      ),
      functions: v.pipe(
        v.array(v.any()),
        v.description('List of vulnerable functions inside the vulnerable packages.'),
      ),
      identifiers: v.pipe(
        v.partial(v.object({})),
        v.description('Additional identifiers for this issue (CVE, CWE, etc).'),
      ),
      isPatchable: v.pipe(
        v.boolean(),
        v.description('Is a patch by Snyk available to fix this vulnerability?'),
      ),
      isPinnable: v.pipe(
        v.boolean(),
        v.description('Will pinning this package to a newer version fix the vulnerability?'),
      ),
      isUpgradable: v.pipe(
        v.boolean(),
        v.description('Will upgrading a top-level dependency fix the vulnerability?'),
      ),
      language: v.pipe(v.string(), v.description('The programming language for this package.')),
      modificationTime: v.string(),
      'packageManager `npm`': v.string(),
      packageName: v.pipe(v.string(), v.description('The name of the vulnerable package.')),
      patches: v.pipe(v.array(v.any()), v.description('Patches to fix this issue, by Snyk.')),
      publicationTime: v.string(),
      semver: SemverObjectSchema,
      severity: v.pipe(
        v.string(),
        v.description(
          'Snyk severity for this issue. One of: `critical`, `medium`, `high`, `medium` or `low`.',
        ),
      ),
      title: v.pipe(v.string(), v.description('The title of the vulnerability')),
      upgradePath: v.partial(v.object({})),
    }),
  ),
  v.metadata({ ref: 'Vulnerability' }),
)

export type Vulnerability = v.InferOutput<typeof VulnerabilitySchema>

export const WebhookSchema = v.pipe(v.any(), v.metadata({ ref: 'Webhook' }))

export type Webhook = v.InferOutput<typeof WebhookSchema>

export const WebhookCollectionSchema = v.pipe(v.any(), v.metadata({ ref: 'Webhook_Collection' }))

export type WebhookCollection = v.InferOutput<typeof WebhookCollectionSchema>

export const YarnLockFileSchema = v.pipe(
  v.partial(v.object({ contents: v.string() })),
  v.metadata({ ref: 'YarnLockFile' }),
)

export type YarnLockFile = v.InferOutput<typeof YarnLockFileSchema>

export const ComposerSchema = v.pipe(v.any(), v.metadata({ ref: 'composer' }))

export type Composer = v.InferOutput<typeof ComposerSchema>

export const ComposerRequestPayloadSchema = v.pipe(
  v.object({
    encoding: v.optional(
      v.pipe(
        v.picklist(['plain', 'base64']),
        v.description('the encoding for the manifest files sent.'),
      ),
    ),
    files: v.pipe(
      v.object({
        additional: v.pipe(
          v.array(v.any()),
          v.description('a lockfile encoded according the the "encoding" field.'),
        ),
        target: v.pipe(
          v.partial(v.object({ contents: v.string() })),
          v.description('the `composer.json` file, encoded according the the "encoding" field.'),
        ),
      }),
      v.description('The manifest files:'),
    ),
  }),
  v.metadata({ ref: 'composer_request_payload' }),
)

export type ComposerRequestPayload = v.InferOutput<typeof ComposerRequestPayloadSchema>

export const DepSchema = v.pipe(v.any(), v.metadata({ ref: 'dep' }))

export type Dep = v.InferOutput<typeof DepSchema>

export const GolangdepRequestPayloadSchema = v.pipe(
  v.object({
    encoding: v.optional(
      v.pipe(
        v.picklist(['plain', 'base64']),
        v.description('the encoding for the manifest files sent.'),
      ),
    ),
    files: v.pipe(
      v.object({
        additional: v.pipe(
          v.array(v.any()),
          v.description('a lockfile encoded according the the "encoding" field.'),
        ),
        target: v.pipe(
          v.partial(v.object({ contents: v.string() })),
          v.description('the `Gopkg.toml` file, encoded according the the "encoding" field.'),
        ),
      }),
      v.description('The manifest files:'),
    ),
  }),
  v.metadata({ ref: 'golangdep_request_payload' }),
)

export type GolangdepRequestPayload = v.InferOutput<typeof GolangdepRequestPayloadSchema>

export const GovendorRequestPayloadSchema = v.pipe(
  v.object({
    encoding: v.optional(
      v.pipe(
        v.picklist(['plain', 'base64']),
        v.description('the encoding for the manifest files sent.'),
      ),
    ),
    files: v.pipe(
      v.object({
        target: v.pipe(
          v.partial(v.object({ contents: v.string() })),
          v.description('the `vendor.json` file, encoded according the the "encoding" field.'),
        ),
      }),
      v.description('The manifest files:'),
    ),
  }),
  v.metadata({ ref: 'govendor_request_payload' }),
)

export type GovendorRequestPayload = v.InferOutput<typeof GovendorRequestPayloadSchema>

export const GraphRequestPayloadSchema = v.pipe(
  v.object({ depGraph: DepGraphDataSchema }),
  v.metadata({ ref: 'graph_request_payload' }),
)

export type GraphRequestPayload = v.InferOutput<typeof GraphRequestPayloadSchema>

export const IgnorePathSchema = v.pipe(v.any(), v.metadata({ ref: 'ignorePath' }))

export type IgnorePath = v.InferOutput<typeof IgnorePathSchema>

export const IssueIdSchema = v.pipe(v.any(), v.metadata({ ref: 'issueId' }))

export type IssueId = v.InferOutput<typeof IssueIdSchema>

export const MonitorGraphPayloadSchema = v.pipe(
  v.object({ depGraph: MonitorDepGraphDataSchema, meta: v.optional(MonitorMetaDataSchema) }),
  v.metadata({ ref: 'monitor_graph_payload' }),
)

export type MonitorGraphPayload = v.InferOutput<typeof MonitorGraphPayloadSchema>

export const NpmSchema = v.pipe(v.any(), v.metadata({ ref: 'npm' }))

export type Npm = v.InferOutput<typeof NpmSchema>

export const NpmRequestPayloadSchema = v.pipe(
  v.object({
    encoding: v.optional(
      v.pipe(
        v.picklist(['plain', 'base64']),
        v.description('the encoding for the manifest files sent.'),
      ),
    ),
    files: v.pipe(
      v.object({
        additional: v.optional(
          v.pipe(
            v.array(v.any()),
            v.description(
              'a lockfile can be sent (if needed), encoded according the the "encoding" field.',
            ),
          ),
        ),
        target: v.pipe(
          v.object({
            contents: v.pipe(
              v.string(),
              v.description('the contents of `package.json` as a string.'),
            ),
          }),
          v.description('the `package.json` file, encoded according the the "encoding" field.'),
        ),
      }),
      v.description('The manifest files:'),
    ),
  }),
  v.metadata({ ref: 'npm_request_payload' }),
)

export type NpmRequestPayload = v.InferOutput<typeof NpmRequestPayloadSchema>

export const PipSchema = v.pipe(v.any(), v.metadata({ ref: 'pip' }))

export type Pip = v.InferOutput<typeof PipSchema>

export const PipRequestPayloadSchema = v.pipe(
  v.object({
    encoding: v.optional(
      v.pipe(
        v.picklist(['plain', 'base64']),
        v.description('the encoding for the manifest files sent.'),
      ),
    ),
    files: v.pipe(
      v.object({
        target: v.pipe(
          v.object({
            contents: v.pipe(
              v.string(),
              v.description(
                'the contents of `requirements.txt` as a string, encoded according to `encoding` above.',
              ),
            ),
          }),
          v.description('the `requirements.txt` file, encoded according the the "encoding" field.'),
        ),
      }),
      v.description('The manifest files:'),
    ),
  }),
  v.metadata({ ref: 'pip_request_payload' }),
)

export type PipRequestPayload = v.InferOutput<typeof PipRequestPayloadSchema>

export const RubygemsSchema = v.pipe(v.any(), v.metadata({ ref: 'rubygems' }))

export type Rubygems = v.InferOutput<typeof RubygemsSchema>

export const RubygemsRequestPayloadSchema = v.pipe(
  v.object({
    encoding: v.optional(
      v.pipe(
        v.picklist(['plain', 'base64']),
        v.description('the encoding for the manifest files sent.'),
      ),
    ),
    files: v.pipe(
      v.object({
        target: v.pipe(
          v.object({
            contents: v.pipe(
              v.string(),
              v.description('the contents of `Gemfile.lock` as a string.'),
            ),
          }),
          v.description('the `Gemfile.lock` file, encoded according the the "encoding" field.'),
        ),
      }),
      v.description('The manifest files:'),
    ),
  }),
  v.metadata({ ref: 'rubygems_request_payload' }),
)

export type RubygemsRequestPayload = v.InferOutput<typeof RubygemsRequestPayloadSchema>

export const SbtSchema = v.pipe(v.any(), v.metadata({ ref: 'sbt' }))

export type Sbt = v.InferOutput<typeof SbtSchema>

export const SbtRequestPayloadSchema = v.pipe(
  v.object({
    encoding: v.optional(
      v.pipe(
        v.picklist(['plain', 'base64']),
        v.description('the encoding for the manifest files sent.'),
      ),
    ),
    files: v.pipe(v.object({ target: SBTFileSchema }), v.description('The manifest files:')),
  }),
  v.metadata({ ref: 'sbt_request_payload' }),
)

export type SbtRequestPayload = v.InferOutput<typeof SbtRequestPayloadSchema>

export const VendorSchema = v.pipe(v.any(), v.metadata({ ref: 'vendor' }))

export type Vendor = v.InferOutput<typeof VendorSchema>

export const YarnSchema = v.pipe(v.any(), v.metadata({ ref: 'yarn' }))

export type Yarn = v.InferOutput<typeof YarnSchema>

export const YarnRequestPayloadSchema = v.pipe(
  v.object({
    encoding: v.optional(
      v.pipe(
        v.picklist(['plain', 'base64']),
        v.description('the encoding for the manifest files sent.'),
      ),
    ),
    files: v.pipe(
      v.object({
        additional: v.optional(
          v.pipe(
            v.array(v.any()),
            v.description(
              'a lockfile can be sent (if needed), encoded according the the "encoding" field.',
            ),
          ),
        ),
        target: v.pipe(
          v.object({
            contents: v.pipe(
              v.string(),
              v.description('the contents of `package.json` as a string.'),
            ),
          }),
          v.description('the `package.json` file, encoded according the the "encoding" field.'),
        ),
      }),
      v.description('The manifest files:'),
    ),
  }),
  v.metadata({ ref: 'yarn_request_payload' }),
)

export type YarnRequestPayload = v.InferOutput<typeof YarnRequestPayloadSchema>

export const AddATagToAProjectBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        v.pipe(
          v.partial(
            v.object({
              key: v.pipe(
                v.string(),
                v.description('Alphanumeric including - and _ with a limit of 30 characters'),
              ),
              value: v.pipe(
                v.string(),
                v.description('Alphanumeric including - and _ with a limit of 50 characters'),
              ),
            }),
          ),
          v.metadata({ examples: [{ key: 'example-tag-key', value: 'example-tag-value' }] }),
        ),
      ),
    },
  },
}
export const GetLatestIssueCountsBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        v.pipe(
          v.partial(
            v.object({
              filters: v.object({
                fixable: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'If set to `true`, only include issues which are fixable, if set to `false`, only include issues which are not fixable. An issue is fixable if it is either upgradable, patchable or pinnable. Also see isUpgradable, isPatchable and isPinnable filters.',
                    ),
                  ),
                ),
                ignored: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
                    ),
                  ),
                ),
                isPatchable: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'If set to `true`, only include issues which are patchable, if set to `false`, only include issues which are not patchable',
                    ),
                  ),
                ),
                isPinnable: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'If set to `true`, only include issues which are pinnable, if set to `false`, only include issues which are not pinnable',
                    ),
                  ),
                ),
                isUpgradable: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'If set to `true`, only include issues which are upgradable, if set to `false`, only include issues which are not upgradable',
                    ),
                  ),
                ),
                languages: v.optional(
                  v.pipe(
                    v.array(v.any()),
                    v.description('The type of languages to filter the results by'),
                  ),
                ),
                orgs: v.pipe(
                  v.any(),
                  v.description('The list of org IDs to filter the results by'),
                ),
                patched: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched',
                    ),
                  ),
                ),
                priorityScore: v.optional(
                  v.pipe(
                    v.partial(v.object({ max: v.number(), min: v.number() })),
                    v.description('The priority score ranging between 0-1000'),
                  ),
                ),
                projects: v.optional(
                  v.pipe(
                    v.any(),
                    v.description(
                      'The list of project IDs to filter issues by, max projects allowed is 1000',
                    ),
                  ),
                ),
                severity: v.optional(
                  v.pipe(
                    v.array(v.any()),
                    v.description('The severity levels of issues to filter the results by'),
                  ),
                ),
                types: v.optional(
                  v.pipe(
                    v.array(v.any()),
                    v.description('The type of issues to filter the results by'),
                  ),
                ),
              }),
            }),
          ),
          v.metadata({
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
          }),
        ),
      ),
    },
  },
}
export const GetLatestProjectCountsBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        v.pipe(
          v.partial(
            v.object({
              filters: v.object({
                languages: v.optional(
                  v.pipe(
                    v.array(v.any()),
                    v.description('The type of languages to filter the results by'),
                  ),
                ),
                orgs: v.pipe(
                  v.any(),
                  v.description('The list of org IDs to filter the results by'),
                ),
                projects: v.optional(
                  v.pipe(
                    v.any(),
                    v.description(
                      'The list of project IDs to filter the results by, max projects allowed is 1000',
                    ),
                  ),
                ),
              }),
            }),
          ),
          v.metadata({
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
          }),
        ),
      ),
    },
  },
}
export const GetListOfLatestIssuesBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        v.pipe(
          v.partial(
            v.object({
              filters: v.object({
                exploitMaturity: v.optional(
                  v.pipe(
                    v.array(v.any()),
                    v.description('The exploit maturity levels of issues to filter the results by'),
                  ),
                ),
                fixable: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'If set to `true`, only include issues which are fixable, if set to `false`, only include issues which are not fixable. An issue is fixable if it is either upgradable, patchable or pinnable. Also see isUpgradable, isPatchable and isPinnable filters.',
                    ),
                  ),
                ),
                identifier: v.optional(
                  v.pipe(
                    v.string(),
                    v.description('Search term to filter issue name by, or an exact CVE or CWE'),
                  ),
                ),
                ignored: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
                    ),
                  ),
                ),
                isFixed: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'If set to `true`, only include issues which are fixed, if set to `false`, only include issues which are not fixed',
                    ),
                  ),
                ),
                isPatchable: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'If set to `true`, only include issues which are patchable, if set to `false`, only include issues which are not patchable',
                    ),
                  ),
                ),
                isPinnable: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'If set to `true`, only include issues which are pinnable, if set to `false`, only include issues which are not pinnable',
                    ),
                  ),
                ),
                isUpgradable: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'If set to `true`, only include issues which are upgradable, if set to `false`, only include issues which are not upgradable',
                    ),
                  ),
                ),
                issues: v.optional(
                  v.pipe(v.any(), v.description('The list of issue IDs to filter issues by')),
                ),
                languages: v.optional(
                  v.pipe(
                    v.array(v.any()),
                    v.description('The type of languages to filter the results by'),
                  ),
                ),
                orgs: v.pipe(
                  v.any(),
                  v.description('The list of org IDs to filter the results by'),
                ),
                patched: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched',
                    ),
                  ),
                ),
                priorityScore: v.optional(
                  v.pipe(
                    v.partial(v.object({ max: v.number(), min: v.number() })),
                    v.description('The priority score ranging between 0-1000'),
                  ),
                ),
                projects: v.optional(
                  v.pipe(
                    v.any(),
                    v.description(
                      'The list of project IDs to filter issues by, max projects allowed is 1000',
                    ),
                  ),
                ),
                severity: v.optional(
                  v.pipe(
                    v.array(v.any()),
                    v.description('The severity levels of issues to filter the results by'),
                  ),
                ),
                types: v.optional(
                  v.pipe(
                    v.array(v.any()),
                    v.description('The type of issues to filter the results by'),
                  ),
                ),
              }),
            }),
          ),
          v.metadata({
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
          }),
        ),
      ),
    },
  },
}
export const ListAllAggregatedIssuesBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        v.pipe(
          v.partial(
            v.object({
              filters: v.partial(
                v.object({
                  exploitMaturity: v.pipe(
                    v.array(v.any()),
                    v.description(
                      'The exploit maturity levels of issues to filter the results by (Non-IaC projects only)',
                    ),
                  ),
                  ignored: v.pipe(
                    v.boolean(),
                    v.description(
                      'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
                    ),
                  ),
                  patched: v.pipe(
                    v.boolean(),
                    v.description(
                      'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched (Non-IaC projects only)',
                    ),
                  ),
                  priority: v.pipe(
                    v.partial(
                      v.object({
                        score: v.pipe(
                          v.partial(v.object({ max: v.number(), min: v.number() })),
                          v.description(
                            'Include issues where the priority score is between min and max',
                          ),
                        ),
                      }),
                    ),
                    v.description('The priority to filter the issues by (Non-IaC projects only)'),
                  ),
                  severities: v.pipe(
                    v.array(v.any()),
                    v.description('The severity levels of issues to filter the results by'),
                  ),
                  types: v.pipe(
                    v.array(v.any()),
                    v.description(
                      'The type of issues to filter the results by (Non-IaC projects only)',
                    ),
                  ),
                }),
              ),
              includeDescription: v.pipe(
                v.boolean(),
                v.description(
                  "If set to `true`, Include issue's description, if set to `false` (by default), it won't (Non-IaC projects only)",
                ),
              ),
              includeIntroducedThrough: v.pipe(
                v.boolean(),
                v.description(
                  "If set to `true`, Include issue's introducedThrough, if set to `false` (by default), it won't. It's for container only projects (Non-IaC projects only)",
                ),
              ),
            }),
          ),
          v.metadata({
            examples: [{ includeDescription: false, includeIntroducedThrough: false }],
          }),
        ),
      ),
    },
  },
}
export const ModifyOrganizationNotificationSettingsBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        v.pipe(
          v.partial(
            v.object({
              'new-issues-remediations': v.object({
                enabled: v.pipe(v.boolean(), v.description('Whether notifications should be sent')),
                issueSeverity: v.pipe(
                  v.picklist(['all', 'high']),
                  v.description(
                    'The severity levels of issues to send notifications for (only applicable for `new-remediations-vulnerabilities` notificationType)',
                  ),
                ),
                issueType: v.pipe(
                  v.picklist(['all', 'vuln', 'license', 'none']),
                  v.description(
                    'Filter the types of issue to include in notifications (only applicable for `new-remediations-vulnerabilities` notificationType)',
                  ),
                ),
              }),
              'project-imported': v.object({
                enabled: v.pipe(v.boolean(), v.description('Whether notifications should be sent')),
              }),
              'test-limit': v.object({
                enabled: v.pipe(v.boolean(), v.description('Whether notifications should be sent')),
              }),
              'weekly-report': v.object({
                enabled: v.pipe(v.boolean(), v.description('Whether notifications should be sent')),
              }),
            }),
          ),
          v.metadata({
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
          }),
        ),
      ),
    },
  },
}

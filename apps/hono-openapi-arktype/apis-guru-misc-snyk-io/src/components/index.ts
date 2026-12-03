import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ASpecificEntitlementByOrganizationSchema = type('unknown').configure({
  ref: 'A_specific_entitlement_by_organization',
})

export type ASpecificEntitlementByOrganization =
  typeof ASpecificEntitlementByOrganizationSchema.infer

export const ActivateAnIndividualProjectSchema = type('unknown').configure({
  ref: 'Activate_an_individual_project',
})

export type ActivateAnIndividualProject = typeof ActivateAnIndividualProjectSchema.infer

export const AddMemberBodySchema = type({
  'role?': type('string').describe('The role of the user, "admin" or "collaborator".'),
  'userId?': type('string').describe('The id of the user.'),
}).configure({ ref: 'Add_member_body' })

export type AddMemberBody = typeof AddMemberBodySchema.infer

export const AggregatedProjectSnapshotIssuesSchema = type('unknown').configure({
  ref: 'Aggregated_Project_Snapshot_Issues',
})

export type AggregatedProjectSnapshotIssues = typeof AggregatedProjectSnapshotIssuesSchema.infer

export const AggregatedProjectIssuesSchema = type('unknown').configure({
  ref: 'Aggregated_Project_issues',
})

export type AggregatedProjectIssues = typeof AggregatedProjectIssuesSchema.infer

export const AggregatedProjectIssues2Schema = type({
  'issues?': type(
    type({
      'fixInfo?': type({
        'fixedIn?': type('unknown[]').describe(
          'The set of versions in which this issue has been fixed. If the issue spanned multiple versions (i.e. `1.x` and `2.x`) then there will be multiple `fixedIn` entries',
        ),
        'isFixable?': type('boolean').describe(
          "Whether all of the issue's paths are fixable. Paths that are already patched are not considered fixable unless they have an alternative remediation (e.g. pinning or upgrading). An upgrade path where the only changes are in transitive dependencies is only considered fixable if the package manager supports it.",
        ),
        'isPartiallyFixable?': type('boolean').describe(
          "Whether any of the issue's paths can be fixed. Paths that are already patched are not considered fixable unless they have an alternative remediation (e.g. pinning or upgrading).  An upgrade path where the only changes are in transitive dependencies is only considered fixable if the package manager supports it.",
        ),
        'isPatchable?': type('boolean').describe("Whether all the of issue's paths are patchable"),
        'isPinnable?': type('boolean').describe(
          'Whether the issue can be fixed by pinning a transitive',
        ),
        'isUpgradable?': type('boolean').describe(
          "Whether all of the issue's paths are upgradable",
        ),
        'nearestFixedInVersion?': type('string').describe(
          'Nearest version which includes a fix for the issue. This is populated for container projects only.',
        ),
      }).describe(
        'Information about fix/upgrade/pinnable options for the issue (Non-IaC projects only)',
      ),
      id: type('string').describe('The identifier of the issue'),
      'ignoreReasons?': type('unknown[]').describe('The list of reasons why the issue was ignored'),
      'introducedThrough?': type('unknown[]').describe(
        'The list of what introduced the issue (it is available only for container project with Dockerfile)',
      ),
      isIgnored: type('boolean').describe('Whether the issue has been ignored'),
      isPatched: type('boolean').describe(
        'Whether the issue has been patched (Non-IaC projects only)',
      ),
      issueData: type({
        'CVSSv3?': type('string').describe(
          'The CVSS v3 string that signifies how the CVSS score was calculated (Non-IaC projects only)',
        ),
        'credit?': type('unknown[]').describe(
          'The list of people responsible for first uncovering or reporting the issue (Non-IaC projects only)',
        ),
        'cvssScore?': type('number').describe(
          'The CVSS score that results from running the CVSSv3 string (Non-IaC projects only)',
        ),
        'description?': 'string',
        'disclosureTime?': type('string').describe(
          'The date that the vulnerability was first disclosed',
        ),
        exploitMaturity: type('string').describe('The exploit maturity of the issue'),
        id: type('string').describe('The identifier of the issue'),
        'identifiers?': type({
          'CVE?': type('unknown[]').describe('Common Vulnerability Enumeration identifiers'),
          'CWE?': type('unknown[]').describe('Common Weakness Enumeration identifiers'),
          'OSVDB?': type('unknown[]').describe(
            'Identifiers assigned by the Open Source Vulnerability Database (OSVDB)',
          ),
        }).describe('External identifiers assigned to the issue (Non-IaC projects only)'),
        'isMaliciousPackage?': type('boolean').describe(
          'Whether the issue is intentional, indicating a malicious package',
        ),
        'language?': type('string').describe('The language of the issue (Non-IaC projects only)'),
        'nearestFixedInVersion?': type('string').describe(
          'Nearest version which includes a fix for the issue. This is populated for container projects only. (Non-IaC projects only)',
        ),
        originalSeverity: type('string').describe(
          'The original severity status of the issue, as retrieved from Snyk Vulnerability database, before policies are applied',
        ),
        'patches?': type('unknown[]').describe(
          'A list of patches available for the given issue (Non-IaC projects only)',
        ),
        path: type('string').describe(
          'Path to the resource property violating the policy within the scanned project. (IaC projects only)',
        ),
        'publicationTime?': type('string').describe(
          'The date that the vulnerability was first published by Snyk (Non-IaC projects only)',
        ),
        'semver?': type({
          'unaffected?': type('string').describe('The ranges that are unaffected by the issue'),
          'vulnerable?': type('unknown[]').describe(
            'The ranges that are vulnerable to the issue. May be an array or a string.',
          ),
        }).describe(
          'The ranges that are vulnerable and unaffected by the issue (Non-IaC projects only)',
        ),
        severity: type('string').describe(
          'The severity status of the issue, after policies are applied',
        ),
        title: type('string').describe('The issue title'),
        url: type('string').describe('URL to a page containing information about the issue'),
        violatedPolicyPublicId: type('string').describe(
          'The ID of the violated policy in the issue (IaC projects only)',
        ),
      }).describe('The details of the issue'),
      issueType: type('string').describe(
        "type of the issue ('vuln', 'license' or 'configuration')",
      ),
      'links?': type({
        'paths?': type('string').describe(
          'The URL for the dependency paths that introduce this issue',
        ),
      }).describe('Onward links from this record (Non-IaC projects only)'),
      pkgName: type('string').describe('The package name (Non-IaC projects only)'),
      pkgVersions: type('string[]').describe(
        'List of affected package versions (Non-IaC projects only)',
      ),
      'priority?': type({
        'factors?': type('unknown[]').describe(
          'The list of factors that contributed to the priority of the issue',
        ),
        'score?': type('number').describe('The priority score of the issue'),
      }).describe('Information about the priority of the issue (Non-IaC projects only)'),
    }),
  )
    .array()
    .describe('An array of identified issues'),
}).configure({ ref: 'Aggregated_project_issues' })

export type AggregatedProjectIssues2 = typeof AggregatedProjectIssues2Schema.infer

export const AggregatedProjectIssuesFiltersSchema = type({
  'filters?': type({
    'exploitMaturity?': type('unknown[]').describe(
      'The exploit maturity levels of issues to filter the results by (Non-IaC projects only)',
    ),
    'ignored?': type('boolean').describe(
      'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
    ),
    'patched?': type('boolean').describe(
      'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched (Non-IaC projects only)',
    ),
    'priority?': type({
      'score?': type({ 'max?': 'number', 'min?': 'number' }).describe(
        'Include issues where the priority score is between min and max',
      ),
    }).describe('The priority to filter the issues by (Non-IaC projects only)'),
    'severities?': type('unknown[]').describe(
      'The severity levels of issues to filter the results by',
    ),
    'types?': type('unknown[]').describe(
      'The type of issues to filter the results by (Non-IaC projects only)',
    ),
  }),
  'includeDescription?': type('boolean').describe(
    "If set to `true`, Include issue's description, if set to `false` (by default), it won't (Non-IaC projects only)",
  ),
  'includeIntroducedThrough?': type('boolean').describe(
    "If set to `true`, Include issue's introducedThrough, if set to `false` (by default), it won't. It's for container only projects (Non-IaC projects only)",
  ),
}).configure({ ref: 'Aggregated_project_issues_filters' })

export type AggregatedProjectIssuesFilters = typeof AggregatedProjectIssuesFiltersSchema.infer

export const AllIgnoresSchema = type({
  issueId: type('unknown[]').describe('The issue ID that should be ignored.'),
}).configure({ ref: 'All_ignores' })

export type AllIgnores = typeof AllIgnoresSchema.infer

export const AllJiraIssuesSchema = type({
  issueId: type('unknown[]').describe('The issue ID and relating jira issue.'),
}).configure({ ref: 'All_jira_issues' })

export type AllJiraIssues = typeof AllJiraIssuesSchema.infer

export const AllProjectsSchema = type('unknown').configure({ ref: 'All_projects' })

export type AllProjects = typeof AllProjectsSchema.infer

export const AssignmentTypeSchema = type("'auto' | 'manual'").configure({ ref: 'AssignmentType' })

export type AssignmentType = typeof AssignmentTypeSchema.infer

export const AutoRemediationPrsSchema = type({
  'backlogPrsEnabled?': type('boolean').describe(
    'If true, allows automatic remediation of newly identified issues, or older issues where a fix has been identified',
  ),
  'freshPrsEnabled?': type('boolean').describe(
    'If true, allows automatic remediation of prioritized backlog issues',
  ),
  'usePatchRemediation?': type('boolean').describe('If true, allows using patched remediation'),
}).configure({ ref: 'AutoRemediationPrs' })

export type AutoRemediationPrs = typeof AutoRemediationPrsSchema.infer

export const BrokerSettingsSchema = type({ 'enabled?': 'boolean' }).configure({
  ref: 'BrokerSettings',
})

export type BrokerSettings = typeof BrokerSettingsSchema.infer

export const ComposerLockSchema = type({ 'contents?': 'string' }).configure({ ref: 'ComposerLock' })

export type ComposerLock = typeof ComposerLockSchema.infer

export const CreateOrganizationSchema = type('unknown').configure({ ref: 'Create_organization' })

export type CreateOrganization = typeof CreateOrganizationSchema.infer

export const CreateOrganizationsBodySchema = type({
  'groupId?': type('string').describe(
    'The group ID. The `API_KEY` must have access to this group.',
  ),
  name: type('string').describe('The name of the new organization'),
  'sourceOrgId?': type('string').describe(
    'The id of an organization to copy settings from.\n\nIf provided, this organization must be associated with the same group.\n\nThe items that will be copied are: \nSource control integrations (GitHub, GitLab, BitBucket)\n\\+ Container registries integrations (ACR, Docker Hub, ECR, GCR)\n\\+ Container orchestrators integrations (Kubernetes)\n\\+ PaaS and Serverless Integrations (Heroku, AWS Lambda)\n\\+ Notification integrations (Slack, Jira)\n\\+ Policies\n\\+ Ignore settings\n\\+ Language settings\n\\+ Infrastructure as Code settings\n\\+ Snyk Code settings\n\nThe following will not be copied across:\nService accounts\n\\+ Members\n\\+ Projects\n\\+ Notification preferences',
  ),
}).configure({ ref: 'Create_organizations_body' })

export type CreateOrganizationsBody = typeof CreateOrganizationsBodySchema.infer

export const DeactivateAnIndividualProjectSchema = type('unknown').configure({
  ref: 'Deactivate_an_individual_project',
})

export type DeactivateAnIndividualProject = typeof DeactivateAnIndividualProjectSchema.infer

export const DeleteTagFromGroupSchema = type('unknown').configure({ ref: 'Delete_Tag_From_Group' })

export type DeleteTagFromGroup = typeof DeleteTagFromGroupSchema.infer

export const DeleteTagBodySchema = type({
  'force?': type('boolean').describe('force delete tag that has entities (default is `false`).'),
  'key?': type('string').describe('Valid tag key.'),
  'value?': type('string').describe('Valid tag value.'),
}).configure({ ref: 'Delete_tag_body' })

export type DeleteTagBody = typeof DeleteTagBodySchema.infer

export const DepGraphSchema = type('unknown').configure({ ref: 'DepGraph' })

export type DepGraph = typeof DepGraphSchema.infer

export const GraphSchema = type({
  nodes: type('unknown[]').describe('Array of node objects.'),
  rootNodeId: type('string').describe('Root node id.'),
}).configure({ ref: 'Graph' })

export type Graph = typeof GraphSchema.infer

export const PkgManagerSchema = type({
  name: type('string').describe('Package manager name.'),
  'repositories?': type('unknown[]').describe(
    'A list of package repositories (i.e. maven-central, or npm) that defaults to the canonical package registry for the given package manager.',
  ),
}).configure({ ref: 'PkgManager' })

export type PkgManager = typeof PkgManagerSchema.infer

export const DepGraphDataSchema = type({
  graph: GraphSchema,
  pkgManager: PkgManagerSchema,
  pkgs: type('unknown[]').describe('Array of package dependencies.'),
  schemaVersion: type('string').describe('Snyk DepGraph library schema version.'),
}).configure({ ref: 'DepGraphData' })

export type DepGraphData = typeof DepGraphDataSchema.infer

export const DepGraph2Schema = type('unknown').configure({ ref: 'Dep_Graph' })

export type DepGraph2 = typeof DepGraph2Schema.infer

export const DependenciesSchema = type({
  results: type(
    type({
      'copyright?': type('unknown[]').describe('The copyright notices for the package'),
      'dependenciesWithIssues?': type('unknown[]').describe(
        'The identifiers of dependencies with issues that are depended upon as a result of this dependency',
      ),
      'deprecatedVersions?': type('unknown[]').describe(
        'The numbers for those versions that are marked as deprecated',
      ),
      'firstPublishedDate?': type('string').describe(
        'The timestamp for when the specified package was first published.',
      ),
      id: type('string').describe('The identifier of the package'),
      'isDeprecated?': type('boolean').describe(
        'True if the latest version of the package is marked as deprecated; False otherwise.',
      ),
      'issuesCritical?': type('number').describe(
        'The number of critical severity issues in this dependency',
      ),
      'issuesHigh?': type('number').describe(
        'The number of high severity issues in this dependency',
      ),
      'issuesLow?': type('number').describe('The number of low severity issues in this dependency'),
      'issuesMedium?': type('number').describe(
        'The number of medium severity issues in this dependency',
      ),
      'latestVersion?': type('string').describe(
        'The latest version available for the specified package',
      ),
      'latestVersionPublishedDate?': type('string').describe(
        'The timestamp for when the latest version of the specified package was published.',
      ),
      licenses: type(
        type({
          id: type('string').describe('The identifier of the license'),
          license: type('string').describe('The type of the license'),
          title: type('string').describe('The title of the license'),
        }),
      )
        .array()
        .describe('The licenses of the dependency'),
      name: type('string').describe('The name of the package'),
      projects: type(
        type({
          id: type('string').describe('The identifier of the project'),
          name: type('string').describe('The name of the project'),
        }),
      )
        .array()
        .describe('The projects which depend on the dependency'),
      type: type('string').describe('The package type of the dependency'),
      version: type('string').describe('The version of the package'),
    }),
  )
    .array()
    .describe('A list of issues'),
  'total?': type('number').describe('The number of results returned'),
}).configure({ ref: 'Dependencies' })

export type Dependencies = typeof DependenciesSchema.infer

export const DependenciesByOrganizationSchema = type('unknown').configure({
  ref: 'Dependencies_by_organization',
})

export type DependenciesByOrganization = typeof DependenciesByOrganizationSchema.infer

export const DependenciesFiltersSchema = type({
  'filters?': type({
    'depStatus?': type('string').describe(
      'Status of the dependency. Requires reporting entitlement. Options: `deprecated` - Include only deprecated packages; `notDeprecated` - Include all packages that are not marked as deprecated; `any` - Include all packages (default)',
    ),
    'dependencies?': type('unknown[]').describe(
      'The list of dependency IDs to filter the results by (i.e amdefine@1.0.1 or org.javassist:javassist@3.18.1-GA)',
    ),
    'languages?': type('unknown[]').describe('The type of languages to filter the results by'),
    'licenses?': type('unknown[]').describe('The list of license IDs to filter the results by'),
    'projects?': type('unknown[]').describe('The list of project IDs to filter the results by'),
    'severity?': type('unknown[]').describe('The severities to filter the results by'),
  }),
}).configure({ ref: 'Dependencies_filters' })

export type DependenciesFilters = typeof DependenciesFiltersSchema.infer

export const EntitlementsByOrganizationSchema = type('unknown').configure({
  ref: 'Entitlements_by_organization',
})

export type EntitlementsByOrganization = typeof EntitlementsByOrganizationSchema.infer

export const ErrorResponseSchema = type({
  code: type('number').describe('The error response code'),
  error: type({
    'innerErrors?': type('unknown[]').describe(
      'A list of additional reasons why the error occurred',
    ),
    name: type('string').describe('A descriptive message of the error'),
  }),
  ok: 'boolean',
}).configure({ ref: 'Error_Response' })

export type ErrorResponse = typeof ErrorResponseSchema.infer

export const FunctionIdSchema = type({
  'className??': type('string').describe('Class name (Java only).'),
  'filePath??': type('string').describe('Path to file (Javascript only).'),
  'functionName?': type('string').describe('Function name.'),
}).configure({ ref: 'FunctionId' })

export type FunctionId = typeof FunctionIdSchema.infer

export const FunctionSchema = type({
  'functionId?': FunctionIdSchema,
  'version?': type('unknown[]').describe('Versions this function relates to.'),
}).configure({ ref: 'Function' })

export type Function = typeof FunctionSchema.infer

export const GoPkgLockSchema = type({ 'contents?': 'string' }).configure({ ref: 'GoPkgLock' })

export type GoPkgLock = typeof GoPkgLockSchema.infer

export const GradleSchema = type('unknown').configure({ ref: 'Gradle' })

export type Gradle = typeof GradleSchema.infer

export const GradleFileSchema = type({
  contents: type('string').describe(
    'The contents of the file, encoded according to the `encoding` field.',
  ),
}).configure({ ref: 'GradleFile' })

export type GradleFile = typeof GradleFileSchema.infer

export const GradleRequestPayloadSchema = type({
  'encoding?': type("'plain' | 'base64'").describe('the encoding for the manifest files sent.'),
  files: type({ target: GradleFileSchema }).describe('The manifest files:'),
}).configure({ ref: 'Gradle_request_payload' })

export type GradleRequestPayload = typeof GradleRequestPayloadSchema.infer

export const GraphDependencySchema = type({
  nodeId: type('string').describe('Node id unique across the graph.'),
}).configure({ ref: 'GraphDependency' })

export type GraphDependency = typeof GraphDependencySchema.infer

export const GroupLevelAuditLogsSchema = type('unknown').configure({
  ref: 'Group_level_audit_logs',
})

export type GroupLevelAuditLogs = typeof GroupLevelAuditLogsSchema.infer

export const GroupSettingsSchema = type({
  'requestAccess?': type({
    enabled: type('boolean').describe(
      'Choose whether a user may request access to Snyk orgs in this group that they are not a member of.',
    ),
  }).describe('Can only be updated if `API_KEY` has edit access to request access settings.'),
  'sessionLength?': type('number').describe(
    'The new session length for the group in minutes. This must be an integer between 1 and 43200 (30 days). Setting this value to null will result in this group inheriting from the global default of 30 days.',
  ),
}).configure({ ref: 'Group_settings' })

export type GroupSettings = typeof GroupSettingsSchema.infer

export const GroupsAuditLogsFiltersSchema = type({
  'filters?': type({
    'email?': type('string').describe(
      "User email address. Will fetch only audit logs originated from this user's actions. Ignored if the userId filter is set.",
    ),
    'event?': type
      .enumerated(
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
      )
      .describe(
        'Will return only logs for this specific event. Only one of event and excludeEvent may be specified in a request.',
      ),
    'excludeEvent?': type
      .enumerated(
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
      )
      .describe(
        'Will return logs except logs for this event. Only one of event and excludeEvent may be specified in a request.',
      ),
    'projectId?': type('string').describe('Will return only logs for this specific project.'),
    'userId?': type('string').describe(
      "User public ID. Will fetch only audit logs originated from this user's actions.",
    ),
  }),
}).configure({ ref: 'Groups_Audit_logs_filters' })

export type GroupsAuditLogsFilters = typeof GroupsAuditLogsFiltersSchema.infer

export const IgnoreSchema = type({
  ignorePath: type({
    'created?': type('string').describe('The timestamp that the issue was ignored.'),
    'disregardIfFixable?': type('boolean').describe(
      'Only ignore the issue if no upgrade or patch is available.',
    ),
    'expires?': type('string').describe('The timestamp that the issue will no longer be ignored.'),
    'ignoredBy?': type({
      email: type('string').describe('The email of the person who ignored the issue.'),
      'id?': type('string').describe('The user ID of the person who ignored the issue.'),
      name: type('string').describe('The name of the person who ignored the issue.'),
    }).describe('The person who ignored the issue.'),
    'reason?': type('string').describe('The reason that the issue was ignored.'),
    'reasonType?': type("'not-vulnerable' | 'wont-fix' | 'temporary-ignore'").describe(
      'The classification of the ignore.',
    ),
  }).describe('The path that should be ignored. Wildcards can be specified with a `*`.'),
}).configure({ ref: 'Ignore' })

export type Ignore = typeof IgnoreSchema.infer

export const IgnoreRuleSchema = type({
  disregardIfFixable: type('boolean').describe(
    'Only ignore the issue if no upgrade or patch is available.',
  ),
  'expires?': type('string').describe('The timestamp that the issue will no longer be ignored.'),
  'ignorePath?': type('string').describe(
    'The path to ignore (default is `*` which represents all paths).',
  ),
  'reason?': type('string').describe('The reason that the issue was ignored.'),
  reasonType: type("'not-vulnerable' | 'wont-fix' | 'temporary-ignore'").describe(
    'The classification of the ignore.',
  ),
}).configure({ ref: 'Ignore_rule' })

export type IgnoreRule = typeof IgnoreRuleSchema.infer

export const IgnoreRulesSchema = type('unknown[]').configure({ ref: 'Ignore_rules' })

export type IgnoreRules = typeof IgnoreRulesSchema.infer

export const IgnoredIssuesSchema = type('unknown').configure({ ref: 'Ignored_issues' })

export type IgnoredIssues = typeof IgnoredIssuesSchema.infer

export const IgnoresSchema = type('unknown[]').configure({ ref: 'Ignores' })

export type Ignores = typeof IgnoresSchema.infer

export const ImportSchema = type('unknown').configure({ ref: 'Import' })

export type Import = typeof ImportSchema.infer

export const ImportJobSchema = type('unknown').configure({ ref: 'Import_job' })

export type ImportJob = typeof ImportJobSchema.infer

export const IndividualProjectSchema = type('unknown').configure({ ref: 'Individual_project' })

export type IndividualProject = typeof IndividualProjectSchema.infer

export const IntegrationSchema = type('unknown').configure({ ref: 'Integration' })

export type Integration = typeof IntegrationSchema.infer

export const IntegrationCredentialsSchema = type({}).configure({ ref: 'IntegrationCredentials' })

export type IntegrationCredentials = typeof IntegrationCredentialsSchema.infer

export const IntegrationTypeSchema = type
  .enumerated(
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
  )
  .configure({ ref: 'IntegrationType' })

export type IntegrationType = typeof IntegrationTypeSchema.infer

export const IntegrationAuthenticationSchema = type('unknown').configure({
  ref: 'Integration_authentication',
})

export type IntegrationAuthentication = typeof IntegrationAuthenticationSchema.infer

export const IntegrationBrokerTokenProvisioningSchema = type('unknown').configure({
  ref: 'Integration_broker_token_provisioning',
})

export type IntegrationBrokerTokenProvisioning =
  typeof IntegrationBrokerTokenProvisioningSchema.infer

export const IntegrationBrokerTokenSwitchingSchema = type('unknown').configure({
  ref: 'Integration_broker_token_switching',
})

export type IntegrationBrokerTokenSwitching = typeof IntegrationBrokerTokenSwitchingSchema.infer

export const IntegrationByTypeSchema = type('unknown').configure({ ref: 'Integration_by_type' })

export type IntegrationByType = typeof IntegrationByTypeSchema.infer

export const IntegrationCloningSchema = type('unknown').configure({ ref: 'Integration_cloning' })

export type IntegrationCloning = typeof IntegrationCloningSchema.infer

export const PullRequestAssignmentSchema = type({
  'assignees?': type('unknown[]').describe(
    "an array of usernames that have contributed to the organization's project(s).",
  ),
  'enabled?': type('boolean').describe(
    "if the organization's project(s) will assign Snyk pull requests.",
  ),
  'type?': AssignmentTypeSchema,
}).configure({ ref: 'PullRequestAssignment' })

export type PullRequestAssignment = typeof PullRequestAssignmentSchema.infer

export const IntegrationSettingsSchema = type({
  'autoDepUpgradeEnabled?': type('boolean').describe('Defines if the functionality is enabled'),
  'autoDepUpgradeIgnoredDependencies?': type('unknown[]').describe(
    'A list of strings defining what dependencies should be ignored',
  ),
  'autoDepUpgradeLimit?': type('number').describe(
    'A limit on how many automatic dependency upgrade PRs can be opened simultaneously',
  ),
  'autoDepUpgradeMinAge?': type('number').describe(
    'The age (in days) that an automatic dependency check is valid for',
  ),
  'autoRemediationPrs?': type({
    'backlogPrsEnabled?': type('boolean').describe(
      'If true, allows automatic remediation of prioritized backlog issues',
    ),
    'freshPrsEnabled?': type('boolean').describe(
      'If true, allows automatic remediation of newly identified issues, or older issues where a fix has been identified',
    ),
    'usePatchRemediation?': type('boolean').describe('If true, allows using patched remediation'),
  }).describe('Defines automatic remediation policies'),
  'dockerfileSCMEnabled?': type('boolean').describe(
    'If true, will automatically detect and scan Dockerfiles in your Git repositories, surface base image vulnerabilities and recommend possible fixes',
  ),
  'manualRemediationPrs?': type({
    'usePatchRemediation?': type('boolean').describe('If true, allows using patched remediation'),
  }).describe('Defines manual remediation policies'),
  'pullRequestAssignment?': PullRequestAssignmentSchema,
  'pullRequestFailOnAnyVulns?': type('boolean').describe(
    'If an opened PR should fail to be validated if any vulnerable dependencies have been detected',
  ),
  'pullRequestFailOnlyForHighSeverity?': type('boolean').describe(
    'If an opened PR only should fail its validation if any dependencies are marked as being of high severity',
  ),
  'pullRequestTestEnabled?': type('boolean').describe('If opened PRs should be tested'),
}).configure({ ref: 'Integration_settings' })

export type IntegrationSettings = typeof IntegrationSettingsSchema.infer

export const IntegrationsSchema = type({
  'key?': type('string').describe('The name of an integration'),
  'value?': type('string').describe('Alphanumeric UUID including - with a limit of 36 characters'),
}).configure({ ref: 'Integrations' })

export type Integrations = typeof IntegrationsSchema.infer

export const IntegrationsBodySchema = type({}).configure({ ref: 'Integrations_body' })

export type IntegrationsBody = typeof IntegrationsBodySchema.infer

export const IssueCountsSchema = type({
  results: type(
    type({
      count: type('number').describe('The number of issues'),
      day: type('string').describe('The date in the format `YYYY-MM-DD`'),
      'fixable?': type({
        'false?': type('number').describe('The number of non-fixable issues'),
        'true?': type('number').describe('The number of fixable issues'),
      }),
      'severity?': type({
        'critical?': type('number').describe('The number of critical severity issues'),
        'high?': type('number').describe('The number of high severity issues'),
        'low?': type('number').describe('The number of low severity issues'),
        'medium?': type('number').describe('The number of medium severity issues'),
      }),
    }),
  )
    .array()
    .describe('A list of issue counts by day'),
}).configure({ ref: 'Issue_Counts' })

export type IssueCounts = typeof IssueCountsSchema.infer

export const PriorityScoreSchema = type({ 'max?': 'number', 'min?': 'number' }).configure({
  ref: 'PriorityScore',
})

export type PriorityScore = typeof PriorityScoreSchema.infer

export const IssueCountsFiltersSchema = type({
  'filters?': type({
    'fixable?': type('boolean').describe(
      'If set to `true`, only include issues which are fixable, if set to `false`, only include issues which are not fixable. An issue is fixable if it is either upgradable, patchable or pinnable. Also see isUpgradable, isPatchable and isPinnable filters.',
    ),
    'ignored?': type('boolean').describe(
      'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
    ),
    'isPatchable?': type('boolean').describe(
      'If set to `true`, only include issues which are patchable, if set to `false`, only include issues which are not patchable',
    ),
    'isPinnable?': type('boolean').describe(
      'If set to `true`, only include issues which are pinnable, if set to `false`, only include issues which are not pinnable',
    ),
    'isUpgradable?': type('boolean').describe(
      'If set to `true`, only include issues which are upgradable, if set to `false`, only include issues which are not upgradable',
    ),
    'languages?': type('unknown[]').describe('The type of languages to filter the results by'),
    orgs: type('unknown[]').describe('The list of org IDs to filter the results by'),
    'patched?': type('boolean').describe(
      'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched',
    ),
    'priorityScore?': PriorityScoreSchema,
    'projects?': type('unknown[]').describe(
      'The list of project IDs to filter issues by, max projects allowed is 1000',
    ),
    'severity?': type('unknown[]').describe(
      'The severity levels of issues to filter the results by',
    ),
    'types?': type('unknown[]').describe('The type of issues to filter the results by'),
  }),
}).configure({ ref: 'Issue_Counts_Filters' })

export type IssueCountsFilters = typeof IssueCountsFiltersSchema.infer

export const IssueCountsOverTimeSchema = type('unknown').configure({
  ref: 'Issue_counts_over_time',
})

export type IssueCountsOverTime = typeof IssueCountsOverTimeSchema.infer

export const IssuePathsSchema = type({
  'links?': type({
    'last?': type('string').describe('The URL of the last page of paths for the issue'),
    'next?': type('string').describe(
      'The URL of the next page of paths for the issue, if not on the last page',
    ),
    'prev?': type('string').describe(
      'The URL of the previous page of paths for the issue, if not on the first page',
    ),
  }).describe('Onward links from this record'),
  'paths?': type(
    type(
      type({
        'fixVersion?': type('string').describe(
          'The version to upgrade the package to in order to resolve the issue. This will only appear on the first element of the path, and only if the issue can be fixed by upgrading packages. Note that if the fix requires upgrading transitive dependencies, `fixVersion` will be the same as `version`.',
        ),
        'name?': type('string').describe('The package name'),
        'version?': type('string').describe('The package version'),
      }),
    ).array(),
  )
    .array()
    .describe('A list of the dependency paths that introduce the issue'),
  'snapshotId?': type('string').describe(
    'The identifier of the snapshot for which the paths have been found',
  ),
  'total?': type('number').describe('The total number of results'),
}).configure({ ref: 'Issue_paths' })

export type IssuePaths = typeof IssuePathsSchema.infer

export const IssuesSchema = type({
  results: type(
    type({
      'fixedDate?': type('string').describe('The date that the issue was fixed'),
      introducedDate: type('string').describe(
        'The date that the issue was introduced into the project',
      ),
      isFixed: type('boolean').describe('Whether the issue has been fixed'),
      issue: type({
        'CVSSv3?': type('string').describe(
          'The CVSS v3 string that signifies how the CVSS score was calculated (not applicable to licenses)',
        ),
        'credit?': type('unknown[]').describe(
          'The list of people responsible for first uncovering or reporting the issue (not applicable to licenses)',
        ),
        'cvssScore?': type('number').describe(
          'The CVSS score that results from running the CVSSv3 string (not applicable to licenses)',
        ),
        'disclosureTime?': type('string').describe(
          'The date that the vulnerability was first disclosed (not applicable to licenses)',
        ),
        exploitMaturity: type('string').describe('The exploit maturity of the issue'),
        id: type('string').describe('The identifier of the issue'),
        'identifiers?': type({
          'CVE?': type('unknown[]').describe('Common Vulnerability Enumeration identifiers'),
          'CWE?': type('unknown[]').describe('Common Weakness Enumeration identifiers'),
          'OSVDB?': type('unknown[]').describe(
            'Identifiers assigned by the Open Source Vulnerability Database (OSVDB)',
          ),
        }).describe('External identifiers assigned to the issue (not applicable to licenses)'),
        'ignored?': type('unknown[]').describe(
          'The list of ignore rules that were applied to the issue (only present if issue was ignored and no `groupBy` in the API request)',
        ),
        'isIgnored?': type('boolean').describe(
          'Whether the issue has been ignored (only present if there is no `groupBy` in the API request)',
        ),
        'isPatchable?': type('boolean').describe('Whether the issue can be patched'),
        'isPatched?': type('boolean').describe(
          'Whether the issue has been patched (not applicable to licenses and only present if there is no `groupBy` in the API request)',
        ),
        'isPinnable?': type('boolean').describe('Whether the issue can be pinned'),
        'isUpgradable?': type('boolean').describe(
          'Whether the issue can be fixed by upgrading to a later version of the dependency',
        ),
        'jiraIssueUrl?': type('string').describe(
          'The link to the Jira issue attached to the vulnerability',
        ),
        'language?': type('string').describe('The language of the issue'),
        originalSeverity: type('string').describe(
          'The original severity status of the issue, as retrieved from Snyk Vulnerability database, before policies are applied',
        ),
        package: type('string').describe('The name of the package that the issue relates to'),
        'packageManager?': type('string').describe('The package manager of the issue'),
        'patches?': type('unknown[]').describe(
          'A list of patches available for the given issue (not applicable to licenses)',
        ),
        'priorityScore?': type('number').describe('The priority score ranging between 0-1000'),
        'publicationTime?': type('string').describe(
          'The date that the vulnerability was first published by Snyk (not applicable to licenses)',
        ),
        'semver?': type({
          'unaffected?': type('string').describe('The ranges that are unaffected by the issue'),
          'vulnerable?': type('unknown[]').describe('The ranges that are vulnerable to the issue'),
        }).describe('The ranges that are vulnerable and unaffected by the issue'),
        severity: type('string').describe(
          'The severity status of the issue, after policies are applied',
        ),
        title: type('string').describe('The issue title'),
        type: type('string').describe('The issue type, can be "vuln", "license"'),
        'uniqueSeveritiesList?': type('unknown[]').describe(
          'A list of all severities in issue per projects',
        ),
        url: type('string').describe('URL to a page containing information about the issue'),
        version: type('string').describe('The version of the package that the issue relates to'),
      }),
      'patchedDate?': type('string').describe('The date that the issue was patched'),
    }),
  )
    .array()
    .describe('A list of issues'),
  total: type('number').describe('The total number of results found'),
}).configure({ ref: 'Issues' })

export type Issues = typeof IssuesSchema.infer

export const IssuesFiltersSchema = type({
  'filters?': type({
    'exploitMaturity?': type('unknown[]').describe(
      'The exploit maturity levels of issues to filter the results by',
    ),
    'fixable?': type('boolean').describe(
      'If set to `true`, only include issues which are fixable, if set to `false`, only include issues which are not fixable. An issue is fixable if it is either upgradable, patchable or pinnable. Also see isUpgradable, isPatchable and isPinnable filters.',
    ),
    'identifier?': type('string').describe(
      'Search term to filter issue name by, or an exact CVE or CWE',
    ),
    'ignored?': type('boolean').describe(
      'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
    ),
    'isFixed?': type('boolean').describe(
      'If set to `true`, only include issues which are fixed, if set to `false`, only include issues which are not fixed',
    ),
    'isPatchable?': type('boolean').describe(
      'If set to `true`, only include issues which are patchable, if set to `false`, only include issues which are not patchable',
    ),
    'isPinnable?': type('boolean').describe(
      'If set to `true`, only include issues which are pinnable, if set to `false`, only include issues which are not pinnable',
    ),
    'isUpgradable?': type('boolean').describe(
      'If set to `true`, only include issues which are upgradable, if set to `false`, only include issues which are not upgradable',
    ),
    'issues?': type('unknown[]').describe('The list of issue IDs to filter issues by'),
    'languages?': type('unknown[]').describe('The type of languages to filter the results by'),
    orgs: type('unknown[]').describe('The list of org IDs to filter the results by'),
    'patched?': type('boolean').describe(
      'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched',
    ),
    'priorityScore?': PriorityScoreSchema,
    'projects?': type('unknown[]').describe(
      'The list of project IDs to filter issues by, max projects allowed is 1000',
    ),
    'severity?': type('unknown[]').describe(
      'The severity levels of issues to filter the results by',
    ),
    'types?': type('unknown[]').describe('The type of issues to filter the results by'),
  }),
}).configure({ ref: 'Issues_Filters' })

export type IssuesFilters = typeof IssuesFiltersSchema.infer

export const JiraIssueSchema = type({
  'jiraIssue?': type({
    'id?': type('string').describe('The id of the issue in Jira.'),
    'key?': type('string').describe('The key of the issue in Jira.'),
  }).describe('The details about the jira issue.'),
}).configure({ ref: 'Jira_issue' })

export type JiraIssue = typeof JiraIssueSchema.infer

export const JiraIssueRequestSchema = type({
  'fields?': type({
    'issuetype?': type({}).describe(
      'See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/#api-rest-api-3-issue-post for details of what to send as fields.',
    ),
    'project?': type({}).describe(
      'See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/#api-rest-api-3-issue-post for details of what to send as fields.',
    ),
    'summary?': type('string').describe(
      'See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/#api-rest-api-3-issue-post for details of what to send as fields.',
    ),
  }),
}).configure({ ref: 'Jira_issue_request' })

export type JiraIssueRequest = typeof JiraIssueRequestSchema.infer

export const LatestIssuesSchema = type('unknown').configure({ ref: 'Latest_Issues' })

export type LatestIssues = typeof LatestIssuesSchema.infer

export const LatestIssueCountsSchema = type('unknown').configure({ ref: 'Latest_issue_counts' })

export type LatestIssueCounts = typeof LatestIssueCountsSchema.infer

export const LatestProjectCountsSchema = type('unknown').configure({ ref: 'Latest_project_counts' })

export type LatestProjectCounts = typeof LatestProjectCountsSchema.infer

export const LicensesSchema = type({
  results: type(
    type({
      dependencies: type(
        type({
          id: type('string').describe('The identifier of the package'),
          name: type('string').describe('The name of the package'),
          packageManager: type('string').describe('The package manager of the dependency'),
          version: type('string').describe('The version of the package'),
        }),
      )
        .array()
        .describe('The dependencies of projects in the organization which have the license'),
      id: type('string').describe('The identifier of the license'),
      'instructions?': type('string').describe('Custom instructions assigned to this license'),
      projects: type(
        type({
          id: type('string').describe('The identifier of the project'),
          name: type('string').describe('The name of the project'),
        }),
      )
        .array()
        .describe('The projects which contain the license'),
      'severity?': type("'none' | 'high' | 'medium' | 'low'").describe(
        'The severity assigned to this license',
      ),
    }),
  )
    .array()
    .describe('A list of licenses'),
  'total?': type('number').describe('The number of results returned'),
}).configure({ ref: 'Licenses' })

export type Licenses = typeof LicensesSchema.infer

export const LicensesByOrganizationSchema = type('unknown').configure({
  ref: 'Licenses_by_organization',
})

export type LicensesByOrganization = typeof LicensesByOrganizationSchema.infer

export const LicensesFiltersSchema = type({
  'filters?': type({
    'dependencies?': type('unknown[]').describe(
      'The list of dependency IDs to filter the results by',
    ),
    'languages?': type('unknown[]').describe('The type of languages to filter the results by'),
    'licenses?': type('unknown[]').describe('The list of license IDs to filter the results by'),
    'projects?': type('unknown[]').describe('The list of project IDs to filter the results by'),
    'severity?': type('unknown[]').describe('The severities to filter the results by'),
  }),
}).configure({ ref: 'Licenses_filters' })

export type LicensesFilters = typeof LicensesFiltersSchema.infer

export const ListAllOrganizationsInAGroupSchema = type('unknown').configure({
  ref: 'List_all_organizations_in_a_group',
})

export type ListAllOrganizationsInAGroup = typeof ListAllOrganizationsInAGroupSchema.infer

export const ProjectAttributes2Schema = type({
  'criticality?': 'unknown[]',
  'environment?': 'unknown[]',
  'lifecycle?': 'unknown[]',
}).configure({ ref: 'Project_attributes' })

export type ProjectAttributes2 = typeof ProjectAttributes2Schema.infer

export const ProjectWithoutRemediationSchema = type({
  'attributes?': ProjectAttributes2Schema,
  'branch?': type('string | null').describe('The monitored branch (if available)'),
  'browseUrl?': type('string').describe('URL with project overview'),
  'created?': type('string').describe('The date that the project was created on'),
  'id?': type('string').describe('The project identifier'),
  'imageBaseImage?': type('string').describe('For docker projects shows the base image'),
  'imageCluster?': type('string').describe('For Kubernetes projects shows the origin cluster name'),
  'imageId?': type('string').describe('For docker projects shows the ID of the image'),
  'imagePlatform?': type('string').describe('For docker projects shows the platform of the image'),
  'imageTag?': type('string').describe('For docker projects shows the tag of the image'),
  'importingUser?': type({
    'email?': type('string').describe('The email of the user.'),
    'id?': type('string').describe('The ID of the user.'),
    'name?': type('string').describe('The name of the user.'),
    'username?': type('string').describe('The username of the user.'),
  }).describe('The user who imported the project'),
  'isMonitored?': type('boolean').describe(
    'Describes if a project is currently monitored or it is de-activated',
  ),
  'issueCountsBySeverity?': type({
    'critical?': type('number').describe('Number of critical severity vulnerabilities'),
    'high?': type('number').describe('Number of high severity vulnerabilities'),
    'low?': type('number').describe('Number of low severity vulnerabilities'),
    'medium?': type('number').describe('Number of medium severity vulnerabilities'),
  }).describe('Number of known vulnerabilities in the project, not including ignored issues'),
  'lastTestedDate?': type('string').describe(
    'The date on which the most recent test was conducted for this project',
  ),
  'name?': 'string',
  'origin?': type('string').describe('The origin the project was added from'),
  'owner?': type(type({}))
    .or('null')
    .describe(
      'The user who owns the project, null if not set\n\n{\n    "id": "e713cf94-bb02-4ea0-89d9-613cce0caed2",\n    "name": "example-user@snyk.io",\n    "username": "exampleUser",\n    "email": "example-user@snyk.io"\n}',
    ),
  'readOnly?': type('boolean').describe('Whether the project is read-only'),
  'remoteRepoUrl?': type('string').describe(
    'The project remote repository url. Only set for projects imported via the Snyk CLI tool.',
  ),
  'tags?': type('unknown[]').describe('List of applied tags'),
  'targetReference?': type('string | null').describe(
    'The identifier for which revision of the resource is scanned by Snyk. For example this may be a branch for SCM project, or a tag for a container image',
  ),
  'testFrequency?': type('string').describe(
    "The frequency of automated Snyk re-test. Can be 'daily', 'weekly or 'never'",
  ),
  'totalDependencies?': type('number').describe('Number of dependencies of the project'),
  'type?': type('string').describe('The package manager of the project'),
}).configure({ ref: 'Project_without_remediation' })

export type ProjectWithoutRemediation = typeof ProjectWithoutRemediationSchema.infer

export const ListAllProjectsSchema = type({
  'org?': type({ 'id?': type('string').describe('The identifier of the org'), 'name?': 'string' }),
  'projects?': type(ProjectWithoutRemediationSchema).array().describe("A list of org's projects"),
}).configure({ ref: 'List_all_projects' })

export type ListAllProjects = typeof ListAllProjectsSchema.infer

export const ListAllRolesInAGroupSchema = type('unknown').configure({
  ref: 'List_all_roles_in_a_group',
})

export type ListAllRolesInAGroup = typeof ListAllRolesInAGroupSchema.infer

export const ListAllTagsInAGroupSchema = type('unknown').configure({
  ref: 'List_all_tags_in_a_group',
})

export type ListAllTagsInAGroup = typeof ListAllTagsInAGroupSchema.infer

export const ListMembersInAGroupSchema = type('unknown').configure({
  ref: 'List_members_in_a_group',
})

export type ListMembersInAGroup = typeof ListMembersInAGroupSchema.infer

export const ManageOrganizationSchema = type('unknown').configure({ ref: 'Manage_organization' })

export type ManageOrganization = typeof ManageOrganizationSchema.infer

export const ManageRolesInOrganizationSchema = type('unknown').configure({
  ref: 'Manage_roles_in_organization',
})

export type ManageRolesInOrganization = typeof ManageRolesInOrganizationSchema.infer

export const MavenSchema = type('unknown').configure({ ref: 'Maven' })

export type Maven = typeof MavenSchema.infer

export const MavenAdditionalFileSchema = type({
  contents: type('string').describe(
    'The contents of the file, encoded according to the `encoding` field.',
  ),
}).configure({ ref: 'MavenAdditionalFile' })

export type MavenAdditionalFile = typeof MavenAdditionalFileSchema.infer

export const MavenFileSchema = type({
  contents: type('string').describe(
    'The contents of the file, encoded according to the `encoding` field.',
  ),
}).configure({ ref: 'MavenFile' })

export type MavenFile = typeof MavenFileSchema.infer

export const MavenRequestPayloadSchema = type({
  'encoding?': type("'plain' | 'base64'").describe('the encoding for the manifest files sent.'),
  files: type({
    'additional?': type('unknown[]').describe(
      'additional manifest files (if needed), encoded according the the "encoding" field.',
    ),
    target: MavenFileSchema,
  }).describe('The manifest files:'),
}).configure({ ref: 'Maven_request_payload' })

export type MavenRequestPayload = typeof MavenRequestPayloadSchema.infer

export const MembersInAnOrganizationOfAGroupSchema = type('unknown').configure({
  ref: 'Members_in_an_organization_of_a_group',
})

export type MembersInAnOrganizationOfAGroup = typeof MembersInAnOrganizationOfAGroupSchema.infer

export const MembersInOrganizationSchema = type('unknown').configure({
  ref: 'Members_in_organization',
})

export type MembersInOrganization = typeof MembersInOrganizationSchema.infer

export const MonitorGraphSchema = type({
  nodes: type('unknown[]').describe('Array of node objects.'),
  rootNodeId: type('string').describe(
    'Root node id. Note the root node name is used as your project name.',
  ),
}).configure({ ref: 'MonitorGraph' })

export type MonitorGraph = typeof MonitorGraphSchema.infer

export const MonitorPkgManagerSchema = type({
  name: type('string').describe('Package manager name.'),
  'repositories?': type('unknown[]').describe(
    'A list of package repositories (i.e. maven-central, or npm) that defaults to the canonical package registry for the given package manager.',
  ),
}).configure({ ref: 'MonitorPkgManager' })

export type MonitorPkgManager = typeof MonitorPkgManagerSchema.infer

export const MonitorDepGraphDataSchema = type({
  graph: MonitorGraphSchema,
  pkgManager: MonitorPkgManagerSchema,
  pkgs: type('unknown[]').describe('Array of package dependencies.'),
  schemaVersion: type('string').describe('Snyk DepGraph library schema version.'),
}).configure({ ref: 'MonitorDepGraphData' })

export type MonitorDepGraphData = typeof MonitorDepGraphDataSchema.infer

export const MonitorGraphDependencySchema = type({
  nodeId: type('string').describe('Node id unique across the graph.'),
}).configure({ ref: 'MonitorGraphDependency' })

export type MonitorGraphDependency = typeof MonitorGraphDependencySchema.infer

export const MonitorMetaDataSchema = type({
  'targetFramework?': type('string').describe(
    'Required for a NuGet or Paket DepGraph only. Specify the target framework in your project file using Target Framework Monikers (TFMs). For example, netstandard1.0, netcoreapp1.0 or net452. Test each framework separately if you have multiple defined.',
  ),
}).configure({ ref: 'MonitorMetaData' })

export type MonitorMetaData = typeof MonitorMetaDataSchema.infer

export const MonitorNodeSchema = type({
  'deps?': type('unknown[]').describe('An array of package ids this package depends on.'),
  nodeId: type('string').describe('Node id unique across the graph.'),
  pkgId: type('string').describe(
    'Package id reference should match id in pkg array and take the format name@version.',
  ),
}).configure({ ref: 'MonitorNode' })

export type MonitorNode = typeof MonitorNodeSchema.infer

export const MonitorPackageInfoSchema = type({
  name: type('string').describe('Package name.'),
  version: type('string').describe('Package version.'),
}).configure({ ref: 'MonitorPackageInfo' })

export type MonitorPackageInfo = typeof MonitorPackageInfoSchema.infer

export const MonitorPackageSchema = type({
  id: type('string').describe('Unique package identifier, should take the format name@version.'),
  info: MonitorPackageInfoSchema,
}).configure({ ref: 'MonitorPackage' })

export type MonitorPackage = typeof MonitorPackageSchema.infer

export const MonitorRepositorySchema = type({
  'alias?': type('string').describe(
    "deb, apk and rpm package managers should use an alias to indicate the target Operating System, for example 'debian:10'.",
  ),
}).configure({ ref: 'MonitorRepository' })

export type MonitorRepository = typeof MonitorRepositorySchema.infer

export const MoveProjectSchema = type('unknown').configure({ ref: 'Move_project' })

export type MoveProject = typeof MoveProjectSchema.infer

export const MyUserDetailsSchema = type('unknown').configure({ ref: 'My_User_Details' })

export type MyUserDetails = typeof MyUserDetailsSchema.infer

export const NewIssuesNotificationSettingRequestSchema = type({
  enabled: type('boolean').describe('Whether notifications should be sent'),
  issueSeverity: type("'all' | 'high'").describe(
    'The severity levels of issues to send notifications for (only applicable for `new-remediations-vulnerabilities` notificationType)',
  ),
  issueType: type("'all' | 'vuln' | 'license' | 'none'").describe(
    'Filter the types of issue to include in notifications (only applicable for `new-remediations-vulnerabilities` notificationType)',
  ),
}).configure({ ref: 'New_issues_notification_setting_request' })

export type NewIssuesNotificationSettingRequest =
  typeof NewIssuesNotificationSettingRequestSchema.infer

export const NodeSchema = type({
  'deps?': type('unknown[]').describe('An array of package ids this package depends on.'),
  nodeId: type('string').describe('Node id unique across the graph.'),
  pkgId: type('string').describe(
    'Package id reference should match id in pkg array and take the format name@version.',
  ),
}).configure({ ref: 'Node' })

export type Node = typeof NodeSchema.infer

export const NotificationSettingResponseSchema = type(NewIssuesNotificationSettingRequestSchema)
  .and(
    type({
      'inherited?': type('boolean').describe(
        'Whether the setting was found on the requested context directly or inherited from a parent',
      ),
    }),
  )
  .configure({ ref: 'Notification_setting_response' })

export type NotificationSettingResponse = typeof NotificationSettingResponseSchema.infer

export const NotificationSettingsSchema = type('unknown').configure({
  ref: 'Notification_settings',
})

export type NotificationSettings = typeof NotificationSettingsSchema.infer

export const SimpleNotificationSettingRequestSchema = type({
  enabled: type('boolean').describe('Whether notifications should be sent'),
}).configure({ ref: 'Simple_notification_setting_request' })

export type SimpleNotificationSettingRequest = typeof SimpleNotificationSettingRequestSchema.infer

export const NotificationSettingsRequestSchema = type({
  'new-issues-remediations?': NewIssuesNotificationSettingRequestSchema,
  'project-imported?': SimpleNotificationSettingRequestSchema,
  'test-limit?': SimpleNotificationSettingRequestSchema,
  'weekly-report?': SimpleNotificationSettingRequestSchema,
}).configure({ ref: 'Notification_settings_request' })

export type NotificationSettingsRequest = typeof NotificationSettingsRequestSchema.infer

export const SimpleNotificationSettingResponseSchema = type(SimpleNotificationSettingRequestSchema)
  .and(
    type({
      'inherited?': type('boolean').describe(
        'Whether the setting was found on the requested context directly or inherited from a parent',
      ),
    }),
  )
  .configure({ ref: 'Simple_notification_setting_response' })

export type SimpleNotificationSettingResponse = typeof SimpleNotificationSettingResponseSchema.infer

export const NotificationSettingsResponseSchema = type({
  'new-issues-remediations?': NotificationSettingResponseSchema,
  'project-imported?': SimpleNotificationSettingResponseSchema,
  'test-limit?': SimpleNotificationSettingResponseSchema,
  'weekly-report?': SimpleNotificationSettingResponseSchema,
}).configure({ ref: 'Notification_settings_response' })

export type NotificationSettingsResponse = typeof NotificationSettingsResponseSchema.infer

export const OrgAuditLogsFiltersSchema = type({
  'filters?': type({
    'email?': type('string').describe(
      "User email address. Will fetch only audit logs originated from this user's actions. Ignored if the userId filter is set.",
    ),
    'event?': type
      .enumerated(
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
      )
      .describe(
        'Will return only logs for this specific event. Only one of event and excludeEvent may be specified in a request.',
      ),
    'excludeEvent?': type
      .enumerated(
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
      )
      .describe(
        'Will return logs except logs for this event. Only one of event and excludeEvent may be specified in a request.',
      ),
    'projectId?': type('string').describe('Will return only logs for this specific project.'),
    'userId?': type('string').describe(
      "User public ID. Will fetch only audit logs originated from this user's actions.",
    ),
  }),
}).configure({ ref: 'Org_Audit_logs_filters' })

export type OrgAuditLogsFilters = typeof OrgAuditLogsFiltersSchema.infer

export const OrgSettingsRequestSchema = type({
  'requestAccess?': type({
    enabled: type('boolean').describe('Whether requesting access to the organization is enabled.'),
  }).describe('Can only be updated if `API_KEY` has edit access to request access settings.'),
}).configure({ ref: 'Org_settings_request' })

export type OrgSettingsRequest = typeof OrgSettingsRequestSchema.infer

export const OrgSettingsResponseSchema = type({
  'requestAccess?': type({
    enabled: type('boolean').describe('Whether requesting access to the organization is enabled.'),
  }).describe('Will only be returned if `API_KEY` has read access to request access settings.'),
}).configure({ ref: 'Org_settings_response' })

export type OrgSettingsResponse = typeof OrgSettingsResponseSchema.infer

export const OrganizationLevelAuditLogsSchema = type('unknown').configure({
  ref: 'Organization_level_audit_logs',
})

export type OrganizationLevelAuditLogs = typeof OrganizationLevelAuditLogsSchema.infer

export const OrganizationSettingsSchema = type('unknown').configure({
  ref: 'Organization_settings',
})

export type OrganizationSettings = typeof OrganizationSettingsSchema.infer

export const OrganizationsInAGroupSchema = type('unknown').configure({
  ref: 'Organizations_in_a_group',
})

export type OrganizationsInAGroup = typeof OrganizationsInAGroupSchema.infer

export const PackageInfoSchema = type({
  name: type('string').describe('Package name.'),
  version: type('string').describe('Package version.'),
}).configure({ ref: 'PackageInfo' })

export type PackageInfo = typeof PackageInfoSchema.infer

export const PackageSchema = type({
  id: type('string').describe('Unique package identifier, should take the format name@version.'),
  info: PackageInfoSchema,
}).configure({ ref: 'Package' })

export type Package = typeof PackageSchema.infer

export const PackageLockJsonFileSchema = type({
  'contents?': type('string').describe(
    'The contents of the file, encoded according to the `encoding` field.',
  ),
}).configure({ ref: 'PackageLockJsonFile' })

export type PackageLockJsonFile = typeof PackageLockJsonFileSchema.infer

export const PatchSchema = type({
  'comments?': 'unknown[]',
  'id?': 'string',
  'modificationTime?': 'string',
  'urls?': type('unknown[]').describe('Links to patch files to fix an issue.'),
  'version?': type('string').describe('Versions this patch is applicable to, in semver format.'),
}).configure({ ref: 'Patch' })

export type Patch = typeof PatchSchema.infer

export const PingSchema = type('unknown').configure({ ref: 'Ping' })

export type Ping = typeof PingSchema.infer

export const ProjectSchema = type({
  'attributes?': ProjectAttributes2Schema,
  'branch?': type('string | null').describe('The monitored branch (if available)'),
  'browseUrl?': type('string').describe('URL with project overview'),
  'created?': type('string').describe('The date that the project was created on'),
  'hostname?': type('string | null').describe('The hostname for a CLI project, null if not set'),
  'id?': type('string').describe('The project identifier'),
  'imageBaseImage?': type('string').describe('For docker projects shows the base image'),
  'imageCluster?': type('string').describe('For Kubernetes projects shows the origin cluster name'),
  'imageId?': type('string').describe('For docker projects shows the ID of the image'),
  'imagePlatform?': type('string').describe('For docker projects shows the platform of the image'),
  'imageTag?': type('string').describe('For docker projects shows the tag of the image'),
  'importingUser?': type({
    'email?': type('string').describe('The email of the user.'),
    'id?': type('string').describe('The ID of the user.'),
    'name?': type('string').describe('The name of the user.'),
    'username?': type('string').describe('The username of the user.'),
  }).describe('The user who imported the project'),
  'isMonitored?': type('boolean').describe(
    'Describes if a project is currently monitored or it is de-activated',
  ),
  'issueCountsBySeverity?': type({
    'critical?': type('number').describe('Number of critical severity vulnerabilities'),
    'high?': type('number').describe('Number of high severity vulnerabilities'),
    'low?': type('number').describe('Number of low severity vulnerabilities'),
    'medium?': type('number').describe('Number of medium severity vulnerabilities'),
  }).describe('Number of known vulnerabilities in the project, not including ignored issues'),
  'lastTestedDate?': type('string').describe(
    'The date on which the most recent test was conducted for this project',
  ),
  'name?': 'string',
  'origin?': type('string').describe('The origin the project was added from'),
  'owner?': type(type({}))
    .or('null')
    .describe(
      'The user who owns the project, null if not set\n\n{\n    "id": "e713cf94-bb02-4ea0-89d9-613cce0caed2",\n    "name": "example-user@snyk.io",\n    "username": "exampleUser",\n    "email": "example-user@snyk.io"\n}',
    ),
  'readOnly?': type('boolean').describe('Whether the project is read-only'),
  'remediation?': type({
    'patch?': type({}).describe(
      'Recommended patches to apply to the project\n\n(object)\n   paths (array) - List of paths to the vulnerable dependency that can be patched',
    ),
    'pin?': type({}).describe(
      'Recommended pins to apply to the project (Python only)\n\n(object)\n    + upgradeTo (string, required) - `package@version` to upgrade to\n    + vulns (array[string], required) - List of vulnerability ids that will be fixed as part of this upgrade\n    + isTransitive (boolean) - Describes if the dependency to be pinned is a transitive dependency',
    ),
    'upgrade?': type({}).describe(
      'Recommended upgrades to apply to the project\n\n(object)\n    + upgradeTo (string, required) - `package@version` to upgrade to\n    + upgrades (array[string], required) -  List of `package@version` that will be upgraded as part of this upgrade\n    + vulns (array[string], required) - List of vulnerability ids that will be fixed as part of this upgrade',
    ),
  }).describe('Remediation data (if available)'),
  'remoteRepoUrl?': type('string').describe(
    'The project remote repository url. Only set for projects imported via the Snyk CLI tool.',
  ),
  'tags?': type('unknown[]').describe('List of applied tags'),
  'targetReference?': type('string | null').describe(
    'The identifier for which revision of the resource is scanned by Snyk. For example this may be a branch for SCM project, or a tag for a container image',
  ),
  'testFrequency?': type('string').describe(
    "The frequency of automated Snyk re-test. Can be 'daily', 'weekly or 'never'",
  ),
  'totalDependencies?': type('number').describe('Number of dependencies of the project'),
  'type?': type('string').describe('The package manager of the project'),
}).configure({ ref: 'Project' })

export type Project = typeof ProjectSchema.infer

export const ProjectAttributesSchema = type('unknown').configure({ ref: 'Project_Attributes' })

export type ProjectAttributes = typeof ProjectAttributesSchema.infer

export const ProjectCountsSchema = type({
  results: type(
    type({
      count: type('number').describe('The number of projects'),
      day: type('string').describe('The date in the format `YYYY-MM-DD`'),
    }),
  )
    .array()
    .describe('A list of project counts by day'),
}).configure({ ref: 'Project_Counts' })

export type ProjectCounts = typeof ProjectCountsSchema.infer

export const ProjectCountsFiltersSchema = type({
  'filters?': type({
    'languages?': type('unknown[]').describe('The type of languages to filter the results by'),
    orgs: type('unknown[]').describe('The list of org IDs to filter the results by'),
    'projects?': type('unknown[]').describe(
      'The list of project IDs to filter the results by, max projects allowed is 1000',
    ),
  }),
}).configure({ ref: 'Project_Counts_Filters' })

export type ProjectCountsFilters = typeof ProjectCountsFiltersSchema.infer

export const ProjectHistorySchema = type('unknown').configure({ ref: 'Project_History' })

export type ProjectHistory = typeof ProjectHistorySchema.infer

export const ProjectIssuePathsSchema = type('unknown').configure({ ref: 'Project_Issue_Paths' })

export type ProjectIssuePaths = typeof ProjectIssuePathsSchema.infer

export const ProjectSnapshotIssuePathsSchema = type('unknown').configure({
  ref: 'Project_Snapshot_Issue_Paths',
})

export type ProjectSnapshotIssuePaths = typeof ProjectSnapshotIssuePathsSchema.infer

export const ProjectCountsOverTimeSchema = type('unknown').configure({
  ref: 'Project_counts_over_time',
})

export type ProjectCountsOverTime = typeof ProjectCountsOverTimeSchema.infer

export const ProjectDependencyGraphSchema = type({
  depGraph: type({
    graph: type({
      'nodes?': type(
        type({
          deps: type(type({ nodeId: type('string').describe('The id of the node') }))
            .array()
            .describe('A list of the direct dependencies of the package'),
          nodeId: type('string').describe('The internal id of the node'),
          pkgId: type('string').describe('The id of the package'),
        }),
      )
        .array()
        .describe('A list of the first-level packages'),
      rootNodeId: type('string').describe('The internal id of the root node'),
    }).describe('A directional graph of the packages in the project'),
    pkgManager: type({
      name: type('string').describe('The name of the package manager'),
      'repositories?': type(type({ alias: 'string' })).array(),
      'version?': type('string').describe('The version of the package manager'),
    }).describe('The package manager of the project'),
    pkgs: type(
      type({
        id: type('string').describe('The internal id of the package'),
        info: type({
          name: type('string').describe('The name of the package'),
          'version?': type('string').describe('The version of the package'),
        }),
      }),
    )
      .array()
      .describe('A list of dependencies in the project'),
    schemaVersion: type('string').describe('The scheme version of the depGraph object'),
  }).describe('The dependency-graph object'),
}).configure({ ref: 'Project_dependency_graph' })

export type ProjectDependencyGraph = typeof ProjectDependencyGraphSchema.infer

export const ProjectIgnoresSchema = type('unknown').configure({ ref: 'Project_ignores' })

export type ProjectIgnores = typeof ProjectIgnoresSchema.infer

export const ProjectIssuesFiltersSchema = type({
  'filters?': type({
    'exploitMaturity?': type('unknown[]').describe(
      'The exploit maturity levels of issues to filter the results by',
    ),
    'ignored?': type('boolean').describe(
      'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
    ),
    'patched?': type('boolean').describe(
      'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched',
    ),
    'priorityScore?': type({ 'max?': 'number', 'min?': 'number' }).describe(
      'Include issues that have a priority score between `min` and `max`',
    ),
    'severities?': type('unknown[]').describe(
      'The severity levels of issues to filter the results by',
    ),
    'types?': type('unknown[]').describe('The type of issues to filter the results by'),
  }),
}).configure({ ref: 'Project_issues_filters' })

export type ProjectIssuesFilters = typeof ProjectIssuesFiltersSchema.infer

export const ProjectJiraIssuesSchema = type('unknown').configure({ ref: 'Project_jira_issues' })

export type ProjectJiraIssues = typeof ProjectJiraIssuesSchema.infer

export const ProjectMoveSchema = type({
  'targetOrgId?': type('string').describe(
    'The ID of the organization that the project should be moved to. The API_KEY must have group admin permissions. If the project is moved to a new group, a personal level API key is needed.',
  ),
}).configure({ ref: 'Project_move' })

export type ProjectMove = typeof ProjectMoveSchema.infer

export const ProjectSettingsSchema = type({
  'autoDepUpgradeEnabled?': type('boolean').describe(
    'If set to `true`, Snyk will raise dependency upgrade PRs automatically.',
  ),
  'autoDepUpgradeIgnoredDependencies?': type('unknown[]').describe(
    'An array of comma-separated strings with names of dependencies you wish Snyk to ignore to upgrade.',
  ),
  'autoDepUpgradeLimit?': type('number').describe('The limit on auto dependency upgrade PRs.'),
  'autoDepUpgradeMinAge?': type('number').describe(
    'The age (in days) that an automatic dependency check is valid for',
  ),
  'autoRemediationPrs?': AutoRemediationPrsSchema,
  'pullRequestAssignment?': PullRequestAssignmentSchema,
  'pullRequestFailOnAnyVulns?': type('boolean').describe(
    'If set to `true`, fail Snyk Test if the repo has any vulnerabilities. Otherwise, fail only when the PR is adding a vulnerable dependency.',
  ),
  'pullRequestFailOnlyForHighSeverity?': type('boolean').describe(
    'If set to `true`, fail Snyk Test only for high and critical severity vulnerabilities',
  ),
  'pullRequestTestEnabled?': type('boolean').describe(
    'If set to `true`, Snyk Test checks PRs for vulnerabilities.:cq',
  ),
}).configure({ ref: 'Project_settings' })

export type ProjectSettings = typeof ProjectSettingsSchema.infer

export const ProjectSnapshotsSchema = type({
  'snapshots?': type(
    type({
      created: type('string').describe('The date that the snapshot was taken'),
      id: type('string').describe('The snapshot identifier'),
      'imageBaseImage?': 'string',
      'imageId?': 'string',
      'imagePlatform?': 'string',
      'imageTag?': 'string',
      issueCounts: type({
        'license?': type({
          critical: type('number').describe('Number of critical severity vulnerabilities'),
          high: type('number').describe('Number of high severity vulnerabilities'),
          low: type('number').describe('Number of low severity vulnerabilities'),
          medium: type('number').describe('Number of medium severity vulnerabilities'),
        }),
        'sast?': type({
          critical: type('number').describe('Number of critical severity vulnerabilities'),
          high: type('number').describe('Number of high severity vulnerabilities'),
          low: type('number').describe('Number of low severity vulnerabilities'),
          medium: type('number').describe('Number of medium severity vulnerabilities'),
        }),
        'vuln?': type({
          critical: type('number').describe('Number of critical severity vulnerabilities'),
          high: type('number').describe('Number of high severity vulnerabilities'),
          low: type('number').describe('Number of low severity vulnerabilities'),
          medium: type('number').describe('Number of medium severity vulnerabilities'),
        }),
      }).describe('Number of known vulnerabilities in the project, not including ignored issues'),
      'method?': type("'api' | 'cli' | 'recurring' | 'web' | 'web-test' | 'wizard'").describe(
        'The method by which this snapshot was created.',
      ),
      totalDependencies: type('number').describe('Number of dependencies of the project'),
    }),
  )
    .array()
    .describe("A list of the project's snapshots, ordered according to date (latest first)."),
  'total?': type('number').describe('The total number of results'),
}).configure({ ref: 'Project_snapshots' })

export type ProjectSnapshots = typeof ProjectSnapshotsSchema.infer

export const ProjectSnapshotsFiltersSchema = type({
  'filters?': type({
    'imageId?': type('string').describe('For container projects, filter by the ID of the image'),
  }),
}).configure({ ref: 'Project_snapshots_filters' })

export type ProjectSnapshotsFilters = typeof ProjectSnapshotsFiltersSchema.infer

export const ProjectTagsSchema = type('unknown').configure({ ref: 'Project_tags' })

export type ProjectTags = typeof ProjectTagsSchema.infer

export const ProjectsFiltersSchema = type({
  'filters?': type({
    'attributes?': ProjectAttributes2Schema,
    'isMonitored?': type('boolean').describe(
      'If set to `true`, only include projects which are monitored, if set to `false`, only include projects which are not monitored',
    ),
    'name?': type('string').describe(
      'If supplied, only projects that have a name that **starts with** this value will be returned',
    ),
    'origin?': type('string').describe(
      'If supplied, only projects that exactly match this origin will be returned',
    ),
    'tags?': type({
      'includes?': type('unknown[]').describe(
        'A project must have all provided tags in order to be included in the response. A maximum of 3 tags can be supplied.',
      ),
    }),
    'type?': type('string').describe(
      'If supplied, only projects that exactly match this type will be returned',
    ),
  }),
}).configure({ ref: 'Projects_filters' })

export type ProjectsFilters = typeof ProjectsFiltersSchema.infer

export const ProvisionUserSchema = type('unknown').configure({ ref: 'Provision_user' })

export type ProvisionUser = typeof ProvisionUserSchema.infer

export const RemoveProjectTagSchema = type('unknown').configure({ ref: 'Remove_project_tag' })

export type RemoveProjectTag = typeof RemoveProjectTagSchema.infer

export const RepositorySchema = type({
  'alias?': type('string').describe(
    "deb, apk and rpm package managers should use an alias to indicate the target Operating System, for example 'debian:10'.",
  ),
}).configure({ ref: 'Repository' })

export type Repository = typeof RepositorySchema.infer

export const SBTFileSchema = type({
  contents: type('string').describe(
    'The contents of the file, encoded according to the `encoding` field.',
  ),
}).configure({ ref: 'SBTFile' })

export type SBTFile = typeof SBTFileSchema.infer

export const SemverObjectSchema = type({
  'unaffected?': type('string').describe(
    'The (semver) range of versions NOT vulnerable to this issue. *Deprecated* and should not be used.',
  ),
  'vulnerable?': type('string').describe(
    'The (semver) range of versions vulnerable to this issue.',
  ),
}).configure({ ref: 'SemverObject' })

export type SemverObject = typeof SemverObjectSchema.infer

export const TagSchema = type({
  'key?': type('string').describe('Alphanumeric including - and _ with a limit of 30 characters'),
  'value?': type('string').describe('Alphanumeric including - and _ with a limit of 50 characters'),
}).configure({ ref: 'Tag' })

export type Tag = typeof TagSchema.infer

export const TagBodySchema = type({
  'key?': type('string').describe('Valid tag key.'),
  'value?': type('string').describe('Valid tag value.'),
}).configure({ ref: 'Tag_body' })

export type TagBody = typeof TagBodySchema.infer

export const TestCountsSchema = type({
  results: type(
    type({
      count: type('number').describe('The number of tests conducted'),
      'isPrivate?': type({
        'false?': type('number').describe('The number of tests conducted against public projects'),
        'true?': type('number').describe('The number of tests conducted against private projects'),
      }),
      'issuesPrevented?': type({
        'false?': type('number').describe(
          'The number of tests that did not prevent issues from being introduced',
        ),
        'true?': type('number').describe(
          'The number of tests that prevented issues from being introduced',
        ),
      }),
    }),
  )
    .array()
    .describe('A list of test counts'),
}).configure({ ref: 'Test_Counts' })

export type TestCounts = typeof TestCountsSchema.infer

export const TestCounts2Schema = type('unknown').configure({ ref: 'Test_counts' })

export type TestCounts2 = typeof TestCounts2Schema.infer

export const TestsFiltersSchema = type({
  'filters?': type({
    'isPrivate?': type('boolean').describe(
      'If set to `true`, only include tests which were conducted against private projects, if set to `false` only include tests which were conducted against public projects',
    ),
    'issuesPrevented?': type('boolean').describe(
      'If set to `true`, only include tests which prevented issues from being introduced, if set to `false` only include tests which did not prevent issues from being introduced',
    ),
    orgs: type('unknown[]').describe('The list of org IDs to filter the results by'),
    'projects?': type('unknown[]').describe(
      'The list of project IDs to filter issues by, max projects allowed is 1000',
    ),
  }),
}).configure({ ref: 'Tests_Filters' })

export type TestsFilters = typeof TestsFiltersSchema.infer

export const TheSnykOrganizationForARequestSchema = type('unknown').configure({
  ref: 'The_Snyk_organization_for_a_request',
})

export type TheSnykOrganizationForARequest = typeof TheSnykOrganizationForARequestSchema.infer

export const UpdateMemberRolesInYourOrganizationSchema = type('unknown').configure({
  ref: 'Update_member_roles_in_your_organization',
})

export type UpdateMemberRolesInYourOrganization =
  typeof UpdateMemberRolesInYourOrganizationSchema.infer

export const UserDetailsSchema = type('unknown').configure({ ref: 'User_Details' })

export type UserDetails = typeof UserDetailsSchema.infer

export const UserInvitationToOrganizationSchema = type('unknown').configure({
  ref: 'User_invitation_to_organization',
})

export type UserInvitationToOrganization = typeof UserInvitationToOrganizationSchema.infer

export const UserOrganizationNotificationSettingsSchema = type('unknown').configure({
  ref: 'User_organization_notification_settings',
})

export type UserOrganizationNotificationSettings =
  typeof UserOrganizationNotificationSettingsSchema.infer

export const UserProjectNotificationSettingsSchema = type('unknown').configure({
  ref: 'User_project_notification_settings',
})

export type UserProjectNotificationSettings = typeof UserProjectNotificationSettingsSchema.infer

export const VulnerabilitySchema = type({
  'CVSSv3?': type('string').describe(
    'Common Vulnerability Scoring System (CVSS) provides a way to capture the principal characteristics of a vulnerability, and produce a numerical score reflecting its severity, as well as a textual representation of that score.',
  ),
  'alternativeIds?': type({}),
  'creationTime?': 'string',
  'credit?': type({}).describe('The reporter of the vulnerability'),
  'cvssScore?': type('number').describe('CVSS Score.'),
  'description?': type('string').describe('The description of the vulnerability'),
  'disclosureTime?': 'string',
  'exploitMaturity?': type('string').describe(
    'Snyk exploit maturity for this issue. One of: `mature`, `proof-of-concept`, `no-known-exploit` or `no-data`.',
  ),
  'from?': type({}).describe(
    'Paths from which the vulnerable package is required in the code base.',
  ),
  'functions?': type('unknown[]').describe(
    'List of vulnerable functions inside the vulnerable packages.',
  ),
  'identifiers?': type({}).describe('Additional identifiers for this issue (CVE, CWE, etc).'),
  'isPatchable?': type('boolean').describe(
    'Is a patch by Snyk available to fix this vulnerability?',
  ),
  'isPinnable?': type('boolean').describe(
    'Will pinning this package to a newer version fix the vulnerability?',
  ),
  'isUpgradable?': type('boolean').describe(
    'Will upgrading a top-level dependency fix the vulnerability?',
  ),
  'language?': type('string').describe('The programming language for this package.'),
  'modificationTime?': 'string',
  'packageManager `npm`?': 'string',
  'packageName?': type('string').describe('The name of the vulnerable package.'),
  'patches?': type('unknown[]').describe('Patches to fix this issue, by Snyk.'),
  'publicationTime?': 'string',
  'semver?': SemverObjectSchema,
  'severity?': type('string').describe(
    'Snyk severity for this issue. One of: `critical`, `medium`, `high`, `medium` or `low`.',
  ),
  'title?': type('string').describe('The title of the vulnerability'),
  'upgradePath?': type({}),
}).configure({ ref: 'Vulnerability' })

export type Vulnerability = typeof VulnerabilitySchema.infer

export const WebhookSchema = type('unknown').configure({ ref: 'Webhook' })

export type Webhook = typeof WebhookSchema.infer

export const WebhookCollectionSchema = type('unknown').configure({ ref: 'Webhook_Collection' })

export type WebhookCollection = typeof WebhookCollectionSchema.infer

export const YarnLockFileSchema = type({ 'contents?': 'string' }).configure({ ref: 'YarnLockFile' })

export type YarnLockFile = typeof YarnLockFileSchema.infer

export const ComposerSchema = type('unknown').configure({ ref: 'composer' })

export type Composer = typeof ComposerSchema.infer

export const ComposerRequestPayloadSchema = type({
  'encoding?': type("'plain' | 'base64'").describe('the encoding for the manifest files sent.'),
  files: type({
    additional: type('unknown[]').describe(
      'a lockfile encoded according the the "encoding" field.',
    ),
    target: type({ 'contents?': 'string' }).describe(
      'the `composer.json` file, encoded according the the "encoding" field.',
    ),
  }).describe('The manifest files:'),
}).configure({ ref: 'composer_request_payload' })

export type ComposerRequestPayload = typeof ComposerRequestPayloadSchema.infer

export const DepSchema = type('unknown').configure({ ref: 'dep' })

export type Dep = typeof DepSchema.infer

export const GolangdepRequestPayloadSchema = type({
  'encoding?': type("'plain' | 'base64'").describe('the encoding for the manifest files sent.'),
  files: type({
    additional: type('unknown[]').describe(
      'a lockfile encoded according the the "encoding" field.',
    ),
    target: type({ 'contents?': 'string' }).describe(
      'the `Gopkg.toml` file, encoded according the the "encoding" field.',
    ),
  }).describe('The manifest files:'),
}).configure({ ref: 'golangdep_request_payload' })

export type GolangdepRequestPayload = typeof GolangdepRequestPayloadSchema.infer

export const GovendorRequestPayloadSchema = type({
  'encoding?': type("'plain' | 'base64'").describe('the encoding for the manifest files sent.'),
  files: type({
    target: type({ 'contents?': 'string' }).describe(
      'the `vendor.json` file, encoded according the the "encoding" field.',
    ),
  }).describe('The manifest files:'),
}).configure({ ref: 'govendor_request_payload' })

export type GovendorRequestPayload = typeof GovendorRequestPayloadSchema.infer

export const GraphRequestPayloadSchema = type({ depGraph: DepGraphDataSchema }).configure({
  ref: 'graph_request_payload',
})

export type GraphRequestPayload = typeof GraphRequestPayloadSchema.infer

export const IgnorePathSchema = type('unknown').configure({ ref: 'ignorePath' })

export type IgnorePath = typeof IgnorePathSchema.infer

export const IssueIdSchema = type('unknown').configure({ ref: 'issueId' })

export type IssueId = typeof IssueIdSchema.infer

export const MonitorGraphPayloadSchema = type({
  depGraph: MonitorDepGraphDataSchema,
  'meta?': MonitorMetaDataSchema,
}).configure({ ref: 'monitor_graph_payload' })

export type MonitorGraphPayload = typeof MonitorGraphPayloadSchema.infer

export const NpmSchema = type('unknown').configure({ ref: 'npm' })

export type Npm = typeof NpmSchema.infer

export const NpmRequestPayloadSchema = type({
  'encoding?': type("'plain' | 'base64'").describe('the encoding for the manifest files sent.'),
  files: type({
    'additional?': type('unknown[]').describe(
      'a lockfile can be sent (if needed), encoded according the the "encoding" field.',
    ),
    target: type({
      contents: type('string').describe('the contents of `package.json` as a string.'),
    }).describe('the `package.json` file, encoded according the the "encoding" field.'),
  }).describe('The manifest files:'),
}).configure({ ref: 'npm_request_payload' })

export type NpmRequestPayload = typeof NpmRequestPayloadSchema.infer

export const PipSchema = type('unknown').configure({ ref: 'pip' })

export type Pip = typeof PipSchema.infer

export const PipRequestPayloadSchema = type({
  'encoding?': type("'plain' | 'base64'").describe('the encoding for the manifest files sent.'),
  files: type({
    target: type({
      contents: type('string').describe(
        'the contents of `requirements.txt` as a string, encoded according to `encoding` above.',
      ),
    }).describe('the `requirements.txt` file, encoded according the the "encoding" field.'),
  }).describe('The manifest files:'),
}).configure({ ref: 'pip_request_payload' })

export type PipRequestPayload = typeof PipRequestPayloadSchema.infer

export const RubygemsSchema = type('unknown').configure({ ref: 'rubygems' })

export type Rubygems = typeof RubygemsSchema.infer

export const RubygemsRequestPayloadSchema = type({
  'encoding?': type("'plain' | 'base64'").describe('the encoding for the manifest files sent.'),
  files: type({
    target: type({
      contents: type('string').describe('the contents of `Gemfile.lock` as a string.'),
    }).describe('the `Gemfile.lock` file, encoded according the the "encoding" field.'),
  }).describe('The manifest files:'),
}).configure({ ref: 'rubygems_request_payload' })

export type RubygemsRequestPayload = typeof RubygemsRequestPayloadSchema.infer

export const SbtSchema = type('unknown').configure({ ref: 'sbt' })

export type Sbt = typeof SbtSchema.infer

export const SbtRequestPayloadSchema = type({
  'encoding?': type("'plain' | 'base64'").describe('the encoding for the manifest files sent.'),
  files: type({ target: SBTFileSchema }).describe('The manifest files:'),
}).configure({ ref: 'sbt_request_payload' })

export type SbtRequestPayload = typeof SbtRequestPayloadSchema.infer

export const VendorSchema = type('unknown').configure({ ref: 'vendor' })

export type Vendor = typeof VendorSchema.infer

export const YarnSchema = type('unknown').configure({ ref: 'yarn' })

export type Yarn = typeof YarnSchema.infer

export const YarnRequestPayloadSchema = type({
  'encoding?': type("'plain' | 'base64'").describe('the encoding for the manifest files sent.'),
  files: type({
    'additional?': type('unknown[]').describe(
      'a lockfile can be sent (if needed), encoded according the the "encoding" field.',
    ),
    target: type({
      contents: type('string').describe('the contents of `package.json` as a string.'),
    }).describe('the `package.json` file, encoded according the the "encoding" field.'),
  }).describe('The manifest files:'),
}).configure({ ref: 'yarn_request_payload' })

export type YarnRequestPayload = typeof YarnRequestPayloadSchema.infer

export const AddATagToAProjectBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          'key?': type('string').describe(
            'Alphanumeric including - and _ with a limit of 30 characters',
          ),
          'value?': type('string').describe(
            'Alphanumeric including - and _ with a limit of 50 characters',
          ),
        }),
      ),
    },
  },
}
export const GetLatestIssueCountsBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          'filters?': type({
            'fixable?': type('boolean').describe(
              'If set to `true`, only include issues which are fixable, if set to `false`, only include issues which are not fixable. An issue is fixable if it is either upgradable, patchable or pinnable. Also see isUpgradable, isPatchable and isPinnable filters.',
            ),
            'ignored?': type('boolean').describe(
              'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
            ),
            'isPatchable?': type('boolean').describe(
              'If set to `true`, only include issues which are patchable, if set to `false`, only include issues which are not patchable',
            ),
            'isPinnable?': type('boolean').describe(
              'If set to `true`, only include issues which are pinnable, if set to `false`, only include issues which are not pinnable',
            ),
            'isUpgradable?': type('boolean').describe(
              'If set to `true`, only include issues which are upgradable, if set to `false`, only include issues which are not upgradable',
            ),
            'languages?': type('unknown[]').describe(
              'The type of languages to filter the results by',
            ),
            orgs: type('unknown').describe('The list of org IDs to filter the results by'),
            'patched?': type('boolean').describe(
              'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched',
            ),
            'priorityScore?': type({ 'max?': 'number', 'min?': 'number' }).describe(
              'The priority score ranging between 0-1000',
            ),
            'projects?': type('unknown').describe(
              'The list of project IDs to filter issues by, max projects allowed is 1000',
            ),
            'severity?': type('unknown[]').describe(
              'The severity levels of issues to filter the results by',
            ),
            'types?': type('unknown[]').describe('The type of issues to filter the results by'),
          }),
        }),
      ),
    },
  },
}
export const GetLatestProjectCountsBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          'filters?': type({
            'languages?': type('unknown[]').describe(
              'The type of languages to filter the results by',
            ),
            orgs: type('unknown').describe('The list of org IDs to filter the results by'),
            'projects?': type('unknown').describe(
              'The list of project IDs to filter the results by, max projects allowed is 1000',
            ),
          }),
        }),
      ),
    },
  },
}
export const GetListOfLatestIssuesBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          'filters?': type({
            'exploitMaturity?': type('unknown[]').describe(
              'The exploit maturity levels of issues to filter the results by',
            ),
            'fixable?': type('boolean').describe(
              'If set to `true`, only include issues which are fixable, if set to `false`, only include issues which are not fixable. An issue is fixable if it is either upgradable, patchable or pinnable. Also see isUpgradable, isPatchable and isPinnable filters.',
            ),
            'identifier?': type('string').describe(
              'Search term to filter issue name by, or an exact CVE or CWE',
            ),
            'ignored?': type('boolean').describe(
              'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
            ),
            'isFixed?': type('boolean').describe(
              'If set to `true`, only include issues which are fixed, if set to `false`, only include issues which are not fixed',
            ),
            'isPatchable?': type('boolean').describe(
              'If set to `true`, only include issues which are patchable, if set to `false`, only include issues which are not patchable',
            ),
            'isPinnable?': type('boolean').describe(
              'If set to `true`, only include issues which are pinnable, if set to `false`, only include issues which are not pinnable',
            ),
            'isUpgradable?': type('boolean').describe(
              'If set to `true`, only include issues which are upgradable, if set to `false`, only include issues which are not upgradable',
            ),
            'issues?': type('unknown').describe('The list of issue IDs to filter issues by'),
            'languages?': type('unknown[]').describe(
              'The type of languages to filter the results by',
            ),
            orgs: type('unknown').describe('The list of org IDs to filter the results by'),
            'patched?': type('boolean').describe(
              'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched',
            ),
            'priorityScore?': type({ 'max?': 'number', 'min?': 'number' }).describe(
              'The priority score ranging between 0-1000',
            ),
            'projects?': type('unknown').describe(
              'The list of project IDs to filter issues by, max projects allowed is 1000',
            ),
            'severity?': type('unknown[]').describe(
              'The severity levels of issues to filter the results by',
            ),
            'types?': type('unknown[]').describe('The type of issues to filter the results by'),
          }),
        }),
      ),
    },
  },
}
export const ListAllAggregatedIssuesBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          'filters?': type({
            'exploitMaturity?': type('unknown[]').describe(
              'The exploit maturity levels of issues to filter the results by (Non-IaC projects only)',
            ),
            'ignored?': type('boolean').describe(
              'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
            ),
            'patched?': type('boolean').describe(
              'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched (Non-IaC projects only)',
            ),
            'priority?': type({
              'score?': type({ 'max?': 'number', 'min?': 'number' }).describe(
                'Include issues where the priority score is between min and max',
              ),
            }).describe('The priority to filter the issues by (Non-IaC projects only)'),
            'severities?': type('unknown[]').describe(
              'The severity levels of issues to filter the results by',
            ),
            'types?': type('unknown[]').describe(
              'The type of issues to filter the results by (Non-IaC projects only)',
            ),
          }),
          'includeDescription?': type('boolean').describe(
            "If set to `true`, Include issue's description, if set to `false` (by default), it won't (Non-IaC projects only)",
          ),
          'includeIntroducedThrough?': type('boolean').describe(
            "If set to `true`, Include issue's introducedThrough, if set to `false` (by default), it won't. It's for container only projects (Non-IaC projects only)",
          ),
        }),
      ),
    },
  },
}
export const ModifyOrganizationNotificationSettingsBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          'new-issues-remediations?': type({
            enabled: type('boolean').describe('Whether notifications should be sent'),
            issueSeverity: type("'all' | 'high'").describe(
              'The severity levels of issues to send notifications for (only applicable for `new-remediations-vulnerabilities` notificationType)',
            ),
            issueType: type("'all' | 'vuln' | 'license' | 'none'").describe(
              'Filter the types of issue to include in notifications (only applicable for `new-remediations-vulnerabilities` notificationType)',
            ),
          }),
          'project-imported?': type({
            enabled: type('boolean').describe('Whether notifications should be sent'),
          }),
          'test-limit?': type({
            enabled: type('boolean').describe('Whether notifications should be sent'),
          }),
          'weekly-report?': type({
            enabled: type('boolean').describe('Whether notifications should be sent'),
          }),
        }),
      ),
    },
  },
}

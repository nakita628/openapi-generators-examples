import { t } from 'elysia'

export const ASpecificEntitlementByOrganizationSchema = t.Unknown()

export const ActivateAnIndividualProjectSchema = t.Unknown()

export const AddMemberBodySchema = t.Object({
  role: t.Optional(t.String({ description: 'The role of the user, "admin" or "collaborator".' })),
  userId: t.Optional(t.String({ description: 'The id of the user.' })),
})

export const AggregatedProjectSnapshotIssuesSchema = t.Unknown()

export const AggregatedProjectIssuesSchema = t.Unknown()

export const AggregatedProjectIssues2Schema = t.Object({
  issues: t.Optional(
    t.Array(
      t.Object({
        fixInfo: t.Optional(
          t.Object(
            {
              fixedIn: t.Optional(
                t.Array(t.Unknown(), {
                  description:
                    'The set of versions in which this issue has been fixed. If the issue spanned multiple versions (i.e. `1.x` and `2.x`) then there will be multiple `fixedIn` entries',
                }),
              ),
              isFixable: t.Optional(
                t.Boolean({
                  description:
                    "Whether all of the issue's paths are fixable. Paths that are already patched are not considered fixable unless they have an alternative remediation (e.g. pinning or upgrading). An upgrade path where the only changes are in transitive dependencies is only considered fixable if the package manager supports it.",
                }),
              ),
              isPartiallyFixable: t.Optional(
                t.Boolean({
                  description:
                    "Whether any of the issue's paths can be fixed. Paths that are already patched are not considered fixable unless they have an alternative remediation (e.g. pinning or upgrading).  An upgrade path where the only changes are in transitive dependencies is only considered fixable if the package manager supports it.",
                }),
              ),
              isPatchable: t.Optional(
                t.Boolean({ description: "Whether all the of issue's paths are patchable" }),
              ),
              isPinnable: t.Optional(
                t.Boolean({
                  description: 'Whether the issue can be fixed by pinning a transitive',
                }),
              ),
              isUpgradable: t.Optional(
                t.Boolean({ description: "Whether all of the issue's paths are upgradable" }),
              ),
              nearestFixedInVersion: t.Optional(
                t.String({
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
        id: t.String({ description: 'The identifier of the issue' }),
        ignoreReasons: t.Optional(
          t.Array(t.Unknown(), { description: 'The list of reasons why the issue was ignored' }),
        ),
        introducedThrough: t.Optional(
          t.Array(t.Unknown(), {
            description:
              'The list of what introduced the issue (it is available only for container project with Dockerfile)',
          }),
        ),
        isIgnored: t.Boolean({ description: 'Whether the issue has been ignored' }),
        isPatched: t.Boolean({
          description: 'Whether the issue has been patched (Non-IaC projects only)',
        }),
        issueData: t.Object(
          {
            CVSSv3: t.Optional(
              t.String({
                description:
                  'The CVSS v3 string that signifies how the CVSS score was calculated (Non-IaC projects only)',
              }),
            ),
            credit: t.Optional(
              t.Array(t.Unknown(), {
                description:
                  'The list of people responsible for first uncovering or reporting the issue (Non-IaC projects only)',
              }),
            ),
            cvssScore: t.Optional(
              t.Number({
                description:
                  'The CVSS score that results from running the CVSSv3 string (Non-IaC projects only)',
              }),
            ),
            description: t.Optional(t.String()),
            disclosureTime: t.Optional(
              t.String({ description: 'The date that the vulnerability was first disclosed' }),
            ),
            exploitMaturity: t.String({ description: 'The exploit maturity of the issue' }),
            id: t.String({ description: 'The identifier of the issue' }),
            identifiers: t.Optional(
              t.Object(
                {
                  CVE: t.Optional(
                    t.Array(t.Unknown(), {
                      description: 'Common Vulnerability Enumeration identifiers',
                    }),
                  ),
                  CWE: t.Optional(
                    t.Array(t.Unknown(), {
                      description: 'Common Weakness Enumeration identifiers',
                    }),
                  ),
                  OSVDB: t.Optional(
                    t.Array(t.Unknown(), {
                      description:
                        'Identifiers assigned by the Open Source Vulnerability Database (OSVDB)',
                    }),
                  ),
                },
                {
                  description: 'External identifiers assigned to the issue (Non-IaC projects only)',
                },
              ),
            ),
            isMaliciousPackage: t.Optional(
              t.Boolean({
                description: 'Whether the issue is intentional, indicating a malicious package',
              }),
            ),
            language: t.Optional(
              t.String({ description: 'The language of the issue (Non-IaC projects only)' }),
            ),
            nearestFixedInVersion: t.Optional(
              t.String({
                description:
                  'Nearest version which includes a fix for the issue. This is populated for container projects only. (Non-IaC projects only)',
              }),
            ),
            originalSeverity: t.String({
              description:
                'The original severity status of the issue, as retrieved from Snyk Vulnerability database, before policies are applied',
            }),
            patches: t.Optional(
              t.Array(t.Unknown(), {
                description:
                  'A list of patches available for the given issue (Non-IaC projects only)',
              }),
            ),
            path: t.String({
              description:
                'Path to the resource property violating the policy within the scanned project. (IaC projects only)',
            }),
            publicationTime: t.Optional(
              t.String({
                description:
                  'The date that the vulnerability was first published by Snyk (Non-IaC projects only)',
              }),
            ),
            semver: t.Optional(
              t.Object(
                {
                  unaffected: t.Optional(
                    t.String({ description: 'The ranges that are unaffected by the issue' }),
                  ),
                  vulnerable: t.Optional(
                    t.Array(t.Unknown(), {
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
            severity: t.String({
              description: 'The severity status of the issue, after policies are applied',
            }),
            title: t.String({ description: 'The issue title' }),
            url: t.String({ description: 'URL to a page containing information about the issue' }),
            violatedPolicyPublicId: t.String({
              description: 'The ID of the violated policy in the issue (IaC projects only)',
            }),
          },
          { description: 'The details of the issue' },
        ),
        issueType: t.String({
          description: "type of the issue ('vuln', 'license' or 'configuration')",
        }),
        links: t.Optional(
          t.Object(
            {
              paths: t.Optional(
                t.String({
                  description: 'The URL for the dependency paths that introduce this issue',
                }),
              ),
            },
            { description: 'Onward links from this record (Non-IaC projects only)' },
          ),
        ),
        pkgName: t.String({ description: 'The package name (Non-IaC projects only)' }),
        pkgVersions: t.Array(t.String(), {
          description: 'List of affected package versions (Non-IaC projects only)',
        }),
        priority: t.Optional(
          t.Object(
            {
              factors: t.Optional(
                t.Array(t.Unknown(), {
                  description: 'The list of factors that contributed to the priority of the issue',
                }),
              ),
              score: t.Optional(t.Number({ description: 'The priority score of the issue' })),
            },
            { description: 'Information about the priority of the issue (Non-IaC projects only)' },
          ),
        ),
      }),
      { description: 'An array of identified issues' },
    ),
  ),
})

export const AggregatedProjectIssuesFiltersSchema = t.Object({
  filters: t.Optional(
    t.Object({
      exploitMaturity: t.Optional(
        t.Array(t.Unknown(), {
          description:
            'The exploit maturity levels of issues to filter the results by (Non-IaC projects only)',
        }),
      ),
      ignored: t.Optional(
        t.Boolean({
          description:
            'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
        }),
      ),
      patched: t.Optional(
        t.Boolean({
          description:
            'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched (Non-IaC projects only)',
        }),
      ),
      priority: t.Optional(
        t.Object(
          {
            score: t.Optional(
              t.Object(
                { max: t.Optional(t.Number()), min: t.Optional(t.Number()) },
                { description: 'Include issues where the priority score is between min and max' },
              ),
            ),
          },
          { description: 'The priority to filter the issues by (Non-IaC projects only)' },
        ),
      ),
      severities: t.Optional(
        t.Array(t.Unknown(), {
          description: 'The severity levels of issues to filter the results by',
        }),
      ),
      types: t.Optional(
        t.Array(t.Unknown(), {
          description: 'The type of issues to filter the results by (Non-IaC projects only)',
        }),
      ),
    }),
  ),
  includeDescription: t.Optional(
    t.Boolean({
      description:
        "If set to `true`, Include issue's description, if set to `false` (by default), it won't (Non-IaC projects only)",
    }),
  ),
  includeIntroducedThrough: t.Optional(
    t.Boolean({
      description:
        "If set to `true`, Include issue's introducedThrough, if set to `false` (by default), it won't. It's for container only projects (Non-IaC projects only)",
    }),
  ),
})

export const AllIgnoresSchema = t.Object({
  issueId: t.Array(t.Unknown(), { description: 'The issue ID that should be ignored.' }),
})

export const AllJiraIssuesSchema = t.Object({
  issueId: t.Array(t.Unknown(), { description: 'The issue ID and relating jira issue.' }),
})

export const AllProjectsSchema = t.Unknown()

export const AssignmentTypeSchema = t.UnionEnum(['auto', 'manual'], { default: undefined })

export const AutoRemediationPrsSchema = t.Object({
  backlogPrsEnabled: t.Optional(
    t.Boolean({
      description:
        'If true, allows automatic remediation of newly identified issues, or older issues where a fix has been identified',
    }),
  ),
  freshPrsEnabled: t.Optional(
    t.Boolean({
      description: 'If true, allows automatic remediation of prioritized backlog issues',
    }),
  ),
  usePatchRemediation: t.Optional(
    t.Boolean({ description: 'If true, allows using patched remediation' }),
  ),
})

export const BrokerSettingsSchema = t.Object({ enabled: t.Optional(t.Boolean()) })

export const ComposerLockSchema = t.Object({ contents: t.Optional(t.String()) })

export const CreateOrganizationSchema = t.Unknown()

export const CreateOrganizationsBodySchema = t.Object({
  groupId: t.Optional(
    t.String({ description: 'The group ID. The `API_KEY` must have access to this group.' }),
  ),
  name: t.String({ description: 'The name of the new organization' }),
  sourceOrgId: t.Optional(
    t.String({
      description:
        'The id of an organization to copy settings from.\n\nIf provided, this organization must be associated with the same group.\n\nThe items that will be copied are: \nSource control integrations (GitHub, GitLab, BitBucket)\n\\+ Container registries integrations (ACR, Docker Hub, ECR, GCR)\n\\+ Container orchestrators integrations (Kubernetes)\n\\+ PaaS and Serverless Integrations (Heroku, AWS Lambda)\n\\+ Notification integrations (Slack, Jira)\n\\+ Policies\n\\+ Ignore settings\n\\+ Language settings\n\\+ Infrastructure as Code settings\n\\+ Snyk Code settings\n\nThe following will not be copied across:\nService accounts\n\\+ Members\n\\+ Projects\n\\+ Notification preferences',
    }),
  ),
})

export const DeactivateAnIndividualProjectSchema = t.Unknown()

export const DeleteTagFromGroupSchema = t.Unknown()

export const DeleteTagBodySchema = t.Object({
  force: t.Optional(
    t.Boolean({ description: 'force delete tag that has entities (default is `false`).' }),
  ),
  key: t.Optional(t.String({ description: 'Valid tag key.' })),
  value: t.Optional(t.String({ description: 'Valid tag value.' })),
})

export const DepGraphSchema = t.Unknown()

export const GraphSchema = t.Object({
  nodes: t.Array(t.Unknown(), { description: 'Array of node objects.' }),
  rootNodeId: t.String({ description: 'Root node id.' }),
})

export const PkgManagerSchema = t.Object({
  name: t.String({ description: 'Package manager name.' }),
  repositories: t.Optional(
    t.Array(t.Unknown(), {
      description:
        'A list of package repositories (i.e. maven-central, or npm) that defaults to the canonical package registry for the given package manager.',
    }),
  ),
})

export const DepGraphDataSchema = t.Object({
  graph: GraphSchema,
  pkgManager: PkgManagerSchema,
  pkgs: t.Array(t.Unknown(), { description: 'Array of package dependencies.' }),
  schemaVersion: t.String({ description: 'Snyk DepGraph library schema version.' }),
})

export const DepGraph2Schema = t.Unknown()

export const DependenciesSchema = t.Object({
  results: t.Array(
    t.Object({
      copyright: t.Optional(
        t.Array(t.Unknown(), { description: 'The copyright notices for the package' }),
      ),
      dependenciesWithIssues: t.Optional(
        t.Array(t.Unknown(), {
          description:
            'The identifiers of dependencies with issues that are depended upon as a result of this dependency',
        }),
      ),
      deprecatedVersions: t.Optional(
        t.Array(t.Unknown(), {
          description: 'The numbers for those versions that are marked as deprecated',
        }),
      ),
      firstPublishedDate: t.Optional(
        t.String({
          description: 'The timestamp for when the specified package was first published.',
        }),
      ),
      id: t.String({ description: 'The identifier of the package' }),
      isDeprecated: t.Optional(
        t.Boolean({
          description:
            'True if the latest version of the package is marked as deprecated; False otherwise.',
        }),
      ),
      issuesCritical: t.Optional(
        t.Number({ description: 'The number of critical severity issues in this dependency' }),
      ),
      issuesHigh: t.Optional(
        t.Number({ description: 'The number of high severity issues in this dependency' }),
      ),
      issuesLow: t.Optional(
        t.Number({ description: 'The number of low severity issues in this dependency' }),
      ),
      issuesMedium: t.Optional(
        t.Number({ description: 'The number of medium severity issues in this dependency' }),
      ),
      latestVersion: t.Optional(
        t.String({ description: 'The latest version available for the specified package' }),
      ),
      latestVersionPublishedDate: t.Optional(
        t.String({
          description:
            'The timestamp for when the latest version of the specified package was published.',
        }),
      ),
      licenses: t.Array(
        t.Object({
          id: t.String({ description: 'The identifier of the license' }),
          license: t.String({ description: 'The type of the license' }),
          title: t.String({ description: 'The title of the license' }),
        }),
        { description: 'The licenses of the dependency' },
      ),
      name: t.String({ description: 'The name of the package' }),
      projects: t.Array(
        t.Object({
          id: t.String({ description: 'The identifier of the project' }),
          name: t.String({ description: 'The name of the project' }),
        }),
        { description: 'The projects which depend on the dependency' },
      ),
      type: t.String({ description: 'The package type of the dependency' }),
      version: t.String({ description: 'The version of the package' }),
    }),
    { description: 'A list of issues' },
  ),
  total: t.Optional(t.Number({ description: 'The number of results returned' })),
})

export const DependenciesByOrganizationSchema = t.Unknown()

export const DependenciesFiltersSchema = t.Object({
  filters: t.Optional(
    t.Object({
      depStatus: t.Optional(
        t.String({
          description:
            'Status of the dependency. Requires reporting entitlement. Options: `deprecated` - Include only deprecated packages; `notDeprecated` - Include all packages that are not marked as deprecated; `any` - Include all packages (default)',
        }),
      ),
      dependencies: t.Optional(
        t.Array(t.Unknown(), {
          description:
            'The list of dependency IDs to filter the results by (i.e amdefine@1.0.1 or org.javassist:javassist@3.18.1-GA)',
        }),
      ),
      languages: t.Optional(
        t.Array(t.Unknown(), { description: 'The type of languages to filter the results by' }),
      ),
      licenses: t.Optional(
        t.Array(t.Unknown(), { description: 'The list of license IDs to filter the results by' }),
      ),
      projects: t.Optional(
        t.Array(t.Unknown(), { description: 'The list of project IDs to filter the results by' }),
      ),
      severity: t.Optional(
        t.Array(t.Unknown(), { description: 'The severities to filter the results by' }),
      ),
    }),
  ),
})

export const EntitlementsByOrganizationSchema = t.Unknown()

export const ErrorResponseSchema = t.Object({
  code: t.Number({ description: 'The error response code' }),
  error: t.Object({
    innerErrors: t.Optional(
      t.Array(t.Unknown(), { description: 'A list of additional reasons why the error occurred' }),
    ),
    name: t.String({ description: 'A descriptive message of the error' }),
  }),
  ok: t.Boolean(),
})

export const FunctionIdSchema = t.Object({
  'className?': t.Optional(t.String({ description: 'Class name (Java only).' })),
  'filePath?': t.Optional(t.String({ description: 'Path to file (Javascript only).' })),
  functionName: t.Optional(t.String({ description: 'Function name.' })),
})

export const FunctionSchema = t.Object({
  functionId: t.Optional(FunctionIdSchema),
  version: t.Optional(t.Array(t.Unknown(), { description: 'Versions this function relates to.' })),
})

export const GoPkgLockSchema = t.Object({ contents: t.Optional(t.String()) })

export const GradleSchema = t.Unknown()

export const GradleFileSchema = t.Object({
  contents: t.String({
    description: 'The contents of the file, encoded according to the `encoding` field.',
  }),
})

export const GradleRequestPayloadSchema = t.Object({
  encoding: t.Optional(
    t.UnionEnum(['plain', 'base64'], {
      description: 'the encoding for the manifest files sent.',
      default: undefined,
    }),
  ),
  files: t.Object({ target: GradleFileSchema }, { description: 'The manifest files:' }),
})

export const GraphDependencySchema = t.Object({
  nodeId: t.String({ description: 'Node id unique across the graph.' }),
})

export const GroupLevelAuditLogsSchema = t.Unknown()

export const GroupSettingsSchema = t.Object({
  requestAccess: t.Optional(
    t.Object(
      {
        enabled: t.Boolean({
          description:
            'Choose whether a user may request access to Snyk orgs in this group that they are not a member of.',
        }),
      },
      {
        description: 'Can only be updated if `API_KEY` has edit access to request access settings.',
      },
    ),
  ),
  sessionLength: t.Optional(
    t.Number({
      description:
        'The new session length for the group in minutes. This must be an integer between 1 and 43200 (30 days). Setting this value to null will result in this group inheriting from the global default of 30 days.',
    }),
  ),
})

export const GroupsAuditLogsFiltersSchema = t.Object({
  filters: t.Optional(
    t.Object({
      email: t.Optional(
        t.String({
          description:
            "User email address. Will fetch only audit logs originated from this user's actions. Ignored if the userId filter is set.",
        }),
      ),
      event: t.Optional(
        t.UnionEnum(
          [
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
          ],
          {
            description:
              'Will return only logs for this specific event. Only one of event and excludeEvent may be specified in a request.',
            default: undefined,
          },
        ),
      ),
      excludeEvent: t.Optional(
        t.UnionEnum(
          [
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
          ],
          {
            description:
              'Will return logs except logs for this event. Only one of event and excludeEvent may be specified in a request.',
            default: undefined,
          },
        ),
      ),
      projectId: t.Optional(
        t.String({ description: 'Will return only logs for this specific project.' }),
      ),
      userId: t.Optional(
        t.String({
          description:
            "User public ID. Will fetch only audit logs originated from this user's actions.",
        }),
      ),
    }),
  ),
})

export const IgnoreSchema = t.Object({
  ignorePath: t.Object(
    {
      created: t.Optional(t.String({ description: 'The timestamp that the issue was ignored.' })),
      disregardIfFixable: t.Optional(
        t.Boolean({ description: 'Only ignore the issue if no upgrade or patch is available.' }),
      ),
      expires: t.Optional(
        t.String({ description: 'The timestamp that the issue will no longer be ignored.' }),
      ),
      ignoredBy: t.Optional(
        t.Object(
          {
            email: t.String({ description: 'The email of the person who ignored the issue.' }),
            id: t.Optional(
              t.String({ description: 'The user ID of the person who ignored the issue.' }),
            ),
            name: t.String({ description: 'The name of the person who ignored the issue.' }),
          },
          { description: 'The person who ignored the issue.' },
        ),
      ),
      reason: t.Optional(t.String({ description: 'The reason that the issue was ignored.' })),
      reasonType: t.Optional(
        t.UnionEnum(['not-vulnerable', 'wont-fix', 'temporary-ignore'], {
          description: 'The classification of the ignore.',
          default: undefined,
        }),
      ),
    },
    { description: 'The path that should be ignored. Wildcards can be specified with a `*`.' },
  ),
})

export const IgnoreRuleSchema = t.Object({
  disregardIfFixable: t.Boolean({
    description: 'Only ignore the issue if no upgrade or patch is available.',
  }),
  expires: t.Optional(
    t.String({ description: 'The timestamp that the issue will no longer be ignored.' }),
  ),
  ignorePath: t.Optional(
    t.String({ description: 'The path to ignore (default is `*` which represents all paths).' }),
  ),
  reason: t.Optional(t.String({ description: 'The reason that the issue was ignored.' })),
  reasonType: t.UnionEnum(['not-vulnerable', 'wont-fix', 'temporary-ignore'], {
    description: 'The classification of the ignore.',
    default: undefined,
  }),
})

export const IgnoreRulesSchema = t.Array(t.Unknown())

export const IgnoredIssuesSchema = t.Unknown()

export const IgnoresSchema = t.Array(t.Unknown())

export const ImportSchema = t.Unknown()

export const ImportJobSchema = t.Unknown()

export const IndividualProjectSchema = t.Unknown()

export const IntegrationSchema = t.Unknown()

export const IntegrationCredentialsSchema = t.Object({})

export const IntegrationTypeSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const IntegrationAuthenticationSchema = t.Unknown()

export const IntegrationBrokerTokenProvisioningSchema = t.Unknown()

export const IntegrationBrokerTokenSwitchingSchema = t.Unknown()

export const IntegrationByTypeSchema = t.Unknown()

export const IntegrationCloningSchema = t.Unknown()

export const PullRequestAssignmentSchema = t.Object({
  assignees: t.Optional(
    t.Array(t.Unknown(), {
      description: "an array of usernames that have contributed to the organization's project(s).",
    }),
  ),
  enabled: t.Optional(
    t.Boolean({ description: "if the organization's project(s) will assign Snyk pull requests." }),
  ),
  type: t.Optional(AssignmentTypeSchema),
})

export const IntegrationSettingsSchema = t.Object({
  autoDepUpgradeEnabled: t.Optional(
    t.Boolean({ description: 'Defines if the functionality is enabled' }),
  ),
  autoDepUpgradeIgnoredDependencies: t.Optional(
    t.Array(t.Unknown(), {
      description: 'A list of strings defining what dependencies should be ignored',
    }),
  ),
  autoDepUpgradeLimit: t.Optional(
    t.Number({
      description:
        'A limit on how many automatic dependency upgrade PRs can be opened simultaneously',
    }),
  ),
  autoDepUpgradeMinAge: t.Optional(
    t.Number({ description: 'The age (in days) that an automatic dependency check is valid for' }),
  ),
  autoRemediationPrs: t.Optional(
    t.Object(
      {
        backlogPrsEnabled: t.Optional(
          t.Boolean({
            description: 'If true, allows automatic remediation of prioritized backlog issues',
          }),
        ),
        freshPrsEnabled: t.Optional(
          t.Boolean({
            description:
              'If true, allows automatic remediation of newly identified issues, or older issues where a fix has been identified',
          }),
        ),
        usePatchRemediation: t.Optional(
          t.Boolean({ description: 'If true, allows using patched remediation' }),
        ),
      },
      { description: 'Defines automatic remediation policies' },
    ),
  ),
  dockerfileSCMEnabled: t.Optional(
    t.Boolean({
      description:
        'If true, will automatically detect and scan Dockerfiles in your Git repositories, surface base image vulnerabilities and recommend possible fixes',
    }),
  ),
  manualRemediationPrs: t.Optional(
    t.Object(
      {
        usePatchRemediation: t.Optional(
          t.Boolean({ description: 'If true, allows using patched remediation' }),
        ),
      },
      { description: 'Defines manual remediation policies' },
    ),
  ),
  pullRequestAssignment: t.Optional(PullRequestAssignmentSchema),
  pullRequestFailOnAnyVulns: t.Optional(
    t.Boolean({
      description:
        'If an opened PR should fail to be validated if any vulnerable dependencies have been detected',
    }),
  ),
  pullRequestFailOnlyForHighSeverity: t.Optional(
    t.Boolean({
      description:
        'If an opened PR only should fail its validation if any dependencies are marked as being of high severity',
    }),
  ),
  pullRequestTestEnabled: t.Optional(t.Boolean({ description: 'If opened PRs should be tested' })),
})

export const IntegrationsSchema = t.Object({
  key: t.Optional(t.String({ description: 'The name of an integration' })),
  value: t.Optional(
    t.String({ description: 'Alphanumeric UUID including - with a limit of 36 characters' }),
  ),
})

export const IntegrationsBodySchema = t.Object({})

export const IssueCountsSchema = t.Object({
  results: t.Array(
    t.Object({
      count: t.Number({ description: 'The number of issues' }),
      day: t.String({ description: 'The date in the format `YYYY-MM-DD`' }),
      fixable: t.Optional(
        t.Object({
          false: t.Optional(t.Number({ description: 'The number of non-fixable issues' })),
          true: t.Optional(t.Number({ description: 'The number of fixable issues' })),
        }),
      ),
      severity: t.Optional(
        t.Object({
          critical: t.Optional(t.Number({ description: 'The number of critical severity issues' })),
          high: t.Optional(t.Number({ description: 'The number of high severity issues' })),
          low: t.Optional(t.Number({ description: 'The number of low severity issues' })),
          medium: t.Optional(t.Number({ description: 'The number of medium severity issues' })),
        }),
      ),
    }),
    { description: 'A list of issue counts by day' },
  ),
})

export const PriorityScoreSchema = t.Object({
  max: t.Optional(t.Number()),
  min: t.Optional(t.Number()),
})

export const IssueCountsFiltersSchema = t.Object({
  filters: t.Optional(
    t.Object({
      fixable: t.Optional(
        t.Boolean({
          description:
            'If set to `true`, only include issues which are fixable, if set to `false`, only include issues which are not fixable. An issue is fixable if it is either upgradable, patchable or pinnable. Also see isUpgradable, isPatchable and isPinnable filters.',
        }),
      ),
      ignored: t.Optional(
        t.Boolean({
          description:
            'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
        }),
      ),
      isPatchable: t.Optional(
        t.Boolean({
          description:
            'If set to `true`, only include issues which are patchable, if set to `false`, only include issues which are not patchable',
        }),
      ),
      isPinnable: t.Optional(
        t.Boolean({
          description:
            'If set to `true`, only include issues which are pinnable, if set to `false`, only include issues which are not pinnable',
        }),
      ),
      isUpgradable: t.Optional(
        t.Boolean({
          description:
            'If set to `true`, only include issues which are upgradable, if set to `false`, only include issues which are not upgradable',
        }),
      ),
      languages: t.Optional(
        t.Array(t.Unknown(), { description: 'The type of languages to filter the results by' }),
      ),
      orgs: t.Array(t.Unknown(), { description: 'The list of org IDs to filter the results by' }),
      patched: t.Optional(
        t.Boolean({
          description:
            'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched',
        }),
      ),
      priorityScore: t.Optional(PriorityScoreSchema),
      projects: t.Optional(
        t.Array(t.Unknown(), {
          description: 'The list of project IDs to filter issues by, max projects allowed is 1000',
        }),
      ),
      severity: t.Optional(
        t.Array(t.Unknown(), {
          description: 'The severity levels of issues to filter the results by',
        }),
      ),
      types: t.Optional(
        t.Array(t.Unknown(), { description: 'The type of issues to filter the results by' }),
      ),
    }),
  ),
})

export const IssueCountsOverTimeSchema = t.Unknown()

export const IssuePathsSchema = t.Object({
  links: t.Optional(
    t.Object(
      {
        last: t.Optional(
          t.String({ description: 'The URL of the last page of paths for the issue' }),
        ),
        next: t.Optional(
          t.String({
            description: 'The URL of the next page of paths for the issue, if not on the last page',
          }),
        ),
        prev: t.Optional(
          t.String({
            description:
              'The URL of the previous page of paths for the issue, if not on the first page',
          }),
        ),
      },
      { description: 'Onward links from this record' },
    ),
  ),
  paths: t.Optional(
    t.Array(
      t.Array(
        t.Object({
          fixVersion: t.Optional(
            t.String({
              description:
                'The version to upgrade the package to in order to resolve the issue. This will only appear on the first element of the path, and only if the issue can be fixed by upgrading packages. Note that if the fix requires upgrading transitive dependencies, `fixVersion` will be the same as `version`.',
            }),
          ),
          name: t.Optional(t.String({ description: 'The package name' })),
          version: t.Optional(t.String({ description: 'The package version' })),
        }),
      ),
      { description: 'A list of the dependency paths that introduce the issue' },
    ),
  ),
  snapshotId: t.Optional(
    t.String({ description: 'The identifier of the snapshot for which the paths have been found' }),
  ),
  total: t.Optional(t.Number({ description: 'The total number of results' })),
})

export const IssuesSchema = t.Object({
  results: t.Array(
    t.Object({
      fixedDate: t.Optional(t.String({ description: 'The date that the issue was fixed' })),
      introducedDate: t.String({
        description: 'The date that the issue was introduced into the project',
      }),
      isFixed: t.Boolean({ description: 'Whether the issue has been fixed' }),
      issue: t.Object({
        CVSSv3: t.Optional(
          t.String({
            description:
              'The CVSS v3 string that signifies how the CVSS score was calculated (not applicable to licenses)',
          }),
        ),
        credit: t.Optional(
          t.Array(t.Unknown(), {
            description:
              'The list of people responsible for first uncovering or reporting the issue (not applicable to licenses)',
          }),
        ),
        cvssScore: t.Optional(
          t.Number({
            description:
              'The CVSS score that results from running the CVSSv3 string (not applicable to licenses)',
          }),
        ),
        disclosureTime: t.Optional(
          t.String({
            description:
              'The date that the vulnerability was first disclosed (not applicable to licenses)',
          }),
        ),
        exploitMaturity: t.String({ description: 'The exploit maturity of the issue' }),
        id: t.String({ description: 'The identifier of the issue' }),
        identifiers: t.Optional(
          t.Object(
            {
              CVE: t.Optional(
                t.Array(t.Unknown(), {
                  description: 'Common Vulnerability Enumeration identifiers',
                }),
              ),
              CWE: t.Optional(
                t.Array(t.Unknown(), { description: 'Common Weakness Enumeration identifiers' }),
              ),
              OSVDB: t.Optional(
                t.Array(t.Unknown(), {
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
        ignored: t.Optional(
          t.Array(t.Unknown(), {
            description:
              'The list of ignore rules that were applied to the issue (only present if issue was ignored and no `groupBy` in the API request)',
          }),
        ),
        isIgnored: t.Optional(
          t.Boolean({
            description:
              'Whether the issue has been ignored (only present if there is no `groupBy` in the API request)',
          }),
        ),
        isPatchable: t.Optional(t.Boolean({ description: 'Whether the issue can be patched' })),
        isPatched: t.Optional(
          t.Boolean({
            description:
              'Whether the issue has been patched (not applicable to licenses and only present if there is no `groupBy` in the API request)',
          }),
        ),
        isPinnable: t.Optional(t.Boolean({ description: 'Whether the issue can be pinned' })),
        isUpgradable: t.Optional(
          t.Boolean({
            description:
              'Whether the issue can be fixed by upgrading to a later version of the dependency',
          }),
        ),
        jiraIssueUrl: t.Optional(
          t.String({ description: 'The link to the Jira issue attached to the vulnerability' }),
        ),
        language: t.Optional(t.String({ description: 'The language of the issue' })),
        originalSeverity: t.String({
          description:
            'The original severity status of the issue, as retrieved from Snyk Vulnerability database, before policies are applied',
        }),
        package: t.String({ description: 'The name of the package that the issue relates to' }),
        packageManager: t.Optional(t.String({ description: 'The package manager of the issue' })),
        patches: t.Optional(
          t.Array(t.Unknown(), {
            description:
              'A list of patches available for the given issue (not applicable to licenses)',
          }),
        ),
        priorityScore: t.Optional(
          t.Number({ description: 'The priority score ranging between 0-1000' }),
        ),
        publicationTime: t.Optional(
          t.String({
            description:
              'The date that the vulnerability was first published by Snyk (not applicable to licenses)',
          }),
        ),
        semver: t.Optional(
          t.Object(
            {
              unaffected: t.Optional(
                t.String({ description: 'The ranges that are unaffected by the issue' }),
              ),
              vulnerable: t.Optional(
                t.Array(t.Unknown(), {
                  description: 'The ranges that are vulnerable to the issue',
                }),
              ),
            },
            { description: 'The ranges that are vulnerable and unaffected by the issue' },
          ),
        ),
        severity: t.String({
          description: 'The severity status of the issue, after policies are applied',
        }),
        title: t.String({ description: 'The issue title' }),
        type: t.String({ description: 'The issue type, can be "vuln", "license"' }),
        uniqueSeveritiesList: t.Optional(
          t.Array(t.Unknown(), { description: 'A list of all severities in issue per projects' }),
        ),
        url: t.String({ description: 'URL to a page containing information about the issue' }),
        version: t.String({ description: 'The version of the package that the issue relates to' }),
      }),
      patchedDate: t.Optional(t.String({ description: 'The date that the issue was patched' })),
    }),
    { description: 'A list of issues' },
  ),
  total: t.Number({ description: 'The total number of results found' }),
})

export const IssuesFiltersSchema = t.Object({
  filters: t.Optional(
    t.Object({
      exploitMaturity: t.Optional(
        t.Array(t.Unknown(), {
          description: 'The exploit maturity levels of issues to filter the results by',
        }),
      ),
      fixable: t.Optional(
        t.Boolean({
          description:
            'If set to `true`, only include issues which are fixable, if set to `false`, only include issues which are not fixable. An issue is fixable if it is either upgradable, patchable or pinnable. Also see isUpgradable, isPatchable and isPinnable filters.',
        }),
      ),
      identifier: t.Optional(
        t.String({ description: 'Search term to filter issue name by, or an exact CVE or CWE' }),
      ),
      ignored: t.Optional(
        t.Boolean({
          description:
            'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
        }),
      ),
      isFixed: t.Optional(
        t.Boolean({
          description:
            'If set to `true`, only include issues which are fixed, if set to `false`, only include issues which are not fixed',
        }),
      ),
      isPatchable: t.Optional(
        t.Boolean({
          description:
            'If set to `true`, only include issues which are patchable, if set to `false`, only include issues which are not patchable',
        }),
      ),
      isPinnable: t.Optional(
        t.Boolean({
          description:
            'If set to `true`, only include issues which are pinnable, if set to `false`, only include issues which are not pinnable',
        }),
      ),
      isUpgradable: t.Optional(
        t.Boolean({
          description:
            'If set to `true`, only include issues which are upgradable, if set to `false`, only include issues which are not upgradable',
        }),
      ),
      issues: t.Optional(
        t.Array(t.Unknown(), { description: 'The list of issue IDs to filter issues by' }),
      ),
      languages: t.Optional(
        t.Array(t.Unknown(), { description: 'The type of languages to filter the results by' }),
      ),
      orgs: t.Array(t.Unknown(), { description: 'The list of org IDs to filter the results by' }),
      patched: t.Optional(
        t.Boolean({
          description:
            'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched',
        }),
      ),
      priorityScore: t.Optional(PriorityScoreSchema),
      projects: t.Optional(
        t.Array(t.Unknown(), {
          description: 'The list of project IDs to filter issues by, max projects allowed is 1000',
        }),
      ),
      severity: t.Optional(
        t.Array(t.Unknown(), {
          description: 'The severity levels of issues to filter the results by',
        }),
      ),
      types: t.Optional(
        t.Array(t.Unknown(), { description: 'The type of issues to filter the results by' }),
      ),
    }),
  ),
})

export const JiraIssueSchema = t.Object({
  jiraIssue: t.Optional(
    t.Object(
      {
        id: t.Optional(t.String({ description: 'The id of the issue in Jira.' })),
        key: t.Optional(t.String({ description: 'The key of the issue in Jira.' })),
      },
      { description: 'The details about the jira issue.' },
    ),
  ),
})

export const JiraIssueRequestSchema = t.Object({
  fields: t.Optional(
    t.Object({
      issuetype: t.Optional(
        t.Object(
          {},
          {
            description:
              'See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/#api-rest-api-3-issue-post for details of what to send as fields.',
          },
        ),
      ),
      project: t.Optional(
        t.Object(
          {},
          {
            description:
              'See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/#api-rest-api-3-issue-post for details of what to send as fields.',
          },
        ),
      ),
      summary: t.Optional(
        t.String({
          description:
            'See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/#api-rest-api-3-issue-post for details of what to send as fields.',
        }),
      ),
    }),
  ),
})

export const LatestIssuesSchema = t.Unknown()

export const LatestIssueCountsSchema = t.Unknown()

export const LatestProjectCountsSchema = t.Unknown()

export const LicensesSchema = t.Object({
  results: t.Array(
    t.Object({
      dependencies: t.Array(
        t.Object({
          id: t.String({ description: 'The identifier of the package' }),
          name: t.String({ description: 'The name of the package' }),
          packageManager: t.String({ description: 'The package manager of the dependency' }),
          version: t.String({ description: 'The version of the package' }),
        }),
        { description: 'The dependencies of projects in the organization which have the license' },
      ),
      id: t.String({ description: 'The identifier of the license' }),
      instructions: t.Optional(
        t.String({ description: 'Custom instructions assigned to this license' }),
      ),
      projects: t.Array(
        t.Object({
          id: t.String({ description: 'The identifier of the project' }),
          name: t.String({ description: 'The name of the project' }),
        }),
        { description: 'The projects which contain the license' },
      ),
      severity: t.Optional(
        t.UnionEnum(['none', 'high', 'medium', 'low'], {
          description: 'The severity assigned to this license',
          default: undefined,
        }),
      ),
    }),
    { description: 'A list of licenses' },
  ),
  total: t.Optional(t.Number({ description: 'The number of results returned' })),
})

export const LicensesByOrganizationSchema = t.Unknown()

export const LicensesFiltersSchema = t.Object({
  filters: t.Optional(
    t.Object({
      dependencies: t.Optional(
        t.Array(t.Unknown(), {
          description: 'The list of dependency IDs to filter the results by',
        }),
      ),
      languages: t.Optional(
        t.Array(t.Unknown(), { description: 'The type of languages to filter the results by' }),
      ),
      licenses: t.Optional(
        t.Array(t.Unknown(), { description: 'The list of license IDs to filter the results by' }),
      ),
      projects: t.Optional(
        t.Array(t.Unknown(), { description: 'The list of project IDs to filter the results by' }),
      ),
      severity: t.Optional(
        t.Array(t.Unknown(), { description: 'The severities to filter the results by' }),
      ),
    }),
  ),
})

export const ListAllOrganizationsInAGroupSchema = t.Unknown()

export const ProjectAttributes2Schema = t.Object({
  criticality: t.Optional(t.Array(t.Unknown())),
  environment: t.Optional(t.Array(t.Unknown())),
  lifecycle: t.Optional(t.Array(t.Unknown())),
})

export const ProjectWithoutRemediationSchema = t.Object({
  attributes: t.Optional(ProjectAttributes2Schema),
  branch: t.Optional(
    t.Union([t.String({ description: 'The monitored branch (if available)' }), t.Null()]),
  ),
  browseUrl: t.Optional(t.String({ description: 'URL with project overview' })),
  created: t.Optional(t.String({ description: 'The date that the project was created on' })),
  id: t.Optional(t.String({ description: 'The project identifier' })),
  imageBaseImage: t.Optional(t.String({ description: 'For docker projects shows the base image' })),
  imageCluster: t.Optional(
    t.String({ description: 'For Kubernetes projects shows the origin cluster name' }),
  ),
  imageId: t.Optional(t.String({ description: 'For docker projects shows the ID of the image' })),
  imagePlatform: t.Optional(
    t.String({ description: 'For docker projects shows the platform of the image' }),
  ),
  imageTag: t.Optional(t.String({ description: 'For docker projects shows the tag of the image' })),
  importingUser: t.Optional(
    t.Object(
      {
        email: t.Optional(t.String({ description: 'The email of the user.' })),
        id: t.Optional(t.String({ description: 'The ID of the user.' })),
        name: t.Optional(t.String({ description: 'The name of the user.' })),
        username: t.Optional(t.String({ description: 'The username of the user.' })),
      },
      { description: 'The user who imported the project' },
    ),
  ),
  isMonitored: t.Optional(
    t.Boolean({
      description: 'Describes if a project is currently monitored or it is de-activated',
    }),
  ),
  issueCountsBySeverity: t.Optional(
    t.Object(
      {
        critical: t.Optional(
          t.Number({ description: 'Number of critical severity vulnerabilities' }),
        ),
        high: t.Optional(t.Number({ description: 'Number of high severity vulnerabilities' })),
        low: t.Optional(t.Number({ description: 'Number of low severity vulnerabilities' })),
        medium: t.Optional(t.Number({ description: 'Number of medium severity vulnerabilities' })),
      },
      {
        description: 'Number of known vulnerabilities in the project, not including ignored issues',
      },
    ),
  ),
  lastTestedDate: t.Optional(
    t.String({
      description: 'The date on which the most recent test was conducted for this project',
    }),
  ),
  name: t.Optional(t.String()),
  origin: t.Optional(t.String({ description: 'The origin the project was added from' })),
  owner: t.Optional(
    t.Union([
      t.Object(
        {},
        {
          description:
            'The user who owns the project, null if not set\n\n{\n    "id": "e713cf94-bb02-4ea0-89d9-613cce0caed2",\n    "name": "example-user@snyk.io",\n    "username": "exampleUser",\n    "email": "example-user@snyk.io"\n}',
        },
      ),
      t.Null(),
    ]),
  ),
  readOnly: t.Optional(t.Boolean({ description: 'Whether the project is read-only' })),
  remoteRepoUrl: t.Optional(
    t.String({
      description:
        'The project remote repository url. Only set for projects imported via the Snyk CLI tool.',
    }),
  ),
  tags: t.Optional(t.Array(t.Unknown(), { description: 'List of applied tags' })),
  targetReference: t.Optional(
    t.Union([
      t.String({
        description:
          'The identifier for which revision of the resource is scanned by Snyk. For example this may be a branch for SCM project, or a tag for a container image',
      }),
      t.Null(),
    ]),
  ),
  testFrequency: t.Optional(
    t.String({
      description: "The frequency of automated Snyk re-test. Can be 'daily', 'weekly or 'never'",
    }),
  ),
  totalDependencies: t.Optional(t.Number({ description: 'Number of dependencies of the project' })),
  type: t.Optional(t.String({ description: 'The package manager of the project' })),
})

export const ListAllProjectsSchema = t.Object({
  org: t.Optional(
    t.Object({
      id: t.Optional(t.String({ description: 'The identifier of the org' })),
      name: t.Optional(t.String()),
    }),
  ),
  projects: t.Optional(
    t.Array(ProjectWithoutRemediationSchema, { description: "A list of org's projects" }),
  ),
})

export const ListAllRolesInAGroupSchema = t.Unknown()

export const ListAllTagsInAGroupSchema = t.Unknown()

export const ListMembersInAGroupSchema = t.Unknown()

export const ManageOrganizationSchema = t.Unknown()

export const ManageRolesInOrganizationSchema = t.Unknown()

export const MavenSchema = t.Unknown()

export const MavenAdditionalFileSchema = t.Object({
  contents: t.String({
    description: 'The contents of the file, encoded according to the `encoding` field.',
  }),
})

export const MavenFileSchema = t.Object({
  contents: t.String({
    description: 'The contents of the file, encoded according to the `encoding` field.',
  }),
})

export const MavenRequestPayloadSchema = t.Object({
  encoding: t.Optional(
    t.UnionEnum(['plain', 'base64'], {
      description: 'the encoding for the manifest files sent.',
      default: undefined,
    }),
  ),
  files: t.Object(
    {
      additional: t.Optional(
        t.Array(t.Unknown(), {
          description:
            'additional manifest files (if needed), encoded according the the "encoding" field.',
        }),
      ),
      target: MavenFileSchema,
    },
    { description: 'The manifest files:' },
  ),
})

export const MembersInAnOrganizationOfAGroupSchema = t.Unknown()

export const MembersInOrganizationSchema = t.Unknown()

export const MonitorGraphSchema = t.Object({
  nodes: t.Array(t.Unknown(), { description: 'Array of node objects.' }),
  rootNodeId: t.String({
    description: 'Root node id. Note the root node name is used as your project name.',
  }),
})

export const MonitorPkgManagerSchema = t.Object({
  name: t.String({ description: 'Package manager name.' }),
  repositories: t.Optional(
    t.Array(t.Unknown(), {
      description:
        'A list of package repositories (i.e. maven-central, or npm) that defaults to the canonical package registry for the given package manager.',
    }),
  ),
})

export const MonitorDepGraphDataSchema = t.Object({
  graph: MonitorGraphSchema,
  pkgManager: MonitorPkgManagerSchema,
  pkgs: t.Array(t.Unknown(), { description: 'Array of package dependencies.' }),
  schemaVersion: t.String({ description: 'Snyk DepGraph library schema version.' }),
})

export const MonitorGraphDependencySchema = t.Object({
  nodeId: t.String({ description: 'Node id unique across the graph.' }),
})

export const MonitorMetaDataSchema = t.Object({
  targetFramework: t.Optional(
    t.String({
      description:
        'Required for a NuGet or Paket DepGraph only. Specify the target framework in your project file using Target Framework Monikers (TFMs). For example, netstandard1.0, netcoreapp1.0 or net452. Test each framework separately if you have multiple defined.',
    }),
  ),
})

export const MonitorNodeSchema = t.Object({
  deps: t.Optional(
    t.Array(t.Unknown(), { description: 'An array of package ids this package depends on.' }),
  ),
  nodeId: t.String({ description: 'Node id unique across the graph.' }),
  pkgId: t.String({
    description:
      'Package id reference should match id in pkg array and take the format name@version.',
  }),
})

export const MonitorPackageInfoSchema = t.Object({
  name: t.String({ description: 'Package name.' }),
  version: t.String({ description: 'Package version.' }),
})

export const MonitorPackageSchema = t.Object({
  id: t.String({ description: 'Unique package identifier, should take the format name@version.' }),
  info: MonitorPackageInfoSchema,
})

export const MonitorRepositorySchema = t.Object({
  alias: t.Optional(
    t.String({
      description:
        "deb, apk and rpm package managers should use an alias to indicate the target Operating System, for example 'debian:10'.",
    }),
  ),
})

export const MoveProjectSchema = t.Unknown()

export const MyUserDetailsSchema = t.Unknown()

export const NewIssuesNotificationSettingRequestSchema = t.Object({
  enabled: t.Boolean({ description: 'Whether notifications should be sent' }),
  issueSeverity: t.UnionEnum(['all', 'high'], {
    description:
      'The severity levels of issues to send notifications for (only applicable for `new-remediations-vulnerabilities` notificationType)',
    default: undefined,
  }),
  issueType: t.UnionEnum(['all', 'vuln', 'license', 'none'], {
    description:
      'Filter the types of issue to include in notifications (only applicable for `new-remediations-vulnerabilities` notificationType)',
    default: undefined,
  }),
})

export const NodeSchema = t.Object({
  deps: t.Optional(
    t.Array(t.Unknown(), { description: 'An array of package ids this package depends on.' }),
  ),
  nodeId: t.String({ description: 'Node id unique across the graph.' }),
  pkgId: t.String({
    description:
      'Package id reference should match id in pkg array and take the format name@version.',
  }),
})

export const NotificationSettingResponseSchema = t.Intersect([
  NewIssuesNotificationSettingRequestSchema,
  t.Object({
    inherited: t.Optional(
      t.Boolean({
        description:
          'Whether the setting was found on the requested context directly or inherited from a parent',
      }),
    ),
  }),
])

export const NotificationSettingsSchema = t.Unknown()

export const SimpleNotificationSettingRequestSchema = t.Object({
  enabled: t.Boolean({ description: 'Whether notifications should be sent' }),
})

export const NotificationSettingsRequestSchema = t.Object({
  'new-issues-remediations': t.Optional(NewIssuesNotificationSettingRequestSchema),
  'project-imported': t.Optional(SimpleNotificationSettingRequestSchema),
  'test-limit': t.Optional(SimpleNotificationSettingRequestSchema),
  'weekly-report': t.Optional(SimpleNotificationSettingRequestSchema),
})

export const SimpleNotificationSettingResponseSchema = t.Intersect([
  SimpleNotificationSettingRequestSchema,
  t.Object({
    inherited: t.Optional(
      t.Boolean({
        description:
          'Whether the setting was found on the requested context directly or inherited from a parent',
      }),
    ),
  }),
])

export const NotificationSettingsResponseSchema = t.Object({
  'new-issues-remediations': t.Optional(NotificationSettingResponseSchema),
  'project-imported': t.Optional(SimpleNotificationSettingResponseSchema),
  'test-limit': t.Optional(SimpleNotificationSettingResponseSchema),
  'weekly-report': t.Optional(SimpleNotificationSettingResponseSchema),
})

export const OrgAuditLogsFiltersSchema = t.Object({
  filters: t.Optional(
    t.Object({
      email: t.Optional(
        t.String({
          description:
            "User email address. Will fetch only audit logs originated from this user's actions. Ignored if the userId filter is set.",
        }),
      ),
      event: t.Optional(
        t.UnionEnum(
          [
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
          ],
          {
            description:
              'Will return only logs for this specific event. Only one of event and excludeEvent may be specified in a request.',
            default: undefined,
          },
        ),
      ),
      excludeEvent: t.Optional(
        t.UnionEnum(
          [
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
          ],
          {
            description:
              'Will return logs except logs for this event. Only one of event and excludeEvent may be specified in a request.',
            default: undefined,
          },
        ),
      ),
      projectId: t.Optional(
        t.String({ description: 'Will return only logs for this specific project.' }),
      ),
      userId: t.Optional(
        t.String({
          description:
            "User public ID. Will fetch only audit logs originated from this user's actions.",
        }),
      ),
    }),
  ),
})

export const OrgSettingsRequestSchema = t.Object({
  requestAccess: t.Optional(
    t.Object(
      {
        enabled: t.Boolean({
          description: 'Whether requesting access to the organization is enabled.',
        }),
      },
      {
        description: 'Can only be updated if `API_KEY` has edit access to request access settings.',
      },
    ),
  ),
})

export const OrgSettingsResponseSchema = t.Object({
  requestAccess: t.Optional(
    t.Object(
      {
        enabled: t.Boolean({
          description: 'Whether requesting access to the organization is enabled.',
        }),
      },
      {
        description:
          'Will only be returned if `API_KEY` has read access to request access settings.',
      },
    ),
  ),
})

export const OrganizationLevelAuditLogsSchema = t.Unknown()

export const OrganizationSettingsSchema = t.Unknown()

export const OrganizationsInAGroupSchema = t.Unknown()

export const PackageInfoSchema = t.Object({
  name: t.String({ description: 'Package name.' }),
  version: t.String({ description: 'Package version.' }),
})

export const PackageSchema = t.Object({
  id: t.String({ description: 'Unique package identifier, should take the format name@version.' }),
  info: PackageInfoSchema,
})

export const PackageLockJsonFileSchema = t.Object({
  contents: t.Optional(
    t.String({
      description: 'The contents of the file, encoded according to the `encoding` field.',
    }),
  ),
})

export const PatchSchema = t.Object({
  comments: t.Optional(t.Array(t.Unknown())),
  id: t.Optional(t.String()),
  modificationTime: t.Optional(t.String()),
  urls: t.Optional(t.Array(t.Unknown(), { description: 'Links to patch files to fix an issue.' })),
  version: t.Optional(
    t.String({ description: 'Versions this patch is applicable to, in semver format.' }),
  ),
})

export const PingSchema = t.Unknown()

export const ProjectSchema = t.Object({
  attributes: t.Optional(ProjectAttributes2Schema),
  branch: t.Optional(
    t.Union([t.String({ description: 'The monitored branch (if available)' }), t.Null()]),
  ),
  browseUrl: t.Optional(t.String({ description: 'URL with project overview' })),
  created: t.Optional(t.String({ description: 'The date that the project was created on' })),
  hostname: t.Optional(
    t.Union([
      t.String({ description: 'The hostname for a CLI project, null if not set' }),
      t.Null(),
    ]),
  ),
  id: t.Optional(t.String({ description: 'The project identifier' })),
  imageBaseImage: t.Optional(t.String({ description: 'For docker projects shows the base image' })),
  imageCluster: t.Optional(
    t.String({ description: 'For Kubernetes projects shows the origin cluster name' }),
  ),
  imageId: t.Optional(t.String({ description: 'For docker projects shows the ID of the image' })),
  imagePlatform: t.Optional(
    t.String({ description: 'For docker projects shows the platform of the image' }),
  ),
  imageTag: t.Optional(t.String({ description: 'For docker projects shows the tag of the image' })),
  importingUser: t.Optional(
    t.Object(
      {
        email: t.Optional(t.String({ description: 'The email of the user.' })),
        id: t.Optional(t.String({ description: 'The ID of the user.' })),
        name: t.Optional(t.String({ description: 'The name of the user.' })),
        username: t.Optional(t.String({ description: 'The username of the user.' })),
      },
      { description: 'The user who imported the project' },
    ),
  ),
  isMonitored: t.Optional(
    t.Boolean({
      description: 'Describes if a project is currently monitored or it is de-activated',
    }),
  ),
  issueCountsBySeverity: t.Optional(
    t.Object(
      {
        critical: t.Optional(
          t.Number({ description: 'Number of critical severity vulnerabilities' }),
        ),
        high: t.Optional(t.Number({ description: 'Number of high severity vulnerabilities' })),
        low: t.Optional(t.Number({ description: 'Number of low severity vulnerabilities' })),
        medium: t.Optional(t.Number({ description: 'Number of medium severity vulnerabilities' })),
      },
      {
        description: 'Number of known vulnerabilities in the project, not including ignored issues',
      },
    ),
  ),
  lastTestedDate: t.Optional(
    t.String({
      description: 'The date on which the most recent test was conducted for this project',
    }),
  ),
  name: t.Optional(t.String()),
  origin: t.Optional(t.String({ description: 'The origin the project was added from' })),
  owner: t.Optional(
    t.Union([
      t.Object(
        {},
        {
          description:
            'The user who owns the project, null if not set\n\n{\n    "id": "e713cf94-bb02-4ea0-89d9-613cce0caed2",\n    "name": "example-user@snyk.io",\n    "username": "exampleUser",\n    "email": "example-user@snyk.io"\n}',
        },
      ),
      t.Null(),
    ]),
  ),
  readOnly: t.Optional(t.Boolean({ description: 'Whether the project is read-only' })),
  remediation: t.Optional(
    t.Object(
      {
        patch: t.Optional(
          t.Object(
            {},
            {
              description:
                'Recommended patches to apply to the project\n\n(object)\n   paths (array) - List of paths to the vulnerable dependency that can be patched',
            },
          ),
        ),
        pin: t.Optional(
          t.Object(
            {},
            {
              description:
                'Recommended pins to apply to the project (Python only)\n\n(object)\n    + upgradeTo (string, required) - `package@version` to upgrade to\n    + vulns (array[string], required) - List of vulnerability ids that will be fixed as part of this upgrade\n    + isTransitive (boolean) - Describes if the dependency to be pinned is a transitive dependency',
            },
          ),
        ),
        upgrade: t.Optional(
          t.Object(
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
  remoteRepoUrl: t.Optional(
    t.String({
      description:
        'The project remote repository url. Only set for projects imported via the Snyk CLI tool.',
    }),
  ),
  tags: t.Optional(t.Array(t.Unknown(), { description: 'List of applied tags' })),
  targetReference: t.Optional(
    t.Union([
      t.String({
        description:
          'The identifier for which revision of the resource is scanned by Snyk. For example this may be a branch for SCM project, or a tag for a container image',
      }),
      t.Null(),
    ]),
  ),
  testFrequency: t.Optional(
    t.String({
      description: "The frequency of automated Snyk re-test. Can be 'daily', 'weekly or 'never'",
    }),
  ),
  totalDependencies: t.Optional(t.Number({ description: 'Number of dependencies of the project' })),
  type: t.Optional(t.String({ description: 'The package manager of the project' })),
})

export const ProjectAttributesSchema = t.Unknown()

export const ProjectCountsSchema = t.Object({
  results: t.Array(
    t.Object({
      count: t.Number({ description: 'The number of projects' }),
      day: t.String({ description: 'The date in the format `YYYY-MM-DD`' }),
    }),
    { description: 'A list of project counts by day' },
  ),
})

export const ProjectCountsFiltersSchema = t.Object({
  filters: t.Optional(
    t.Object({
      languages: t.Optional(
        t.Array(t.Unknown(), { description: 'The type of languages to filter the results by' }),
      ),
      orgs: t.Array(t.Unknown(), { description: 'The list of org IDs to filter the results by' }),
      projects: t.Optional(
        t.Array(t.Unknown(), {
          description:
            'The list of project IDs to filter the results by, max projects allowed is 1000',
        }),
      ),
    }),
  ),
})

export const ProjectHistorySchema = t.Unknown()

export const ProjectIssuePathsSchema = t.Unknown()

export const ProjectSnapshotIssuePathsSchema = t.Unknown()

export const ProjectCountsOverTimeSchema = t.Unknown()

export const ProjectDependencyGraphSchema = t.Object({
  depGraph: t.Object(
    {
      graph: t.Object(
        {
          nodes: t.Optional(
            t.Array(
              t.Object({
                deps: t.Array(
                  t.Object({ nodeId: t.String({ description: 'The id of the node' }) }),
                  { description: 'A list of the direct dependencies of the package' },
                ),
                nodeId: t.String({ description: 'The internal id of the node' }),
                pkgId: t.String({ description: 'The id of the package' }),
              }),
              { description: 'A list of the first-level packages' },
            ),
          ),
          rootNodeId: t.String({ description: 'The internal id of the root node' }),
        },
        { description: 'A directional graph of the packages in the project' },
      ),
      pkgManager: t.Object(
        {
          name: t.String({ description: 'The name of the package manager' }),
          repositories: t.Optional(t.Array(t.Object({ alias: t.String() }))),
          version: t.Optional(t.String({ description: 'The version of the package manager' })),
        },
        { description: 'The package manager of the project' },
      ),
      pkgs: t.Array(
        t.Object({
          id: t.String({ description: 'The internal id of the package' }),
          info: t.Object({
            name: t.String({ description: 'The name of the package' }),
            version: t.Optional(t.String({ description: 'The version of the package' })),
          }),
        }),
        { description: 'A list of dependencies in the project' },
      ),
      schemaVersion: t.String({ description: 'The scheme version of the depGraph object' }),
    },
    { description: 'The dependency-graph object' },
  ),
})

export const ProjectIgnoresSchema = t.Unknown()

export const ProjectIssuesFiltersSchema = t.Object({
  filters: t.Optional(
    t.Object({
      exploitMaturity: t.Optional(
        t.Array(t.Unknown(), {
          description: 'The exploit maturity levels of issues to filter the results by',
        }),
      ),
      ignored: t.Optional(
        t.Boolean({
          description:
            'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
        }),
      ),
      patched: t.Optional(
        t.Boolean({
          description:
            'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched',
        }),
      ),
      priorityScore: t.Optional(
        t.Object(
          { max: t.Optional(t.Number()), min: t.Optional(t.Number()) },
          { description: 'Include issues that have a priority score between `min` and `max`' },
        ),
      ),
      severities: t.Optional(
        t.Array(t.Unknown(), {
          description: 'The severity levels of issues to filter the results by',
        }),
      ),
      types: t.Optional(
        t.Array(t.Unknown(), { description: 'The type of issues to filter the results by' }),
      ),
    }),
  ),
})

export const ProjectJiraIssuesSchema = t.Unknown()

export const ProjectMoveSchema = t.Object({
  targetOrgId: t.Optional(
    t.String({
      description:
        'The ID of the organization that the project should be moved to. The API_KEY must have group admin permissions. If the project is moved to a new group, a personal level API key is needed.',
    }),
  ),
})

export const ProjectSettingsSchema = t.Object({
  autoDepUpgradeEnabled: t.Optional(
    t.Boolean({
      description: 'If set to `true`, Snyk will raise dependency upgrade PRs automatically.',
    }),
  ),
  autoDepUpgradeIgnoredDependencies: t.Optional(
    t.Array(t.Unknown(), {
      description:
        'An array of comma-separated strings with names of dependencies you wish Snyk to ignore to upgrade.',
    }),
  ),
  autoDepUpgradeLimit: t.Optional(
    t.Number({ description: 'The limit on auto dependency upgrade PRs.' }),
  ),
  autoDepUpgradeMinAge: t.Optional(
    t.Number({ description: 'The age (in days) that an automatic dependency check is valid for' }),
  ),
  autoRemediationPrs: t.Optional(AutoRemediationPrsSchema),
  pullRequestAssignment: t.Optional(PullRequestAssignmentSchema),
  pullRequestFailOnAnyVulns: t.Optional(
    t.Boolean({
      description:
        'If set to `true`, fail Snyk Test if the repo has any vulnerabilities. Otherwise, fail only when the PR is adding a vulnerable dependency.',
    }),
  ),
  pullRequestFailOnlyForHighSeverity: t.Optional(
    t.Boolean({
      description:
        'If set to `true`, fail Snyk Test only for high and critical severity vulnerabilities',
    }),
  ),
  pullRequestTestEnabled: t.Optional(
    t.Boolean({ description: 'If set to `true`, Snyk Test checks PRs for vulnerabilities.:cq' }),
  ),
})

export const ProjectSnapshotsSchema = t.Object({
  snapshots: t.Optional(
    t.Array(
      t.Object({
        created: t.String({ description: 'The date that the snapshot was taken' }),
        id: t.String({ description: 'The snapshot identifier' }),
        imageBaseImage: t.Optional(t.String()),
        imageId: t.Optional(t.String()),
        imagePlatform: t.Optional(t.String()),
        imageTag: t.Optional(t.String()),
        issueCounts: t.Object(
          {
            license: t.Optional(
              t.Object({
                critical: t.Number({ description: 'Number of critical severity vulnerabilities' }),
                high: t.Number({ description: 'Number of high severity vulnerabilities' }),
                low: t.Number({ description: 'Number of low severity vulnerabilities' }),
                medium: t.Number({ description: 'Number of medium severity vulnerabilities' }),
              }),
            ),
            sast: t.Optional(
              t.Object({
                critical: t.Number({ description: 'Number of critical severity vulnerabilities' }),
                high: t.Number({ description: 'Number of high severity vulnerabilities' }),
                low: t.Number({ description: 'Number of low severity vulnerabilities' }),
                medium: t.Number({ description: 'Number of medium severity vulnerabilities' }),
              }),
            ),
            vuln: t.Optional(
              t.Object({
                critical: t.Number({ description: 'Number of critical severity vulnerabilities' }),
                high: t.Number({ description: 'Number of high severity vulnerabilities' }),
                low: t.Number({ description: 'Number of low severity vulnerabilities' }),
                medium: t.Number({ description: 'Number of medium severity vulnerabilities' }),
              }),
            ),
          },
          {
            description:
              'Number of known vulnerabilities in the project, not including ignored issues',
          },
        ),
        method: t.Optional(
          t.UnionEnum(['api', 'cli', 'recurring', 'web', 'web-test', 'wizard'], {
            description: 'The method by which this snapshot was created.',
            default: undefined,
          }),
        ),
        totalDependencies: t.Number({ description: 'Number of dependencies of the project' }),
      }),
      {
        description: "A list of the project's snapshots, ordered according to date (latest first).",
      },
    ),
  ),
  total: t.Optional(t.Number({ description: 'The total number of results' })),
})

export const ProjectSnapshotsFiltersSchema = t.Object({
  filters: t.Optional(
    t.Object({
      imageId: t.Optional(
        t.String({ description: 'For container projects, filter by the ID of the image' }),
      ),
    }),
  ),
})

export const ProjectTagsSchema = t.Unknown()

export const ProjectsFiltersSchema = t.Object({
  filters: t.Optional(
    t.Object({
      attributes: t.Optional(ProjectAttributes2Schema),
      isMonitored: t.Optional(
        t.Boolean({
          description:
            'If set to `true`, only include projects which are monitored, if set to `false`, only include projects which are not monitored',
        }),
      ),
      name: t.Optional(
        t.String({
          description:
            'If supplied, only projects that have a name that **starts with** this value will be returned',
        }),
      ),
      origin: t.Optional(
        t.String({
          description: 'If supplied, only projects that exactly match this origin will be returned',
        }),
      ),
      tags: t.Optional(
        t.Object({
          includes: t.Optional(
            t.Array(t.Unknown(), {
              description:
                'A project must have all provided tags in order to be included in the response. A maximum of 3 tags can be supplied.',
            }),
          ),
        }),
      ),
      type: t.Optional(
        t.String({
          description: 'If supplied, only projects that exactly match this type will be returned',
        }),
      ),
    }),
  ),
})

export const ProvisionUserSchema = t.Unknown()

export const RemoveProjectTagSchema = t.Unknown()

export const RepositorySchema = t.Object({
  alias: t.Optional(
    t.String({
      description:
        "deb, apk and rpm package managers should use an alias to indicate the target Operating System, for example 'debian:10'.",
    }),
  ),
})

export const SBTFileSchema = t.Object({
  contents: t.String({
    description: 'The contents of the file, encoded according to the `encoding` field.',
  }),
})

export const SemverObjectSchema = t.Object({
  unaffected: t.Optional(
    t.String({
      description:
        'The (semver) range of versions NOT vulnerable to this issue. *Deprecated* and should not be used.',
    }),
  ),
  vulnerable: t.Optional(
    t.String({ description: 'The (semver) range of versions vulnerable to this issue.' }),
  ),
})

export const TagSchema = t.Object({
  key: t.Optional(
    t.String({ description: 'Alphanumeric including - and _ with a limit of 30 characters' }),
  ),
  value: t.Optional(
    t.String({ description: 'Alphanumeric including - and _ with a limit of 50 characters' }),
  ),
})

export const TagBodySchema = t.Object({
  key: t.Optional(t.String({ description: 'Valid tag key.' })),
  value: t.Optional(t.String({ description: 'Valid tag value.' })),
})

export const TestCountsSchema = t.Object({
  results: t.Array(
    t.Object({
      count: t.Number({ description: 'The number of tests conducted' }),
      isPrivate: t.Optional(
        t.Object({
          false: t.Optional(
            t.Number({ description: 'The number of tests conducted against public projects' }),
          ),
          true: t.Optional(
            t.Number({ description: 'The number of tests conducted against private projects' }),
          ),
        }),
      ),
      issuesPrevented: t.Optional(
        t.Object({
          false: t.Optional(
            t.Number({
              description: 'The number of tests that did not prevent issues from being introduced',
            }),
          ),
          true: t.Optional(
            t.Number({
              description: 'The number of tests that prevented issues from being introduced',
            }),
          ),
        }),
      ),
    }),
    { description: 'A list of test counts' },
  ),
})

export const TestCounts2Schema = t.Unknown()

export const TestsFiltersSchema = t.Object({
  filters: t.Optional(
    t.Object({
      isPrivate: t.Optional(
        t.Boolean({
          description:
            'If set to `true`, only include tests which were conducted against private projects, if set to `false` only include tests which were conducted against public projects',
        }),
      ),
      issuesPrevented: t.Optional(
        t.Boolean({
          description:
            'If set to `true`, only include tests which prevented issues from being introduced, if set to `false` only include tests which did not prevent issues from being introduced',
        }),
      ),
      orgs: t.Array(t.Unknown(), { description: 'The list of org IDs to filter the results by' }),
      projects: t.Optional(
        t.Array(t.Unknown(), {
          description: 'The list of project IDs to filter issues by, max projects allowed is 1000',
        }),
      ),
    }),
  ),
})

export const TheSnykOrganizationForARequestSchema = t.Unknown()

export const UpdateMemberRolesInYourOrganizationSchema = t.Unknown()

export const UserDetailsSchema = t.Unknown()

export const UserInvitationToOrganizationSchema = t.Unknown()

export const UserOrganizationNotificationSettingsSchema = t.Unknown()

export const UserProjectNotificationSettingsSchema = t.Unknown()

export const VulnerabilitySchema = t.Object({
  CVSSv3: t.Optional(
    t.String({
      description:
        'Common Vulnerability Scoring System (CVSS) provides a way to capture the principal characteristics of a vulnerability, and produce a numerical score reflecting its severity, as well as a textual representation of that score.',
    }),
  ),
  alternativeIds: t.Optional(t.Object({})),
  creationTime: t.Optional(t.String()),
  credit: t.Optional(t.Object({}, { description: 'The reporter of the vulnerability' })),
  cvssScore: t.Optional(t.Number({ description: 'CVSS Score.' })),
  description: t.Optional(t.String({ description: 'The description of the vulnerability' })),
  disclosureTime: t.Optional(t.String()),
  exploitMaturity: t.Optional(
    t.String({
      description:
        'Snyk exploit maturity for this issue. One of: `mature`, `proof-of-concept`, `no-known-exploit` or `no-data`.',
    }),
  ),
  from: t.Optional(
    t.Object(
      {},
      { description: 'Paths from which the vulnerable package is required in the code base.' },
    ),
  ),
  functions: t.Optional(
    t.Array(t.Unknown(), {
      description: 'List of vulnerable functions inside the vulnerable packages.',
    }),
  ),
  identifiers: t.Optional(
    t.Object({}, { description: 'Additional identifiers for this issue (CVE, CWE, etc).' }),
  ),
  isPatchable: t.Optional(
    t.Boolean({ description: 'Is a patch by Snyk available to fix this vulnerability?' }),
  ),
  isPinnable: t.Optional(
    t.Boolean({
      description: 'Will pinning this package to a newer version fix the vulnerability?',
    }),
  ),
  isUpgradable: t.Optional(
    t.Boolean({ description: 'Will upgrading a top-level dependency fix the vulnerability?' }),
  ),
  language: t.Optional(t.String({ description: 'The programming language for this package.' })),
  modificationTime: t.Optional(t.String()),
  'packageManager `npm`': t.Optional(t.String()),
  packageName: t.Optional(t.String({ description: 'The name of the vulnerable package.' })),
  patches: t.Optional(t.Array(t.Unknown(), { description: 'Patches to fix this issue, by Snyk.' })),
  publicationTime: t.Optional(t.String()),
  semver: t.Optional(SemverObjectSchema),
  severity: t.Optional(
    t.String({
      description:
        'Snyk severity for this issue. One of: `critical`, `medium`, `high`, `medium` or `low`.',
    }),
  ),
  title: t.Optional(t.String({ description: 'The title of the vulnerability' })),
  upgradePath: t.Optional(t.Object({})),
})

export const WebhookSchema = t.Unknown()

export const WebhookCollectionSchema = t.Unknown()

export const YarnLockFileSchema = t.Object({ contents: t.Optional(t.String()) })

export const ComposerSchema = t.Unknown()

export const ComposerRequestPayloadSchema = t.Object({
  encoding: t.Optional(
    t.UnionEnum(['plain', 'base64'], {
      description: 'the encoding for the manifest files sent.',
      default: undefined,
    }),
  ),
  files: t.Object(
    {
      additional: t.Array(t.Unknown(), {
        description: 'a lockfile encoded according the the "encoding" field.',
      }),
      target: t.Object(
        { contents: t.Optional(t.String()) },
        { description: 'the `composer.json` file, encoded according the the "encoding" field.' },
      ),
    },
    { description: 'The manifest files:' },
  ),
})

export const DepSchema = t.Unknown()

export const GolangdepRequestPayloadSchema = t.Object({
  encoding: t.Optional(
    t.UnionEnum(['plain', 'base64'], {
      description: 'the encoding for the manifest files sent.',
      default: undefined,
    }),
  ),
  files: t.Object(
    {
      additional: t.Array(t.Unknown(), {
        description: 'a lockfile encoded according the the "encoding" field.',
      }),
      target: t.Object(
        { contents: t.Optional(t.String()) },
        { description: 'the `Gopkg.toml` file, encoded according the the "encoding" field.' },
      ),
    },
    { description: 'The manifest files:' },
  ),
})

export const GovendorRequestPayloadSchema = t.Object({
  encoding: t.Optional(
    t.UnionEnum(['plain', 'base64'], {
      description: 'the encoding for the manifest files sent.',
      default: undefined,
    }),
  ),
  files: t.Object(
    {
      target: t.Object(
        { contents: t.Optional(t.String()) },
        { description: 'the `vendor.json` file, encoded according the the "encoding" field.' },
      ),
    },
    { description: 'The manifest files:' },
  ),
})

export const GraphRequestPayloadSchema = t.Object({ depGraph: DepGraphDataSchema })

export const IgnorePathSchema = t.Unknown()

export const IssueIdSchema = t.Unknown()

export const MonitorGraphPayloadSchema = t.Object({
  depGraph: MonitorDepGraphDataSchema,
  meta: t.Optional(MonitorMetaDataSchema),
})

export const NpmSchema = t.Unknown()

export const NpmRequestPayloadSchema = t.Object({
  encoding: t.Optional(
    t.UnionEnum(['plain', 'base64'], {
      description: 'the encoding for the manifest files sent.',
      default: undefined,
    }),
  ),
  files: t.Object(
    {
      additional: t.Optional(
        t.Array(t.Unknown(), {
          description:
            'a lockfile can be sent (if needed), encoded according the the "encoding" field.',
        }),
      ),
      target: t.Object(
        { contents: t.String({ description: 'the contents of `package.json` as a string.' }) },
        { description: 'the `package.json` file, encoded according the the "encoding" field.' },
      ),
    },
    { description: 'The manifest files:' },
  ),
})

export const PipSchema = t.Unknown()

export const PipRequestPayloadSchema = t.Object({
  encoding: t.Optional(
    t.UnionEnum(['plain', 'base64'], {
      description: 'the encoding for the manifest files sent.',
      default: undefined,
    }),
  ),
  files: t.Object(
    {
      target: t.Object(
        {
          contents: t.String({
            description:
              'the contents of `requirements.txt` as a string, encoded according to `encoding` above.',
          }),
        },
        { description: 'the `requirements.txt` file, encoded according the the "encoding" field.' },
      ),
    },
    { description: 'The manifest files:' },
  ),
})

export const RubygemsSchema = t.Unknown()

export const RubygemsRequestPayloadSchema = t.Object({
  encoding: t.Optional(
    t.UnionEnum(['plain', 'base64'], {
      description: 'the encoding for the manifest files sent.',
      default: undefined,
    }),
  ),
  files: t.Object(
    {
      target: t.Object(
        { contents: t.String({ description: 'the contents of `Gemfile.lock` as a string.' }) },
        { description: 'the `Gemfile.lock` file, encoded according the the "encoding" field.' },
      ),
    },
    { description: 'The manifest files:' },
  ),
})

export const SbtSchema = t.Unknown()

export const SbtRequestPayloadSchema = t.Object({
  encoding: t.Optional(
    t.UnionEnum(['plain', 'base64'], {
      description: 'the encoding for the manifest files sent.',
      default: undefined,
    }),
  ),
  files: t.Object({ target: SBTFileSchema }, { description: 'The manifest files:' }),
})

export const VendorSchema = t.Unknown()

export const YarnSchema = t.Unknown()

export const YarnRequestPayloadSchema = t.Object({
  encoding: t.Optional(
    t.UnionEnum(['plain', 'base64'], {
      description: 'the encoding for the manifest files sent.',
      default: undefined,
    }),
  ),
  files: t.Object(
    {
      additional: t.Optional(
        t.Array(t.Unknown(), {
          description:
            'a lockfile can be sent (if needed), encoded according the the "encoding" field.',
        }),
      ),
      target: t.Object(
        { contents: t.String({ description: 'the contents of `package.json` as a string.' }) },
        { description: 'the `package.json` file, encoded according the the "encoding" field.' },
      ),
    },
    { description: 'The manifest files:' },
  ),
})

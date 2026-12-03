import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const ASpecificEntitlementByOrganizationSchema = Schema.Unknown

export type ASpecificEntitlementByOrganization = Schema.Schema.Type<
  typeof ASpecificEntitlementByOrganizationSchema
>

export const ActivateAnIndividualProjectSchema = Schema.Unknown

export type ActivateAnIndividualProject = Schema.Schema.Type<
  typeof ActivateAnIndividualProjectSchema
>

export const AddMemberBodySchema = Schema.Struct({
  role: Schema.optionalKey(
    Schema.String.annotate({ description: 'The role of the user, "admin" or "collaborator".' }),
  ),
  userId: Schema.optionalKey(Schema.String.annotate({ description: 'The id of the user.' })),
})

export type AddMemberBody = Schema.Schema.Type<typeof AddMemberBodySchema>

export const AggregatedProjectSnapshotIssuesSchema = Schema.Unknown

export type AggregatedProjectSnapshotIssues = Schema.Schema.Type<
  typeof AggregatedProjectSnapshotIssuesSchema
>

export const AggregatedProjectIssuesSchema = Schema.Unknown

export type AggregatedProjectIssues = Schema.Schema.Type<typeof AggregatedProjectIssuesSchema>

export const AggregatedProjectIssues2Schema = Schema.Struct({
  issues: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        fixInfo: Schema.optionalKey(
          Schema.Struct({
            fixedIn: Schema.optionalKey(
              Schema.Array(Schema.Unknown).annotate({
                description:
                  'The set of versions in which this issue has been fixed. If the issue spanned multiple versions (i.e. `1.x` and `2.x`) then there will be multiple `fixedIn` entries',
              }),
            ),
            isFixable: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  "Whether all of the issue's paths are fixable. Paths that are already patched are not considered fixable unless they have an alternative remediation (e.g. pinning or upgrading). An upgrade path where the only changes are in transitive dependencies is only considered fixable if the package manager supports it.",
              }),
            ),
            isPartiallyFixable: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  "Whether any of the issue's paths can be fixed. Paths that are already patched are not considered fixable unless they have an alternative remediation (e.g. pinning or upgrading).  An upgrade path where the only changes are in transitive dependencies is only considered fixable if the package manager supports it.",
              }),
            ),
            isPatchable: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: "Whether all the of issue's paths are patchable",
              }),
            ),
            isPinnable: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Whether the issue can be fixed by pinning a transitive',
              }),
            ),
            isUpgradable: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: "Whether all of the issue's paths are upgradable",
              }),
            ),
            nearestFixedInVersion: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Nearest version which includes a fix for the issue. This is populated for container projects only.',
              }),
            ),
          }).annotate({
            description:
              'Information about fix/upgrade/pinnable options for the issue (Non-IaC projects only)',
          }),
        ),
        id: Schema.String.annotate({ description: 'The identifier of the issue' }),
        ignoreReasons: Schema.optionalKey(
          Schema.Array(Schema.Unknown).annotate({
            description: 'The list of reasons why the issue was ignored',
          }),
        ),
        introducedThrough: Schema.optionalKey(
          Schema.Array(Schema.Unknown).annotate({
            description:
              'The list of what introduced the issue (it is available only for container project with Dockerfile)',
          }),
        ),
        isIgnored: Schema.Boolean.annotate({ description: 'Whether the issue has been ignored' }),
        isPatched: Schema.Boolean.annotate({
          description: 'Whether the issue has been patched (Non-IaC projects only)',
        }),
        issueData: Schema.Struct({
          CVSSv3: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The CVSS v3 string that signifies how the CVSS score was calculated (Non-IaC projects only)',
            }),
          ),
          credit: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description:
                'The list of people responsible for first uncovering or reporting the issue (Non-IaC projects only)',
            }),
          ),
          cvssScore: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'The CVSS score that results from running the CVSSv3 string (Non-IaC projects only)',
            }),
          ),
          description: Schema.optionalKey(Schema.String),
          disclosureTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The date that the vulnerability was first disclosed',
            }),
          ),
          exploitMaturity: Schema.String.annotate({
            description: 'The exploit maturity of the issue',
          }),
          id: Schema.String.annotate({ description: 'The identifier of the issue' }),
          identifiers: Schema.optionalKey(
            Schema.Struct({
              CVE: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({
                  description: 'Common Vulnerability Enumeration identifiers',
                }),
              ),
              CWE: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({
                  description: 'Common Weakness Enumeration identifiers',
                }),
              ),
              OSVDB: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({
                  description:
                    'Identifiers assigned by the Open Source Vulnerability Database (OSVDB)',
                }),
              ),
            }).annotate({
              description: 'External identifiers assigned to the issue (Non-IaC projects only)',
            }),
          ),
          isMaliciousPackage: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the issue is intentional, indicating a malicious package',
            }),
          ),
          language: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The language of the issue (Non-IaC projects only)',
            }),
          ),
          nearestFixedInVersion: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Nearest version which includes a fix for the issue. This is populated for container projects only. (Non-IaC projects only)',
            }),
          ),
          originalSeverity: Schema.String.annotate({
            description:
              'The original severity status of the issue, as retrieved from Snyk Vulnerability database, before policies are applied',
          }),
          patches: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description:
                'A list of patches available for the given issue (Non-IaC projects only)',
            }),
          ),
          path: Schema.String.annotate({
            description:
              'Path to the resource property violating the policy within the scanned project. (IaC projects only)',
          }),
          publicationTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The date that the vulnerability was first published by Snyk (Non-IaC projects only)',
            }),
          ),
          semver: Schema.optionalKey(
            Schema.Struct({
              unaffected: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The ranges that are unaffected by the issue',
                }),
              ),
              vulnerable: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({
                  description:
                    'The ranges that are vulnerable to the issue. May be an array or a string.',
                }),
              ),
            }).annotate({
              description:
                'The ranges that are vulnerable and unaffected by the issue (Non-IaC projects only)',
            }),
          ),
          severity: Schema.String.annotate({
            description: 'The severity status of the issue, after policies are applied',
          }),
          title: Schema.String.annotate({ description: 'The issue title' }),
          url: Schema.String.annotate({
            description: 'URL to a page containing information about the issue',
          }),
          violatedPolicyPublicId: Schema.String.annotate({
            description: 'The ID of the violated policy in the issue (IaC projects only)',
          }),
        }).annotate({ description: 'The details of the issue' }),
        issueType: Schema.String.annotate({
          description: "type of the issue ('vuln', 'license' or 'configuration')",
        }),
        links: Schema.optionalKey(
          Schema.Struct({
            paths: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The URL for the dependency paths that introduce this issue',
              }),
            ),
          }).annotate({ description: 'Onward links from this record (Non-IaC projects only)' }),
        ),
        pkgName: Schema.String.annotate({
          description: 'The package name (Non-IaC projects only)',
        }),
        pkgVersions: Schema.Array(Schema.String).annotate({
          description: 'List of affected package versions (Non-IaC projects only)',
        }),
        priority: Schema.optionalKey(
          Schema.Struct({
            factors: Schema.optionalKey(
              Schema.Array(Schema.Unknown).annotate({
                description: 'The list of factors that contributed to the priority of the issue',
              }),
            ),
            score: Schema.optionalKey(
              Schema.Number.annotate({ description: 'The priority score of the issue' }),
            ),
          }).annotate({
            description: 'Information about the priority of the issue (Non-IaC projects only)',
          }),
        ),
      }),
    ).annotate({ description: 'An array of identified issues' }),
  ),
})

export type AggregatedProjectIssues2 = Schema.Schema.Type<typeof AggregatedProjectIssues2Schema>

export const AggregatedProjectIssuesFiltersSchema = Schema.Struct({
  filters: Schema.optionalKey(
    Schema.Struct({
      exploitMaturity: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({
          description:
            'The exploit maturity levels of issues to filter the results by (Non-IaC projects only)',
        }),
      ),
      ignored: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
        }),
      ),
      patched: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched (Non-IaC projects only)',
        }),
      ),
      priority: Schema.optionalKey(
        Schema.Struct({
          score: Schema.optionalKey(
            Schema.Struct({
              max: Schema.optionalKey(Schema.Number),
              min: Schema.optionalKey(Schema.Number),
            }).annotate({
              description: 'Include issues where the priority score is between min and max',
            }),
          ),
        }).annotate({
          description: 'The priority to filter the issues by (Non-IaC projects only)',
        }),
      ),
      severities: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({
          description: 'The severity levels of issues to filter the results by',
        }),
      ),
      types: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({
          description: 'The type of issues to filter the results by (Non-IaC projects only)',
        }),
      ),
    }),
  ),
  includeDescription: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "If set to `true`, Include issue's description, if set to `false` (by default), it won't (Non-IaC projects only)",
    }),
  ),
  includeIntroducedThrough: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "If set to `true`, Include issue's introducedThrough, if set to `false` (by default), it won't. It's for container only projects (Non-IaC projects only)",
    }),
  ),
})

export type AggregatedProjectIssuesFilters = Schema.Schema.Type<
  typeof AggregatedProjectIssuesFiltersSchema
>

export const AllIgnoresSchema = Schema.Struct({
  issueId: Schema.Array(Schema.Unknown).annotate({
    description: 'The issue ID that should be ignored.',
  }),
})

export type AllIgnores = Schema.Schema.Type<typeof AllIgnoresSchema>

export const AllJiraIssuesSchema = Schema.Struct({
  issueId: Schema.Array(Schema.Unknown).annotate({
    description: 'The issue ID and relating jira issue.',
  }),
})

export type AllJiraIssues = Schema.Schema.Type<typeof AllJiraIssuesSchema>

export const AllProjectsSchema = Schema.Unknown

export type AllProjects = Schema.Schema.Type<typeof AllProjectsSchema>

export const AssignmentTypeSchema = Schema.Literals(['auto', 'manual'])

export type AssignmentType = Schema.Schema.Type<typeof AssignmentTypeSchema>

export const AutoRemediationPrsSchema = Schema.Struct({
  backlogPrsEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, allows automatic remediation of newly identified issues, or older issues where a fix has been identified',
    }),
  ),
  freshPrsEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true, allows automatic remediation of prioritized backlog issues',
    }),
  ),
  usePatchRemediation: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'If true, allows using patched remediation' }),
  ),
})

export type AutoRemediationPrs = Schema.Schema.Type<typeof AutoRemediationPrsSchema>

export const BrokerSettingsSchema = Schema.Struct({ enabled: Schema.optionalKey(Schema.Boolean) })

export type BrokerSettings = Schema.Schema.Type<typeof BrokerSettingsSchema>

export const ComposerLockSchema = Schema.Struct({ contents: Schema.optionalKey(Schema.String) })

export type ComposerLock = Schema.Schema.Type<typeof ComposerLockSchema>

export const CreateOrganizationSchema = Schema.Unknown

export type CreateOrganization = Schema.Schema.Type<typeof CreateOrganizationSchema>

export const CreateOrganizationsBodySchema = Schema.Struct({
  groupId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The group ID. The `API_KEY` must have access to this group.',
    }),
  ),
  name: Schema.String.annotate({ description: 'The name of the new organization' }),
  sourceOrgId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The id of an organization to copy settings from.\n\nIf provided, this organization must be associated with the same group.\n\nThe items that will be copied are: \nSource control integrations (GitHub, GitLab, BitBucket)\n\\+ Container registries integrations (ACR, Docker Hub, ECR, GCR)\n\\+ Container orchestrators integrations (Kubernetes)\n\\+ PaaS and Serverless Integrations (Heroku, AWS Lambda)\n\\+ Notification integrations (Slack, Jira)\n\\+ Policies\n\\+ Ignore settings\n\\+ Language settings\n\\+ Infrastructure as Code settings\n\\+ Snyk Code settings\n\nThe following will not be copied across:\nService accounts\n\\+ Members\n\\+ Projects\n\\+ Notification preferences',
    }),
  ),
})

export type CreateOrganizationsBody = Schema.Schema.Type<typeof CreateOrganizationsBodySchema>

export const DeactivateAnIndividualProjectSchema = Schema.Unknown

export type DeactivateAnIndividualProject = Schema.Schema.Type<
  typeof DeactivateAnIndividualProjectSchema
>

export const DeleteTagFromGroupSchema = Schema.Unknown

export type DeleteTagFromGroup = Schema.Schema.Type<typeof DeleteTagFromGroupSchema>

export const DeleteTagBodySchema = Schema.Struct({
  force: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'force delete tag that has entities (default is `false`).',
    }),
  ),
  key: Schema.optionalKey(Schema.String.annotate({ description: 'Valid tag key.' })),
  value: Schema.optionalKey(Schema.String.annotate({ description: 'Valid tag value.' })),
})

export type DeleteTagBody = Schema.Schema.Type<typeof DeleteTagBodySchema>

export const DepGraphSchema = Schema.Unknown

export type DepGraph = Schema.Schema.Type<typeof DepGraphSchema>

export const GraphSchema = Schema.Struct({
  nodes: Schema.Array(Schema.Unknown).annotate({ description: 'Array of node objects.' }),
  rootNodeId: Schema.String.annotate({ description: 'Root node id.' }),
})

export type Graph = Schema.Schema.Type<typeof GraphSchema>

export const PkgManagerSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'Package manager name.' }),
  repositories: Schema.optionalKey(
    Schema.Array(Schema.Unknown).annotate({
      description:
        'A list of package repositories (i.e. maven-central, or npm) that defaults to the canonical package registry for the given package manager.',
    }),
  ),
})

export type PkgManager = Schema.Schema.Type<typeof PkgManagerSchema>

export const DepGraphDataSchema = Schema.Struct({
  graph: GraphSchema,
  pkgManager: PkgManagerSchema,
  pkgs: Schema.Array(Schema.Unknown).annotate({ description: 'Array of package dependencies.' }),
  schemaVersion: Schema.String.annotate({ description: 'Snyk DepGraph library schema version.' }),
})

export type DepGraphData = Schema.Schema.Type<typeof DepGraphDataSchema>

export const DepGraph2Schema = Schema.Unknown

export type DepGraph2 = Schema.Schema.Type<typeof DepGraph2Schema>

export const DependenciesSchema = Schema.Struct({
  results: Schema.Array(
    Schema.Struct({
      copyright: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({
          description: 'The copyright notices for the package',
        }),
      ),
      dependenciesWithIssues: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({
          description:
            'The identifiers of dependencies with issues that are depended upon as a result of this dependency',
        }),
      ),
      deprecatedVersions: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({
          description: 'The numbers for those versions that are marked as deprecated',
        }),
      ),
      firstPublishedDate: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The timestamp for when the specified package was first published.',
        }),
      ),
      id: Schema.String.annotate({ description: 'The identifier of the package' }),
      isDeprecated: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'True if the latest version of the package is marked as deprecated; False otherwise.',
        }),
      ),
      issuesCritical: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'The number of critical severity issues in this dependency',
        }),
      ),
      issuesHigh: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'The number of high severity issues in this dependency',
        }),
      ),
      issuesLow: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'The number of low severity issues in this dependency',
        }),
      ),
      issuesMedium: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'The number of medium severity issues in this dependency',
        }),
      ),
      latestVersion: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The latest version available for the specified package',
        }),
      ),
      latestVersionPublishedDate: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The timestamp for when the latest version of the specified package was published.',
        }),
      ),
      licenses: Schema.Array(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'The identifier of the license' }),
          license: Schema.String.annotate({ description: 'The type of the license' }),
          title: Schema.String.annotate({ description: 'The title of the license' }),
        }),
      ).annotate({ description: 'The licenses of the dependency' }),
      name: Schema.String.annotate({ description: 'The name of the package' }),
      projects: Schema.Array(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'The identifier of the project' }),
          name: Schema.String.annotate({ description: 'The name of the project' }),
        }),
      ).annotate({ description: 'The projects which depend on the dependency' }),
      type: Schema.String.annotate({ description: 'The package type of the dependency' }),
      version: Schema.String.annotate({ description: 'The version of the package' }),
    }),
  ).annotate({ description: 'A list of issues' }),
  total: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The number of results returned' }),
  ),
})

export type Dependencies = Schema.Schema.Type<typeof DependenciesSchema>

export const DependenciesByOrganizationSchema = Schema.Unknown

export type DependenciesByOrganization = Schema.Schema.Type<typeof DependenciesByOrganizationSchema>

export const DependenciesFiltersSchema = Schema.Struct({
  filters: Schema.optionalKey(
    Schema.Struct({
      depStatus: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Status of the dependency. Requires reporting entitlement. Options: `deprecated` - Include only deprecated packages; `notDeprecated` - Include all packages that are not marked as deprecated; `any` - Include all packages (default)',
        }),
      ),
      dependencies: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({
          description:
            'The list of dependency IDs to filter the results by (i.e amdefine@1.0.1 or org.javassist:javassist@3.18.1-GA)',
        }),
      ),
      languages: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({
          description: 'The type of languages to filter the results by',
        }),
      ),
      licenses: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({
          description: 'The list of license IDs to filter the results by',
        }),
      ),
      projects: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({
          description: 'The list of project IDs to filter the results by',
        }),
      ),
      severity: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({
          description: 'The severities to filter the results by',
        }),
      ),
    }),
  ),
})

export type DependenciesFilters = Schema.Schema.Type<typeof DependenciesFiltersSchema>

export const EntitlementsByOrganizationSchema = Schema.Unknown

export type EntitlementsByOrganization = Schema.Schema.Type<typeof EntitlementsByOrganizationSchema>

export const ErrorResponseSchema = Schema.Struct({
  code: Schema.Number.annotate({ description: 'The error response code' }),
  error: Schema.Struct({
    innerErrors: Schema.optionalKey(
      Schema.Array(Schema.Unknown).annotate({
        description: 'A list of additional reasons why the error occurred',
      }),
    ),
    name: Schema.String.annotate({ description: 'A descriptive message of the error' }),
  }),
  ok: Schema.Boolean,
})

export type ErrorResponse = Schema.Schema.Type<typeof ErrorResponseSchema>

export const FunctionIdSchema = Schema.Struct({
  'className?': Schema.optionalKey(
    Schema.String.annotate({ description: 'Class name (Java only).' }),
  ),
  'filePath?': Schema.optionalKey(
    Schema.String.annotate({ description: 'Path to file (Javascript only).' }),
  ),
  functionName: Schema.optionalKey(Schema.String.annotate({ description: 'Function name.' })),
})

export type FunctionId = Schema.Schema.Type<typeof FunctionIdSchema>

export const FunctionSchema = Schema.Struct({
  functionId: Schema.optionalKey(FunctionIdSchema),
  version: Schema.optionalKey(
    Schema.Array(Schema.Unknown).annotate({ description: 'Versions this function relates to.' }),
  ),
})

export type Function = Schema.Schema.Type<typeof FunctionSchema>

export const GoPkgLockSchema = Schema.Struct({ contents: Schema.optionalKey(Schema.String) })

export type GoPkgLock = Schema.Schema.Type<typeof GoPkgLockSchema>

export const GradleSchema = Schema.Unknown

export type Gradle = Schema.Schema.Type<typeof GradleSchema>

export const GradleFileSchema = Schema.Struct({
  contents: Schema.String.annotate({
    description: 'The contents of the file, encoded according to the `encoding` field.',
  }),
})

export type GradleFile = Schema.Schema.Type<typeof GradleFileSchema>

export const GradleRequestPayloadSchema = Schema.Struct({
  encoding: Schema.optionalKey(
    Schema.Literals(['plain', 'base64']).annotate({
      description: 'the encoding for the manifest files sent.',
    }),
  ),
  files: Schema.Struct({ target: GradleFileSchema }).annotate({
    description: 'The manifest files:',
  }),
})

export type GradleRequestPayload = Schema.Schema.Type<typeof GradleRequestPayloadSchema>

export const GraphDependencySchema = Schema.Struct({
  nodeId: Schema.String.annotate({ description: 'Node id unique across the graph.' }),
})

export type GraphDependency = Schema.Schema.Type<typeof GraphDependencySchema>

export const GroupLevelAuditLogsSchema = Schema.Unknown

export type GroupLevelAuditLogs = Schema.Schema.Type<typeof GroupLevelAuditLogsSchema>

export const GroupSettingsSchema = Schema.Struct({
  requestAccess: Schema.optionalKey(
    Schema.Struct({
      enabled: Schema.Boolean.annotate({
        description:
          'Choose whether a user may request access to Snyk orgs in this group that they are not a member of.',
      }),
    }).annotate({
      description: 'Can only be updated if `API_KEY` has edit access to request access settings.',
    }),
  ),
  sessionLength: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The new session length for the group in minutes. This must be an integer between 1 and 43200 (30 days). Setting this value to null will result in this group inheriting from the global default of 30 days.',
    }),
  ),
})

export type GroupSettings = Schema.Schema.Type<typeof GroupSettingsSchema>

export const GroupsAuditLogsFiltersSchema = Schema.Struct({
  filters: Schema.optionalKey(
    Schema.Struct({
      email: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "User email address. Will fetch only audit logs originated from this user's actions. Ignored if the userId filter is set.",
        }),
      ),
      event: Schema.optionalKey(
        Schema.Literals([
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
        ]).annotate({
          description:
            'Will return only logs for this specific event. Only one of event and excludeEvent may be specified in a request.',
        }),
      ),
      excludeEvent: Schema.optionalKey(
        Schema.Literals([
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
        ]).annotate({
          description:
            'Will return logs except logs for this event. Only one of event and excludeEvent may be specified in a request.',
        }),
      ),
      projectId: Schema.optionalKey(
        Schema.String.annotate({ description: 'Will return only logs for this specific project.' }),
      ),
      userId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "User public ID. Will fetch only audit logs originated from this user's actions.",
        }),
      ),
    }),
  ),
})

export type GroupsAuditLogsFilters = Schema.Schema.Type<typeof GroupsAuditLogsFiltersSchema>

export const IgnoreSchema = Schema.Struct({
  ignorePath: Schema.Struct({
    created: Schema.optionalKey(
      Schema.String.annotate({ description: 'The timestamp that the issue was ignored.' }),
    ),
    disregardIfFixable: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Only ignore the issue if no upgrade or patch is available.',
      }),
    ),
    expires: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The timestamp that the issue will no longer be ignored.',
      }),
    ),
    ignoredBy: Schema.optionalKey(
      Schema.Struct({
        email: Schema.String.annotate({
          description: 'The email of the person who ignored the issue.',
        }),
        id: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The user ID of the person who ignored the issue.',
          }),
        ),
        name: Schema.String.annotate({
          description: 'The name of the person who ignored the issue.',
        }),
      }).annotate({ description: 'The person who ignored the issue.' }),
    ),
    reason: Schema.optionalKey(
      Schema.String.annotate({ description: 'The reason that the issue was ignored.' }),
    ),
    reasonType: Schema.optionalKey(
      Schema.Literals(['not-vulnerable', 'wont-fix', 'temporary-ignore']).annotate({
        description: 'The classification of the ignore.',
      }),
    ),
  }).annotate({
    description: 'The path that should be ignored. Wildcards can be specified with a `*`.',
  }),
})

export type Ignore = Schema.Schema.Type<typeof IgnoreSchema>

export const IgnoreRuleSchema = Schema.Struct({
  disregardIfFixable: Schema.Boolean.annotate({
    description: 'Only ignore the issue if no upgrade or patch is available.',
  }),
  expires: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp that the issue will no longer be ignored.',
    }),
  ),
  ignorePath: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The path to ignore (default is `*` which represents all paths).',
    }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({ description: 'The reason that the issue was ignored.' }),
  ),
  reasonType: Schema.Literals(['not-vulnerable', 'wont-fix', 'temporary-ignore']).annotate({
    description: 'The classification of the ignore.',
  }),
})

export type IgnoreRule = Schema.Schema.Type<typeof IgnoreRuleSchema>

export const IgnoreRulesSchema = Schema.Array(Schema.Unknown)

export type IgnoreRules = Schema.Schema.Type<typeof IgnoreRulesSchema>

export const IgnoredIssuesSchema = Schema.Unknown

export type IgnoredIssues = Schema.Schema.Type<typeof IgnoredIssuesSchema>

export const IgnoresSchema = Schema.Array(Schema.Unknown)

export type Ignores = Schema.Schema.Type<typeof IgnoresSchema>

export const ImportSchema = Schema.Unknown

export type Import = Schema.Schema.Type<typeof ImportSchema>

export const ImportJobSchema = Schema.Unknown

export type ImportJob = Schema.Schema.Type<typeof ImportJobSchema>

export const IndividualProjectSchema = Schema.Unknown

export type IndividualProject = Schema.Schema.Type<typeof IndividualProjectSchema>

export const IntegrationSchema = Schema.Unknown

export type Integration = Schema.Schema.Type<typeof IntegrationSchema>

export const IntegrationCredentialsSchema = Schema.Struct({})

export type IntegrationCredentials = Schema.Schema.Type<typeof IntegrationCredentialsSchema>

export const IntegrationTypeSchema = Schema.Literals([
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
])

export type IntegrationType = Schema.Schema.Type<typeof IntegrationTypeSchema>

export const IntegrationAuthenticationSchema = Schema.Unknown

export type IntegrationAuthentication = Schema.Schema.Type<typeof IntegrationAuthenticationSchema>

export const IntegrationBrokerTokenProvisioningSchema = Schema.Unknown

export type IntegrationBrokerTokenProvisioning = Schema.Schema.Type<
  typeof IntegrationBrokerTokenProvisioningSchema
>

export const IntegrationBrokerTokenSwitchingSchema = Schema.Unknown

export type IntegrationBrokerTokenSwitching = Schema.Schema.Type<
  typeof IntegrationBrokerTokenSwitchingSchema
>

export const IntegrationByTypeSchema = Schema.Unknown

export type IntegrationByType = Schema.Schema.Type<typeof IntegrationByTypeSchema>

export const IntegrationCloningSchema = Schema.Unknown

export type IntegrationCloning = Schema.Schema.Type<typeof IntegrationCloningSchema>

export const PullRequestAssignmentSchema = Schema.Struct({
  assignees: Schema.optionalKey(
    Schema.Array(Schema.Unknown).annotate({
      description: "an array of usernames that have contributed to the organization's project(s).",
    }),
  ),
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "if the organization's project(s) will assign Snyk pull requests.",
    }),
  ),
  type: Schema.optionalKey(AssignmentTypeSchema),
})

export type PullRequestAssignment = Schema.Schema.Type<typeof PullRequestAssignmentSchema>

export const IntegrationSettingsSchema = Schema.Struct({
  autoDepUpgradeEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Defines if the functionality is enabled' }),
  ),
  autoDepUpgradeIgnoredDependencies: Schema.optionalKey(
    Schema.Array(Schema.Unknown).annotate({
      description: 'A list of strings defining what dependencies should be ignored',
    }),
  ),
  autoDepUpgradeLimit: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'A limit on how many automatic dependency upgrade PRs can be opened simultaneously',
    }),
  ),
  autoDepUpgradeMinAge: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The age (in days) that an automatic dependency check is valid for',
    }),
  ),
  autoRemediationPrs: Schema.optionalKey(
    Schema.Struct({
      backlogPrsEnabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'If true, allows automatic remediation of prioritized backlog issues',
        }),
      ),
      freshPrsEnabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If true, allows automatic remediation of newly identified issues, or older issues where a fix has been identified',
        }),
      ),
      usePatchRemediation: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'If true, allows using patched remediation' }),
      ),
    }).annotate({ description: 'Defines automatic remediation policies' }),
  ),
  dockerfileSCMEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, will automatically detect and scan Dockerfiles in your Git repositories, surface base image vulnerabilities and recommend possible fixes',
    }),
  ),
  manualRemediationPrs: Schema.optionalKey(
    Schema.Struct({
      usePatchRemediation: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'If true, allows using patched remediation' }),
      ),
    }).annotate({ description: 'Defines manual remediation policies' }),
  ),
  pullRequestAssignment: Schema.optionalKey(PullRequestAssignmentSchema),
  pullRequestFailOnAnyVulns: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If an opened PR should fail to be validated if any vulnerable dependencies have been detected',
    }),
  ),
  pullRequestFailOnlyForHighSeverity: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If an opened PR only should fail its validation if any dependencies are marked as being of high severity',
    }),
  ),
  pullRequestTestEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'If opened PRs should be tested' }),
  ),
})

export type IntegrationSettings = Schema.Schema.Type<typeof IntegrationSettingsSchema>

export const IntegrationsSchema = Schema.Struct({
  key: Schema.optionalKey(Schema.String.annotate({ description: 'The name of an integration' })),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Alphanumeric UUID including - with a limit of 36 characters',
    }),
  ),
})

export type Integrations = Schema.Schema.Type<typeof IntegrationsSchema>

export const IntegrationsBodySchema = Schema.Struct({})

export type IntegrationsBody = Schema.Schema.Type<typeof IntegrationsBodySchema>

export const IssueCountsSchema = Schema.Struct({
  results: Schema.Array(
    Schema.Struct({
      count: Schema.Number.annotate({ description: 'The number of issues' }),
      day: Schema.String.annotate({ description: 'The date in the format `YYYY-MM-DD`' }),
      fixable: Schema.optionalKey(
        Schema.Struct({
          false: Schema.optionalKey(
            Schema.Number.annotate({ description: 'The number of non-fixable issues' }),
          ),
          true: Schema.optionalKey(
            Schema.Number.annotate({ description: 'The number of fixable issues' }),
          ),
        }),
      ),
      severity: Schema.optionalKey(
        Schema.Struct({
          critical: Schema.optionalKey(
            Schema.Number.annotate({ description: 'The number of critical severity issues' }),
          ),
          high: Schema.optionalKey(
            Schema.Number.annotate({ description: 'The number of high severity issues' }),
          ),
          low: Schema.optionalKey(
            Schema.Number.annotate({ description: 'The number of low severity issues' }),
          ),
          medium: Schema.optionalKey(
            Schema.Number.annotate({ description: 'The number of medium severity issues' }),
          ),
        }),
      ),
    }),
  ).annotate({ description: 'A list of issue counts by day' }),
})

export type IssueCounts = Schema.Schema.Type<typeof IssueCountsSchema>

export const PriorityScoreSchema = Schema.Struct({
  max: Schema.optionalKey(Schema.Number),
  min: Schema.optionalKey(Schema.Number),
})

export type PriorityScore = Schema.Schema.Type<typeof PriorityScoreSchema>

export const IssueCountsFiltersSchema = Schema.Struct({
  filters: Schema.optionalKey(
    Schema.Struct({
      fixable: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If set to `true`, only include issues which are fixable, if set to `false`, only include issues which are not fixable. An issue is fixable if it is either upgradable, patchable or pinnable. Also see isUpgradable, isPatchable and isPinnable filters.',
        }),
      ),
      ignored: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
        }),
      ),
      isPatchable: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If set to `true`, only include issues which are patchable, if set to `false`, only include issues which are not patchable',
        }),
      ),
      isPinnable: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If set to `true`, only include issues which are pinnable, if set to `false`, only include issues which are not pinnable',
        }),
      ),
      isUpgradable: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If set to `true`, only include issues which are upgradable, if set to `false`, only include issues which are not upgradable',
        }),
      ),
      languages: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({
          description: 'The type of languages to filter the results by',
        }),
      ),
      orgs: Schema.Array(Schema.Unknown).annotate({
        description: 'The list of org IDs to filter the results by',
      }),
      patched: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched',
        }),
      ),
      priorityScore: Schema.optionalKey(PriorityScoreSchema),
      projects: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({
          description: 'The list of project IDs to filter issues by, max projects allowed is 1000',
        }),
      ),
      severity: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({
          description: 'The severity levels of issues to filter the results by',
        }),
      ),
      types: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({
          description: 'The type of issues to filter the results by',
        }),
      ),
    }),
  ),
})

export type IssueCountsFilters = Schema.Schema.Type<typeof IssueCountsFiltersSchema>

export const IssueCountsOverTimeSchema = Schema.Unknown

export type IssueCountsOverTime = Schema.Schema.Type<typeof IssueCountsOverTimeSchema>

export const IssuePathsSchema = Schema.Struct({
  links: Schema.optionalKey(
    Schema.Struct({
      last: Schema.optionalKey(
        Schema.String.annotate({ description: 'The URL of the last page of paths for the issue' }),
      ),
      next: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The URL of the next page of paths for the issue, if not on the last page',
        }),
      ),
      prev: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The URL of the previous page of paths for the issue, if not on the first page',
        }),
      ),
    }).annotate({ description: 'Onward links from this record' }),
  ),
  paths: Schema.optionalKey(
    Schema.Array(
      Schema.Array(
        Schema.Struct({
          fixVersion: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The version to upgrade the package to in order to resolve the issue. This will only appear on the first element of the path, and only if the issue can be fixed by upgrading packages. Note that if the fix requires upgrading transitive dependencies, `fixVersion` will be the same as `version`.',
            }),
          ),
          name: Schema.optionalKey(Schema.String.annotate({ description: 'The package name' })),
          version: Schema.optionalKey(
            Schema.String.annotate({ description: 'The package version' }),
          ),
        }),
      ),
    ).annotate({ description: 'A list of the dependency paths that introduce the issue' }),
  ),
  snapshotId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identifier of the snapshot for which the paths have been found',
    }),
  ),
  total: Schema.optionalKey(Schema.Number.annotate({ description: 'The total number of results' })),
})

export type IssuePaths = Schema.Schema.Type<typeof IssuePathsSchema>

export const IssuesSchema = Schema.Struct({
  results: Schema.Array(
    Schema.Struct({
      fixedDate: Schema.optionalKey(
        Schema.String.annotate({ description: 'The date that the issue was fixed' }),
      ),
      introducedDate: Schema.String.annotate({
        description: 'The date that the issue was introduced into the project',
      }),
      isFixed: Schema.Boolean.annotate({ description: 'Whether the issue has been fixed' }),
      issue: Schema.Struct({
        CVSSv3: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The CVSS v3 string that signifies how the CVSS score was calculated (not applicable to licenses)',
          }),
        ),
        credit: Schema.optionalKey(
          Schema.Array(Schema.Unknown).annotate({
            description:
              'The list of people responsible for first uncovering or reporting the issue (not applicable to licenses)',
          }),
        ),
        cvssScore: Schema.optionalKey(
          Schema.Number.annotate({
            description:
              'The CVSS score that results from running the CVSSv3 string (not applicable to licenses)',
          }),
        ),
        disclosureTime: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The date that the vulnerability was first disclosed (not applicable to licenses)',
          }),
        ),
        exploitMaturity: Schema.String.annotate({
          description: 'The exploit maturity of the issue',
        }),
        id: Schema.String.annotate({ description: 'The identifier of the issue' }),
        identifiers: Schema.optionalKey(
          Schema.Struct({
            CVE: Schema.optionalKey(
              Schema.Array(Schema.Unknown).annotate({
                description: 'Common Vulnerability Enumeration identifiers',
              }),
            ),
            CWE: Schema.optionalKey(
              Schema.Array(Schema.Unknown).annotate({
                description: 'Common Weakness Enumeration identifiers',
              }),
            ),
            OSVDB: Schema.optionalKey(
              Schema.Array(Schema.Unknown).annotate({
                description:
                  'Identifiers assigned by the Open Source Vulnerability Database (OSVDB)',
              }),
            ),
          }).annotate({
            description: 'External identifiers assigned to the issue (not applicable to licenses)',
          }),
        ),
        ignored: Schema.optionalKey(
          Schema.Array(Schema.Unknown).annotate({
            description:
              'The list of ignore rules that were applied to the issue (only present if issue was ignored and no `groupBy` in the API request)',
          }),
        ),
        isIgnored: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Whether the issue has been ignored (only present if there is no `groupBy` in the API request)',
          }),
        ),
        isPatchable: Schema.optionalKey(
          Schema.Boolean.annotate({ description: 'Whether the issue can be patched' }),
        ),
        isPatched: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Whether the issue has been patched (not applicable to licenses and only present if there is no `groupBy` in the API request)',
          }),
        ),
        isPinnable: Schema.optionalKey(
          Schema.Boolean.annotate({ description: 'Whether the issue can be pinned' }),
        ),
        isUpgradable: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Whether the issue can be fixed by upgrading to a later version of the dependency',
          }),
        ),
        jiraIssueUrl: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The link to the Jira issue attached to the vulnerability',
          }),
        ),
        language: Schema.optionalKey(
          Schema.String.annotate({ description: 'The language of the issue' }),
        ),
        originalSeverity: Schema.String.annotate({
          description:
            'The original severity status of the issue, as retrieved from Snyk Vulnerability database, before policies are applied',
        }),
        package: Schema.String.annotate({
          description: 'The name of the package that the issue relates to',
        }),
        packageManager: Schema.optionalKey(
          Schema.String.annotate({ description: 'The package manager of the issue' }),
        ),
        patches: Schema.optionalKey(
          Schema.Array(Schema.Unknown).annotate({
            description:
              'A list of patches available for the given issue (not applicable to licenses)',
          }),
        ),
        priorityScore: Schema.optionalKey(
          Schema.Number.annotate({ description: 'The priority score ranging between 0-1000' }),
        ),
        publicationTime: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The date that the vulnerability was first published by Snyk (not applicable to licenses)',
          }),
        ),
        semver: Schema.optionalKey(
          Schema.Struct({
            unaffected: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The ranges that are unaffected by the issue',
              }),
            ),
            vulnerable: Schema.optionalKey(
              Schema.Array(Schema.Unknown).annotate({
                description: 'The ranges that are vulnerable to the issue',
              }),
            ),
          }).annotate({
            description: 'The ranges that are vulnerable and unaffected by the issue',
          }),
        ),
        severity: Schema.String.annotate({
          description: 'The severity status of the issue, after policies are applied',
        }),
        title: Schema.String.annotate({ description: 'The issue title' }),
        type: Schema.String.annotate({ description: 'The issue type, can be "vuln", "license"' }),
        uniqueSeveritiesList: Schema.optionalKey(
          Schema.Array(Schema.Unknown).annotate({
            description: 'A list of all severities in issue per projects',
          }),
        ),
        url: Schema.String.annotate({
          description: 'URL to a page containing information about the issue',
        }),
        version: Schema.String.annotate({
          description: 'The version of the package that the issue relates to',
        }),
      }),
      patchedDate: Schema.optionalKey(
        Schema.String.annotate({ description: 'The date that the issue was patched' }),
      ),
    }),
  ).annotate({ description: 'A list of issues' }),
  total: Schema.Number.annotate({ description: 'The total number of results found' }),
})

export type Issues = Schema.Schema.Type<typeof IssuesSchema>

export const IssuesFiltersSchema = Schema.Struct({
  filters: Schema.optionalKey(
    Schema.Struct({
      exploitMaturity: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({
          description: 'The exploit maturity levels of issues to filter the results by',
        }),
      ),
      fixable: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If set to `true`, only include issues which are fixable, if set to `false`, only include issues which are not fixable. An issue is fixable if it is either upgradable, patchable or pinnable. Also see isUpgradable, isPatchable and isPinnable filters.',
        }),
      ),
      identifier: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Search term to filter issue name by, or an exact CVE or CWE',
        }),
      ),
      ignored: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
        }),
      ),
      isFixed: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If set to `true`, only include issues which are fixed, if set to `false`, only include issues which are not fixed',
        }),
      ),
      isPatchable: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If set to `true`, only include issues which are patchable, if set to `false`, only include issues which are not patchable',
        }),
      ),
      isPinnable: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If set to `true`, only include issues which are pinnable, if set to `false`, only include issues which are not pinnable',
        }),
      ),
      isUpgradable: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If set to `true`, only include issues which are upgradable, if set to `false`, only include issues which are not upgradable',
        }),
      ),
      issues: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({
          description: 'The list of issue IDs to filter issues by',
        }),
      ),
      languages: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({
          description: 'The type of languages to filter the results by',
        }),
      ),
      orgs: Schema.Array(Schema.Unknown).annotate({
        description: 'The list of org IDs to filter the results by',
      }),
      patched: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched',
        }),
      ),
      priorityScore: Schema.optionalKey(PriorityScoreSchema),
      projects: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({
          description: 'The list of project IDs to filter issues by, max projects allowed is 1000',
        }),
      ),
      severity: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({
          description: 'The severity levels of issues to filter the results by',
        }),
      ),
      types: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({
          description: 'The type of issues to filter the results by',
        }),
      ),
    }),
  ),
})

export type IssuesFilters = Schema.Schema.Type<typeof IssuesFiltersSchema>

export const JiraIssueSchema = Schema.Struct({
  jiraIssue: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.String.annotate({ description: 'The id of the issue in Jira.' }),
      ),
      key: Schema.optionalKey(
        Schema.String.annotate({ description: 'The key of the issue in Jira.' }),
      ),
    }).annotate({ description: 'The details about the jira issue.' }),
  ),
})

export type JiraIssue = Schema.Schema.Type<typeof JiraIssueSchema>

export const JiraIssueRequestSchema = Schema.Struct({
  fields: Schema.optionalKey(
    Schema.Struct({
      issuetype: Schema.optionalKey(
        Schema.Struct({}).annotate({
          description:
            'See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/#api-rest-api-3-issue-post for details of what to send as fields.',
        }),
      ),
      project: Schema.optionalKey(
        Schema.Struct({}).annotate({
          description:
            'See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/#api-rest-api-3-issue-post for details of what to send as fields.',
        }),
      ),
      summary: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/#api-rest-api-3-issue-post for details of what to send as fields.',
        }),
      ),
    }),
  ),
})

export type JiraIssueRequest = Schema.Schema.Type<typeof JiraIssueRequestSchema>

export const LatestIssuesSchema = Schema.Unknown

export type LatestIssues = Schema.Schema.Type<typeof LatestIssuesSchema>

export const LatestIssueCountsSchema = Schema.Unknown

export type LatestIssueCounts = Schema.Schema.Type<typeof LatestIssueCountsSchema>

export const LatestProjectCountsSchema = Schema.Unknown

export type LatestProjectCounts = Schema.Schema.Type<typeof LatestProjectCountsSchema>

export const LicensesSchema = Schema.Struct({
  results: Schema.Array(
    Schema.Struct({
      dependencies: Schema.Array(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'The identifier of the package' }),
          name: Schema.String.annotate({ description: 'The name of the package' }),
          packageManager: Schema.String.annotate({
            description: 'The package manager of the dependency',
          }),
          version: Schema.String.annotate({ description: 'The version of the package' }),
        }),
      ).annotate({
        description: 'The dependencies of projects in the organization which have the license',
      }),
      id: Schema.String.annotate({ description: 'The identifier of the license' }),
      instructions: Schema.optionalKey(
        Schema.String.annotate({ description: 'Custom instructions assigned to this license' }),
      ),
      projects: Schema.Array(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'The identifier of the project' }),
          name: Schema.String.annotate({ description: 'The name of the project' }),
        }),
      ).annotate({ description: 'The projects which contain the license' }),
      severity: Schema.optionalKey(
        Schema.Literals(['none', 'high', 'medium', 'low']).annotate({
          description: 'The severity assigned to this license',
        }),
      ),
    }),
  ).annotate({ description: 'A list of licenses' }),
  total: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The number of results returned' }),
  ),
})

export type Licenses = Schema.Schema.Type<typeof LicensesSchema>

export const LicensesByOrganizationSchema = Schema.Unknown

export type LicensesByOrganization = Schema.Schema.Type<typeof LicensesByOrganizationSchema>

export const LicensesFiltersSchema = Schema.Struct({
  filters: Schema.optionalKey(
    Schema.Struct({
      dependencies: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({
          description: 'The list of dependency IDs to filter the results by',
        }),
      ),
      languages: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({
          description: 'The type of languages to filter the results by',
        }),
      ),
      licenses: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({
          description: 'The list of license IDs to filter the results by',
        }),
      ),
      projects: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({
          description: 'The list of project IDs to filter the results by',
        }),
      ),
      severity: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({
          description: 'The severities to filter the results by',
        }),
      ),
    }),
  ),
})

export type LicensesFilters = Schema.Schema.Type<typeof LicensesFiltersSchema>

export const ListAllOrganizationsInAGroupSchema = Schema.Unknown

export type ListAllOrganizationsInAGroup = Schema.Schema.Type<
  typeof ListAllOrganizationsInAGroupSchema
>

export const ProjectAttributes2Schema = Schema.Struct({
  criticality: Schema.optionalKey(Schema.Array(Schema.Unknown)),
  environment: Schema.optionalKey(Schema.Array(Schema.Unknown)),
  lifecycle: Schema.optionalKey(Schema.Array(Schema.Unknown)),
})

export type ProjectAttributes2 = Schema.Schema.Type<typeof ProjectAttributes2Schema>

export const ProjectWithoutRemediationSchema = Schema.Struct({
  attributes: Schema.optionalKey(ProjectAttributes2Schema),
  branch: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The monitored branch (if available)' }),
  ),
  browseUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'URL with project overview' }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({ description: 'The date that the project was created on' }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The project identifier' })),
  imageBaseImage: Schema.optionalKey(
    Schema.String.annotate({ description: 'For docker projects shows the base image' }),
  ),
  imageCluster: Schema.optionalKey(
    Schema.String.annotate({
      description: 'For Kubernetes projects shows the origin cluster name',
    }),
  ),
  imageId: Schema.optionalKey(
    Schema.String.annotate({ description: 'For docker projects shows the ID of the image' }),
  ),
  imagePlatform: Schema.optionalKey(
    Schema.String.annotate({ description: 'For docker projects shows the platform of the image' }),
  ),
  imageTag: Schema.optionalKey(
    Schema.String.annotate({ description: 'For docker projects shows the tag of the image' }),
  ),
  importingUser: Schema.optionalKey(
    Schema.Struct({
      email: Schema.optionalKey(Schema.String.annotate({ description: 'The email of the user.' })),
      id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the user.' })),
      name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the user.' })),
      username: Schema.optionalKey(
        Schema.String.annotate({ description: 'The username of the user.' }),
      ),
    }).annotate({ description: 'The user who imported the project' }),
  ),
  isMonitored: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Describes if a project is currently monitored or it is de-activated',
    }),
  ),
  issueCountsBySeverity: Schema.optionalKey(
    Schema.Struct({
      critical: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Number of critical severity vulnerabilities' }),
      ),
      high: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Number of high severity vulnerabilities' }),
      ),
      low: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Number of low severity vulnerabilities' }),
      ),
      medium: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Number of medium severity vulnerabilities' }),
      ),
    }).annotate({
      description: 'Number of known vulnerabilities in the project, not including ignored issues',
    }),
  ),
  lastTestedDate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date on which the most recent test was conducted for this project',
    }),
  ),
  name: Schema.optionalKey(Schema.String),
  origin: Schema.optionalKey(
    Schema.String.annotate({ description: 'The origin the project was added from' }),
  ),
  owner: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({
      description:
        'The user who owns the project, null if not set\n\n{\n    "id": "e713cf94-bb02-4ea0-89d9-613cce0caed2",\n    "name": "example-user@snyk.io",\n    "username": "exampleUser",\n    "email": "example-user@snyk.io"\n}',
    }),
  ),
  readOnly: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the project is read-only' }),
  ),
  remoteRepoUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The project remote repository url. Only set for projects imported via the Snyk CLI tool.',
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Schema.Unknown).annotate({ description: 'List of applied tags' }),
  ),
  targetReference: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The identifier for which revision of the resource is scanned by Snyk. For example this may be a branch for SCM project, or a tag for a container image',
    }),
  ),
  testFrequency: Schema.optionalKey(
    Schema.String.annotate({
      description: "The frequency of automated Snyk re-test. Can be 'daily', 'weekly or 'never'",
    }),
  ),
  totalDependencies: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Number of dependencies of the project' }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({ description: 'The package manager of the project' }),
  ),
})

export type ProjectWithoutRemediation = Schema.Schema.Type<typeof ProjectWithoutRemediationSchema>

export const ListAllProjectsSchema = Schema.Struct({
  org: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String.annotate({ description: 'The identifier of the org' })),
      name: Schema.optionalKey(Schema.String),
    }),
  ),
  projects: Schema.optionalKey(
    Schema.Array(ProjectWithoutRemediationSchema).annotate({
      description: "A list of org's projects",
    }),
  ),
})

export type ListAllProjects = Schema.Schema.Type<typeof ListAllProjectsSchema>

export const ListAllRolesInAGroupSchema = Schema.Unknown

export type ListAllRolesInAGroup = Schema.Schema.Type<typeof ListAllRolesInAGroupSchema>

export const ListAllTagsInAGroupSchema = Schema.Unknown

export type ListAllTagsInAGroup = Schema.Schema.Type<typeof ListAllTagsInAGroupSchema>

export const ListMembersInAGroupSchema = Schema.Unknown

export type ListMembersInAGroup = Schema.Schema.Type<typeof ListMembersInAGroupSchema>

export const ManageOrganizationSchema = Schema.Unknown

export type ManageOrganization = Schema.Schema.Type<typeof ManageOrganizationSchema>

export const ManageRolesInOrganizationSchema = Schema.Unknown

export type ManageRolesInOrganization = Schema.Schema.Type<typeof ManageRolesInOrganizationSchema>

export const MavenSchema = Schema.Unknown

export type Maven = Schema.Schema.Type<typeof MavenSchema>

export const MavenAdditionalFileSchema = Schema.Struct({
  contents: Schema.String.annotate({
    description: 'The contents of the file, encoded according to the `encoding` field.',
  }),
})

export type MavenAdditionalFile = Schema.Schema.Type<typeof MavenAdditionalFileSchema>

export const MavenFileSchema = Schema.Struct({
  contents: Schema.String.annotate({
    description: 'The contents of the file, encoded according to the `encoding` field.',
  }),
})

export type MavenFile = Schema.Schema.Type<typeof MavenFileSchema>

export const MavenRequestPayloadSchema = Schema.Struct({
  encoding: Schema.optionalKey(
    Schema.Literals(['plain', 'base64']).annotate({
      description: 'the encoding for the manifest files sent.',
    }),
  ),
  files: Schema.Struct({
    additional: Schema.optionalKey(
      Schema.Array(Schema.Unknown).annotate({
        description:
          'additional manifest files (if needed), encoded according the the "encoding" field.',
      }),
    ),
    target: MavenFileSchema,
  }).annotate({ description: 'The manifest files:' }),
})

export type MavenRequestPayload = Schema.Schema.Type<typeof MavenRequestPayloadSchema>

export const MembersInAnOrganizationOfAGroupSchema = Schema.Unknown

export type MembersInAnOrganizationOfAGroup = Schema.Schema.Type<
  typeof MembersInAnOrganizationOfAGroupSchema
>

export const MembersInOrganizationSchema = Schema.Unknown

export type MembersInOrganization = Schema.Schema.Type<typeof MembersInOrganizationSchema>

export const MonitorGraphSchema = Schema.Struct({
  nodes: Schema.Array(Schema.Unknown).annotate({ description: 'Array of node objects.' }),
  rootNodeId: Schema.String.annotate({
    description: 'Root node id. Note the root node name is used as your project name.',
  }),
})

export type MonitorGraph = Schema.Schema.Type<typeof MonitorGraphSchema>

export const MonitorPkgManagerSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'Package manager name.' }),
  repositories: Schema.optionalKey(
    Schema.Array(Schema.Unknown).annotate({
      description:
        'A list of package repositories (i.e. maven-central, or npm) that defaults to the canonical package registry for the given package manager.',
    }),
  ),
})

export type MonitorPkgManager = Schema.Schema.Type<typeof MonitorPkgManagerSchema>

export const MonitorDepGraphDataSchema = Schema.Struct({
  graph: MonitorGraphSchema,
  pkgManager: MonitorPkgManagerSchema,
  pkgs: Schema.Array(Schema.Unknown).annotate({ description: 'Array of package dependencies.' }),
  schemaVersion: Schema.String.annotate({ description: 'Snyk DepGraph library schema version.' }),
})

export type MonitorDepGraphData = Schema.Schema.Type<typeof MonitorDepGraphDataSchema>

export const MonitorGraphDependencySchema = Schema.Struct({
  nodeId: Schema.String.annotate({ description: 'Node id unique across the graph.' }),
})

export type MonitorGraphDependency = Schema.Schema.Type<typeof MonitorGraphDependencySchema>

export const MonitorMetaDataSchema = Schema.Struct({
  targetFramework: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required for a NuGet or Paket DepGraph only. Specify the target framework in your project file using Target Framework Monikers (TFMs). For example, netstandard1.0, netcoreapp1.0 or net452. Test each framework separately if you have multiple defined.',
    }),
  ),
})

export type MonitorMetaData = Schema.Schema.Type<typeof MonitorMetaDataSchema>

export const MonitorNodeSchema = Schema.Struct({
  deps: Schema.optionalKey(
    Schema.Array(Schema.Unknown).annotate({
      description: 'An array of package ids this package depends on.',
    }),
  ),
  nodeId: Schema.String.annotate({ description: 'Node id unique across the graph.' }),
  pkgId: Schema.String.annotate({
    description:
      'Package id reference should match id in pkg array and take the format name@version.',
  }),
})

export type MonitorNode = Schema.Schema.Type<typeof MonitorNodeSchema>

export const MonitorPackageInfoSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'Package name.' }),
  version: Schema.String.annotate({ description: 'Package version.' }),
})

export type MonitorPackageInfo = Schema.Schema.Type<typeof MonitorPackageInfoSchema>

export const MonitorPackageSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'Unique package identifier, should take the format name@version.',
  }),
  info: MonitorPackageInfoSchema,
})

export type MonitorPackage = Schema.Schema.Type<typeof MonitorPackageSchema>

export const MonitorRepositorySchema = Schema.Struct({
  alias: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "deb, apk and rpm package managers should use an alias to indicate the target Operating System, for example 'debian:10'.",
    }),
  ),
})

export type MonitorRepository = Schema.Schema.Type<typeof MonitorRepositorySchema>

export const MoveProjectSchema = Schema.Unknown

export type MoveProject = Schema.Schema.Type<typeof MoveProjectSchema>

export const MyUserDetailsSchema = Schema.Unknown

export type MyUserDetails = Schema.Schema.Type<typeof MyUserDetailsSchema>

export const NewIssuesNotificationSettingRequestSchema = Schema.Struct({
  enabled: Schema.Boolean.annotate({ description: 'Whether notifications should be sent' }),
  issueSeverity: Schema.Literals(['all', 'high']).annotate({
    description:
      'The severity levels of issues to send notifications for (only applicable for `new-remediations-vulnerabilities` notificationType)',
  }),
  issueType: Schema.Literals(['all', 'vuln', 'license', 'none']).annotate({
    description:
      'Filter the types of issue to include in notifications (only applicable for `new-remediations-vulnerabilities` notificationType)',
  }),
})

export type NewIssuesNotificationSettingRequest = Schema.Schema.Type<
  typeof NewIssuesNotificationSettingRequestSchema
>

export const NodeSchema = Schema.Struct({
  deps: Schema.optionalKey(
    Schema.Array(Schema.Unknown).annotate({
      description: 'An array of package ids this package depends on.',
    }),
  ),
  nodeId: Schema.String.annotate({ description: 'Node id unique across the graph.' }),
  pkgId: Schema.String.annotate({
    description:
      'Package id reference should match id in pkg array and take the format name@version.',
  }),
})

export type Node = Schema.Schema.Type<typeof NodeSchema>

export const NotificationSettingResponseSchema = (() => {
  const M0 = NewIssuesNotificationSettingRequestSchema
  const M1 = Schema.Struct({
    inherited: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Whether the setting was found on the requested context directly or inherited from a parent',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type NotificationSettingResponse = Schema.Schema.Type<
  typeof NotificationSettingResponseSchema
>

export const NotificationSettingsSchema = Schema.Unknown

export type NotificationSettings = Schema.Schema.Type<typeof NotificationSettingsSchema>

export const SimpleNotificationSettingRequestSchema = Schema.Struct({
  enabled: Schema.Boolean.annotate({ description: 'Whether notifications should be sent' }),
})

export type SimpleNotificationSettingRequest = Schema.Schema.Type<
  typeof SimpleNotificationSettingRequestSchema
>

export const NotificationSettingsRequestSchema = Schema.Struct({
  'new-issues-remediations': Schema.optionalKey(NewIssuesNotificationSettingRequestSchema),
  'project-imported': Schema.optionalKey(SimpleNotificationSettingRequestSchema),
  'test-limit': Schema.optionalKey(SimpleNotificationSettingRequestSchema),
  'weekly-report': Schema.optionalKey(SimpleNotificationSettingRequestSchema),
})

export type NotificationSettingsRequest = Schema.Schema.Type<
  typeof NotificationSettingsRequestSchema
>

export const SimpleNotificationSettingResponseSchema = (() => {
  const M0 = SimpleNotificationSettingRequestSchema
  const M1 = Schema.Struct({
    inherited: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Whether the setting was found on the requested context directly or inherited from a parent',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type SimpleNotificationSettingResponse = Schema.Schema.Type<
  typeof SimpleNotificationSettingResponseSchema
>

export const NotificationSettingsResponseSchema = Schema.Struct({
  'new-issues-remediations': Schema.optionalKey(NotificationSettingResponseSchema),
  'project-imported': Schema.optionalKey(SimpleNotificationSettingResponseSchema),
  'test-limit': Schema.optionalKey(SimpleNotificationSettingResponseSchema),
  'weekly-report': Schema.optionalKey(SimpleNotificationSettingResponseSchema),
})

export type NotificationSettingsResponse = Schema.Schema.Type<
  typeof NotificationSettingsResponseSchema
>

export const OrgAuditLogsFiltersSchema = Schema.Struct({
  filters: Schema.optionalKey(
    Schema.Struct({
      email: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "User email address. Will fetch only audit logs originated from this user's actions. Ignored if the userId filter is set.",
        }),
      ),
      event: Schema.optionalKey(
        Schema.Literals([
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
        ]).annotate({
          description:
            'Will return only logs for this specific event. Only one of event and excludeEvent may be specified in a request.',
        }),
      ),
      excludeEvent: Schema.optionalKey(
        Schema.Literals([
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
        ]).annotate({
          description:
            'Will return logs except logs for this event. Only one of event and excludeEvent may be specified in a request.',
        }),
      ),
      projectId: Schema.optionalKey(
        Schema.String.annotate({ description: 'Will return only logs for this specific project.' }),
      ),
      userId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "User public ID. Will fetch only audit logs originated from this user's actions.",
        }),
      ),
    }),
  ),
})

export type OrgAuditLogsFilters = Schema.Schema.Type<typeof OrgAuditLogsFiltersSchema>

export const OrgSettingsRequestSchema = Schema.Struct({
  requestAccess: Schema.optionalKey(
    Schema.Struct({
      enabled: Schema.Boolean.annotate({
        description: 'Whether requesting access to the organization is enabled.',
      }),
    }).annotate({
      description: 'Can only be updated if `API_KEY` has edit access to request access settings.',
    }),
  ),
})

export type OrgSettingsRequest = Schema.Schema.Type<typeof OrgSettingsRequestSchema>

export const OrgSettingsResponseSchema = Schema.Struct({
  requestAccess: Schema.optionalKey(
    Schema.Struct({
      enabled: Schema.Boolean.annotate({
        description: 'Whether requesting access to the organization is enabled.',
      }),
    }).annotate({
      description: 'Will only be returned if `API_KEY` has read access to request access settings.',
    }),
  ),
})

export type OrgSettingsResponse = Schema.Schema.Type<typeof OrgSettingsResponseSchema>

export const OrganizationLevelAuditLogsSchema = Schema.Unknown

export type OrganizationLevelAuditLogs = Schema.Schema.Type<typeof OrganizationLevelAuditLogsSchema>

export const OrganizationSettingsSchema = Schema.Unknown

export type OrganizationSettings = Schema.Schema.Type<typeof OrganizationSettingsSchema>

export const OrganizationsInAGroupSchema = Schema.Unknown

export type OrganizationsInAGroup = Schema.Schema.Type<typeof OrganizationsInAGroupSchema>

export const PackageInfoSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'Package name.' }),
  version: Schema.String.annotate({ description: 'Package version.' }),
})

export type PackageInfo = Schema.Schema.Type<typeof PackageInfoSchema>

export const PackageSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'Unique package identifier, should take the format name@version.',
  }),
  info: PackageInfoSchema,
})

export type Package = Schema.Schema.Type<typeof PackageSchema>

export const PackageLockJsonFileSchema = Schema.Struct({
  contents: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The contents of the file, encoded according to the `encoding` field.',
    }),
  ),
})

export type PackageLockJsonFile = Schema.Schema.Type<typeof PackageLockJsonFileSchema>

export const PatchSchema = Schema.Struct({
  comments: Schema.optionalKey(Schema.Array(Schema.Unknown)),
  id: Schema.optionalKey(Schema.String),
  modificationTime: Schema.optionalKey(Schema.String),
  urls: Schema.optionalKey(
    Schema.Array(Schema.Unknown).annotate({ description: 'Links to patch files to fix an issue.' }),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Versions this patch is applicable to, in semver format.',
    }),
  ),
})

export type Patch = Schema.Schema.Type<typeof PatchSchema>

export const PingSchema = Schema.Unknown

export type Ping = Schema.Schema.Type<typeof PingSchema>

export const ProjectSchema = Schema.Struct({
  attributes: Schema.optionalKey(ProjectAttributes2Schema),
  branch: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The monitored branch (if available)' }),
  ),
  browseUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'URL with project overview' }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({ description: 'The date that the project was created on' }),
  ),
  hostname: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The hostname for a CLI project, null if not set',
    }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The project identifier' })),
  imageBaseImage: Schema.optionalKey(
    Schema.String.annotate({ description: 'For docker projects shows the base image' }),
  ),
  imageCluster: Schema.optionalKey(
    Schema.String.annotate({
      description: 'For Kubernetes projects shows the origin cluster name',
    }),
  ),
  imageId: Schema.optionalKey(
    Schema.String.annotate({ description: 'For docker projects shows the ID of the image' }),
  ),
  imagePlatform: Schema.optionalKey(
    Schema.String.annotate({ description: 'For docker projects shows the platform of the image' }),
  ),
  imageTag: Schema.optionalKey(
    Schema.String.annotate({ description: 'For docker projects shows the tag of the image' }),
  ),
  importingUser: Schema.optionalKey(
    Schema.Struct({
      email: Schema.optionalKey(Schema.String.annotate({ description: 'The email of the user.' })),
      id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the user.' })),
      name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the user.' })),
      username: Schema.optionalKey(
        Schema.String.annotate({ description: 'The username of the user.' }),
      ),
    }).annotate({ description: 'The user who imported the project' }),
  ),
  isMonitored: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Describes if a project is currently monitored or it is de-activated',
    }),
  ),
  issueCountsBySeverity: Schema.optionalKey(
    Schema.Struct({
      critical: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Number of critical severity vulnerabilities' }),
      ),
      high: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Number of high severity vulnerabilities' }),
      ),
      low: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Number of low severity vulnerabilities' }),
      ),
      medium: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Number of medium severity vulnerabilities' }),
      ),
    }).annotate({
      description: 'Number of known vulnerabilities in the project, not including ignored issues',
    }),
  ),
  lastTestedDate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date on which the most recent test was conducted for this project',
    }),
  ),
  name: Schema.optionalKey(Schema.String),
  origin: Schema.optionalKey(
    Schema.String.annotate({ description: 'The origin the project was added from' }),
  ),
  owner: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({
      description:
        'The user who owns the project, null if not set\n\n{\n    "id": "e713cf94-bb02-4ea0-89d9-613cce0caed2",\n    "name": "example-user@snyk.io",\n    "username": "exampleUser",\n    "email": "example-user@snyk.io"\n}',
    }),
  ),
  readOnly: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the project is read-only' }),
  ),
  remediation: Schema.optionalKey(
    Schema.Struct({
      patch: Schema.optionalKey(
        Schema.Struct({}).annotate({
          description:
            'Recommended patches to apply to the project\n\n(object)\n   paths (array) - List of paths to the vulnerable dependency that can be patched',
        }),
      ),
      pin: Schema.optionalKey(
        Schema.Struct({}).annotate({
          description:
            'Recommended pins to apply to the project (Python only)\n\n(object)\n    + upgradeTo (string, required) - `package@version` to upgrade to\n    + vulns (array[string], required) - List of vulnerability ids that will be fixed as part of this upgrade\n    + isTransitive (boolean) - Describes if the dependency to be pinned is a transitive dependency',
        }),
      ),
      upgrade: Schema.optionalKey(
        Schema.Struct({}).annotate({
          description:
            'Recommended upgrades to apply to the project\n\n(object)\n    + upgradeTo (string, required) - `package@version` to upgrade to\n    + upgrades (array[string], required) -  List of `package@version` that will be upgraded as part of this upgrade\n    + vulns (array[string], required) - List of vulnerability ids that will be fixed as part of this upgrade',
        }),
      ),
    }).annotate({ description: 'Remediation data (if available)' }),
  ),
  remoteRepoUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The project remote repository url. Only set for projects imported via the Snyk CLI tool.',
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Schema.Unknown).annotate({ description: 'List of applied tags' }),
  ),
  targetReference: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The identifier for which revision of the resource is scanned by Snyk. For example this may be a branch for SCM project, or a tag for a container image',
    }),
  ),
  testFrequency: Schema.optionalKey(
    Schema.String.annotate({
      description: "The frequency of automated Snyk re-test. Can be 'daily', 'weekly or 'never'",
    }),
  ),
  totalDependencies: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Number of dependencies of the project' }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({ description: 'The package manager of the project' }),
  ),
})

export type Project = Schema.Schema.Type<typeof ProjectSchema>

export const ProjectAttributesSchema = Schema.Unknown

export type ProjectAttributes = Schema.Schema.Type<typeof ProjectAttributesSchema>

export const ProjectCountsSchema = Schema.Struct({
  results: Schema.Array(
    Schema.Struct({
      count: Schema.Number.annotate({ description: 'The number of projects' }),
      day: Schema.String.annotate({ description: 'The date in the format `YYYY-MM-DD`' }),
    }),
  ).annotate({ description: 'A list of project counts by day' }),
})

export type ProjectCounts = Schema.Schema.Type<typeof ProjectCountsSchema>

export const ProjectCountsFiltersSchema = Schema.Struct({
  filters: Schema.optionalKey(
    Schema.Struct({
      languages: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({
          description: 'The type of languages to filter the results by',
        }),
      ),
      orgs: Schema.Array(Schema.Unknown).annotate({
        description: 'The list of org IDs to filter the results by',
      }),
      projects: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({
          description:
            'The list of project IDs to filter the results by, max projects allowed is 1000',
        }),
      ),
    }),
  ),
})

export type ProjectCountsFilters = Schema.Schema.Type<typeof ProjectCountsFiltersSchema>

export const ProjectHistorySchema = Schema.Unknown

export type ProjectHistory = Schema.Schema.Type<typeof ProjectHistorySchema>

export const ProjectIssuePathsSchema = Schema.Unknown

export type ProjectIssuePaths = Schema.Schema.Type<typeof ProjectIssuePathsSchema>

export const ProjectSnapshotIssuePathsSchema = Schema.Unknown

export type ProjectSnapshotIssuePaths = Schema.Schema.Type<typeof ProjectSnapshotIssuePathsSchema>

export const ProjectCountsOverTimeSchema = Schema.Unknown

export type ProjectCountsOverTime = Schema.Schema.Type<typeof ProjectCountsOverTimeSchema>

export const ProjectDependencyGraphSchema = Schema.Struct({
  depGraph: Schema.Struct({
    graph: Schema.Struct({
      nodes: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            deps: Schema.Array(
              Schema.Struct({
                nodeId: Schema.String.annotate({ description: 'The id of the node' }),
              }),
            ).annotate({ description: 'A list of the direct dependencies of the package' }),
            nodeId: Schema.String.annotate({ description: 'The internal id of the node' }),
            pkgId: Schema.String.annotate({ description: 'The id of the package' }),
          }),
        ).annotate({ description: 'A list of the first-level packages' }),
      ),
      rootNodeId: Schema.String.annotate({ description: 'The internal id of the root node' }),
    }).annotate({ description: 'A directional graph of the packages in the project' }),
    pkgManager: Schema.Struct({
      name: Schema.String.annotate({ description: 'The name of the package manager' }),
      repositories: Schema.optionalKey(Schema.Array(Schema.Struct({ alias: Schema.String }))),
      version: Schema.optionalKey(
        Schema.String.annotate({ description: 'The version of the package manager' }),
      ),
    }).annotate({ description: 'The package manager of the project' }),
    pkgs: Schema.Array(
      Schema.Struct({
        id: Schema.String.annotate({ description: 'The internal id of the package' }),
        info: Schema.Struct({
          name: Schema.String.annotate({ description: 'The name of the package' }),
          version: Schema.optionalKey(
            Schema.String.annotate({ description: 'The version of the package' }),
          ),
        }),
      }),
    ).annotate({ description: 'A list of dependencies in the project' }),
    schemaVersion: Schema.String.annotate({
      description: 'The scheme version of the depGraph object',
    }),
  }).annotate({ description: 'The dependency-graph object' }),
})

export type ProjectDependencyGraph = Schema.Schema.Type<typeof ProjectDependencyGraphSchema>

export const ProjectIgnoresSchema = Schema.Unknown

export type ProjectIgnores = Schema.Schema.Type<typeof ProjectIgnoresSchema>

export const ProjectIssuesFiltersSchema = Schema.Struct({
  filters: Schema.optionalKey(
    Schema.Struct({
      exploitMaturity: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({
          description: 'The exploit maturity levels of issues to filter the results by',
        }),
      ),
      ignored: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
        }),
      ),
      patched: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched',
        }),
      ),
      priorityScore: Schema.optionalKey(
        Schema.Struct({
          max: Schema.optionalKey(Schema.Number),
          min: Schema.optionalKey(Schema.Number),
        }).annotate({
          description: 'Include issues that have a priority score between `min` and `max`',
        }),
      ),
      severities: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({
          description: 'The severity levels of issues to filter the results by',
        }),
      ),
      types: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({
          description: 'The type of issues to filter the results by',
        }),
      ),
    }),
  ),
})

export type ProjectIssuesFilters = Schema.Schema.Type<typeof ProjectIssuesFiltersSchema>

export const ProjectJiraIssuesSchema = Schema.Unknown

export type ProjectJiraIssues = Schema.Schema.Type<typeof ProjectJiraIssuesSchema>

export const ProjectMoveSchema = Schema.Struct({
  targetOrgId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the organization that the project should be moved to. The API_KEY must have group admin permissions. If the project is moved to a new group, a personal level API key is needed.',
    }),
  ),
})

export type ProjectMove = Schema.Schema.Type<typeof ProjectMoveSchema>

export const ProjectSettingsSchema = Schema.Struct({
  autoDepUpgradeEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If set to `true`, Snyk will raise dependency upgrade PRs automatically.',
    }),
  ),
  autoDepUpgradeIgnoredDependencies: Schema.optionalKey(
    Schema.Array(Schema.Unknown).annotate({
      description:
        'An array of comma-separated strings with names of dependencies you wish Snyk to ignore to upgrade.',
    }),
  ),
  autoDepUpgradeLimit: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The limit on auto dependency upgrade PRs.' }),
  ),
  autoDepUpgradeMinAge: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The age (in days) that an automatic dependency check is valid for',
    }),
  ),
  autoRemediationPrs: Schema.optionalKey(AutoRemediationPrsSchema),
  pullRequestAssignment: Schema.optionalKey(PullRequestAssignmentSchema),
  pullRequestFailOnAnyVulns: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If set to `true`, fail Snyk Test if the repo has any vulnerabilities. Otherwise, fail only when the PR is adding a vulnerable dependency.',
    }),
  ),
  pullRequestFailOnlyForHighSeverity: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If set to `true`, fail Snyk Test only for high and critical severity vulnerabilities',
    }),
  ),
  pullRequestTestEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If set to `true`, Snyk Test checks PRs for vulnerabilities.:cq',
    }),
  ),
})

export type ProjectSettings = Schema.Schema.Type<typeof ProjectSettingsSchema>

export const ProjectSnapshotsSchema = Schema.Struct({
  snapshots: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        created: Schema.String.annotate({ description: 'The date that the snapshot was taken' }),
        id: Schema.String.annotate({ description: 'The snapshot identifier' }),
        imageBaseImage: Schema.optionalKey(Schema.String),
        imageId: Schema.optionalKey(Schema.String),
        imagePlatform: Schema.optionalKey(Schema.String),
        imageTag: Schema.optionalKey(Schema.String),
        issueCounts: Schema.Struct({
          license: Schema.optionalKey(
            Schema.Struct({
              critical: Schema.Number.annotate({
                description: 'Number of critical severity vulnerabilities',
              }),
              high: Schema.Number.annotate({
                description: 'Number of high severity vulnerabilities',
              }),
              low: Schema.Number.annotate({
                description: 'Number of low severity vulnerabilities',
              }),
              medium: Schema.Number.annotate({
                description: 'Number of medium severity vulnerabilities',
              }),
            }),
          ),
          sast: Schema.optionalKey(
            Schema.Struct({
              critical: Schema.Number.annotate({
                description: 'Number of critical severity vulnerabilities',
              }),
              high: Schema.Number.annotate({
                description: 'Number of high severity vulnerabilities',
              }),
              low: Schema.Number.annotate({
                description: 'Number of low severity vulnerabilities',
              }),
              medium: Schema.Number.annotate({
                description: 'Number of medium severity vulnerabilities',
              }),
            }),
          ),
          vuln: Schema.optionalKey(
            Schema.Struct({
              critical: Schema.Number.annotate({
                description: 'Number of critical severity vulnerabilities',
              }),
              high: Schema.Number.annotate({
                description: 'Number of high severity vulnerabilities',
              }),
              low: Schema.Number.annotate({
                description: 'Number of low severity vulnerabilities',
              }),
              medium: Schema.Number.annotate({
                description: 'Number of medium severity vulnerabilities',
              }),
            }),
          ),
        }).annotate({
          description:
            'Number of known vulnerabilities in the project, not including ignored issues',
        }),
        method: Schema.optionalKey(
          Schema.Literals(['api', 'cli', 'recurring', 'web', 'web-test', 'wizard']).annotate({
            description: 'The method by which this snapshot was created.',
          }),
        ),
        totalDependencies: Schema.Number.annotate({
          description: 'Number of dependencies of the project',
        }),
      }),
    ).annotate({
      description: "A list of the project's snapshots, ordered according to date (latest first).",
    }),
  ),
  total: Schema.optionalKey(Schema.Number.annotate({ description: 'The total number of results' })),
})

export type ProjectSnapshots = Schema.Schema.Type<typeof ProjectSnapshotsSchema>

export const ProjectSnapshotsFiltersSchema = Schema.Struct({
  filters: Schema.optionalKey(
    Schema.Struct({
      imageId: Schema.optionalKey(
        Schema.String.annotate({
          description: 'For container projects, filter by the ID of the image',
        }),
      ),
    }),
  ),
})

export type ProjectSnapshotsFilters = Schema.Schema.Type<typeof ProjectSnapshotsFiltersSchema>

export const ProjectTagsSchema = Schema.Unknown

export type ProjectTags = Schema.Schema.Type<typeof ProjectTagsSchema>

export const ProjectsFiltersSchema = Schema.Struct({
  filters: Schema.optionalKey(
    Schema.Struct({
      attributes: Schema.optionalKey(ProjectAttributes2Schema),
      isMonitored: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If set to `true`, only include projects which are monitored, if set to `false`, only include projects which are not monitored',
        }),
      ),
      name: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'If supplied, only projects that have a name that **starts with** this value will be returned',
        }),
      ),
      origin: Schema.optionalKey(
        Schema.String.annotate({
          description: 'If supplied, only projects that exactly match this origin will be returned',
        }),
      ),
      tags: Schema.optionalKey(
        Schema.Struct({
          includes: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description:
                'A project must have all provided tags in order to be included in the response. A maximum of 3 tags can be supplied.',
            }),
          ),
        }),
      ),
      type: Schema.optionalKey(
        Schema.String.annotate({
          description: 'If supplied, only projects that exactly match this type will be returned',
        }),
      ),
    }),
  ),
})

export type ProjectsFilters = Schema.Schema.Type<typeof ProjectsFiltersSchema>

export const ProvisionUserSchema = Schema.Unknown

export type ProvisionUser = Schema.Schema.Type<typeof ProvisionUserSchema>

export const RemoveProjectTagSchema = Schema.Unknown

export type RemoveProjectTag = Schema.Schema.Type<typeof RemoveProjectTagSchema>

export const RepositorySchema = Schema.Struct({
  alias: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "deb, apk and rpm package managers should use an alias to indicate the target Operating System, for example 'debian:10'.",
    }),
  ),
})

export type Repository = Schema.Schema.Type<typeof RepositorySchema>

export const SBTFileSchema = Schema.Struct({
  contents: Schema.String.annotate({
    description: 'The contents of the file, encoded according to the `encoding` field.',
  }),
})

export type SBTFile = Schema.Schema.Type<typeof SBTFileSchema>

export const SemverObjectSchema = Schema.Struct({
  unaffected: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The (semver) range of versions NOT vulnerable to this issue. *Deprecated* and should not be used.',
    }),
  ),
  vulnerable: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The (semver) range of versions vulnerable to this issue.',
    }),
  ),
})

export type SemverObject = Schema.Schema.Type<typeof SemverObjectSchema>

export const TagSchema = Schema.Struct({
  key: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Alphanumeric including - and _ with a limit of 30 characters',
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Alphanumeric including - and _ with a limit of 50 characters',
    }),
  ),
})

export type Tag = Schema.Schema.Type<typeof TagSchema>

export const TagBodySchema = Schema.Struct({
  key: Schema.optionalKey(Schema.String.annotate({ description: 'Valid tag key.' })),
  value: Schema.optionalKey(Schema.String.annotate({ description: 'Valid tag value.' })),
})

export type TagBody = Schema.Schema.Type<typeof TagBodySchema>

export const TestCountsSchema = Schema.Struct({
  results: Schema.Array(
    Schema.Struct({
      count: Schema.Number.annotate({ description: 'The number of tests conducted' }),
      isPrivate: Schema.optionalKey(
        Schema.Struct({
          false: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The number of tests conducted against public projects',
            }),
          ),
          true: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The number of tests conducted against private projects',
            }),
          ),
        }),
      ),
      issuesPrevented: Schema.optionalKey(
        Schema.Struct({
          false: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The number of tests that did not prevent issues from being introduced',
            }),
          ),
          true: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The number of tests that prevented issues from being introduced',
            }),
          ),
        }),
      ),
    }),
  ).annotate({ description: 'A list of test counts' }),
})

export type TestCounts = Schema.Schema.Type<typeof TestCountsSchema>

export const TestCounts2Schema = Schema.Unknown

export type TestCounts2 = Schema.Schema.Type<typeof TestCounts2Schema>

export const TestsFiltersSchema = Schema.Struct({
  filters: Schema.optionalKey(
    Schema.Struct({
      isPrivate: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If set to `true`, only include tests which were conducted against private projects, if set to `false` only include tests which were conducted against public projects',
        }),
      ),
      issuesPrevented: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If set to `true`, only include tests which prevented issues from being introduced, if set to `false` only include tests which did not prevent issues from being introduced',
        }),
      ),
      orgs: Schema.Array(Schema.Unknown).annotate({
        description: 'The list of org IDs to filter the results by',
      }),
      projects: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({
          description: 'The list of project IDs to filter issues by, max projects allowed is 1000',
        }),
      ),
    }),
  ),
})

export type TestsFilters = Schema.Schema.Type<typeof TestsFiltersSchema>

export const TheSnykOrganizationForARequestSchema = Schema.Unknown

export type TheSnykOrganizationForARequest = Schema.Schema.Type<
  typeof TheSnykOrganizationForARequestSchema
>

export const UpdateMemberRolesInYourOrganizationSchema = Schema.Unknown

export type UpdateMemberRolesInYourOrganization = Schema.Schema.Type<
  typeof UpdateMemberRolesInYourOrganizationSchema
>

export const UserDetailsSchema = Schema.Unknown

export type UserDetails = Schema.Schema.Type<typeof UserDetailsSchema>

export const UserInvitationToOrganizationSchema = Schema.Unknown

export type UserInvitationToOrganization = Schema.Schema.Type<
  typeof UserInvitationToOrganizationSchema
>

export const UserOrganizationNotificationSettingsSchema = Schema.Unknown

export type UserOrganizationNotificationSettings = Schema.Schema.Type<
  typeof UserOrganizationNotificationSettingsSchema
>

export const UserProjectNotificationSettingsSchema = Schema.Unknown

export type UserProjectNotificationSettings = Schema.Schema.Type<
  typeof UserProjectNotificationSettingsSchema
>

export const VulnerabilitySchema = Schema.Struct({
  CVSSv3: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Common Vulnerability Scoring System (CVSS) provides a way to capture the principal characteristics of a vulnerability, and produce a numerical score reflecting its severity, as well as a textual representation of that score.',
    }),
  ),
  alternativeIds: Schema.optionalKey(Schema.Struct({})),
  creationTime: Schema.optionalKey(Schema.String),
  credit: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'The reporter of the vulnerability' }),
  ),
  cvssScore: Schema.optionalKey(Schema.Number.annotate({ description: 'CVSS Score.' })),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The description of the vulnerability' }),
  ),
  disclosureTime: Schema.optionalKey(Schema.String),
  exploitMaturity: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Snyk exploit maturity for this issue. One of: `mature`, `proof-of-concept`, `no-known-exploit` or `no-data`.',
    }),
  ),
  from: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'Paths from which the vulnerable package is required in the code base.',
    }),
  ),
  functions: Schema.optionalKey(
    Schema.Array(Schema.Unknown).annotate({
      description: 'List of vulnerable functions inside the vulnerable packages.',
    }),
  ),
  identifiers: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'Additional identifiers for this issue (CVE, CWE, etc).',
    }),
  ),
  isPatchable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Is a patch by Snyk available to fix this vulnerability?',
    }),
  ),
  isPinnable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Will pinning this package to a newer version fix the vulnerability?',
    }),
  ),
  isUpgradable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Will upgrading a top-level dependency fix the vulnerability?',
    }),
  ),
  language: Schema.optionalKey(
    Schema.String.annotate({ description: 'The programming language for this package.' }),
  ),
  modificationTime: Schema.optionalKey(Schema.String),
  'packageManager `npm`': Schema.optionalKey(Schema.String),
  packageName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the vulnerable package.' }),
  ),
  patches: Schema.optionalKey(
    Schema.Array(Schema.Unknown).annotate({ description: 'Patches to fix this issue, by Snyk.' }),
  ),
  publicationTime: Schema.optionalKey(Schema.String),
  semver: Schema.optionalKey(SemverObjectSchema),
  severity: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Snyk severity for this issue. One of: `critical`, `medium`, `high`, `medium` or `low`.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'The title of the vulnerability' }),
  ),
  upgradePath: Schema.optionalKey(Schema.Struct({})),
})

export type Vulnerability = Schema.Schema.Type<typeof VulnerabilitySchema>

export const WebhookSchema = Schema.Unknown

export type Webhook = Schema.Schema.Type<typeof WebhookSchema>

export const WebhookCollectionSchema = Schema.Unknown

export type WebhookCollection = Schema.Schema.Type<typeof WebhookCollectionSchema>

export const YarnLockFileSchema = Schema.Struct({ contents: Schema.optionalKey(Schema.String) })

export type YarnLockFile = Schema.Schema.Type<typeof YarnLockFileSchema>

export const ComposerSchema = Schema.Unknown

export type Composer = Schema.Schema.Type<typeof ComposerSchema>

export const ComposerRequestPayloadSchema = Schema.Struct({
  encoding: Schema.optionalKey(
    Schema.Literals(['plain', 'base64']).annotate({
      description: 'the encoding for the manifest files sent.',
    }),
  ),
  files: Schema.Struct({
    additional: Schema.Array(Schema.Unknown).annotate({
      description: 'a lockfile encoded according the the "encoding" field.',
    }),
    target: Schema.Struct({ contents: Schema.optionalKey(Schema.String) }).annotate({
      description: 'the `composer.json` file, encoded according the the "encoding" field.',
    }),
  }).annotate({ description: 'The manifest files:' }),
})

export type ComposerRequestPayload = Schema.Schema.Type<typeof ComposerRequestPayloadSchema>

export const DepSchema = Schema.Unknown

export type Dep = Schema.Schema.Type<typeof DepSchema>

export const GolangdepRequestPayloadSchema = Schema.Struct({
  encoding: Schema.optionalKey(
    Schema.Literals(['plain', 'base64']).annotate({
      description: 'the encoding for the manifest files sent.',
    }),
  ),
  files: Schema.Struct({
    additional: Schema.Array(Schema.Unknown).annotate({
      description: 'a lockfile encoded according the the "encoding" field.',
    }),
    target: Schema.Struct({ contents: Schema.optionalKey(Schema.String) }).annotate({
      description: 'the `Gopkg.toml` file, encoded according the the "encoding" field.',
    }),
  }).annotate({ description: 'The manifest files:' }),
})

export type GolangdepRequestPayload = Schema.Schema.Type<typeof GolangdepRequestPayloadSchema>

export const GovendorRequestPayloadSchema = Schema.Struct({
  encoding: Schema.optionalKey(
    Schema.Literals(['plain', 'base64']).annotate({
      description: 'the encoding for the manifest files sent.',
    }),
  ),
  files: Schema.Struct({
    target: Schema.Struct({ contents: Schema.optionalKey(Schema.String) }).annotate({
      description: 'the `vendor.json` file, encoded according the the "encoding" field.',
    }),
  }).annotate({ description: 'The manifest files:' }),
})

export type GovendorRequestPayload = Schema.Schema.Type<typeof GovendorRequestPayloadSchema>

export const GraphRequestPayloadSchema = Schema.Struct({ depGraph: DepGraphDataSchema })

export type GraphRequestPayload = Schema.Schema.Type<typeof GraphRequestPayloadSchema>

export const IgnorePathSchema = Schema.Unknown

export type IgnorePath = Schema.Schema.Type<typeof IgnorePathSchema>

export const IssueIdSchema = Schema.Unknown

export type IssueId = Schema.Schema.Type<typeof IssueIdSchema>

export const MonitorGraphPayloadSchema = Schema.Struct({
  depGraph: MonitorDepGraphDataSchema,
  meta: Schema.optionalKey(MonitorMetaDataSchema),
})

export type MonitorGraphPayload = Schema.Schema.Type<typeof MonitorGraphPayloadSchema>

export const NpmSchema = Schema.Unknown

export type Npm = Schema.Schema.Type<typeof NpmSchema>

export const NpmRequestPayloadSchema = Schema.Struct({
  encoding: Schema.optionalKey(
    Schema.Literals(['plain', 'base64']).annotate({
      description: 'the encoding for the manifest files sent.',
    }),
  ),
  files: Schema.Struct({
    additional: Schema.optionalKey(
      Schema.Array(Schema.Unknown).annotate({
        description:
          'a lockfile can be sent (if needed), encoded according the the "encoding" field.',
      }),
    ),
    target: Schema.Struct({
      contents: Schema.String.annotate({
        description: 'the contents of `package.json` as a string.',
      }),
    }).annotate({
      description: 'the `package.json` file, encoded according the the "encoding" field.',
    }),
  }).annotate({ description: 'The manifest files:' }),
})

export type NpmRequestPayload = Schema.Schema.Type<typeof NpmRequestPayloadSchema>

export const PipSchema = Schema.Unknown

export type Pip = Schema.Schema.Type<typeof PipSchema>

export const PipRequestPayloadSchema = Schema.Struct({
  encoding: Schema.optionalKey(
    Schema.Literals(['plain', 'base64']).annotate({
      description: 'the encoding for the manifest files sent.',
    }),
  ),
  files: Schema.Struct({
    target: Schema.Struct({
      contents: Schema.String.annotate({
        description:
          'the contents of `requirements.txt` as a string, encoded according to `encoding` above.',
      }),
    }).annotate({
      description: 'the `requirements.txt` file, encoded according the the "encoding" field.',
    }),
  }).annotate({ description: 'The manifest files:' }),
})

export type PipRequestPayload = Schema.Schema.Type<typeof PipRequestPayloadSchema>

export const RubygemsSchema = Schema.Unknown

export type Rubygems = Schema.Schema.Type<typeof RubygemsSchema>

export const RubygemsRequestPayloadSchema = Schema.Struct({
  encoding: Schema.optionalKey(
    Schema.Literals(['plain', 'base64']).annotate({
      description: 'the encoding for the manifest files sent.',
    }),
  ),
  files: Schema.Struct({
    target: Schema.Struct({
      contents: Schema.String.annotate({
        description: 'the contents of `Gemfile.lock` as a string.',
      }),
    }).annotate({
      description: 'the `Gemfile.lock` file, encoded according the the "encoding" field.',
    }),
  }).annotate({ description: 'The manifest files:' }),
})

export type RubygemsRequestPayload = Schema.Schema.Type<typeof RubygemsRequestPayloadSchema>

export const SbtSchema = Schema.Unknown

export type Sbt = Schema.Schema.Type<typeof SbtSchema>

export const SbtRequestPayloadSchema = Schema.Struct({
  encoding: Schema.optionalKey(
    Schema.Literals(['plain', 'base64']).annotate({
      description: 'the encoding for the manifest files sent.',
    }),
  ),
  files: Schema.Struct({ target: SBTFileSchema }).annotate({ description: 'The manifest files:' }),
})

export type SbtRequestPayload = Schema.Schema.Type<typeof SbtRequestPayloadSchema>

export const VendorSchema = Schema.Unknown

export type Vendor = Schema.Schema.Type<typeof VendorSchema>

export const YarnSchema = Schema.Unknown

export type Yarn = Schema.Schema.Type<typeof YarnSchema>

export const YarnRequestPayloadSchema = Schema.Struct({
  encoding: Schema.optionalKey(
    Schema.Literals(['plain', 'base64']).annotate({
      description: 'the encoding for the manifest files sent.',
    }),
  ),
  files: Schema.Struct({
    additional: Schema.optionalKey(
      Schema.Array(Schema.Unknown).annotate({
        description:
          'a lockfile can be sent (if needed), encoded according the the "encoding" field.',
      }),
    ),
    target: Schema.Struct({
      contents: Schema.String.annotate({
        description: 'the contents of `package.json` as a string.',
      }),
    }).annotate({
      description: 'the `package.json` file, encoded according the the "encoding" field.',
    }),
  }).annotate({ description: 'The manifest files:' }),
})

export type YarnRequestPayload = Schema.Schema.Type<typeof YarnRequestPayloadSchema>

export const AddATagToAProjectBodyRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        key: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Alphanumeric including - and _ with a limit of 30 characters',
          }),
        ),
        value: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Alphanumeric including - and _ with a limit of 50 characters',
          }),
        ),
      }).annotate({ jsonSchemaExamples: [{ key: 'example-tag-key', value: 'example-tag-value' }] }),
    },
  },
}
export const GetLatestIssueCountsBodyRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        filters: Schema.optionalKey(
          Schema.Struct({
            fixable: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'If set to `true`, only include issues which are fixable, if set to `false`, only include issues which are not fixable. An issue is fixable if it is either upgradable, patchable or pinnable. Also see isUpgradable, isPatchable and isPinnable filters.',
              }),
            ),
            ignored: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
              }),
            ),
            isPatchable: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'If set to `true`, only include issues which are patchable, if set to `false`, only include issues which are not patchable',
              }),
            ),
            isPinnable: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'If set to `true`, only include issues which are pinnable, if set to `false`, only include issues which are not pinnable',
              }),
            ),
            isUpgradable: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'If set to `true`, only include issues which are upgradable, if set to `false`, only include issues which are not upgradable',
              }),
            ),
            languages: Schema.optionalKey(
              Schema.Array(Schema.Unknown).annotate({
                description: 'The type of languages to filter the results by',
              }),
            ),
            orgs: Schema.Unknown.annotate({
              description: 'The list of org IDs to filter the results by',
            }),
            patched: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched',
              }),
            ),
            priorityScore: Schema.optionalKey(
              Schema.Struct({
                max: Schema.optionalKey(Schema.Number),
                min: Schema.optionalKey(Schema.Number),
              }).annotate({ description: 'The priority score ranging between 0-1000' }),
            ),
            projects: Schema.optionalKey(
              Schema.Unknown.annotate({
                description:
                  'The list of project IDs to filter issues by, max projects allowed is 1000',
              }),
            ),
            severity: Schema.optionalKey(
              Schema.Array(Schema.Unknown).annotate({
                description: 'The severity levels of issues to filter the results by',
              }),
            ),
            types: Schema.optionalKey(
              Schema.Array(Schema.Unknown).annotate({
                description: 'The type of issues to filter the results by',
              }),
            ),
          }),
        ),
      }).annotate({
        jsonSchemaExamples: [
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
    },
  },
}
export const GetLatestProjectCountsBodyRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        filters: Schema.optionalKey(
          Schema.Struct({
            languages: Schema.optionalKey(
              Schema.Array(Schema.Unknown).annotate({
                description: 'The type of languages to filter the results by',
              }),
            ),
            orgs: Schema.Unknown.annotate({
              description: 'The list of org IDs to filter the results by',
            }),
            projects: Schema.optionalKey(
              Schema.Unknown.annotate({
                description:
                  'The list of project IDs to filter the results by, max projects allowed is 1000',
              }),
            ),
          }),
        ),
      }).annotate({
        jsonSchemaExamples: [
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
    },
  },
}
export const GetListOfLatestIssuesBodyRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        filters: Schema.optionalKey(
          Schema.Struct({
            exploitMaturity: Schema.optionalKey(
              Schema.Array(Schema.Unknown).annotate({
                description: 'The exploit maturity levels of issues to filter the results by',
              }),
            ),
            fixable: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'If set to `true`, only include issues which are fixable, if set to `false`, only include issues which are not fixable. An issue is fixable if it is either upgradable, patchable or pinnable. Also see isUpgradable, isPatchable and isPinnable filters.',
              }),
            ),
            identifier: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Search term to filter issue name by, or an exact CVE or CWE',
              }),
            ),
            ignored: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
              }),
            ),
            isFixed: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'If set to `true`, only include issues which are fixed, if set to `false`, only include issues which are not fixed',
              }),
            ),
            isPatchable: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'If set to `true`, only include issues which are patchable, if set to `false`, only include issues which are not patchable',
              }),
            ),
            isPinnable: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'If set to `true`, only include issues which are pinnable, if set to `false`, only include issues which are not pinnable',
              }),
            ),
            isUpgradable: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'If set to `true`, only include issues which are upgradable, if set to `false`, only include issues which are not upgradable',
              }),
            ),
            issues: Schema.optionalKey(
              Schema.Unknown.annotate({ description: 'The list of issue IDs to filter issues by' }),
            ),
            languages: Schema.optionalKey(
              Schema.Array(Schema.Unknown).annotate({
                description: 'The type of languages to filter the results by',
              }),
            ),
            orgs: Schema.Unknown.annotate({
              description: 'The list of org IDs to filter the results by',
            }),
            patched: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched',
              }),
            ),
            priorityScore: Schema.optionalKey(
              Schema.Struct({
                max: Schema.optionalKey(Schema.Number),
                min: Schema.optionalKey(Schema.Number),
              }).annotate({ description: 'The priority score ranging between 0-1000' }),
            ),
            projects: Schema.optionalKey(
              Schema.Unknown.annotate({
                description:
                  'The list of project IDs to filter issues by, max projects allowed is 1000',
              }),
            ),
            severity: Schema.optionalKey(
              Schema.Array(Schema.Unknown).annotate({
                description: 'The severity levels of issues to filter the results by',
              }),
            ),
            types: Schema.optionalKey(
              Schema.Array(Schema.Unknown).annotate({
                description: 'The type of issues to filter the results by',
              }),
            ),
          }),
        ),
      }).annotate({
        jsonSchemaExamples: [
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
    },
  },
}
export const ListAllAggregatedIssuesBodyRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        filters: Schema.optionalKey(
          Schema.Struct({
            exploitMaturity: Schema.optionalKey(
              Schema.Array(Schema.Unknown).annotate({
                description:
                  'The exploit maturity levels of issues to filter the results by (Non-IaC projects only)',
              }),
            ),
            ignored: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
              }),
            ),
            patched: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched (Non-IaC projects only)',
              }),
            ),
            priority: Schema.optionalKey(
              Schema.Struct({
                score: Schema.optionalKey(
                  Schema.Struct({
                    max: Schema.optionalKey(Schema.Number),
                    min: Schema.optionalKey(Schema.Number),
                  }).annotate({
                    description: 'Include issues where the priority score is between min and max',
                  }),
                ),
              }).annotate({
                description: 'The priority to filter the issues by (Non-IaC projects only)',
              }),
            ),
            severities: Schema.optionalKey(
              Schema.Array(Schema.Unknown).annotate({
                description: 'The severity levels of issues to filter the results by',
              }),
            ),
            types: Schema.optionalKey(
              Schema.Array(Schema.Unknown).annotate({
                description: 'The type of issues to filter the results by (Non-IaC projects only)',
              }),
            ),
          }),
        ),
        includeDescription: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              "If set to `true`, Include issue's description, if set to `false` (by default), it won't (Non-IaC projects only)",
          }),
        ),
        includeIntroducedThrough: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              "If set to `true`, Include issue's introducedThrough, if set to `false` (by default), it won't. It's for container only projects (Non-IaC projects only)",
          }),
        ),
      }).annotate({
        jsonSchemaExamples: [{ includeDescription: false, includeIntroducedThrough: false }],
      }),
    },
  },
}
export const ModifyOrganizationNotificationSettingsBodyRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        'new-issues-remediations': Schema.optionalKey(
          Schema.Struct({
            enabled: Schema.Boolean.annotate({
              description: 'Whether notifications should be sent',
            }),
            issueSeverity: Schema.Literals(['all', 'high']).annotate({
              description:
                'The severity levels of issues to send notifications for (only applicable for `new-remediations-vulnerabilities` notificationType)',
            }),
            issueType: Schema.Literals(['all', 'vuln', 'license', 'none']).annotate({
              description:
                'Filter the types of issue to include in notifications (only applicable for `new-remediations-vulnerabilities` notificationType)',
            }),
          }),
        ),
        'project-imported': Schema.optionalKey(
          Schema.Struct({
            enabled: Schema.Boolean.annotate({
              description: 'Whether notifications should be sent',
            }),
          }),
        ),
        'test-limit': Schema.optionalKey(
          Schema.Struct({
            enabled: Schema.Boolean.annotate({
              description: 'Whether notifications should be sent',
            }),
          }),
        ),
        'weekly-report': Schema.optionalKey(
          Schema.Struct({
            enabled: Schema.Boolean.annotate({
              description: 'Whether notifications should be sent',
            }),
          }),
        ),
      }).annotate({
        jsonSchemaExamples: [
          {
            'new-issues-remediations': { enabled: true, issueSeverity: 'high', issueType: 'vuln' },
            'project-imported': { enabled: true },
            'test-limit': { enabled: true },
            'weekly-report': { enabled: true },
          },
        ],
      }),
    },
  },
}

export const postGroupGroupIdAuditHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      from: Schema.optionalKey(Schema.String),
      to: Schema.optionalKey(Schema.String),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      sortOrder: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      filters: Schema.optionalKey(
        Schema.Struct({
          email: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "User email address. Will fetch only audit logs originated from this user's actions. Ignored if the userId filter is set.",
            }),
          ),
          event: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({
              description:
                'Will return only logs for this specific event. Only one of event and excludeEvent may be specified in a request.',
            }),
          ),
          excludeEvent: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({
              description:
                'Will return logs except logs for this event. Only one of event and excludeEvent may be specified in a request.',
            }),
          ),
          projectId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Will return only logs for this specific project.',
            }),
          ),
          userId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "User public ID. Will fetch only audit logs originated from this user's actions.",
            }),
          ),
        }),
      ),
    }).annotate({
      jsonSchemaExamples: [{ filters: { event: 'api.access', excludeEvent: 'api.access' } }],
    }),
  ),
})

export const getGroupGroupIdMembersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String })),
})

export const postGroupGroupIdOrgOrgIdMembersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String, orgId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      role: Schema.optionalKey(
        Schema.String.annotate({ description: 'The role of the user, "admin" or "collaborator".' }),
      ),
      userId: Schema.optionalKey(Schema.String.annotate({ description: 'The id of the user.' })),
    }).annotate({ jsonSchemaExamples: [{ role: '', userId: '' }] }),
  ),
})

export const getGroupGroupIdOrgsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      perPage: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      name: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getGroupGroupIdRolesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String })),
})

export const getGroupGroupIdSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String })),
})

export const putGroupGroupIdSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String })),
})

export const getGroupGroupIdTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      perPage: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
    }),
  ),
})

export const postGroupGroupIdTagsDeleteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      force: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'force delete tag that has entities (default is `false`).',
        }),
      ),
      key: Schema.optionalKey(Schema.String.annotate({ description: 'Valid tag key.' })),
      value: Schema.optionalKey(Schema.String.annotate({ description: 'Valid tag value.' })),
    }).annotate({ jsonSchemaExamples: [{ force: false, key: '', value: '' }] }),
  ),
})

export const postMonitorDepGraphHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.optionalKey(Schema.String) })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      depGraph: Schema.Struct({
        graph: Schema.Struct({
          nodes: Schema.Array(Schema.Unknown).annotate({ description: 'Array of node objects.' }),
          rootNodeId: Schema.String.annotate({
            description: 'Root node id. Note the root node name is used as your project name.',
          }),
        }).annotate({
          description:
            'Graph object references each pkg and how they depend on each other through the deps property.',
        }),
        pkgManager: Schema.Struct({
          name: Schema.String.annotate({ description: 'Package manager name.' }),
          repositories: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description:
                'A list of package repositories (i.e. maven-central, or npm) that defaults to the canonical package registry for the given package manager.',
            }),
          ),
        }).annotate({ description: 'Package manager information.' }),
        pkgs: Schema.Array(Schema.Unknown).annotate({
          description: 'Array of package dependencies.',
        }),
        schemaVersion: Schema.String.annotate({
          description: 'Snyk DepGraph library schema version.',
        }),
      }).annotate({
        description:
          'A [DepGraph data object](https://github.com/snyk/dep-graph#depgraphdata) defining all packages and their relationships.',
      }),
      meta: Schema.optionalKey(
        Schema.Struct({
          targetFramework: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required for a NuGet or Paket DepGraph only. Specify the target framework in your project file using Target Framework Monikers (TFMs). For example, netstandard1.0, netcoreapp1.0 or net452. Test each framework separately if you have multiple defined.',
            }),
          ),
        }).annotate({ description: 'Project metadata' }),
      ),
    }).annotate({
      jsonSchemaExamples: [
        {
          depGraph: {
            graph: {
              nodes: [
                {
                  deps: [{ nodeId: 'ch.qos.logback:logback-core@1.0.13' }],
                  nodeId: 'root-node',
                  pkgId: 'my-maven-app@1.0.0',
                },
                {
                  deps: [],
                  nodeId: 'ch.qos.logback:logback-core@1.0.13',
                  pkgId: 'ch.qos.logback:logback-core@1.0.13',
                },
              ],
              rootNodeId: 'root-node',
            },
            pkgManager: { name: 'maven' },
            pkgs: [
              { id: 'my-maven-app@1.0.0', info: { name: 'my-maven-app', version: '1.0.0' } },
              {
                id: 'ch.qos.logback:logback-core@1.0.13',
                info: { name: 'ch.qos.logback:logback-core', version: '1.0.13' },
              },
            ],
            schemaVersion: '1.2.0',
          },
        },
      ],
    }),
  ),
})

export const postOrgHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      groupId: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The group ID. The `API_KEY` must have access to this group.',
        }),
      ),
      name: Schema.String.annotate({ description: 'The name of the new organization' }),
      sourceOrgId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The id of an organization to copy settings from.\n\nIf provided, this organization must be associated with the same group.\n\nThe items that will be copied are: \nSource control integrations (GitHub, GitLab, BitBucket)\n\\+ Container registries integrations (ACR, Docker Hub, ECR, GCR)\n\\+ Container orchestrators integrations (Kubernetes)\n\\+ PaaS and Serverless Integrations (Heroku, AWS Lambda)\n\\+ Notification integrations (Slack, Jira)\n\\+ Policies\n\\+ Ignore settings\n\\+ Language settings\n\\+ Infrastructure as Code settings\n\\+ Snyk Code settings\n\nThe following will not be copied across:\nService accounts\n\\+ Members\n\\+ Projects\n\\+ Notification preferences',
        }),
      ),
    }).annotate({
      jsonSchemaExamples: [
        {
          groupId: '4a18d42f-0706-4ad0-b127-24078731fbed',
          name: 'new-org',
          sourceOrgId: '6b4a3261-b68f-43a0-9218-1f082e77f879',
        },
      ],
    }),
  ),
})

export const deleteOrgOrgIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String })),
})

export const postOrgOrgIdAuditHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      from: Schema.optionalKey(Schema.String),
      to: Schema.optionalKey(Schema.String),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      sortOrder: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      filters: Schema.optionalKey(
        Schema.Struct({
          email: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "User email address. Will fetch only audit logs originated from this user's actions. Ignored if the userId filter is set.",
            }),
          ),
          event: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({
              description:
                'Will return only logs for this specific event. Only one of event and excludeEvent may be specified in a request.',
            }),
          ),
          excludeEvent: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({
              description:
                'Will return logs except logs for this event. Only one of event and excludeEvent may be specified in a request.',
            }),
          ),
          projectId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Will return only logs for this specific project.',
            }),
          ),
          userId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "User public ID. Will fetch only audit logs originated from this user's actions.",
            }),
          ),
        }),
      ),
    }).annotate({
      jsonSchemaExamples: [{ filters: { event: 'api.access', excludeEvent: 'api.access' } }],
    }),
  ),
})

export const postOrgOrgIdDependenciesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sortBy: Schema.Literals([
        'projects',
        'dependency',
        'severity',
        'dependenciesWithIssues',
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('dependency'))),
      order: Schema.Literals(['asc', 'desc']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('asc')),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      perPage: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      filters: Schema.optionalKey(
        Schema.Struct({
          depStatus: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Status of the dependency. Requires reporting entitlement. Options: `deprecated` - Include only deprecated packages; `notDeprecated` - Include all packages that are not marked as deprecated; `any` - Include all packages (default)',
            }),
          ),
          dependencies: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                'The list of dependency IDs to filter the results by (i.e amdefine@1.0.1 or org.javassist:javassist@3.18.1-GA)',
            }),
          ),
          languages: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description: 'The type of languages to filter the results by',
            }),
          ),
          licenses: Schema.optionalKey(
            Schema.Unknown.annotate({
              description: 'The list of license IDs to filter the results by',
            }),
          ),
          projects: Schema.optionalKey(
            Schema.Unknown.annotate({
              description: 'The list of project IDs to filter the results by',
            }),
          ),
          severity: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description: 'The severities to filter the results by',
            }),
          ),
        }),
      ),
    }).annotate({
      jsonSchemaExamples: [
        {
          filters: {
            depStatus: '',
            dependencies: [],
            languages: [
              'cpp',
              'dockerfile',
              'dotnet',
              'elixir',
              'golang',
              'helm',
              'java',
              'javascript',
              'kubernetes',
              'linux',
              'php',
              'python',
              'ruby',
              'scala',
              'swift',
              'terraform',
            ],
            licenses: [],
            projects: [],
            severity: ['critical', 'high', 'medium', 'low'],
          },
        },
      ],
    }),
  ),
})

export const getOrgOrgIdEntitlementEntitlementKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      orgId: Schema.String,
      entitlementKey: Schema.Literals(['licenses', 'reports', 'fullVulnDB']),
    }),
  ),
})

export const getOrgOrgIdEntitlementsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String })),
})

export const getOrgOrgIdIntegrationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String })),
})

export const postOrgOrgIdIntegrationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        credentials: Schema.Union([
          Schema.Struct({
            AcrCredentials: Schema.optionalKey(
              Schema.Struct({
                password: Schema.String,
                registryBase: Schema.String.annotate({ description: 'e.g.: `name.azurecr.io`' }),
                username: Schema.String,
              }),
            ),
          }),
          Schema.Struct({
            ArtifactoryCrCredentials: Schema.optionalKey(
              Schema.Struct({
                password: Schema.String,
                registryBase: Schema.String.annotate({ description: 'e.g.: `name.jfrog.io`' }),
                username: Schema.String,
              }),
            ),
          }),
          Schema.Struct({
            AzureReposCredentials: Schema.optionalKey(
              Schema.Struct({ url: Schema.String, username: Schema.String }),
            ),
          }),
          Schema.Struct({
            BitbucketCloudCredentials: Schema.optionalKey(
              Schema.Struct({ password: Schema.String, username: Schema.String }),
            ),
          }),
          Schema.Struct({
            BitbucketServerCredentials: Schema.optionalKey(
              Schema.Struct({
                password: Schema.String,
                url: Schema.String,
                username: Schema.String,
              }),
            ),
          }),
          Schema.Struct({
            DigitalOceanCrCredentials: Schema.optionalKey(
              Schema.Struct({
                token: Schema.String.annotate({ description: 'Personal Access Token' }),
              }),
            ),
          }),
          Schema.Struct({
            DockerHubCredentials: Schema.optionalKey(
              Schema.Struct({
                password: Schema.String.annotate({ description: 'Access Token' }),
                username: Schema.String,
              }),
            ),
          }),
          Schema.Struct({
            EcrCredentials: Schema.optionalKey(
              Schema.Struct({
                region: Schema.String.annotate({ description: 'e.g.: `eu-west-3`' }),
                roleArn: Schema.String.annotate({
                  description: 'e.g.: `arn:aws:iam::<account-id>:role/<newRole>`',
                }),
              }),
            ),
          }),
          Schema.Struct({
            GcrCredentials: Schema.optionalKey(
              Schema.Struct({
                password: Schema.String.annotate({ description: 'JSON key file' }),
                registryBase: Schema.String.annotate({
                  description: 'e.g.: `gcr.io`, `us.gcr.io`, `eu.gcr.io`, `asia.gcr.io`',
                }),
              }),
            ),
          }),
          Schema.Struct({
            GitHubCredentials: Schema.optionalKey(Schema.Struct({ token: Schema.String })),
          }),
          Schema.Struct({
            GitHubCrCredentials: Schema.optionalKey(
              Schema.Struct({
                password: Schema.String,
                registryBase: Schema.String.annotate({ description: 'e.g.: `ghcr.io`' }),
                username: Schema.String,
              }),
            ),
          }),
          Schema.Struct({
            GitHubEnterpriseCredentials: Schema.optionalKey(
              Schema.Struct({ token: Schema.String, url: Schema.String }),
            ),
          }),
          Schema.Struct({
            GitLabCredentials: Schema.optionalKey(
              Schema.Struct({
                token: Schema.String,
                url: Schema.optionalKey(
                  Schema.String.annotate({ description: 'for self-hosted GitLab only' }),
                ),
              }),
            ),
          }),
          Schema.Struct({
            GitLabCrCredentials: Schema.optionalKey(
              Schema.Struct({
                password: Schema.String,
                registryBase: Schema.String.annotate({ description: 'e.g.: `your.gitlab.host`' }),
                username: Schema.String,
              }),
            ),
          }),
          Schema.Struct({
            GoogleArtifactCrCredentials: Schema.optionalKey(
              Schema.Struct({
                password: Schema.String.annotate({ description: 'JSON key file' }),
                registryBase: Schema.String.annotate({
                  description: 'e.g.: `us-east1-docker.pkg.dev`, `europe-west1-docker.pkg.dev`',
                }),
              }),
            ),
          }),
          Schema.Struct({
            HarborCrCredentials: Schema.optionalKey(
              Schema.Struct({
                password: Schema.String,
                registryBase: Schema.String.annotate({ description: 'e.g.: `your.harbor.host`' }),
                username: Schema.String,
              }),
            ),
          }),
          Schema.Struct({
            NexusCrCredentials: Schema.optionalKey(
              Schema.Struct({
                password: Schema.String,
                registryBase: Schema.String.annotate({ description: 'e.g.: `your.nexus.host`' }),
                username: Schema.String,
              }),
            ),
          }),
          Schema.Struct({
            QuayCrCredentials: Schema.optionalKey(
              Schema.Struct({
                password: Schema.String,
                registryBase: Schema.String.annotate({
                  description: 'e.g.: `quay.io`, `your.quay.host`',
                }),
                username: Schema.String,
              }),
            ),
          }),
        ]).annotate({ description: 'credentials for given integration' }),
        type: Schema.Literals([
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
        ]).annotate({ description: 'integration type' }),
      }).annotate({
        jsonSchemaExamples: [{ credentials: { token: 'GITHUB_TOKEN' }, type: 'github' }],
      }),
      Schema.Struct({
        broker: Schema.Struct({ enabled: Schema.optionalKey(Schema.Boolean) }).annotate({
          description: 'brokered integration settings',
        }),
        type: Schema.Literals([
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
        ]).annotate({ description: 'integration type' }),
      }).annotate({
        jsonSchemaExamples: [{ broker: { enabled: true }, type: 'bitbucket-server' }],
      }),
    ]),
  ),
})

export const putOrgOrgIdIntegrationsIntegrationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ orgId: Schema.String, integrationId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        broker: Schema.Struct({ enabled: Schema.optionalKey(Schema.Boolean) }).annotate({
          description: 'brokered integration settings',
        }),
        type: Schema.Literals([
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
        ]).annotate({ description: 'integration type' }),
      }).annotate({ jsonSchemaExamples: [{ broker: { enabled: true }, type: 'github' }] }),
      Schema.Struct({
        credentials: Schema.Union([
          Schema.Struct({
            AcrCredentials: Schema.optionalKey(
              Schema.Struct({
                password: Schema.String,
                registryBase: Schema.String.annotate({ description: 'e.g.: `name.azurecr.io`' }),
                username: Schema.String,
              }),
            ),
          }),
          Schema.Struct({
            ArtifactoryCrCredentials: Schema.optionalKey(
              Schema.Struct({
                password: Schema.String,
                registryBase: Schema.String.annotate({ description: 'e.g.: `name.jfrog.io`' }),
                username: Schema.String,
              }),
            ),
          }),
          Schema.Struct({
            AzureReposCredentials: Schema.optionalKey(
              Schema.Struct({ url: Schema.String, username: Schema.String }),
            ),
          }),
          Schema.Struct({
            BitbucketCloudCredentials: Schema.optionalKey(
              Schema.Struct({ password: Schema.String, username: Schema.String }),
            ),
          }),
          Schema.Struct({
            BitbucketServerCredentials: Schema.optionalKey(
              Schema.Struct({
                password: Schema.String,
                url: Schema.String,
                username: Schema.String,
              }),
            ),
          }),
          Schema.Struct({
            DigitalOceanCrCredentials: Schema.optionalKey(
              Schema.Struct({
                token: Schema.String.annotate({ description: 'Personal Access Token' }),
              }),
            ),
          }),
          Schema.Struct({
            DockerHubCredentials: Schema.optionalKey(
              Schema.Struct({
                password: Schema.String.annotate({ description: 'Access Token' }),
                username: Schema.String,
              }),
            ),
          }),
          Schema.Struct({
            EcrCredentials: Schema.optionalKey(
              Schema.Struct({
                region: Schema.String.annotate({ description: 'e.g.: `eu-west-3`' }),
                roleArn: Schema.String.annotate({
                  description: 'e.g.: `arn:aws:iam::<account-id>:role/<newRole>`',
                }),
              }),
            ),
          }),
          Schema.Struct({
            GcrCredentials: Schema.optionalKey(
              Schema.Struct({
                password: Schema.String.annotate({ description: 'JSON key file' }),
                registryBase: Schema.String.annotate({
                  description: 'e.g.: `gcr.io`, `us.gcr.io`, `eu.gcr.io`, `asia.gcr.io`',
                }),
              }),
            ),
          }),
          Schema.Struct({
            GitHubCredentials: Schema.optionalKey(Schema.Struct({ token: Schema.String })),
          }),
          Schema.Struct({
            GitHubCrCredentials: Schema.optionalKey(
              Schema.Struct({
                password: Schema.String,
                registryBase: Schema.String.annotate({ description: 'e.g.: `ghcr.io`' }),
                username: Schema.String,
              }),
            ),
          }),
          Schema.Struct({
            GitHubEnterpriseCredentials: Schema.optionalKey(
              Schema.Struct({ token: Schema.String, url: Schema.String }),
            ),
          }),
          Schema.Struct({
            GitLabCredentials: Schema.optionalKey(
              Schema.Struct({
                token: Schema.String,
                url: Schema.optionalKey(
                  Schema.String.annotate({ description: 'for self-hosted GitLab only' }),
                ),
              }),
            ),
          }),
          Schema.Struct({
            GitLabCrCredentials: Schema.optionalKey(
              Schema.Struct({
                password: Schema.String,
                registryBase: Schema.String.annotate({ description: 'e.g.: `your.gitlab.host`' }),
                username: Schema.String,
              }),
            ),
          }),
          Schema.Struct({
            GoogleArtifactCrCredentials: Schema.optionalKey(
              Schema.Struct({
                password: Schema.String.annotate({ description: 'JSON key file' }),
                registryBase: Schema.String.annotate({
                  description: 'e.g.: `us-east1-docker.pkg.dev`, `europe-west1-docker.pkg.dev`',
                }),
              }),
            ),
          }),
          Schema.Struct({
            HarborCrCredentials: Schema.optionalKey(
              Schema.Struct({
                password: Schema.String,
                registryBase: Schema.String.annotate({ description: 'e.g.: `your.harbor.host`' }),
                username: Schema.String,
              }),
            ),
          }),
          Schema.Struct({
            NexusCrCredentials: Schema.optionalKey(
              Schema.Struct({
                password: Schema.String,
                registryBase: Schema.String.annotate({ description: 'e.g.: `your.nexus.host`' }),
                username: Schema.String,
              }),
            ),
          }),
          Schema.Struct({
            QuayCrCredentials: Schema.optionalKey(
              Schema.Struct({
                password: Schema.String,
                registryBase: Schema.String.annotate({
                  description: 'e.g.: `quay.io`, `your.quay.host`',
                }),
                username: Schema.String,
              }),
            ),
          }),
        ]).annotate({ description: 'credentials for given integration' }),
        type: Schema.Literals([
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
        ]).annotate({ description: 'integration type' }),
      }).annotate({
        jsonSchemaExamples: [{ credentials: { token: 'GITLAB_TOKEN' }, type: 'gitlab' }],
      }),
      Schema.Struct({
        broker: Schema.Struct({ enabled: Schema.optionalKey(Schema.Boolean) }).annotate({
          description: 'brokered integration settings',
        }),
        credentials: Schema.Union([
          Schema.Struct({
            AcrCredentials: Schema.optionalKey(
              Schema.Struct({
                password: Schema.String,
                registryBase: Schema.String.annotate({ description: 'e.g.: `name.azurecr.io`' }),
                username: Schema.String,
              }),
            ),
          }),
          Schema.Struct({
            ArtifactoryCrCredentials: Schema.optionalKey(
              Schema.Struct({
                password: Schema.String,
                registryBase: Schema.String.annotate({ description: 'e.g.: `name.jfrog.io`' }),
                username: Schema.String,
              }),
            ),
          }),
          Schema.Struct({
            AzureReposCredentials: Schema.optionalKey(
              Schema.Struct({ url: Schema.String, username: Schema.String }),
            ),
          }),
          Schema.Struct({
            BitbucketCloudCredentials: Schema.optionalKey(
              Schema.Struct({ password: Schema.String, username: Schema.String }),
            ),
          }),
          Schema.Struct({
            BitbucketServerCredentials: Schema.optionalKey(
              Schema.Struct({
                password: Schema.String,
                url: Schema.String,
                username: Schema.String,
              }),
            ),
          }),
          Schema.Struct({
            DigitalOceanCrCredentials: Schema.optionalKey(
              Schema.Struct({
                token: Schema.String.annotate({ description: 'Personal Access Token' }),
              }),
            ),
          }),
          Schema.Struct({
            DockerHubCredentials: Schema.optionalKey(
              Schema.Struct({
                password: Schema.String.annotate({ description: 'Access Token' }),
                username: Schema.String,
              }),
            ),
          }),
          Schema.Struct({
            EcrCredentials: Schema.optionalKey(
              Schema.Struct({
                region: Schema.String.annotate({ description: 'e.g.: `eu-west-3`' }),
                roleArn: Schema.String.annotate({
                  description: 'e.g.: `arn:aws:iam::<account-id>:role/<newRole>`',
                }),
              }),
            ),
          }),
          Schema.Struct({
            GcrCredentials: Schema.optionalKey(
              Schema.Struct({
                password: Schema.String.annotate({ description: 'JSON key file' }),
                registryBase: Schema.String.annotate({
                  description: 'e.g.: `gcr.io`, `us.gcr.io`, `eu.gcr.io`, `asia.gcr.io`',
                }),
              }),
            ),
          }),
          Schema.Struct({
            GitHubCredentials: Schema.optionalKey(Schema.Struct({ token: Schema.String })),
          }),
          Schema.Struct({
            GitHubCrCredentials: Schema.optionalKey(
              Schema.Struct({
                password: Schema.String,
                registryBase: Schema.String.annotate({ description: 'e.g.: `ghcr.io`' }),
                username: Schema.String,
              }),
            ),
          }),
          Schema.Struct({
            GitHubEnterpriseCredentials: Schema.optionalKey(
              Schema.Struct({ token: Schema.String, url: Schema.String }),
            ),
          }),
          Schema.Struct({
            GitLabCredentials: Schema.optionalKey(
              Schema.Struct({
                token: Schema.String,
                url: Schema.optionalKey(
                  Schema.String.annotate({ description: 'for self-hosted GitLab only' }),
                ),
              }),
            ),
          }),
          Schema.Struct({
            GitLabCrCredentials: Schema.optionalKey(
              Schema.Struct({
                password: Schema.String,
                registryBase: Schema.String.annotate({ description: 'e.g.: `your.gitlab.host`' }),
                username: Schema.String,
              }),
            ),
          }),
          Schema.Struct({
            GoogleArtifactCrCredentials: Schema.optionalKey(
              Schema.Struct({
                password: Schema.String.annotate({ description: 'JSON key file' }),
                registryBase: Schema.String.annotate({
                  description: 'e.g.: `us-east1-docker.pkg.dev`, `europe-west1-docker.pkg.dev`',
                }),
              }),
            ),
          }),
          Schema.Struct({
            HarborCrCredentials: Schema.optionalKey(
              Schema.Struct({
                password: Schema.String,
                registryBase: Schema.String.annotate({ description: 'e.g.: `your.harbor.host`' }),
                username: Schema.String,
              }),
            ),
          }),
          Schema.Struct({
            NexusCrCredentials: Schema.optionalKey(
              Schema.Struct({
                password: Schema.String,
                registryBase: Schema.String.annotate({ description: 'e.g.: `your.nexus.host`' }),
                username: Schema.String,
              }),
            ),
          }),
          Schema.Struct({
            QuayCrCredentials: Schema.optionalKey(
              Schema.Struct({
                password: Schema.String,
                registryBase: Schema.String.annotate({
                  description: 'e.g.: `quay.io`, `your.quay.host`',
                }),
                username: Schema.String,
              }),
            ),
          }),
        ]).annotate({ description: 'credentials for given integration' }),
        type: Schema.Literals([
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
        ]).annotate({ description: 'integration type' }),
      }).annotate({
        jsonSchemaExamples: [
          { broker: { enabled: false }, credentials: { token: 'GITHUB_TOKEN' }, type: 'github' },
        ],
      }),
    ]),
  ),
})

export const deleteOrgOrgIdIntegrationsIntegrationIdAuthenticationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ orgId: Schema.String, integrationId: Schema.String }),
  ),
})

export const postOrgOrgIdIntegrationsIntegrationIdAuthenticationProvisionTokenHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ orgId: Schema.String, integrationId: Schema.String }),
    ),
  })

export const postOrgOrgIdIntegrationsIntegrationIdAuthenticationSwitchTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ orgId: Schema.String, integrationId: Schema.String }),
  ),
})

export const postOrgOrgIdIntegrationsIntegrationIdCloneHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ orgId: Schema.String, integrationId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      destinationOrgPublicId: Schema.String.annotate({
        description:
          'The organization public ID. The `API_KEY` must have access to this organization.',
      }),
    }).annotate({
      jsonSchemaExamples: [{ destinationOrgPublicId: '9a3e5d90-b782-468a-a042-9a2073736f0b1' }],
    }),
  ),
})

export const postOrgOrgIdIntegrationsIntegrationIdImportHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ orgId: Schema.String, integrationId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        exclusionGlobs: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'a comma-separated list of up to 10 folder names to exclude from scanning (each folder name must not exceed 100 characters). If not specified, it will default to "fixtures, tests, \\_\\_tests\\_\\_, node_modules". If an empty string is provided - no folders will be excluded. This attribute is only respected with Open Source and Container scan targets.',
          }),
        ),
        files: Schema.optionalKey(
          Schema.Array(Schema.Unknown).annotate({ description: 'an array of file objects' }),
        ),
        target: Schema.optionalKey(
          Schema.Struct({
            branch: Schema.String.annotate({
              description:
                'default branch of the repo (Please contact support if you want to import a non default repo branch)',
            }),
            name: Schema.String.annotate({ description: 'name of the repo' }),
            owner: Schema.String.annotate({
              description:
                'for Github: account owner of the repository; for Azure Repos, this is `Project ID`; for Bitbucket Cloud, this is the `Workspace ID`',
            }),
          }),
        ),
      }).annotate({
        jsonSchemaExamples: [
          {
            files: [{ path: 'example/package.json' }],
            target: { branch: 'main', name: 'goof', owner: 'org-security' },
          },
        ],
      }),
      Schema.Struct({
        exclusionGlobs: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'a comma-separated list of up to 10 folder names to exclude from scanning. If not specified, it will default to "fixtures, tests, \\_\\_tests\\_\\_, node_modules". If an empty string is provided - no folders will be excluded. This attribute is only respected with Open Source and Container scan targets.',
          }),
        ),
        files: Schema.optionalKey(
          Schema.Array(Schema.Unknown).annotate({ description: 'an array of file objects' }),
        ),
        target: Schema.optionalKey(
          Schema.Struct({
            branch: Schema.String.annotate({ description: 'repo branch' }),
            id: Schema.Number.annotate({ description: 'id of the repo' }),
          }),
        ),
      }).annotate({
        jsonSchemaExamples: [
          { files: [{ path: 'example/package.json' }], target: { branch: 'develop', id: 11 } },
        ],
      }),
      Schema.Struct({
        exclusionGlobs: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'a comma-separated list of up to 10 folder names to exclude from scanning. If not specified, it will default to "fixtures, tests, \\_\\_tests\\_\\_, node_modules". If an empty string is provided - no folders will be excluded. This attribute is only respected with Open Source and Container scan targets.',
          }),
        ),
        files: Schema.optionalKey(
          Schema.Array(Schema.Unknown).annotate({ description: 'an array of file objects' }),
        ),
        target: Schema.optionalKey(
          Schema.Struct({
            branch: Schema.optionalKey(
              Schema.String.annotate({ description: 'target branch name' }),
            ),
            name: Schema.optionalKey(
              Schema.String.annotate({ description: 'custom name for the project' }),
            ),
            projectKey: Schema.String.annotate({ description: 'project key' }),
            repoSlug: Schema.String.annotate({ description: 'slug of the repo' }),
          }),
        ),
      }).annotate({
        jsonSchemaExamples: [
          {
            files: [{ path: 'example/package.json' }],
            target: { projectKey: 'SNYK_REPOS', repoSlug: 'test' },
          },
        ],
      }),
      Schema.Struct({
        files: Schema.optionalKey(
          Schema.Array(Schema.Unknown).annotate({ description: 'an array of file objects' }),
        ),
        target: Schema.optionalKey(
          Schema.Struct({
            appId: Schema.String.annotate({ description: 'ID of the app' }),
            slugId: Schema.String.annotate({ description: 'ID of the slug' }),
          }),
        ),
      }).annotate({
        jsonSchemaExamples: [{ files: [{ path: '' }], target: { appId: '', slugId: '' } }],
      }),
      Schema.Struct({
        files: Schema.optionalKey(
          Schema.Array(Schema.Unknown).annotate({ description: 'an array of file objects' }),
        ),
        target: Schema.optionalKey(
          Schema.Struct({ functionId: Schema.String.annotate({ description: 'ID of the app' }) }),
        ),
      }).annotate({ jsonSchemaExamples: [{ files: [{ path: '' }], target: { functionId: '' } }] }),
      Schema.Struct({
        files: Schema.optionalKey(
          Schema.Array(Schema.Unknown).annotate({ description: 'an array of file objects' }),
        ),
        target: Schema.optionalKey(
          Schema.Struct({ appId: Schema.String.annotate({ description: 'ID of the app' }) }),
        ),
      }).annotate({ jsonSchemaExamples: [{ files: [{ path: '' }], target: { appId: '' } }] }),
      Schema.Struct({
        target: Schema.optionalKey(
          Schema.Struct({
            name: Schema.String.annotate({
              description: 'image name including tag prefixed by organization name',
            }),
          }),
        ),
      }).annotate({ jsonSchemaExamples: [{ target: { name: 'organization/repository:tag' } }] }),
      Schema.Struct({
        target: Schema.optionalKey(
          Schema.Struct({
            name: Schema.String.annotate({ description: 'image name including tag' }),
          }),
        ),
      }).annotate({ jsonSchemaExamples: [{ target: { name: 'repository:tag' } }] }),
      Schema.Struct({
        target: Schema.optionalKey(
          Schema.Struct({
            name: Schema.String.annotate({
              description: 'image name including tag prefixed by project id or project name',
            }),
          }),
        ),
      }).annotate({ jsonSchemaExamples: [{ target: { name: 'project/repository:tag' } }] }),
    ]),
  ),
})

export const getOrgOrgIdIntegrationsIntegrationIdImportJobIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ orgId: Schema.String, integrationId: Schema.String, jobId: Schema.String }),
  ),
})

export const getOrgOrgIdIntegrationsIntegrationIdSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ orgId: Schema.String, integrationId: Schema.String }),
  ),
})

export const putOrgOrgIdIntegrationsIntegrationIdSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ orgId: Schema.String, integrationId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      autoDepUpgradeEnabled: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Defines if the functionality is enabled' }),
      ),
      autoDepUpgradeIgnoredDependencies: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({
          description: 'A list of strings defining what dependencies should be ignored',
        }),
      ),
      autoDepUpgradeLimit: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'A limit on how many automatic dependency upgrade PRs can be opened simultaneously',
        }),
      ),
      autoDepUpgradeMinAge: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'The age (in days) that an automatic dependency check is valid for',
        }),
      ),
      autoRemediationPrs: Schema.optionalKey(
        Schema.Struct({
          backlogPrsEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'If true, allows automatic remediation of prioritized backlog issues',
            }),
          ),
          freshPrsEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If true, allows automatic remediation of newly identified issues, or older issues where a fix has been identified',
            }),
          ),
          usePatchRemediation: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'If true, allows using patched remediation' }),
          ),
        }).annotate({ description: 'Defines automatic remediation policies' }),
      ),
      dockerfileSCMEnabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If true, will automatically detect and scan Dockerfiles in your Git repositories, surface base image vulnerabilities and recommend possible fixes',
        }),
      ),
      manualRemediationPrs: Schema.optionalKey(
        Schema.Struct({
          usePatchRemediation: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'If true, allows using patched remediation' }),
          ),
        }).annotate({ description: 'Defines manual remediation policies' }),
      ),
      pullRequestAssignment: Schema.optionalKey(
        Schema.Struct({
          assignees: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description:
                "an array of usernames that have contributed to the organization's project(s).",
            }),
          ),
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: "if the organization's project(s) will assign Snyk pull requests.",
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literals(['auto', 'manual']).annotate({
              description: 'a string representing the type of assignment your projects require.',
            }),
          ),
        }).annotate({ description: 'assign Snyk pull requests' }),
      ),
      pullRequestFailOnAnyVulns: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If an opened PR should fail to be validated if any vulnerable dependencies have been detected',
        }),
      ),
      pullRequestFailOnlyForHighSeverity: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If an opened PR only should fail its validation if any dependencies are marked as being of high severity',
        }),
      ),
      pullRequestTestEnabled: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'If opened PRs should be tested' }),
      ),
    }).annotate({
      jsonSchemaExamples: [
        {
          autoDepUpgradeEnabled: false,
          autoDepUpgradeIgnoredDependencies: [],
          autoDepUpgradeLimit: 2,
          autoDepUpgradeMinAge: 21,
          autoRemediationPrs: {
            backlogPrsEnabled: false,
            freshPrsEnabled: true,
            usePatchRemediation: false,
          },
          dockerfileSCMEnabled: true,
          manualRemediationPrs: { useManualPatchRemediation: false },
          pullRequestAssignment: { assignees: ['username'], enabled: true, type: 'manual' },
          pullRequestFailOnAnyVulns: false,
          pullRequestFailOnlyForHighSeverity: true,
          pullRequestTestEnabled: true,
        },
      ],
    }),
  ),
})

export const getOrgOrgIdIntegrationsTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String, type: Schema.String })),
})

export const postOrgOrgIdInviteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      email: Schema.optionalKey(Schema.String.annotate({ description: 'The email of the user.' })),
      isAdmin: Schema.optionalKey(
        Schema.Boolean.annotate({ description: '(optional) Set the role as admin.' }),
      ),
    }).annotate({ jsonSchemaExamples: [{ email: '' }] }),
  ),
})

export const postOrgOrgIdLicensesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sortBy: Schema.Literals(['license', 'dependencies', 'projects', 'severity']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('license')),
      ),
      order: Schema.Literals(['asc', 'desc']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('asc')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      filters: Schema.optionalKey(
        Schema.Struct({
          dependencies: Schema.optionalKey(
            Schema.Unknown.annotate({
              description: 'The list of dependency IDs to filter the results by',
            }),
          ),
          languages: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description: 'The type of languages to filter the results by',
            }),
          ),
          licenses: Schema.optionalKey(
            Schema.Unknown.annotate({
              description: 'The list of license IDs to filter the results by',
            }),
          ),
          projects: Schema.optionalKey(
            Schema.Unknown.annotate({
              description: 'The list of project IDs to filter the results by',
            }),
          ),
          severity: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description: 'The severities to filter the results by',
            }),
          ),
        }),
      ),
    }).annotate({
      jsonSchemaExamples: [
        {
          filters: {
            dependencies: [],
            languages: ['node', 'ruby', 'java'],
            licenses: [],
            projects: [],
            severity: ['none', 'high', 'medium', 'low'],
          },
        },
      ],
    }),
  ),
})

export const getOrgOrgIdMembersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      includeGroupAdmins: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
})

export const putOrgOrgIdMembersUpdateUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String, userId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      rolePublicId: Schema.optionalKey(
        Schema.String.annotate({ description: 'The new role public ID to update the user to.' }),
      ),
    }).annotate({ jsonSchemaExamples: [{ rolePublicId: '' }] }),
  ),
})

export const putOrgOrgIdMembersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String, userId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      role: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The new role of the user, "admin" or "collaborator".',
        }),
      ),
    }).annotate({ jsonSchemaExamples: [{ role: '' }] }),
  ),
})

export const deleteOrgOrgIdMembersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String, userId: Schema.String })),
})

export const getOrgOrgIdNotificationSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String })),
})

export const putOrgOrgIdNotificationSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      'new-issues-remediations': Schema.optionalKey(
        Schema.Struct({
          enabled: Schema.Boolean.annotate({ description: 'Whether notifications should be sent' }),
          issueSeverity: Schema.Literals(['all', 'high']).annotate({
            description:
              'The severity levels of issues to send notifications for (only applicable for `new-remediations-vulnerabilities` notificationType)',
          }),
          issueType: Schema.Literals(['all', 'vuln', 'license', 'none']).annotate({
            description:
              'Filter the types of issue to include in notifications (only applicable for `new-remediations-vulnerabilities` notificationType)',
          }),
        }),
      ),
      'project-imported': Schema.optionalKey(
        Schema.Struct({
          enabled: Schema.Boolean.annotate({ description: 'Whether notifications should be sent' }),
        }),
      ),
      'test-limit': Schema.optionalKey(
        Schema.Struct({
          enabled: Schema.Boolean.annotate({ description: 'Whether notifications should be sent' }),
        }),
      ),
      'weekly-report': Schema.optionalKey(
        Schema.Struct({
          enabled: Schema.Boolean.annotate({ description: 'Whether notifications should be sent' }),
        }),
      ),
    }).annotate({
      jsonSchemaExamples: [
        {
          'new-issues-remediations': { enabled: true, issueSeverity: 'high', issueType: 'vuln' },
          'project-imported': { enabled: true },
          'test-limit': { enabled: true },
          'weekly-report': { enabled: true },
        },
      ],
    }),
  ),
})

export const getOrgOrgIdProjectProjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ orgId: Schema.String, projectId: Schema.String }),
  ),
})

export const putOrgOrgIdProjectProjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ orgId: Schema.String, projectId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      branch: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The branch that this project should be monitoring',
        }),
      ),
      owner: Schema.optionalKey(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.annotate({ description: 'A user to assign as the project owner.' }),
          ),
        }).annotate({
          description:
            'Set to `null` to remove all ownership. User must be a member of the same organization as the project.',
        }),
      ),
    }).annotate({
      jsonSchemaExamples: [
        { branch: 'main', owner: { id: '1acd4d09-5602-4d04-9640-045fe928aaea' } },
      ],
    }),
  ),
})

export const deleteOrgOrgIdProjectProjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ orgId: Schema.String, projectId: Schema.String }),
  ),
})

export const postOrgOrgIdProjectProjectIdActivateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ orgId: Schema.String, projectId: Schema.String }),
  ),
})

export const postOrgOrgIdProjectProjectIdAggregatedIssuesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ orgId: Schema.String, projectId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      filters: Schema.optionalKey(
        Schema.Struct({
          exploitMaturity: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description:
                'The exploit maturity levels of issues to filter the results by (Non-IaC projects only)',
            }),
          ),
          ignored: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
            }),
          ),
          patched: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched (Non-IaC projects only)',
            }),
          ),
          priority: Schema.optionalKey(
            Schema.Struct({
              score: Schema.optionalKey(
                Schema.Struct({
                  max: Schema.optionalKey(Schema.Number),
                  min: Schema.optionalKey(Schema.Number),
                }).annotate({
                  description: 'Include issues where the priority score is between min and max',
                }),
              ),
            }).annotate({
              description: 'The priority to filter the issues by (Non-IaC projects only)',
            }),
          ),
          severities: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description: 'The severity levels of issues to filter the results by',
            }),
          ),
          types: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description: 'The type of issues to filter the results by (Non-IaC projects only)',
            }),
          ),
        }),
      ),
      includeDescription: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "If set to `true`, Include issue's description, if set to `false` (by default), it won't (Non-IaC projects only)",
        }),
      ),
      includeIntroducedThrough: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "If set to `true`, Include issue's introducedThrough, if set to `false` (by default), it won't. It's for container only projects (Non-IaC projects only)",
        }),
      ),
    }).annotate({
      jsonSchemaExamples: [{ includeDescription: false, includeIntroducedThrough: false }],
    }),
  ),
})

export const postOrgOrgIdProjectProjectIdAttributesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ orgId: Schema.String, projectId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      criticality: Schema.optionalKey(Schema.Array(Schema.Unknown)),
      environment: Schema.optionalKey(Schema.Array(Schema.Unknown)),
      lifecycle: Schema.optionalKey(Schema.Array(Schema.Unknown)),
    }).annotate({
      jsonSchemaExamples: [
        { criticality: ['high'], environment: ['backend'], lifecycle: ['development'] },
      ],
    }),
  ),
})

export const postOrgOrgIdProjectProjectIdDeactivateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ orgId: Schema.String, projectId: Schema.String }),
  ),
})

export const getOrgOrgIdProjectProjectIdDepGraphHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ orgId: Schema.String, projectId: Schema.String }),
  ),
})

export const postOrgOrgIdProjectProjectIdHistoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ orgId: Schema.String, projectId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      perPage: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      filters: Schema.optionalKey(
        Schema.Struct({
          imageId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'For container projects, filter by the ID of the image',
            }),
          ),
        }),
      ),
    }).annotate({
      jsonSchemaExamples: [
        {
          filters: {
            imageId: 'sha256:a368cbcfa6789bc347345f6d78902afe138b62ff5373d2aa5f37120277c90a67',
          },
        },
      ],
    }),
  ),
})

export const postOrgOrgIdProjectProjectIdHistorySnapshotIdAggregatedIssuesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ orgId: Schema.String, projectId: Schema.String, snapshotId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      filters: Schema.optionalKey(
        Schema.Struct({
          exploitMaturity: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description:
                'The exploit maturity levels of issues to filter the results by (Non-IaC projects only)',
            }),
          ),
          ignored: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
            }),
          ),
          patched: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched (Non-IaC projects only)',
            }),
          ),
          priority: Schema.optionalKey(
            Schema.Struct({
              score: Schema.optionalKey(
                Schema.Struct({
                  max: Schema.optionalKey(Schema.Number),
                  min: Schema.optionalKey(Schema.Number),
                }).annotate({
                  description: 'Include issues where the priority score is between min and max',
                }),
              ),
            }).annotate({
              description: 'The priority to filter the issues by (Non-IaC projects only)',
            }),
          ),
          severities: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description: 'The severity levels of issues to filter the results by',
            }),
          ),
          types: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description: 'The type of issues to filter the results by (Non-IaC projects only)',
            }),
          ),
        }),
      ),
      includeDescription: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "If set to `true`, Include issue's description, if set to `false` (by default), it won't (Non-IaC projects only)",
        }),
      ),
      includeIntroducedThrough: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "If set to `true`, Include issue's introducedThrough, if set to `false` (by default), it won't. It's for container only projects (Non-IaC projects only)",
        }),
      ),
    }).annotate({
      jsonSchemaExamples: [{ includeDescription: false, includeIntroducedThrough: false }],
    }),
  ),
})

export const getOrgOrgIdProjectProjectIdHistorySnapshotIdIssueIssueIdPathsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      orgId: Schema.String,
      projectId: Schema.String,
      snapshotId: Schema.String,
      issueId: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      perPage: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
    }),
  ),
})

export const getOrgOrgIdProjectProjectIdIgnoreIssueIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ orgId: Schema.String, projectId: Schema.String, issueId: Schema.String }),
  ),
})

export const putOrgOrgIdProjectProjectIdIgnoreIssueIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ orgId: Schema.String, projectId: Schema.String, issueId: Schema.String }),
  ),
})

export const postOrgOrgIdProjectProjectIdIgnoreIssueIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ orgId: Schema.String, projectId: Schema.String, issueId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      disregardIfFixable: Schema.Boolean.annotate({
        description: 'Only ignore the issue if no upgrade or patch is available.',
      }),
      expires: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The timestamp that the issue will no longer be ignored.',
        }),
      ),
      ignorePath: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The path to ignore (default is `*` which represents all paths).',
        }),
      ),
      reason: Schema.optionalKey(
        Schema.String.annotate({ description: 'The reason that the issue was ignored.' }),
      ),
      reasonType: Schema.Literals(['not-vulnerable', 'wont-fix', 'temporary-ignore']).annotate({
        description: 'The classification of the ignore.',
      }),
    }).annotate({
      jsonSchemaExamples: [
        {
          disregardIfFixable: false,
          expires: '',
          ignorePath: '',
          reason: '',
          reasonType: 'not-vulnerable',
        },
      ],
    }),
  ),
})

export const deleteOrgOrgIdProjectProjectIdIgnoreIssueIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ orgId: Schema.String, projectId: Schema.String, issueId: Schema.String }),
  ),
})

export const getOrgOrgIdProjectProjectIdIgnoresHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ orgId: Schema.String, projectId: Schema.String }),
  ),
})

export const postOrgOrgIdProjectProjectIdIssueIssueIdJiraIssueHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ issueId: Schema.String, orgId: Schema.String, projectId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(
        Schema.Struct({
          issuetype: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/#api-rest-api-3-issue-post for details of what to send as fields.',
            }),
          ),
          project: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/#api-rest-api-3-issue-post for details of what to send as fields.',
            }),
          ),
          summary: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/#api-rest-api-3-issue-post for details of what to send as fields.',
            }),
          ),
        }),
      ),
    }).annotate({ jsonSchemaExamples: [{ fields: { issuetype: {}, project: {}, summary: '' } }] }),
  ),
})

export const getOrgOrgIdProjectProjectIdIssueIssueIdPathsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ orgId: Schema.String, projectId: Schema.String, issueId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      snapshotId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('latest'))),
      perPage: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
    }),
  ),
})

export const getOrgOrgIdProjectProjectIdJiraIssuesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ orgId: Schema.String, projectId: Schema.String }),
  ),
})

export const putOrgOrgIdProjectProjectIdMoveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ orgId: Schema.String, projectId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      targetOrgId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The ID of the organization that the project should be moved to. The API_KEY must have group admin permissions. If the project is moved to a new group, a personal level API key is needed.',
        }),
      ),
    }).annotate({ jsonSchemaExamples: [{ targetOrgId: '4a18d42f-0706-4ad0-b127-24078731fbed' }] }),
  ),
})

export const getOrgOrgIdProjectProjectIdSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ orgId: Schema.String, projectId: Schema.String }),
  ),
})

export const putOrgOrgIdProjectProjectIdSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ orgId: Schema.String, projectId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      autoDepUpgradeEnabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'If set to `true`, Snyk will raise dependency upgrade PRs automatically.',
        }),
      ),
      autoDepUpgradeIgnoredDependencies: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({
          description:
            'An array of comma-separated strings with names of dependencies you wish Snyk to ignore to upgrade.',
        }),
      ),
      autoDepUpgradeLimit: Schema.optionalKey(
        Schema.Number.annotate({ description: 'The limit on auto dependency upgrade PRs.' }),
      ),
      autoDepUpgradeMinAge: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'The age (in days) that an automatic dependency check is valid for',
        }),
      ),
      autoRemediationPrs: Schema.optionalKey(
        Schema.Struct({
          backlogPrsEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If true, allows automatic remediation of newly identified issues, or older issues where a fix has been identified',
            }),
          ),
          freshPrsEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'If true, allows automatic remediation of prioritized backlog issues',
            }),
          ),
          usePatchRemediation: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'If true, allows using patched remediation' }),
          ),
        }).annotate({ description: 'Defines automatic remediation policies' }),
      ),
      pullRequestAssignment: Schema.optionalKey(
        Schema.Struct({
          assignees: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description:
                "an array of usernames that have contributed to the organization's project(s).",
            }),
          ),
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: "if the organization's project(s) will assign Snyk pull requests.",
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literals(['auto', 'manual']).annotate({
              description: 'a string representing the type of assignment your projects require.',
            }),
          ),
        }).annotate({ description: 'assign Snyk pull requests' }),
      ),
      pullRequestFailOnAnyVulns: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If set to `true`, fail Snyk Test if the repo has any vulnerabilities. Otherwise, fail only when the PR is adding a vulnerable dependency.',
        }),
      ),
      pullRequestFailOnlyForHighSeverity: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If set to `true`, fail Snyk Test only for high and critical severity vulnerabilities',
        }),
      ),
      pullRequestTestEnabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'If set to `true`, Snyk Test checks PRs for vulnerabilities.:cq',
        }),
      ),
    }).annotate({
      jsonSchemaExamples: [
        {
          autoDepUpgradeEnabled: false,
          autoDepUpgradeIgnoredDependencies: ['tap', 'ava'],
          autoDepUpgradeLimit: 2,
          autoDepUpgradeMinAge: 21,
          autoRemediationPrs: {
            backlogPrsEnabled: false,
            freshPrsEnabled: true,
            usePatchRemediation: false,
          },
          pullRequestAssignment: { assignees: ['username'], enabled: true, type: 'manual' },
          pullRequestFailOnAnyVulns: false,
          pullRequestFailOnlyForHighSeverity: true,
          pullRequestTestEnabled: true,
        },
      ],
    }),
  ),
})

export const deleteOrgOrgIdProjectProjectIdSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ orgId: Schema.String, projectId: Schema.String }),
  ),
})

export const postOrgOrgIdProjectProjectIdTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ orgId: Schema.String, projectId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      key: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Alphanumeric including - and _ with a limit of 30 characters',
        }),
      ),
      value: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Alphanumeric including - and _ with a limit of 50 characters',
        }),
      ),
    }).annotate({ jsonSchemaExamples: [{ key: 'example-tag-key', value: 'example-tag-value' }] }),
  ),
})

export const postOrgOrgIdProjectProjectIdTagsRemoveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ orgId: Schema.String, projectId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      key: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Alphanumeric including - and _ with a limit of 30 characters',
        }),
      ),
      value: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Alphanumeric including - and _ with a limit of 50 characters',
        }),
      ),
    }).annotate({ jsonSchemaExamples: [{ key: 'example-tag-key', value: 'example-tag-value' }] }),
  ),
})

export const postOrgOrgIdProjectsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      filters: Schema.optionalKey(
        Schema.Struct({
          attributes: Schema.optionalKey(
            Schema.Struct({
              criticality: Schema.optionalKey(Schema.Array(Schema.Unknown)),
              environment: Schema.optionalKey(Schema.Array(Schema.Unknown)),
              lifecycle: Schema.optionalKey(Schema.Array(Schema.Unknown)),
            }).annotate({
              description:
                'When you filter by multiple values on a single attribute, you will return projects that have been assigned one or more of the values in the filter.\n\nWhen you filter by multiple attributes, you will return projects which have been assigned values of both attributes in the filter.',
            }),
          ),
          isMonitored: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set to `true`, only include projects which are monitored, if set to `false`, only include projects which are not monitored',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If supplied, only projects that have a name that **starts with** this value will be returned',
            }),
          ),
          origin: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If supplied, only projects that exactly match this origin will be returned',
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Struct({
              includes: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({
                  description:
                    'A project must have all provided tags in order to be included in the response. A maximum of 3 tags can be supplied.',
                }),
              ),
            }),
          ),
          type: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If supplied, only projects that exactly match this type will be returned',
            }),
          ),
        }),
      ),
    }).annotate({
      jsonSchemaExamples: [
        {
          filters: {
            attributes: {
              criticality: ['high'],
              environment: ['backend'],
              lifecycle: ['development'],
            },
            name: 'snyk/goof',
            origin: 'github',
            tags: { includes: [{ key: 'example-tag-key', value: 'example-tag-value' }] },
            type: 'maven',
          },
        },
      ],
    }),
  ),
})

export const getOrgOrgIdProvisionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String })),
})

export const postOrgOrgIdProvisionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      email: Schema.String.annotate({ description: 'The email of the user.' }),
      role: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Deprecated. Name of the role to grant this user. Must be one of `ADMIN`, `COLLABORATOR`, or `RESTRICTED_COLLABORATOR`. This field is invalid if `rolePublicId` is supplied with the request.',
        }),
      ),
      rolePublicId: Schema.optionalKey(
        Schema.String.annotate({ description: 'ID of the role to grant this user.' }),
      ),
    }).annotate({ jsonSchemaExamples: [{ email: '', role: '', rolePublicId: '' }] }),
  ),
})

export const deleteOrgOrgIdProvisionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String })),
})

export const getOrgOrgIdSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String })),
})

export const putOrgOrgIdSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      requestAccess: Schema.optionalKey(
        Schema.Struct({
          enabled: Schema.Boolean.annotate({
            description: 'Whether requesting access to the organization is enabled.',
          }),
        }).annotate({
          description:
            'Can only be updated if `API_KEY` has edit access to request access settings.',
        }),
      ),
    }).annotate({ jsonSchemaExamples: [{ requestAccess: { enabled: true } }] }),
  ),
})

export const getOrgOrgIdWebhooksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String })),
})

export const postOrgOrgIdWebhooksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      secret: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'This is a password you create, that Snyk uses to sign our transports to you, so you be sure the notification is authentic. Your `secret` should: Be a random string with high entropy; Not be used for anything else; Only known to Snyk and your webhook transport consuming code;',
        }),
      ),
      url: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Webhooks can only be configured for URLs using the `https` protocol. `http` is not allowed.',
        }),
      ),
    }),
  ),
})

export const getOrgOrgIdWebhooksWebhookIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ orgId: Schema.String, webhookId: Schema.String }),
  ),
})

export const deleteOrgOrgIdWebhooksWebhookIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ orgId: Schema.String, webhookId: Schema.String }),
  ),
})

export const postOrgOrgIdWebhooksWebhookIdPingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ orgId: Schema.String, webhookId: Schema.String }),
  ),
})

export const getOrgsHandler = defineHandler({})

export const postReportingCountsIssuesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      from: Schema.String,
      to: Schema.String,
      groupBy: Schema.optionalKey(
        Schema.Literals(['severity', 'fixable', 'project,[severity|fixable]']),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      filters: Schema.optionalKey(
        Schema.Struct({
          fixable: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set to `true`, only include issues which are fixable, if set to `false`, only include issues which are not fixable. An issue is fixable if it is either upgradable, patchable or pinnable. Also see isUpgradable, isPatchable and isPinnable filters.',
            }),
          ),
          ignored: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
            }),
          ),
          isPatchable: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set to `true`, only include issues which are patchable, if set to `false`, only include issues which are not patchable',
            }),
          ),
          isPinnable: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set to `true`, only include issues which are pinnable, if set to `false`, only include issues which are not pinnable',
            }),
          ),
          isUpgradable: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set to `true`, only include issues which are upgradable, if set to `false`, only include issues which are not upgradable',
            }),
          ),
          languages: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description: 'The type of languages to filter the results by',
            }),
          ),
          orgs: Schema.Unknown.annotate({
            description: 'The list of org IDs to filter the results by',
          }),
          patched: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched',
            }),
          ),
          priorityScore: Schema.optionalKey(
            Schema.Struct({
              max: Schema.optionalKey(Schema.Number),
              min: Schema.optionalKey(Schema.Number),
            }).annotate({ description: 'The priority score ranging between 0-1000' }),
          ),
          projects: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                'The list of project IDs to filter issues by, max projects allowed is 1000',
            }),
          ),
          severity: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description: 'The severity levels of issues to filter the results by',
            }),
          ),
          types: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description: 'The type of issues to filter the results by',
            }),
          ),
        }),
      ),
    }).annotate({
      jsonSchemaExamples: [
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
})

export const postReportingCountsIssuesLatestHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      groupBy: Schema.optionalKey(
        Schema.Literals(['severity', 'fixable', 'project,[severity|fixable]']),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      filters: Schema.optionalKey(
        Schema.Struct({
          fixable: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set to `true`, only include issues which are fixable, if set to `false`, only include issues which are not fixable. An issue is fixable if it is either upgradable, patchable or pinnable. Also see isUpgradable, isPatchable and isPinnable filters.',
            }),
          ),
          ignored: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
            }),
          ),
          isPatchable: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set to `true`, only include issues which are patchable, if set to `false`, only include issues which are not patchable',
            }),
          ),
          isPinnable: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set to `true`, only include issues which are pinnable, if set to `false`, only include issues which are not pinnable',
            }),
          ),
          isUpgradable: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set to `true`, only include issues which are upgradable, if set to `false`, only include issues which are not upgradable',
            }),
          ),
          languages: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description: 'The type of languages to filter the results by',
            }),
          ),
          orgs: Schema.Unknown.annotate({
            description: 'The list of org IDs to filter the results by',
          }),
          patched: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched',
            }),
          ),
          priorityScore: Schema.optionalKey(
            Schema.Struct({
              max: Schema.optionalKey(Schema.Number),
              min: Schema.optionalKey(Schema.Number),
            }).annotate({ description: 'The priority score ranging between 0-1000' }),
          ),
          projects: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                'The list of project IDs to filter issues by, max projects allowed is 1000',
            }),
          ),
          severity: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description: 'The severity levels of issues to filter the results by',
            }),
          ),
          types: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description: 'The type of issues to filter the results by',
            }),
          ),
        }),
      ),
    }).annotate({
      jsonSchemaExamples: [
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
})

export const postReportingCountsProjectsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ from: Schema.String, to: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      filters: Schema.optionalKey(
        Schema.Struct({
          languages: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description: 'The type of languages to filter the results by',
            }),
          ),
          orgs: Schema.Unknown.annotate({
            description: 'The list of org IDs to filter the results by',
          }),
          projects: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                'The list of project IDs to filter the results by, max projects allowed is 1000',
            }),
          ),
        }),
      ),
    }).annotate({
      jsonSchemaExamples: [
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
})

export const postReportingCountsProjectsLatestHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      filters: Schema.optionalKey(
        Schema.Struct({
          languages: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description: 'The type of languages to filter the results by',
            }),
          ),
          orgs: Schema.Unknown.annotate({
            description: 'The list of org IDs to filter the results by',
          }),
          projects: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                'The list of project IDs to filter the results by, max projects allowed is 1000',
            }),
          ),
        }),
      ),
    }).annotate({
      jsonSchemaExamples: [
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
})

export const postReportingCountsTestsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      from: Schema.String,
      to: Schema.String,
      groupBy: Schema.optionalKey(Schema.Literals(['isPrivate', 'issuesPrevented'])),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      filters: Schema.optionalKey(
        Schema.Struct({
          isPrivate: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set to `true`, only include tests which were conducted against private projects, if set to `false` only include tests which were conducted against public projects',
            }),
          ),
          issuesPrevented: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set to `true`, only include tests which prevented issues from being introduced, if set to `false` only include tests which did not prevent issues from being introduced',
            }),
          ),
          orgs: Schema.Unknown.annotate({
            description: 'The list of org IDs to filter the results by',
          }),
          projects: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                'The list of project IDs to filter issues by, max projects allowed is 1000',
            }),
          ),
        }),
      ),
    }).annotate({
      jsonSchemaExamples: [
        { filters: { isPrivate: false, issuesPrevented: false, orgs: [], projects: [] } },
      ],
    }),
  ),
})

export const postReportingIssuesIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      from: Schema.String,
      to: Schema.String,
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      perPage: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      sortBy: Schema.optionalKey(
        Schema.Literals([
          'severity',
          'issueTitle',
          'projectName',
          'isFixed',
          'isPatched',
          'isIgnored',
          'introducedDate',
          'isUpgradable',
          'isPatchable',
          'priorityScore',
        ]),
      ),
      order: Schema.optionalKey(Schema.String),
      groupBy: Schema.optionalKey(Schema.Literal('issue')),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      filters: Schema.optionalKey(
        Schema.Struct({
          exploitMaturity: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description: 'The exploit maturity levels of issues to filter the results by',
            }),
          ),
          fixable: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set to `true`, only include issues which are fixable, if set to `false`, only include issues which are not fixable. An issue is fixable if it is either upgradable, patchable or pinnable. Also see isUpgradable, isPatchable and isPinnable filters.',
            }),
          ),
          identifier: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Search term to filter issue name by, or an exact CVE or CWE',
            }),
          ),
          ignored: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
            }),
          ),
          isFixed: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set to `true`, only include issues which are fixed, if set to `false`, only include issues which are not fixed',
            }),
          ),
          isPatchable: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set to `true`, only include issues which are patchable, if set to `false`, only include issues which are not patchable',
            }),
          ),
          isPinnable: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set to `true`, only include issues which are pinnable, if set to `false`, only include issues which are not pinnable',
            }),
          ),
          isUpgradable: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set to `true`, only include issues which are upgradable, if set to `false`, only include issues which are not upgradable',
            }),
          ),
          issues: Schema.optionalKey(
            Schema.Unknown.annotate({ description: 'The list of issue IDs to filter issues by' }),
          ),
          languages: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description: 'The type of languages to filter the results by',
            }),
          ),
          orgs: Schema.Unknown.annotate({
            description: 'The list of org IDs to filter the results by',
          }),
          patched: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched',
            }),
          ),
          priorityScore: Schema.optionalKey(
            Schema.Struct({
              max: Schema.optionalKey(Schema.Number),
              min: Schema.optionalKey(Schema.Number),
            }).annotate({ description: 'The priority score ranging between 0-1000' }),
          ),
          projects: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                'The list of project IDs to filter issues by, max projects allowed is 1000',
            }),
          ),
          severity: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description: 'The severity levels of issues to filter the results by',
            }),
          ),
          types: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description: 'The type of issues to filter the results by',
            }),
          ),
        }),
      ),
    }).annotate({
      jsonSchemaExamples: [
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
})

export const postReportingIssuesLatestHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      perPage: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      sortBy: Schema.optionalKey(
        Schema.Literals([
          'severity',
          'issueTitle',
          'projectName',
          'isFixed',
          'isPatched',
          'isIgnored',
          'introducedDate',
          'isUpgradable',
          'isPatchable',
          'priorityScore',
        ]),
      ),
      order: Schema.optionalKey(Schema.String),
      groupBy: Schema.optionalKey(Schema.Literal('issue')),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      filters: Schema.optionalKey(
        Schema.Struct({
          exploitMaturity: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description: 'The exploit maturity levels of issues to filter the results by',
            }),
          ),
          fixable: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set to `true`, only include issues which are fixable, if set to `false`, only include issues which are not fixable. An issue is fixable if it is either upgradable, patchable or pinnable. Also see isUpgradable, isPatchable and isPinnable filters.',
            }),
          ),
          identifier: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Search term to filter issue name by, or an exact CVE or CWE',
            }),
          ),
          ignored: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
            }),
          ),
          isFixed: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set to `true`, only include issues which are fixed, if set to `false`, only include issues which are not fixed',
            }),
          ),
          isPatchable: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set to `true`, only include issues which are patchable, if set to `false`, only include issues which are not patchable',
            }),
          ),
          isPinnable: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set to `true`, only include issues which are pinnable, if set to `false`, only include issues which are not pinnable',
            }),
          ),
          isUpgradable: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set to `true`, only include issues which are upgradable, if set to `false`, only include issues which are not upgradable',
            }),
          ),
          issues: Schema.optionalKey(
            Schema.Unknown.annotate({ description: 'The list of issue IDs to filter issues by' }),
          ),
          languages: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description: 'The type of languages to filter the results by',
            }),
          ),
          orgs: Schema.Unknown.annotate({
            description: 'The list of org IDs to filter the results by',
          }),
          patched: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched',
            }),
          ),
          priorityScore: Schema.optionalKey(
            Schema.Struct({
              max: Schema.optionalKey(Schema.Number),
              min: Schema.optionalKey(Schema.Number),
            }).annotate({ description: 'The priority score ranging between 0-1000' }),
          ),
          projects: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                'The list of project IDs to filter issues by, max projects allowed is 1000',
            }),
          ),
          severity: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description: 'The severity levels of issues to filter the results by',
            }),
          ),
          types: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description: 'The type of issues to filter the results by',
            }),
          ),
        }),
      ),
    }).annotate({
      jsonSchemaExamples: [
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
})

export const postTestComposerHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      encoding: Schema.Literals(['plain', 'base64'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('base64')))
        .annotate({ description: 'the encoding for the manifest files sent.' }),
      files: Schema.Struct({
        additional: Schema.Array(Schema.Unknown).annotate({
          description: 'a lockfile encoded according the the "encoding" field.',
        }),
        target: Schema.Struct({ contents: Schema.optionalKey(Schema.String) }).annotate({
          description: 'the `composer.json` file, encoded according the the "encoding" field.',
        }),
      }).annotate({ description: 'The manifest files:' }),
    }).annotate({
      jsonSchemaExamples: [
        {
          encoding: 'base64',
          files: {
            additional: [
              {
                contents:
                  '{"_readme":["This file locks the dependencies of your project to a known state","Read more about it at https://getcomposer.org/doc/01-basic-usage.md#composer-lock-the-lock-file","This file is @generated automatically"],"content-hash":"3a3771e545494c4c098e639bd68602ba","packages":[{"name":"aws/aws-sdk-php","version":"3.0.0","source":{"type":"git","url":"https://github.com/aws/aws-sdk-php.git","reference":"4018c8f14a9e53003bb0417fa859c6a7ad57b53b"},"dist":{"type":"zip","url":"https://api.github.com/repos/aws/aws-sdk-php/zipball/4018c8f14a9e53003bb0417fa859c6a7ad57b53b","reference":"4018c8f14a9e53003bb0417fa859c6a7ad57b53b","shasum":""},"require":{"guzzlehttp/guzzle":"^5.3 || ^6.0.1","guzzlehttp/promises":"^1.0.0","guzzlehttp/psr7":"^1.0.0","mtdowling/jmespath.php":"^2.2","php":">=5.5"},"require-dev":{"ext-dom":"*","ext-json":"*","ext-openssl":"*","ext-pcre":"*","ext-simplexml":"*","ext-spl":"*","phpunit/phpunit":"^4.0"},"suggest":{"ext-curl":"To send requests using cURL","ext-openssl":"Allows working with CloudFront private distributions and verifying received SNS messages"},"type":"library","extra":{"branch-alias":{"dev-master":"3.0-dev"}},"autoload":{"psr-4":{"Aws\\":"src/"},"files":["src/functions.php"]},"notification-url":"https://packagist.org/downloads/","license":["Apache-2.0"],"authors":[{"name":"Amazon Web Services","homepage":"http://aws.amazon.com"}],"description":"AWS SDK for PHP - Use Amazon Web Services in your PHP project","homepage":"http://aws.amazon.com/sdkforphp","keywords":["amazon","aws","cloud","dynamodb","ec2","glacier","s3","sdk"],"time":"2015-05-27T20:07:42+00:00"},{"name":"doctrine/annotations","version":"v1.5.0","source":{"type":"git","url":"https://github.com/doctrine/annotations.git","reference":"5beebb01b025c94e93686b7a0ed3edae81fe3e7f"},"dist":{"type":"zip","url":"https://api.github.com/repos/doctrine/annotations/zipball/5beebb01b025c94e93686b7a0ed3edae81fe3e7f","reference":"5beebb01b025c94e93686b7a0ed3edae81fe3e7f","shasum":""},"require":{"doctrine/lexer":"1.*","php":"^7.1"},"require-dev":{"doctrine/cache":"1.*","phpunit/phpunit":"^5.7"},"type":"library","extra":{"branch-alias":{"dev-master":"1.5.x-dev"}},"autoload":{"psr-4":{"Doctrine\\Common\\Annotations\\":"lib/Doctrine/Common/Annotations"}},"notification-url":"https://packagist.org/downloads/","license":["MIT"],"authors":[{"name":"Roman Borschel","email":"roman@code-factory.org"},{"name":"Benjamin Eberlei","email":"kontakt@beberlei.de"},{"name":"Guilherme Blanco","email":"guilhermeblanco@gmail.com"},{"name":"Jonathan Wage","email":"jonwage@gmail.com"},{"name":"Johannes Schmitt","email":"schmittjoh@gmail.com"}],"description":"Docblock Annotations Parser","homepage":"http://www.doctrine-project.org","keywords":["annotations","docblock","parser"],"time":"2017-07-22T10:58:02+00:00"},{"name":"doctrine/cache","version":"v1.7.1","source":{"type":"git","url":"https://github.com/doctrine/cache.git","reference":"b3217d58609e9c8e661cd41357a54d926c4a2a1a"},"dist":{"type":"zip","url":"https://api.github.com/repos/doctrine/cache/zipball/b3217d58609e9c8e661cd41357a54d926c4a2a1a","reference":"b3217d58609e9c8e661cd41357a54d926c4a2a1a","shasum":""},"require":{"php":"~7.1"},"conflict":{"doctrine/common":">2.2,<2.4"},"require-dev":{"alcaeus/mongo-php-adapter":"^1.1","mongodb/mongodb":"^1.1","phpunit/phpunit":"^5.7","predis/predis":"~1.0"},"suggest":{"alcaeus/mongo-php-adapter":"Required to use legacy MongoDB driver"},"type":"library","extra":{"branch-alias":{"dev-master":"1.7.x-dev"}},"autoload":{"psr-4":{"Doctrine\\Common\\Cache\\":"lib/Doctrine/Common/Cache"}},"notification-url":"https://packagist.org/downloads/","license":["MIT"],"authors":[{"name":"Roman Borschel","email":"roman@code-factory.org"},{"name":"Benjamin Eberlei","email":"kontakt@beberlei.de"},{"name":"Guilherme Blanco","email":"guilhermeblanco@gmail.com"},{"name":"Jonathan Wage","email":"jonwage@gmail.com"},{"name":"Johannes Schmitt","email":"schmittjoh@gmail.com"}],"description":"Caching library offering an object-oriented API for many cache backends","homepage":"http://www.doctrine-project.org","keywords":["cache","caching"],"time":"2017-08-25T07:02:50+00:00"},{"name":"doctrine/collections","version":"v1.5.0","source":{"type":"git","url":"https://github.com/doctrine/collections.git","reference":"a01ee38fcd999f34d9bfbcee59dbda5105449cbf"},"dist":{"type":"zip","url":"https://api.github.com/repos/doctrine/collections/zipball/a01ee38fcd999f34d9bfbcee59dbda5105449cbf","reference":"a01ee38fcd999f34d9bfbcee59dbda5105449cbf","shasum":""},"require":{"php":"^7.1"},"require-dev":{"doctrine/coding-standard":"~0.1@dev","phpunit/phpunit":"^5.7"},"type":"library","extra":{"branch-alias":{"dev-master":"1.3.x-dev"}},"autoload":{"psr-0":{"Doctrine\\Common\\Collections\\":"lib/"}},"notification-url":"https://packagist.org/downloads/","license":["MIT"],"authors":[{"name":"Roman Borschel","email":"roman@code-factory.org"},{"name":"Benjamin Eberlei","email":"kontakt@beberlei.de"},{"name":"Guilherme Blanco","email":"guilhermeblanco@gmail.com"},{"name":"Jonathan Wage","email":"jonwage@gmail.com"},{"name":"Johannes Schmitt","email":"schmittjoh@gmail.com"}],"description":"Collections Abstraction library","homepage":"http://www.doctrine-project.org","keywords":["array","collections","iterator"],"time":"2017-07-22T10:37:32+00:00"},{"name":"doctrine/common","version":"v2.5.0","source":{"type":"git","url":"https://github.com/doctrine/common.git","reference":"cd8daf2501e10c63dced7b8b9b905844316ae9d3"},"dist":{"type":"zip","url":"https://api.github.com/repos/doctrine/common/zipball/cd8daf2501e10c63dced7b8b9b905844316ae9d3","reference":"cd8daf2501e10c63dced7b8b9b905844316ae9d3","shasum":""},"require":{"doctrine/annotations":"1.*","doctrine/cache":"1.*","doctrine/collections":"1.*","doctrine/inflector":"1.*","doctrine/lexer":"1.*","php":">=5.3.2"},"require-dev":{"phpunit/phpunit":"~3.7"},"type":"library","extra":{"branch-alias":{"dev-master":"2.6.x-dev"}},"autoload":{"psr-0":{"Doctrine\\Common\\":"lib/"}},"notification-url":"https://packagist.org/downloads/","license":["MIT"],"authors":[{"name":"Roman Borschel","email":"roman@code-factory.org"},{"name":"Benjamin Eberlei","email":"kontakt@beberlei.de"},{"name":"Guilherme Blanco","email":"guilhermeblanco@gmail.com"},{"name":"Jonathan Wage","email":"jonwage@gmail.com"},{"name":"Johannes Schmitt","email":"schmittjoh@gmail.com"}],"description":"Common Library for Doctrine projects","homepage":"http://www.doctrine-project.org","keywords":["annotations","collections","eventmanager","persistence","spl"],"time":"2015-04-02T19:55:44+00:00"},{"name":"doctrine/inflector","version":"v1.2.0","source":{"type":"git","url":"https://github.com/doctrine/inflector.git","reference":"e11d84c6e018beedd929cff5220969a3c6d1d462"},"dist":{"type":"zip","url":"https://api.github.com/repos/doctrine/inflector/zipball/e11d84c6e018beedd929cff5220969a3c6d1d462","reference":"e11d84c6e018beedd929cff5220969a3c6d1d462","shasum":""},"require":{"php":"^7.0"},"require-dev":{"phpunit/phpunit":"^6.2"},"type":"library","extra":{"branch-alias":{"dev-master":"1.2.x-dev"}},"autoload":{"psr-4":{"Doctrine\\Common\\Inflector\\":"lib/Doctrine/Common/Inflector"}},"notification-url":"https://packagist.org/downloads/","license":["MIT"],"authors":[{"name":"Roman Borschel","email":"roman@code-factory.org"},{"name":"Benjamin Eberlei","email":"kontakt@beberlei.de"},{"name":"Guilherme Blanco","email":"guilhermeblanco@gmail.com"},{"name":"Jonathan Wage","email":"jonwage@gmail.com"},{"name":"Johannes Schmitt","email":"schmittjoh@gmail.com"}],"description":"Common String Manipulations with regard to casing and singular/plural rules.","homepage":"http://www.doctrine-project.org","keywords":["inflection","pluralize","singularize","string"],"time":"2017-07-22T12:18:28+00:00"},{"name":"doctrine/lexer","version":"v1.0.1","source":{"type":"git","url":"https://github.com/doctrine/lexer.git","reference":"83893c552fd2045dd78aef794c31e694c37c0b8c"},"dist":{"type":"zip","url":"https://api.github.com/repos/doctrine/lexer/zipball/83893c552fd2045dd78aef794c31e694c37c0b8c","reference":"83893c552fd2045dd78aef794c31e694c37c0b8c","shasum":""},"require":{"php":">=5.3.2"},"type":"library","extra":{"branch-alias":{"dev-master":"1.0.x-dev"}},"autoload":{"psr-0":{"Doctrine\\Common\\Lexer\\":"lib/"}},"notification-url":"https://packagist.org/downloads/","license":["MIT"],"authors":[{"name":"Roman Borschel","email":"roman@code-factory.org"},{"name":"Guilherme Blanco","email":"guilhermeblanco@gmail.com"},{"name":"Johannes Schmitt","email":"schmittjoh@gmail.com"}],"description":"Base library for a lexer that can be used in Top-Down, Recursive Descent Parsers.","homepage":"http://www.doctrine-project.org","keywords":["lexer","parser"],"time":"2014-09-09T13:34:57+00:00"},{"name":"guzzlehttp/guzzle","version":"6.3.0","source":{"type":"git","url":"https://github.com/guzzle/guzzle.git","reference":"f4db5a78a5ea468d4831de7f0bf9d9415e348699"},"dist":{"type":"zip","url":"https://api.github.com/repos/guzzle/guzzle/zipball/f4db5a78a5ea468d4831de7f0bf9d9415e348699","reference":"f4db5a78a5ea468d4831de7f0bf9d9415e348699","shasum":""},"require":{"guzzlehttp/promises":"^1.0","guzzlehttp/psr7":"^1.4","php":">=5.5"},"require-dev":{"ext-curl":"*","phpunit/phpunit":"^4.0 || ^5.0","psr/log":"^1.0"},"suggest":{"psr/log":"Required for using the Log middleware"},"type":"library","extra":{"branch-alias":{"dev-master":"6.2-dev"}},"autoload":{"files":["src/functions_include.php"],"psr-4":{"GuzzleHttp\\":"src/"}},"notification-url":"https://packagist.org/downloads/","license":["MIT"],"authors":[{"name":"Michael Dowling","email":"mtdowling@gmail.com","homepage":"https://github.com/mtdowling"}],"description":"Guzzle is a PHP HTTP client library","homepage":"http://guzzlephp.org/","keywords":["client","curl","framework","http","http client","rest","web service"],"time":"2017-06-22T18:50:49+00:00"},{"name":"guzzlehttp/promises","version":"v1.3.1","source":{"type":"git","url":"https://github.com/guzzle/promises.git","reference":"a59da6cf61d80060647ff4d3eb2c03a2bc694646"},"dist":{"type":"zip","url":"https://api.github.com/repos/guzzle/promises/zipball/a59da6cf61d80060647ff4d3eb2c03a2bc694646","reference":"a59da6cf61d80060647ff4d3eb2c03a2bc694646","shasum":""},"require":{"php":">=5.5.0"},"require-dev":{"phpunit/phpunit":"^4.0"},"type":"library","extra":{"branch-alias":{"dev-master":"1.4-dev"}},"autoload":{"psr-4":{"GuzzleHttp\\Promise\\":"src/"},"files":["src/functions_include.php"]},"notification-url":"https://packagist.org/downloads/","license":["MIT"],"authors":[{"name":"Michael Dowling","email":"mtdowling@gmail.com","homepage":"https://github.com/mtdowling"}],"description":"Guzzle promises library","keywords":["promise"],"time":"2016-12-20T10:07:11+00:00"},{"name":"guzzlehttp/psr7","version":"1.4.2","source":{"type":"git","url":"https://github.com/guzzle/psr7.git","reference":"f5b8a8512e2b58b0071a7280e39f14f72e05d87c"},"dist":{"type":"zip","url":"https://api.github.com/repos/guzzle/psr7/zipball/f5b8a8512e2b58b0071a7280e39f14f72e05d87c","reference":"f5b8a8512e2b58b0071a7280e39f14f72e05d87c","shasum":""},"require":{"php":">=5.4.0","psr/http-message":"~1.0"},"provide":{"psr/http-message-implementation":"1.0"},"require-dev":{"phpunit/phpunit":"~4.0"},"type":"library","extra":{"branch-alias":{"dev-master":"1.4-dev"}},"autoload":{"psr-4":{"GuzzleHttp\\Psr7\\":"src/"},"files":["src/functions_include.php"]},"notification-url":"https://packagist.org/downloads/","license":["MIT"],"authors":[{"name":"Michael Dowling","email":"mtdowling@gmail.com","homepage":"https://github.com/mtdowling"},{"name":"Tobias Schultze","homepage":"https://github.com/Tobion"}],"description":"PSR-7 message implementation that also provides common utility methods","keywords":["http","message","request","response","stream","uri","url"],"time":"2017-03-20T17:10:46+00:00"},{"name":"mtdowling/jmespath.php","version":"2.4.0","source":{"type":"git","url":"https://github.com/jmespath/jmespath.php.git","reference":"adcc9531682cf87dfda21e1fd5d0e7a41d292fac"},"dist":{"type":"zip","url":"https://api.github.com/repos/jmespath/jmespath.php/zipball/adcc9531682cf87dfda21e1fd5d0e7a41d292fac","reference":"adcc9531682cf87dfda21e1fd5d0e7a41d292fac","shasum":""},"require":{"php":">=5.4.0"},"require-dev":{"phpunit/phpunit":"~4.0"},"bin":["bin/jp.php"],"type":"library","extra":{"branch-alias":{"dev-master":"2.0-dev"}},"autoload":{"psr-4":{"JmesPath\\":"src/"},"files":["src/JmesPath.php"]},"notification-url":"https://packagist.org/downloads/","license":["MIT"],"authors":[{"name":"Michael Dowling","email":"mtdowling@gmail.com","homepage":"https://github.com/mtdowling"}],"description":"Declaratively specify how to extract elements from a JSON document","keywords":["json","jsonpath"],"time":"2016-12-03T22:08:25+00:00"},{"name":"psr/http-message","version":"1.0.1","source":{"type":"git","url":"https://github.com/php-fig/http-message.git","reference":"f6561bf28d520154e4b0ec72be95418abe6d9363"},"dist":{"type":"zip","url":"https://api.github.com/repos/php-fig/http-message/zipball/f6561bf28d520154e4b0ec72be95418abe6d9363","reference":"f6561bf28d520154e4b0ec72be95418abe6d9363","shasum":""},"require":{"php":">=5.3.0"},"type":"library","extra":{"branch-alias":{"dev-master":"1.0.x-dev"}},"autoload":{"psr-4":{"Psr\\Http\\Message\\":"src/"}},"notification-url":"https://packagist.org/downloads/","license":["MIT"],"authors":[{"name":"PHP-FIG","homepage":"http://www.php-fig.org/"}],"description":"Common interface for HTTP messages","homepage":"https://github.com/php-fig/http-message","keywords":["http","http-message","psr","psr-7","request","response"],"time":"2016-08-06T14:39:51+00:00"},{"name":"psr/log","version":"1.0.2","source":{"type":"git","url":"https://github.com/php-fig/log.git","reference":"4ebe3a8bf773a19edfe0a84b6585ba3d401b724d"},"dist":{"type":"zip","url":"https://api.github.com/repos/php-fig/log/zipball/4ebe3a8bf773a19edfe0a84b6585ba3d401b724d","reference":"4ebe3a8bf773a19edfe0a84b6585ba3d401b724d","shasum":""},"require":{"php":">=5.3.0"},"type":"library","extra":{"branch-alias":{"dev-master":"1.0.x-dev"}},"autoload":{"psr-4":{"Psr\\Log\\":"Psr/Log/"}},"notification-url":"https://packagist.org/downloads/","license":["MIT"],"authors":[{"name":"PHP-FIG","homepage":"http://www.php-fig.org/"}],"description":"Common interface for logging libraries","homepage":"https://github.com/php-fig/log","keywords":["log","psr","psr-3"],"time":"2016-10-10T12:19:37+00:00"},{"name":"symfony/icu","version":"v1.2.2","target-dir":"Symfony/Component/Icu","source":{"type":"git","url":"https://github.com/symfony/icu.git","reference":"d4d85d6055b87f394d941b45ddd3a9173e1e3d2a"},"dist":{"type":"zip","url":"https://api.github.com/repos/symfony/icu/zipball/d4d85d6055b87f394d941b45ddd3a9173e1e3d2a","reference":"d4d85d6055b87f394d941b45ddd3a9173e1e3d2a","shasum":""},"require":{"ext-intl":"*","lib-icu":">=4.4","php":">=5.3.3","symfony/intl":"~2.3"},"type":"library","autoload":{"psr-0":{"Symfony\\Component\\Icu\\":""}},"notification-url":"https://packagist.org/downloads/","license":["MIT"],"authors":[{"name":"Symfony Community","homepage":"http://symfony.com/contributors"},{"name":"Bernhard Schussek","email":"bschussek@gmail.com"}],"description":"Contains an excerpt of the ICU data and classes to load it.","homepage":"http://symfony.com","keywords":["icu","intl"],"abandoned":"symfony/intl","time":"2014-07-25T09:58:17+00:00"},{"name":"symfony/symfony","version":"v2.3.1","source":{"type":"git","url":"https://github.com/symfony/symfony.git","reference":"0902c606b4df1161f5b786ae89f37b71380b1f23"},"dist":{"type":"zip","url":"https://api.github.com/repos/symfony/symfony/zipball/0902c606b4df1161f5b786ae89f37b71380b1f23","reference":"0902c606b4df1161f5b786ae89f37b71380b1f23","shasum":""},"require":{"doctrine/common":"~2.2","php":">=5.3.3","psr/log":"~1.0","symfony/icu":"~1.0","twig/twig":"~1.11"},"replace":{"symfony/browser-kit":"self.version","symfony/class-loader":"self.version","symfony/config":"self.version","symfony/console":"self.version","symfony/css-selector":"self.version","symfony/debug":"self.version","symfony/dependency-injection":"self.version","symfony/doctrine-bridge":"self.version","symfony/dom-crawler":"self.version","symfony/event-dispatcher":"self.version","symfony/filesystem":"self.version","symfony/finder":"self.version","symfony/form":"self.version","symfony/framework-bundle":"self.version","symfony/http-foundation":"self.version","symfony/http-kernel":"self.version","symfony/intl":"self.version","symfony/locale":"self.version","symfony/monolog-bridge":"self.version","symfony/options-resolver":"self.version","symfony/process":"self.version","symfony/propel1-bridge":"self.version","symfony/property-access":"self.version","symfony/proxy-manager-bridge":"self.version","symfony/routing":"self.version","symfony/security":"self.version","symfony/security-bundle":"self.version","symfony/serializer":"self.version","symfony/stopwatch":"self.version","symfony/swiftmailer-bridge":"self.version","symfony/templating":"self.version","symfony/translation":"self.version","symfony/twig-bridge":"self.version","symfony/twig-bundle":"self.version","symfony/validator":"self.version","symfony/web-profiler-bundle":"self.version","symfony/yaml":"self.version"},"require-dev":{"doctrine/data-fixtures":"1.0.*","doctrine/dbal":"~2.2","doctrine/orm":"~2.2,>=2.2.3","ircmaxell/password-compat":"1.0.*","monolog/monolog":"~1.3","ocramius/proxy-manager":">=0.3.1,<0.4-dev","propel/propel1":"1.6.*"},"type":"library","extra":{"branch-alias":{"dev-master":"2.3-dev"}},"autoload":{"psr-0":{"Symfony\\":"src/"},"classmap":["src/Symfony/Component/HttpFoundation/Resources/stubs","src/Symfony/Component/Intl/Resources/stubs"],"files":["src/Symfony/Component/Intl/Resources/stubs/functions.php"]},"notification-url":"https://packagist.org/downloads/","license":["MIT"],"authors":[{"name":"Symfony Community","homepage":"http://symfony.com/contributors"},{"name":"Fabien Potencier","email":"fabien@symfony.com"}],"description":"The Symfony PHP framework","homepage":"http://symfony.com","keywords":["framework"],"time":"2013-06-11T11:46:38+00:00"},{"name":"twig/twig","version":"v1.35.0","source":{"type":"git","url":"https://github.com/twigphp/Twig.git","reference":"daa657073e55b0a78cce8fdd22682fddecc6385f"},"dist":{"type":"zip","url":"https://api.github.com/repos/twigphp/Twig/zipball/daa657073e55b0a78cce8fdd22682fddecc6385f","reference":"daa657073e55b0a78cce8fdd22682fddecc6385f","shasum":""},"require":{"php":">=5.3.3"},"require-dev":{"psr/container":"^1.0","symfony/debug":"~2.7","symfony/phpunit-bridge":"~3.3@dev"},"type":"library","extra":{"branch-alias":{"dev-master":"1.35-dev"}},"autoload":{"psr-0":{"Twig_":"lib/"},"psr-4":{"Twig\\":"src/"}},"notification-url":"https://packagist.org/downloads/","license":["BSD-3-Clause"],"authors":[{"name":"Fabien Potencier","email":"fabien@symfony.com","homepage":"http://fabien.potencier.org","role":"Lead Developer"},{"name":"Armin Ronacher","email":"armin.ronacher@active-4.com","role":"Project Founder"},{"name":"Twig Team","homepage":"http://twig.sensiolabs.org/contributors","role":"Contributors"}],"description":"Twig, the flexible, fast, and secure template language for PHP","homepage":"http://twig.sensiolabs.org","keywords":["templating"],"time":"2017-09-27T18:06:46+00:00"},{"name":"yiisoft/yii","version":"1.1.14","source":{"type":"git","url":"https://github.com/yiisoft/yii.git","reference":"f0fee98ee84f70f1f3652f65562c9670e919cb4e"},"dist":{"type":"zip","url":"https://api.github.com/repos/yiisoft/yii/zipball/f0fee98ee84f70f1f3652f65562c9670e919cb4e","reference":"f0fee98ee84f70f1f3652f65562c9670e919cb4e","shasum":""},"require":{"php":">=5.1.0"},"bin":["framework/yiic"],"type":"library","notification-url":"https://packagist.org/downloads/","license":["BSD-3-Clause"],"authors":[{"name":"Qiang Xue","email":"qiang.xue@gmail.com","homepage":"http://www.yiiframework.com/","role":"Founder and project lead"},{"name":"Alexander Makarov","email":"sam@rmcreative.ru","homepage":"http://rmcreative.ru/","role":"Core framework development"},{"name":"Maurizio Domba","homepage":"http://mdomba.info/","role":"Core framework development"},{"name":"Carsten Brandt","email":"mail@cebe.cc","homepage":"http://cebe.cc/","role":"Core framework development"},{"name":"Wei Zhuo","email":"weizhuo@gmail.com","role":"Project site maintenance and development"},{"name":"Sebastián Thierer","email":"sebas@artfos.com","role":"Component development"},{"name":"Jeffrey Winesett","email":"jefftulsa@gmail.com","role":"Documentation and marketing"},{"name":"Timur Ruziev","email":"resurtm@gmail.com","homepage":"http://resurtm.com/","role":"Core framework development"},{"name":"Paul Klimov","email":"klimov.paul@gmail.com","role":"Core framework development"}],"description":"Yii Web Programming Framework","homepage":"http://www.yiiframework.com/","keywords":["framework","yii"],"time":"2013-08-12T00:12:08+00:00"},{"name":"zendframework/zendframework","version":"2.1.0","source":{"type":"git","url":"https://github.com/zendframework/zendframework.git","reference":"345a8cbedbe8de8a25bf18579fe54d169ac5075a"},"dist":{"type":"zip","url":"https://api.github.com/repos/zendframework/zendframework/zipball/345a8cbedbe8de8a25bf18579fe54d169ac5075a","reference":"345a8cbedbe8de8a25bf18579fe54d169ac5075a","shasum":""},"require":{"php":">=5.3.3"},"replace":{"zendframework/zend-authentication":"self.version","zendframework/zend-barcode":"self.version","zendframework/zend-cache":"self.version","zendframework/zend-captcha":"self.version","zendframework/zend-code":"self.version","zendframework/zend-config":"self.version","zendframework/zend-console":"self.version","zendframework/zend-crypt":"self.version","zendframework/zend-db":"self.version","zendframework/zend-debug":"self.version","zendframework/zend-di":"self.version","zendframework/zend-dom":"self.version","zendframework/zend-escaper":"self.version","zendframework/zend-eventmanager":"self.version","zendframework/zend-feed":"self.version","zendframework/zend-file":"self.version","zendframework/zend-filter":"self.version","zendframework/zend-form":"self.version","zendframework/zend-http":"self.version","zendframework/zend-i18n":"self.version","zendframework/zend-inputfilter":"self.version","zendframework/zend-json":"self.version","zendframework/zend-ldap":"self.version","zendframework/zend-loader":"self.version","zendframework/zend-log":"self.version","zendframework/zend-mail":"self.version","zendframework/zend-math":"self.version","zendframework/zend-memory":"self.version","zendframework/zend-mime":"self.version","zendframework/zend-modulemanager":"self.version","zendframework/zend-mvc":"self.version","zendframework/zend-navigation":"self.version","zendframework/zend-paginator":"self.version","zendframework/zend-permissions-acl":"self.version","zendframework/zend-permissions-rbac":"self.version","zendframework/zend-progressbar":"self.version","zendframework/zend-serializer":"self.version","zendframework/zend-server":"self.version","zendframework/zend-servicemanager":"self.version","zendframework/zend-session":"self.version","zendframework/zend-soap":"self.version","zendframework/zend-stdlib":"self.version","zendframework/zend-tag":"self.version","zendframework/zend-test":"self.version","zendframework/zend-text":"self.version","zendframework/zend-uri":"self.version","zendframework/zend-validator":"self.version","zendframework/zend-version":"self.version","zendframework/zend-view":"self.version","zendframework/zend-xmlrpc":"self.version"},"require-dev":{"doctrine/common":">=2.1","phpunit/phpunit":"3.7.*"},"suggest":{"doctrine/common":"Doctrine\\Common >=2.1 for annotation features","ext-intl":"ext/intl for i18n features","pecl-weakref":"Implementation of weak references for Zend\\Stdlib\\CallbackHandler","zendframework/zendpdf":"ZendPdf for creating PDF representations of barcodes","zendframework/zendservice-recaptcha":"ZendService\\ReCaptcha for rendering ReCaptchas in Zend\\Captcha and/or Zend\\Form"},"bin":["bin/classmap_generator.php"],"type":"library","extra":{"branch-alias":{"dev-master":"2.1-dev","dev-develop":"2.2-dev"}},"autoload":{"psr-0":{"Zend\\":"library/","ZendTest\\":"tests/"}},"notification-url":"https://packagist.org/downloads/","license":["BSD-3-Clause"],"description":"Zend Framework 2","homepage":"http://framework.zend.com/","keywords":["framework","zf2"],"time":"2013-01-30T16:46:21+00:00"}],"packages-dev":[],"aliases":[],"minimum-stability":"stable","stability-flags":[],"prefer-stable":false,"prefer-lowest":false,"platform":{"php":">=5.3.2"},"platform-dev":[]}',
              },
            ],
            target: {
              contents:
                '{"name": "vulnerable/project","description": "A sample vulnerable project","require": {"php": ">=5.3.2","symfony/symfony": "v2.3.1","yiisoft/yii": "1.1.14","zendframework/zendframework": "2.1.0","aws/aws-sdk-php": "3.0.0","doctrine/common": "2.5.0"}}',
            },
          },
        },
      ],
    }),
  ),
})

export const postTestDepGraphHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.optionalKey(Schema.String) })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      depGraph: Schema.Struct({
        graph: Schema.Struct({
          nodes: Schema.Array(Schema.Unknown).annotate({ description: 'Array of node objects.' }),
          rootNodeId: Schema.String.annotate({ description: 'Root node id.' }),
        }).annotate({
          description:
            'Graph object references each pkg and how they depend on each other through the deps property.',
        }),
        pkgManager: Schema.Struct({
          name: Schema.String.annotate({ description: 'Package manager name.' }),
          repositories: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description:
                'A list of package repositories (i.e. maven-central, or npm) that defaults to the canonical package registry for the given package manager.',
            }),
          ),
        }).annotate({ description: 'Package manager information.' }),
        pkgs: Schema.Array(Schema.Unknown).annotate({
          description: 'Array of package dependencies.',
        }),
        schemaVersion: Schema.String.annotate({
          description: 'Snyk DepGraph library schema version.',
        }),
      }).annotate({
        description:
          'A [DepGraph data object](https://github.com/snyk/dep-graph#depgraphdata) defining all packages and their relationships.',
      }),
    }).annotate({
      jsonSchemaExamples: [
        {
          depGraph: {
            graph: {
              nodes: [
                {
                  deps: [{ nodeId: 'ch.qos.logback:logback-core@1.0.13' }],
                  nodeId: 'root-node',
                  pkgId: 'app@1.0.0',
                },
                {
                  deps: [],
                  nodeId: 'ch.qos.logback:logback-core@1.0.13',
                  pkgId: 'ch.qos.logback:logback-core@1.0.13',
                },
              ],
              rootNodeId: 'root-node',
            },
            pkgManager: { name: 'maven' },
            pkgs: [
              { id: 'app@1.0.0', info: { name: 'app', version: '1.0.0' } },
              {
                id: 'ch.qos.logback:logback-core@1.0.13',
                info: { name: 'ch.qos.logback:logback-core', version: '1.0.13' },
              },
            ],
            schemaVersion: '1.2.0',
          },
        },
      ],
    }),
  ),
})

export const postTestGolangdepHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.optionalKey(Schema.String) })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      encoding: Schema.Literals(['plain', 'base64'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('base64')))
        .annotate({ description: 'the encoding for the manifest files sent.' }),
      files: Schema.Struct({
        additional: Schema.Array(Schema.Unknown).annotate({
          description: 'a lockfile encoded according the the "encoding" field.',
        }),
        target: Schema.Struct({ contents: Schema.optionalKey(Schema.String) }).annotate({
          description: 'the `Gopkg.toml` file, encoded according the the "encoding" field.',
        }),
      }).annotate({ description: 'The manifest files:' }),
    }).annotate({
      jsonSchemaExamples: [
        {
          encoding: 'base64',
          files: {
            additional: [
              {
                contents:
                  '"# This file is autogenerated, do not edit; changes may be undone by the next \'dep ensure\'.\\r\\n\\r\\n\\r\\n[[projects]]\\r\\n  branch = \\"master\\"\\r\\n  digest = \\"1:e2a1ff1174d564ed4b75a62757f4a9081ed3b8c99ed17e47eb252b048b4ff018\\"\\r\\n  name = \\"github.com/asaskevich/EventBus\\"\\r\\n  packages = [\\".\\"]\\r\\n  pruneopts = \\"UT\\"\\r\\n  revision = \\"d46933a94f05c6657d7b923fcf5ac563ee37ec79\\"\\r\\n\\r\\n[[projects]]\\r\\n  branch = \\"master\\"\\r\\n  digest = \\"1:b95c3763b72359370262246870366418c1d17446195e3c73921135c2537b9655\\"\\r\\n  name = \\"github.com/cloudevents/sdk-go\\"\\r\\n  packages = [\\r\\n    \\".\\",\\r\\n    \\"v02\\",\\r\\n  ]\\r\\n  pruneopts = \\"UT\\"\\r\\n  revision = \\"3a3d34a7231e937edfa20964dc25c29081c3ebea\\"\\r\\n\\r\\n[[projects]]\\r\\n  digest = \\"1:abeb38ade3f32a92943e5be54f55ed6d6e3b6602761d74b4aab4c9dd45c18abd\\"\\r\\n  name = \\"github.com/fsnotify/fsnotify\\"\\r\\n  packages = [\\".\\"]\\r\\n  pruneopts = \\"UT\\"\\r\\n  revision = \\"c2828203cd70a50dcccfb2761f8b1f8ceef9a8e9\\"\\r\\n  version = \\"v1.4.7\\"\\r\\n\\r\\n[[projects]]\\r\\n  branch = \\"master\\"\\r\\n  digest = \\"1:36fe9527deed01d2a317617e59304eb2c4ce9f8a24115bcc5c2e37b3aee5bae4\\"\\r\\n  name = \\"github.com/gin-contrib/sse\\"\\r\\n  packages = [\\".\\"]\\r\\n  pruneopts = \\"UT\\"\\r\\n  revision = \\"22d885f9ecc78bf4ee5d72b937e4bbcdc58e8cae\\"\\r\\n\\r\\n[[projects]]\\r\\n  digest = \\"1:d5083934eb25e45d17f72ffa86cae3814f4a9d6c073c4f16b64147169b245606\\"\\r\\n  name = \\"github.com/gin-gonic/gin\\"\\r\\n  packages = [\\r\\n    \\".\\",\\r\\n    \\"binding\\",\\r\\n    \\"json\\",\\r\\n    \\"render\\",\\r\\n  ]\\r\\n  pruneopts = \\"UT\\"\\r\\n  revision = \\"b869fe1415e4b9eb52f247441830d502aece2d4d\\"\\r\\n  version = \\"v1.3.0\\"\\r\\n\\r\\n[[projects]]\\r\\n  digest = \\"1:4c0989ca0bcd10799064318923b9bc2db6b4d6338dd75f3f2d86c3511aaaf5cf\\"\\r\\n  name = \\"github.com/golang/protobuf\\"\\r\\n  packages = [\\r\\n    \\"proto\\",\\r\\n    \\"ptypes\\",\\r\\n    \\"ptypes/any\\",\\r\\n    \\"ptypes/duration\\",\\r\\n    \\"ptypes/timestamp\\",\\r\\n  ]\\r\\n  pruneopts = \\"UT\\"\\r\\n  revision = \\"aa810b61a9c79d51363740d207bb46cf8e620ed5\\"\\r\\n  version = \\"v1.2.0\\"\\r\\n\\r\\n[[projects]]\\r\\n  digest = \\"1:4e0e5d786c35c402574cda1906195d9fbd76a35d2c921eb10199741faf4f0256\\"\\r\\n  name = \\"github.com/goph/emperror\\"\\r\\n  packages = [\\".\\"]\\r\\n  pruneopts = \\"UT\\"\\r\\n  revision = \\"b1b4a9b847ebc56299eb729faa942b89e9d8a562\\"\\r\\n  version = \\"v0.14.0\\"\\r\\n\\r\\n[[projects]]\\r\\n  digest = \\"1:dd95856542089c3e0487299d6ac92f5f2941e97625b5a5754a483c7730e8dc89\\"\\r\\n  name = \\"github.com/goph/logur\\"\\r\\n  packages = [\\".\\"]\\r\\n  pruneopts = \\"UT\\"\\r\\n  revision = \\"111a952ccfacab0a90b9e4496da21d9f15187769\\"\\r\\n  version = \\"v0.5.0\\"\\r\\n\\r\\n[[projects]]\\r\\n  digest = \\"1:c0d19ab64b32ce9fe5cf4ddceba78d5bc9807f0016db6b1183599da3dcc24d10\\"\\r\\n  name = \\"github.com/hashicorp/hcl\\"\\r\\n  packages = [\\r\\n    \\".\\",\\r\\n    \\"hcl/ast\\",\\r\\n    \\"hcl/parser\\",\\r\\n    \\"hcl/printer\\",\\r\\n    \\"hcl/scanner\\",\\r\\n    \\"hcl/strconv\\",\\r\\n    \\"hcl/token\\",\\r\\n    \\"json/parser\\",\\r\\n    \\"json/scanner\\",\\r\\n    \\"json/token\\",\\r\\n  ]\\r\\n  pruneopts = \\"UT\\"\\r\\n  revision = \\"8cb6e5b959231cc1119e43259c4a608f9c51a241\\"\\r\\n  version = \\"v1.0.0\\"\\r\\n\\r\\n[[projects]]\\r\\n  digest = \\"1:be97e109f627d3ba8edfef50c9c74f0d0c17cbe3a2e924a8985e4804a894f282\\"\\r\\n  name = \\"github.com/json-iterator/go\\"\\r\\n  packages = [\\".\\"]\\r\\n  pruneopts = \\"UT\\"\\r\\n  revision = \\"36b14963da70d11297d313183d7e6388c8510e1e\\"\\r\\n  version = \\"1.0.0\\"\\r\\n\\r\\n[[projects]]\\r\\n  digest = \\"1:0a69a1c0db3591fcefb47f115b224592c8dfa4368b7ba9fae509d5e16cdc95c8\\"\\r\\n  name = \\"github.com/konsorten/go-windows-terminal-sequences\\"\\r\\n  packages = [\\".\\"]\\r\\n  pruneopts = \\"UT\\"\\r\\n  revision = \\"5c8c8bd35d3832f5d134ae1e1e375b69a4d25242\\"\\r\\n  version = \\"v1.0.1\\"\\r\\n\\r\\n[[projects]]\\r\\n  digest = \\"1:c568d7727aa262c32bdf8a3f7db83614f7af0ed661474b24588de635c20024c7\\"\\r\\n  name = \\"github.com/magiconair/properties\\"\\r\\n  packages = [\\".\\"]\\r\\n  pruneopts = \\"UT\\"\\r\\n  revision = \\"c2353362d570a7bfa228149c62842019201cfb71\\"\\r\\n  version = \\"v1.8.0\\"\\r\\n\\r\\n[[projects]]\\r\\n  digest = \\"1:fa610f9fe6a93f4a75e64c83673dfff9bf1a34bbb21e6102021b6bc7850834a3\\"\\r\\n  name = \\"github.com/mattn/go-isatty\\"\\r\\n  packages = [\\".\\"]\\r\\n  pruneopts = \\"UT\\"\\r\\n  revision = \\"57fdcb988a5c543893cc61bce354a6e24ab70022\\"\\r\\n\\r\\n[[projects]]\\r\\n  digest = \\"1:53bc4cd4914cd7cd52139990d5170d6dc99067ae31c56530621b18b35fc30318\\"\\r\\n  name = \\"github.com/mitchellh/mapstructure\\"\\r\\n  packages = [\\".\\"]\\r\\n  pruneopts = \\"UT\\"\\r\\n  revision = \\"3536a929edddb9a5b34bd6861dc4a9647cb459fe\\"\\r\\n  version = \\"v1.1.2\\"\\r\\n\\r\\n[[projects]]\\r\\n  digest = \\"1:808cdddf087fb64baeae67b8dfaee2069034d9704923a3cb8bd96a995421a625\\"\\r\\n  name = \\"github.com/patrickmn/go-cache\\"\\r\\n  packages = [\\".\\"]\\r\\n  pruneopts = \\"UT\\"\\r\\n  revision = \\"a3647f8e31d79543b2d0f0ae2fe5c379d72cedc0\\"\\r\\n  version = \\"v2.1.0\\"\\r\\n\\r\\n[[projects]]\\r\\n  digest = \\"1:95741de3af260a92cc5c7f3f3061e85273f5a81b5db20d4bd68da74bd521675e\\"\\r\\n  name = \\"github.com/pelletier/go-toml\\"\\r\\n  packages = [\\".\\"]\\r\\n  pruneopts = \\"UT\\"\\r\\n  revision = \\"c01d1270ff3e442a8a57cddc1c92dc1138598194\\"\\r\\n  version = \\"v1.2.0\\"\\r\\n\\r\\n[[projects]]\\r\\n  digest = \\"1:40e195917a951a8bf867cd05de2a46aaf1806c50cf92eebf4c16f78cd196f747\\"\\r\\n  name = \\"github.com/pkg/errors\\"\\r\\n  packages = [\\".\\"]\\r\\n  pruneopts = \\"UT\\"\\r\\n  revision = \\"645ef00459ed84a119197bfb8d8205042c6df63d\\"\\r\\n  version = \\"v0.8.0\\"\\r\\n\\r\\n[[projects]]\\r\\n  digest = \\"1:274f67cb6fed9588ea2521ecdac05a6d62a8c51c074c1fccc6a49a40ba80e925\\"\\r\\n  name = \\"github.com/satori/go.uuid\\"\\r\\n  packages = [\\".\\"]\\r\\n  pruneopts = \\"UT\\"\\r\\n  revision = \\"f58768cc1a7a7e77a3bd49e98cdd21419399b6a3\\"\\r\\n  version = \\"v1.2.0\\"\\r\\n\\r\\n[[projects]]\\r\\n  digest = \\"1:69b1cc331fca23d702bd72f860c6a647afd0aa9fcbc1d0659b1365e26546dd70\\"\\r\\n  name = \\"github.com/sirupsen/logrus\\"\\r\\n  packages = [\\".\\"]\\r\\n  pruneopts = \\"UT\\"\\r\\n  revision = \\"bcd833dfe83d3cebad139e4a29ed79cb2318bf95\\"\\r\\n  version = \\"v1.2.0\\"\\r\\n\\r\\n[[projects]]\\r\\n  digest = \\"1:d707dbc1330c0ed177d4642d6ae102d5e2c847ebd0eb84562d0dc4f024531cfc\\"\\r\\n  name = \\"github.com/spf13/afero\\"\\r\\n  packages = [\\r\\n    \\".\\",\\r\\n    \\"mem\\",\\r\\n  ]\\r\\n  pruneopts = \\"UT\\"\\r\\n  revision = \\"a5d6946387efe7d64d09dcba68cdd523dc1273a3\\"\\r\\n  version = \\"v1.2.0\\"\\r\\n\\r\\n[[projects]]\\r\\n  digest = \\"1:08d65904057412fc0270fc4812a1c90c594186819243160dc779a402d4b6d0bc\\"\\r\\n  name = \\"github.com/spf13/cast\\"\\r\\n  packages = [\\".\\"]\\r\\n  pruneopts = \\"UT\\"\\r\\n  revision = \\"8c9545af88b134710ab1cd196795e7f2388358d7\\"\\r\\n  version = \\"v1.3.0\\"\\r\\n\\r\\n[[projects]]\\r\\n  digest = \\"1:68ea4e23713989dc20b1bded5d9da2c5f9be14ff9885beef481848edd18c26cb\\"\\r\\n  name = \\"github.com/spf13/jwalterweatherman\\"\\r\\n  packages = [\\".\\"]\\r\\n  pruneopts = \\"UT\\"\\r\\n  revision = \\"4a4406e478ca629068e7768fc33f3f044173c0a6\\"\\r\\n  version = \\"v1.0.0\\"\\r\\n\\r\\n[[projects]]\\r\\n  digest = \\"1:c1b1102241e7f645bc8e0c22ae352e8f0dc6484b6cb4d132fa9f24174e0119e2\\"\\r\\n  name = \\"github.com/spf13/pflag\\"\\r\\n  packages = [\\".\\"]\\r\\n  pruneopts = \\"UT\\"\\r\\n  revision = \\"298182f68c66c05229eb03ac171abe6e309ee79a\\"\\r\\n  version = \\"v1.0.3\\"\\r\\n\\r\\n[[projects]]\\r\\n  digest = \\"1:de37e343c64582d7026bf8ab6ac5b22a72eac54f3a57020db31524affed9f423\\"\\r\\n  name = \\"github.com/spf13/viper\\"\\r\\n  packages = [\\".\\"]\\r\\n  pruneopts = \\"UT\\"\\r\\n  revision = \\"6d33b5a963d922d182c91e8a1c88d81fd150cfd4\\"\\r\\n  version = \\"v1.3.1\\"\\r\\n\\r\\n[[projects]]\\r\\n  digest = \\"1:c268acaa4a4d94a467980e5e91452eb61c460145765293dc0aed48e5e9919cc6\\"\\r\\n  name = \\"github.com/ugorji/go\\"\\r\\n  packages = [\\"codec\\"]\\r\\n  pruneopts = \\"UT\\"\\r\\n  revision = \\"c88ee250d0221a57af388746f5cf03768c21d6e2\\"\\r\\n\\r\\n[[projects]]\\r\\n  branch = \\"master\\"\\r\\n  digest = \\"1:38f553aff0273ad6f367cb0a0f8b6eecbaef8dc6cb8b50e57b6a81c1d5b1e332\\"\\r\\n  name = \\"golang.org/x/crypto\\"\\r\\n  packages = [\\"ssh/terminal\\"]\\r\\n  pruneopts = \\"UT\\"\\r\\n  revision = \\"505ab145d0a99da450461ae2c1a9f6cd10d1f447\\"\\r\\n\\r\\n[[projects]]\\r\\n  branch = \\"master\\"\\r\\n  digest = \\"1:89a0cb976397aa9157a45bb2b896d0bcd07ee095ac975e0f03c53250c402265e\\"\\r\\n  name = \\"golang.org/x/net\\"\\r\\n  packages = [\\r\\n    \\"context\\",\\r\\n    \\"http/httpguts\\",\\r\\n    \\"http2\\",\\r\\n    \\"http2/hpack\\",\\r\\n    \\"idna\\",\\r\\n    \\"internal/timeseries\\",\\r\\n    \\"trace\\",\\r\\n  ]\\r\\n  pruneopts = \\"UT\\"\\r\\n  revision = \\"e147a9138326bc0e9d4e179541ffd8af41cff8a9\\"\\r\\n\\r\\n[[projects]]\\r\\n  branch = \\"master\\"\\r\\n  digest = \\"1:ba8cbf57cfd92d5f8592b4aca1a35d92c162363d32aeabd5b12555f8896635e7\\"\\r\\n  name = \\"golang.org/x/sys\\"\\r\\n  packages = [\\r\\n    \\"unix\\",\\r\\n    \\"windows\\",\\r\\n  ]\\r\\n  pruneopts = \\"UT\\"\\r\\n  revision = \\"4d1cda033e0619309c606fc686de3adcf599539e\\"\\r\\n\\r\\n[[projects]]\\r\\n  digest = \\"1:a2ab62866c75542dd18d2b069fec854577a20211d7c0ea6ae746072a1dccdd18\\"\\r\\n  name = \\"golang.org/x/text\\"\\r\\n  packages = [\\r\\n    \\"collate\\",\\r\\n    \\"collate/build\\",\\r\\n    \\"internal/colltab\\",\\r\\n    \\"internal/gen\\",\\r\\n    \\"internal/tag\\",\\r\\n    \\"internal/triegen\\",\\r\\n    \\"internal/ucd\\",\\r\\n    \\"language\\",\\r\\n    \\"secure/bidirule\\",\\r\\n    \\"transform\\",\\r\\n    \\"unicode/bidi\\",\\r\\n    \\"unicode/cldr\\",\\r\\n    \\"unicode/norm\\",\\r\\n    \\"unicode/rangetable\\",\\r\\n  ]\\r\\n  pruneopts = \\"UT\\"\\r\\n  revision = \\"f21a4dfb5e38f5895301dc265a8def02365cc3d0\\"\\r\\n  version = \\"v0.3.0\\"\\r\\n\\r\\n[[projects]]\\r\\n  branch = \\"master\\"\\r\\n  digest = \\"1:077c1c599507b3b3e9156d17d36e1e61928ee9b53a5b420f10f28ebd4a0b275c\\"\\r\\n  name = \\"google.golang.org/genproto\\"\\r\\n  packages = [\\"googleapis/rpc/status\\"]\\r\\n  pruneopts = \\"UT\\"\\r\\n  revision = \\"bd91e49a0898e27abb88c339b432fa53d7497ac0\\"\\r\\n\\r\\n[[projects]]\\r\\n  digest = \\"1:9edd250a3c46675d0679d87540b30c9ed253b19bd1fd1af08f4f5fb3c79fc487\\"\\r\\n  name = \\"google.golang.org/grpc\\"\\r\\n  packages = [\\r\\n    \\".\\",\\r\\n    \\"balancer\\",\\r\\n    \\"balancer/base\\",\\r\\n    \\"balancer/roundrobin\\",\\r\\n    \\"binarylog/grpc_binarylog_v1\\",\\r\\n    \\"codes\\",\\r\\n    \\"connectivity\\",\\r\\n    \\"credentials\\",\\r\\n    \\"credentials/internal\\",\\r\\n    \\"encoding\\",\\r\\n    \\"encoding/proto\\",\\r\\n    \\"grpclog\\",\\r\\n    \\"internal\\",\\r\\n    \\"internal/backoff\\",\\r\\n    \\"internal/binarylog\\",\\r\\n    \\"internal/channelz\\",\\r\\n    \\"internal/envconfig\\",\\r\\n    \\"internal/grpcrand\\",\\r\\n    \\"internal/grpcsync\\",\\r\\n    \\"internal/syscall\\",\\r\\n    \\"internal/transport\\",\\r\\n    \\"keepalive\\",\\r\\n    \\"metadata\\",\\r\\n    \\"naming\\",\\r\\n    \\"peer\\",\\r\\n    \\"resolver\\",\\r\\n    \\"resolver/dns\\",\\r\\n    \\"resolver/passthrough\\",\\r\\n    \\"stats\\",\\r\\n    \\"status\\",\\r\\n    \\"tap\\",\\r\\n  ]\\r\\n  pruneopts = \\"UT\\"\\r\\n  revision = \\"df014850f6dee74ba2fc94874043a9f3f75fbfd8\\"\\r\\n  version = \\"v1.17.0\\"\\r\\n\\r\\n[[projects]]\\r\\n  digest = \\"1:cbc72c4c4886a918d6ab4b95e347ffe259846260f99ebdd8a198c2331cf2b2e9\\"\\r\\n  name = \\"gopkg.in/go-playground/validator.v8\\"\\r\\n  packages = [\\".\\"]\\r\\n  pruneopts = \\"UT\\"\\r\\n  revision = \\"5f1438d3fca68893a817e4a66806cea46a9e4ebf\\"\\r\\n  version = \\"v8.18.2\\"\\r\\n\\r\\n[[projects]]\\r\\n  digest = \\"1:4d2e5a73dc1500038e504a8d78b986630e3626dc027bc030ba5c75da257cdb96\\"\\r\\n  name = \\"gopkg.in/yaml.v2\\"\\r\\n  packages = [\\".\\"]\\r\\n  pruneopts = \\"UT\\"\\r\\n  revision = \\"51d6538a90f86fe93ac480b35f37b2be17fef232\\"\\r\\n  version = \\"v2.2.2\\"\\r\\n\\r\\n[solve-meta]\\r\\n  analyzer-name = \\"dep\\"\\r\\n  analyzer-version = 1\\r\\n  input-imports = [\\r\\n    \\"github.com/asaskevich/EventBus\\",\\r\\n    \\"github.com/cloudevents/sdk-go/v02\\",\\r\\n    \\"github.com/gin-gonic/gin\\",\\r\\n    \\"github.com/golang/protobuf/proto\\",\\r\\n    \\"github.com/goph/emperror\\",\\r\\n    \\"github.com/goph/logur\\",\\r\\n    \\"github.com/karlseguin/ccache\\",\\r\\n    \\"github.com/patrickmn/go-cache\\",\\r\\n    \\"github.com/pkg/errors\\",\\r\\n    \\"github.com/satori/go.uuid\\",\\r\\n    \\"github.com/sirupsen/logrus\\",\\r\\n    \\"github.com/spf13/cast\\",\\r\\n    \\"github.com/spf13/pflag\\",\\r\\n    \\"github.com/spf13/viper\\",\\r\\n    \\"golang.org/x/net/context\\",\\r\\n    \\"google.golang.org/grpc\\",\\r\\n    \\"gopkg.in/go-playground/validator.v8\\",\\r\\n    \\"gopkg.in/yaml.v2\\",\\r\\n  ]\\r\\n  solver-name = \\"gps-cdcl\\"\\r\\n  solver-version = 1"',
              },
            ],
            target: {
              contents:
                '"# Gopkg.toml example\\r\\n#\\r\\n# Refer to https://golang.github.io/dep/docs/Gopkg.toml.html\\r\\n# for detailed Gopkg.toml documentation.\\r\\n#\\r\\n# required = [\\"github.com/user/thing/cmd/thing\\"]\\r\\n# ignored = [\\"github.com/user/project/pkgX\\", \\"bitbucket.org/user/project/pkgA/pkgY\\"]\\r\\n#\\r\\n# [[constraint]]\\r\\n#   name = \\"github.com/user/project\\"\\r\\n#   version = \\"1.0.0\\"\\r\\n#\\r\\n# [[constraint]]\\r\\n#   name = \\"github.com/user/project2\\"\\r\\n#   branch = \\"dev\\"\\r\\n#   source = \\"github.com/myfork/project2\\"\\r\\n#\\r\\n# [[override]]\\r\\n#   name = \\"github.com/x/y\\"\\r\\n#   version = \\"2.4.0\\"\\r\\n#\\r\\n# [prune]\\r\\n#   non-go = false\\r\\n#   go-tests = true\\r\\n#   unused-packages = true\\r\\n\\r\\n\\r\\n[[constraint]]\\r\\n  branch = \\"master\\"\\r\\n  name = \\"github.com/asaskevich/EventBus\\"\\r\\n\\r\\n[[constraint]]\\r\\n  branch = \\"master\\"\\r\\n  name = \\"github.com/cloudevents/sdk-go\\"\\r\\n\\r\\n[[constraint]]\\r\\n  name = \\"github.com/gin-gonic/gin\\"\\r\\n  version = \\"1.3.0\\"\\r\\n\\r\\n[[constraint]]\\r\\n  name = \\"github.com/golang/protobuf\\"\\r\\n  version = \\"1.2.0\\"\\r\\n\\r\\n[[constraint]]\\r\\n  name = \\"github.com/goph/emperror\\"\\r\\n  version = \\"0.14.0\\"\\r\\n\\r\\n[[constraint]]\\r\\n  name = \\"github.com/goph/logur\\"\\r\\n  version = \\"0.5.0\\"\\r\\n\\r\\n[[constraint]]\\r\\n  name = \\"github.com/patrickmn/go-cache\\"\\r\\n  version = \\"2.1.0\\"\\r\\n\\r\\n[[constraint]]\\r\\n  name = \\"github.com/pkg/errors\\"\\r\\n  version = \\"0.8.0\\"\\r\\n\\r\\n[[constraint]]\\r\\n  name = \\"github.com/satori/go.uuid\\"\\r\\n  version = \\"1.2.0\\"\\r\\n\\r\\n[[constraint]]\\r\\n  name = \\"github.com/sirupsen/logrus\\"\\r\\n  version = \\"1.2.0\\"\\r\\n\\r\\n[[constraint]]\\r\\n  name = \\"github.com/spf13/cast\\"\\r\\n  version = \\"1.3.0\\"\\r\\n\\r\\n[[constraint]]\\r\\n  name = \\"github.com/spf13/pflag\\"\\r\\n  version = \\"1.0.3\\"\\r\\n\\r\\n[[constraint]]\\r\\n  name = \\"github.com/spf13/viper\\"\\r\\n  version = \\"1.3.1\\"\\r\\n\\r\\n[[constraint]]\\r\\n  branch = \\"master\\"\\r\\n  name = \\"golang.org/x/net\\"\\r\\n\\r\\n[[constraint]]\\r\\n  name = \\"google.golang.org/grpc\\"\\r\\n  version = \\"1.17.0\\"\\r\\n\\r\\n[[constraint]]\\r\\n  name = \\"gopkg.in/go-playground/validator.v8\\"\\r\\n  version = \\"8.18.2\\"\\r\\n\\r\\n[[constraint]]\\r\\n  name = \\"gopkg.in/yaml.v2\\"\\r\\n  version = \\"2.2.2\\"\\r\\n\\r\\n[prune]\\r\\n  go-tests = true\\r\\n  unused-packages = true"',
            },
          },
        },
      ],
    }),
  ),
})

export const postTestGovendorHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      encoding: Schema.Literals(['plain', 'base64'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('base64')))
        .annotate({ description: 'the encoding for the manifest files sent.' }),
      files: Schema.Struct({
        target: Schema.Struct({ contents: Schema.optionalKey(Schema.String) }).annotate({
          description: 'the `vendor.json` file, encoded according the the "encoding" field.',
        }),
      }).annotate({ description: 'The manifest files:' }),
    }).annotate({
      jsonSchemaExamples: [
        {
          encoding: 'base64',
          files: {
            target: {
              contents:
                '{\\"comment\\":\\"\\",\\"ignore\\":\\"test\\",\\"package\\":[{\\"checksumSHA1\\":\\"o/3cn04KAiwC7NqNVvmfVTD+hgA=\\",\\"path\\":\\"github.com/Microsoft/go-winio\\",\\"revision\\":\\"78439966b38d69bf38227fbf57ac8a6fee70f69a\\",\\"revisionTime\\":\\"2017-08-04T20:09:54Z\\"},{\\"checksumSHA1\\":\\"GqIrOttKaO7k6HIaHQLPr3cY7rY=\\",\\"path\\":\\"github.com/containerd/continuity/pathdriver\\",\\"revision\\":\\"617902de2ab5e18974efd88a58eeef67ac82d127\\",\\"revisionTime\\":\\"2017-09-25T16:43:31Z\\"},{\\"checksumSHA1\\":\\"ndnAFCfsGC3upNQ6jAEwzxcurww=\\",\\"path\\":\\"github.com/docker/docker/pkg/longpath\\",\\"revision\\":\\"74a084162ce544fe995715ba47aa84d3d75b95c1\\",\\"revisionTime\\":\\"2017-09-26T16:09:50Z\\"},{\\"checksumSHA1\\":\\"IVWozKA/coqhti24Ss2b1nLrTSg=\\",\\"path\\":\\"github.com/docker/docker/pkg/mount\\",\\"revision\\":\\"74a084162ce544fe995715ba47aa84d3d75b95c1\\",\\"revisionTime\\":\\"2017-09-26T16:09:50Z\\"},{\\"checksumSHA1\\":\\"YdUAOhhc/C0zu+eYrJOJjDwr1/4=\\",\\"path\\":\\"github.com/docker/docker/pkg/symlink\\",\\"revision\\":\\"74a084162ce544fe995715ba47aa84d3d75b95c1\\",\\"revisionTime\\":\\"2017-09-26T16:09:50Z\\"},{\\"checksumSHA1\\":\\"UEMAKQqAyL9hs6RWxesQuYMQ3+I=\\",\\"path\\":\\"github.com/docker/docker/pkg/system\\",\\"revision\\":\\"74a084162ce544fe995715ba47aa84d3d75b95c1\\",\\"revisionTime\\":\\"2017-09-26T16:09:50Z\\"},{\\"checksumSHA1\\":\\"UmXGieuTJQOzJPspPJTVKKKMiUA=\\",\\"path\\":\\"github.com/docker/go-units\\",\\"revision\\":\\"0dadbb0345b35ec7ef35e228dabb8de89a65bf52\\",\\"revisionTime\\":\\"2017-01-27T09:51:30Z\\"},{\\"checksumSHA1\\":\\"RCARG9BoOH6jwbqnuix2Ne3K26w=\\",\\"path\\":\\"github.com/docker/libcontainer\\",\\"revision\\":\\"53eca435e63db58b06cf796d3a9326db5fd42253\\",\\"revisionTime\\":\\"2014-12-02T23:28:38Z\\",\\"version\\":\\"v1.4\\",\\"versionExact\\":\\"v1.4.0\\"},{\\"checksumSHA1\\":\\"OVGl5SGmF1HZmaG6JRmkyWiycYA=\\",\\"path\\":\\"github.com/docker/libcontainer/cgroups\\",\\"revision\\":\\"53eca435e63db58b06cf796d3a9326db5fd42253\\",\\"revisionTime\\":\\"2014-12-02T23:28:38Z\\",\\"version\\":\\"v1.4\\",\\"versionExact\\":\\"v1.4.0\\"},{\\"checksumSHA1\\":\\"q56oWh80PeIBiE/8nQ/Emz18ZZ8=\\",\\"path\\":\\"github.com/docker/libcontainer/cgroups/fs\\",\\"revision\\":\\"53eca435e63db58b06cf796d3a9326db5fd42253\\",\\"revisionTime\\":\\"2014-12-02T23:28:38Z\\",\\"version\\":\\"v1.4\\",\\"versionExact\\":\\"v1.4.0\\"},{\\"checksumSHA1\\":\\"3NQtWwKOT4BlnSWn0tTsy/N+XhU=\\",\\"path\\":\\"github.com/docker/libcontainer/console\\",\\"revision\\":\\"53eca435e63db58b06cf796d3a9326db5fd42253\\",\\"revisionTime\\":\\"2014-12-02T23:28:38Z\\",\\"version\\":\\"v1.4\\",\\"versionExact\\":\\"v1.4.0\\"},{\\"checksumSHA1\\":\\"WPIuCuWS1RkrGCHBRZuOJku7ZBc=\\",\\"path\\":\\"github.com/docker/libcontainer/devices\\",\\"revision\\":\\"53eca435e63db58b06cf796d3a9326db5fd42253\\",\\"revisionTime\\":\\"2014-12-02T23:28:38Z\\",\\"version\\":\\"v1.4\\",\\"versionExact\\":\\"v1.4.0\\"},{\\"checksumSHA1\\":\\"HLo2E8AWKNCwE2p7ndEkKc4SPnM=\\",\\"path\\":\\"github.com/docker/libcontainer/label\\",\\"revision\\":\\"53eca435e63db58b06cf796d3a9326db5fd42253\\",\\"revisionTime\\":\\"2014-12-02T23:28:38Z\\",\\"version\\":\\"v1.4\\",\\"versionExact\\":\\"v1.4.0\\"},{\\"checksumSHA1\\":\\"KYcr4bHkervvLS5wuH9w1+EhflY=\\",\\"path\\":\\"github.com/docker/libcontainer/mount\\",\\"revision\\":\\"53eca435e63db58b06cf796d3a9326db5fd42253\\",\\"revisionTime\\":\\"2014-12-02T23:28:38Z\\",\\"version\\":\\"v1.4\\",\\"versionExact\\":\\"v1.4.0\\"},{\\"checksumSHA1\\":\\"tvHnvhbm17pLR/fA2WXWYlY9aDs=\\",\\"path\\":\\"github.com/docker/libcontainer/mount/nodes\\",\\"revision\\":\\"53eca435e63db58b06cf796d3a9326db5fd42253\\",\\"revisionTime\\":\\"2014-12-02T23:28:38Z\\",\\"version\\":\\"v1.4\\",\\"versionExact\\":\\"v1.4.0\\"},{\\"checksumSHA1\\":\\"k9+kwIouq8vqmodLrGFp+9I7Jxs=\\",\\"path\\":\\"github.com/docker/libcontainer/netlink\\",\\"revision\\":\\"53eca435e63db58b06cf796d3a9326db5fd42253\\",\\"revisionTime\\":\\"2014-12-02T23:28:38Z\\",\\"version\\":\\"v1.4\\",\\"versionExact\\":\\"v1.4.0\\"},{\\"checksumSHA1\\":\\"ndpCrSi/XKZNCCrkjpQ2cgMIxKA=\\",\\"path\\":\\"github.com/docker/libcontainer/network\\",\\"revision\\":\\"53eca435e63db58b06cf796d3a9326db5fd42253\\",\\"revisionTime\\":\\"2014-12-02T23:28:38Z\\",\\"version\\":\\"v1.4\\",\\"versionExact\\":\\"v1.4.0\\"},{\\"checksumSHA1\\":\\"cfgnX7wKfSHOJ4mbhKyjAWizl+s=\\",\\"path\\":\\"github.com/docker/libcontainer/selinux\\",\\"revision\\":\\"53eca435e63db58b06cf796d3a9326db5fd42253\\",\\"revisionTime\\":\\"2014-12-02T23:28:38Z\\",\\"version\\":\\"v1.4\\",\\"versionExact\\":\\"v1.4.0\\"},{\\"checksumSHA1\\":\\"M7/2WUk1uzgdqc5Ce/k9UcSyv1M=\\",\\"path\\":\\"github.com/docker/libcontainer/system\\",\\"revision\\":\\"53eca435e63db58b06cf796d3a9326db5fd42253\\",\\"revisionTime\\":\\"2014-12-02T23:28:38Z\\",\\"version\\":\\"v1.4\\",\\"versionExact\\":\\"v1.4.0\\"},{\\"checksumSHA1\\":\\"2ZMmNaPI3TM4WyMjCw+h1jErSr0=\\",\\"path\\":\\"github.com/docker/libcontainer/utils\\",\\"revision\\":\\"53eca435e63db58b06cf796d3a9326db5fd42253\\",\\"revisionTime\\":\\"2014-12-02T23:28:38Z\\",\\"version\\":\\"v1.4\\",\\"versionExact\\":\\"v1.4.0\\"},{\\"checksumSHA1\\":\\"rJab1YdNhQooDiBWNnt7TLWPyBU=\\",\\"path\\":\\"github.com/pkg/errors\\",\\"revision\\":\\"2b3a18b5f0fb6b4f9190549597d3f962c02bc5eb\\",\\"revisionTime\\":\\"2017-09-10T13:46:14Z\\"},{\\"checksumSHA1\\":\\"BYvROBsiyAXK4sq6yhDe8RgT4LM=\\",\\"path\\":\\"github.com/sirupsen/logrus\\",\\"revision\\":\\"89742aefa4b206dcf400792f3bd35b542998eb3b\\",\\"revisionTime\\":\\"2017-08-22T13:27:46Z\\"},{\\"checksumSHA1\\":\\"nqWNlnMmVpt628zzvyo6Yv2CX5Q=\\",\\"path\\":\\"golang.org/x/crypto/ssh/terminal\\",\\"revision\\":\\"847319b7fc94cab682988f93da778204da164588\\",\\"revisionTime\\":\\"2017-08-18T09:57:21Z\\"},{\\"checksumSHA1\\":\\"uggjqMBFNJd11oNco2kbkAT641w=\\",\\"path\\":\\"golang.org/x/sys/unix\\",\\"revision\\":\\"429f518978ab01db8bb6f44b66785088e7fba58b\\",\\"revisionTime\\":\\"2017-09-20T21:38:28Z\\"},{\\"checksumSHA1\\":\\"pBPFzDGt3AVSRffB7ffiUnruFUk=\\",\\"path\\":\\"golang.org/x/sys/windows\\",\\"revision\\":\\"429f518978ab01db8bb6f44b66785088e7fba58b\\",\\"revisionTime\\":\\"2017-09-20T21:38:28Z\\"},{\\"checksumSHA1\\":\\"o5NrWoSkC+ugoK9D6ragLSrXHw0=\\",\\"path\\":\\"gopkg.in/square/go-jose.v2\\",\\"revision\\":\\"296c7f1463ec9b712176dc804dea0173d06dc728\\",\\"revisionTime\\":\\"2016-11-17T00:42:38Z\\",\\"version\\":\\"v2.0\\",\\"versionExact\\":\\"v2.0.1\\"},{\\"checksumSHA1\\":\\"j94zYNLTvPSnfnqVKJ4LUf++uX4=\\",\\"path\\":\\"gopkg.in/square/go-jose.v2/cipher\\",\\"revision\\":\\"296c7f1463ec9b712176dc804dea0173d06dc728\\",\\"revisionTime\\":\\"2016-11-17T00:42:38Z\\",\\"version\\":\\"v2.0\\",\\"versionExact\\":\\"v2.0.1\\"},{\\"checksumSHA1\\":\\"JFun0lWY9eqd80Js2iWsehu1gc4=\\",\\"path\\":\\"gopkg.in/square/go-jose.v2/json\\",\\"revision\\":\\"296c7f1463ec9b712176dc804dea0173d06dc728\\",\\"revisionTime\\":\\"2016-11-17T00:42:38Z\\",\\"version\\":\\"v2.0\\",\\"versionExact\\":\\"v2.0.1\\"}],\\"rootPath\\":\\"with-vuln\\"}',
            },
          },
        },
      ],
    }),
  ),
})

export const postTestGradleHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      encoding: Schema.Literals(['plain', 'base64'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('base64')))
        .annotate({ description: 'the encoding for the manifest files sent.' }),
      files: Schema.Struct({
        target: Schema.Struct({
          contents: Schema.String.annotate({
            description: 'The contents of the file, encoded according to the `encoding` field.',
          }),
        }).annotate({
          description: 'the manifest file, encoded according the the "encoding" field.',
        }),
      }).annotate({ description: 'The manifest files:' }),
    }).annotate({
      jsonSchemaExamples: [
        {
          encoding: 'base64',
          files: { target: { contents: "dependencies { compile 'axis:axis:1.4' }" } },
        },
      ],
    }),
  ),
})

export const getTestGradleGroupNameVersionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ group: Schema.String, name: Schema.String, version: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      org: Schema.optionalKey(Schema.String),
      repository: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postTestMavenHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      org: Schema.optionalKey(Schema.String),
      repository: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      encoding: Schema.Literals(['plain', 'base64'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('base64')))
        .annotate({ description: 'the encoding for the manifest files sent.' }),
      files: Schema.Struct({
        additional: Schema.optionalKey(
          Schema.Array(Schema.Unknown).annotate({
            description:
              'additional manifest files (if needed), encoded according the the "encoding" field.',
          }),
        ),
        target: Schema.Struct({
          contents: Schema.String.annotate({
            description: 'The contents of the file, encoded according to the `encoding` field.',
          }),
        }).annotate({
          description: 'the main/root manifest file, encoded according the the "encoding" field.',
        }),
      }).annotate({ description: 'The manifest files:' }),
    }).annotate({
      jsonSchemaExamples: [
        {
          encoding: 'base64',
          files: {
            additional: [
              {
                contents:
                  '<project xmlns="http://maven.apache.org/POM/4.0.0" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"  xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 http://maven.apache.org/maven-v4_0_0.xsd"> <modelVersion>4.0.0</modelVersion> <artifactId>io.snyk.example</artifactId> <groupId>parent</groupId> <version>1.0-SNAPSHOT</version> <dependencies> <dependency> <groupId>org.apache.zookeeper</groupId> <artifactId>zookeeper</artifactId> <version>3.5</version> </dependency> <dependency> <groupId>org.aspectj</groupId> <artifactId>aspectjweaver</artifactId> <version>1.8.2</version> </dependency> </dependencies> </project>\\n',
              },
            ],
            target: {
              contents:
                '<project xmlns="http://maven.apache.org/POM/4.0.0" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"  xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 http://maven.apache.org/maven-v4_0_0.xsd"> <modelVersion>4.0.0</modelVersion> <parent> <artifactId>io.snyk.example</artifactId> <groupId>parent</groupId> <version>1.0-SNAPSHOT</version> </parent> <artifactId>my-project</artifactId> <dependencies> <dependency> <groupId>axis</groupId> <artifactId>axis</artifactId> <version>1.4</version> </dependency> </dependencies> </project>\\n',
            },
          },
        },
      ],
    }),
  ),
})

export const getTestMavenGroupIdArtifactIdVersionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ groupId: Schema.String, artifactId: Schema.String, version: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      org: Schema.optionalKey(Schema.String),
      repository: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postTestNpmHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      encoding: Schema.Literals(['plain', 'base64'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('base64')))
        .annotate({ description: 'the encoding for the manifest files sent.' }),
      files: Schema.Struct({
        additional: Schema.optionalKey(
          Schema.Array(Schema.Unknown).annotate({
            description:
              'a lockfile can be sent (if needed), encoded according the the "encoding" field.',
          }),
        ),
        target: Schema.Struct({
          contents: Schema.String.annotate({
            description: 'the contents of `package.json` as a string.',
          }),
        }).annotate({
          description: 'the `package.json` file, encoded according the the "encoding" field.',
        }),
      }).annotate({ description: 'The manifest files:' }),
    }).annotate({
      jsonSchemaExamples: [
        {
          encoding: 'base64',
          files: {
            additional: [
              {
                contents:
                  'eyAibmFtZSI6ICJzaGFsbG93LWdvb2YiLCAidmVyc2lvbiI6ICIwLjAuMSIsICJsb2NrZmlsZVZlcnNpb24iOiAxLCAicmVxdWlyZXMiOiB0cnVlLCAiZGVwZW5kZW5jaWVzIjogeyAibm9kZS11dWlkIjogeyAidmVyc2lvbiI6ICIxLjQuMCIsICJyZXNvbHZlZCI6ICJodHRwczovL3JlZ2lzdHJ5Lm5wbWpzLm9yZy9ub2RlLXV1aWQvLS9ub2RlLXV1aWQtMS40LjAudGd6IiwgImludGVncml0eSI6ICJzaGExLUIvbXlNM1Z5LzJKMXgzWGgxSVVUODZSZGVtVT0iIH0sICJxcyI6IHsgInZlcnNpb24iOiAiMC4wLjYiLCAicmVzb2x2ZWQiOiAiaHR0cHM6Ly9yZWdpc3RyeS5ucG1qcy5vcmcvcXMvLS9xcy0wLjAuNi50Z3oiLCAiaW50ZWdyaXR5IjogInNoYTEtU0JaWnQrVy9hbDZvbUFFTjVhN1RYclJwNFNRPSIgfSB9IH0K',
              },
            ],
            target: {
              contents:
                'eyAibmFtZSI6ICJzaGFsbG93LWdvb2YiLCAidmVyc2lvbiI6ICIwLjAuMSIsICJkZXNjcmlwdGlvbiI6ICJBIHZ1bG5lcmFibGUgZGVtbyBhcHBsaWNhdGlvbiIsICJob21lcGFnZSI6ICJodHRwczovL3NueWsuaW8vIiwgInJlcG9zaXRvcnkiOiB7ICJ0eXBlIjogImdpdCIsICJ1cmwiOiAiaHR0cHM6Ly9naXRodWIuY29tL1NueWsvc2hhbGxvdy1nb29mIiB9LCAiZGVwZW5kZW5jaWVzIjogeyAibm9kZS11dWlkIjogIjEuNC4wIiwgInFzIjogIjAuMC42IiB9IH0K',
            },
          },
        },
      ],
    }),
  ),
})

export const getTestNpmPackageNameVersionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ packageName: Schema.String, version: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.optionalKey(Schema.String) })),
})

export const postTestPipHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      encoding: Schema.Literals(['plain', 'base64'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('base64')))
        .annotate({ description: 'the encoding for the manifest files sent.' }),
      files: Schema.Struct({
        target: Schema.Struct({
          contents: Schema.String.annotate({
            description:
              'the contents of `requirements.txt` as a string, encoded according to `encoding` above.',
          }),
        }).annotate({
          description: 'the `requirements.txt` file, encoded according the the "encoding" field.',
        }),
      }).annotate({ description: 'The manifest files:' }),
    }).annotate({
      jsonSchemaExamples: [
        {
          encoding: 'base64',
          files: { target: { contents: 'supervisor==3.1\\noauth2==1.5.211' } },
        },
      ],
    }),
  ),
})

export const getTestPipPackageNameVersionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ packageName: Schema.String, version: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.optionalKey(Schema.String) })),
})

export const postTestRubygemsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      encoding: Schema.Literals(['plain', 'base64'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('base64')))
        .annotate({ description: 'the encoding for the manifest files sent.' }),
      files: Schema.Struct({
        target: Schema.Struct({
          contents: Schema.String.annotate({
            description: 'the contents of `Gemfile.lock` as a string.',
          }),
        }).annotate({
          description: 'the `Gemfile.lock` file, encoded according the the "encoding" field.',
        }),
      }).annotate({ description: 'The manifest files:' }),
    }).annotate({
      jsonSchemaExamples: [
        {
          encoding: 'base64',
          files: {
            target: {
              contents:
                'GEM\\n remote: http://rubygems.org/\\n specs:\\n actionpack (4.2.5)\\n actionview (= 4.2.5)\\n activesupport (= 4.2.5)\\n rack (~> 1.6)\\n rack-test (~> 0.6.2)\\n rails-dom-testing (~> 1.0, >= 1.0.5)\\n rails-html-sanitizer (~> 1.0, >= 1.0.2)\\n actionview (4.2.5)\\n activesupport (= 4.2.5)\\n builder (~> 3.1)\\n erubis (~> 2.7.0)\\n rails-dom-testing (~> 1.0, >= 1.0.5)\\n rails-html-sanitizer (~> 1.0, >= 1.0.2)\\n activesupport (4.2.5)\\n i18n (~> 0.7)\\n json (~> 1.7, >= 1.7.7)\\n minitest (~> 5.1)\\n thread_safe (~> 0.3, >= 0.3.4)\\n tzinfo (~> 1.1)\\n builder (3.2.2)\\n erubis (2.7.0)\\n haml (3.1.4)\\n httparty (0.8.1)\\n multi_json\\n multi_xml\\n i18n (0.7.0)\\n json (1.8.3)\\n loofah (2.0.3)\\n nokogiri (>= 1.5.9)\\n mini_portile2 (2.1.0)\\n minitest (5.9.1)\\n multi_json (1.12.1)\\n multi_xml (0.5.5)\\n nokogiri (1.6.8.1)\\n mini_portile2 (~> 2.1.0)\\n rack (1.6.4)\\n rack-protection (1.5.3)\\n rack\\n rack-test (0.6.3)\\n rack (>= 1.0)\\n rails-deprecated_sanitizer (1.0.3)\\n activesupport (>= 4.2.0.alpha)\\n rails-dom-testing (1.0.7)\\n activesupport (>= 4.2.0.beta, < 5.0)\\n nokogiri (~> 1.6.0)\\n rails-deprecated_sanitizer (>= 1.0.1)\\n rails-html-sanitizer (1.0.3)\\n loofah (~> 2.0)\\n sinatra (1.3.2)\\n rack (~> 1.3, >= 1.3.6)\\n rack-protection (~> 1.2)\\n tilt (~> 1.3, >= 1.3.3)\\n thread_safe (0.3.5)\\n tilt (1.4.1)\\n tzinfo (1.2.2)\\n thread_safe (~> 0.1)\\n \\n PLATFORMS\\n ruby\\n \\n DEPENDENCIES\\n actionpack\\n haml\\n httparty\\n sinatra\\n \\n BUNDLED WITH\\n 1.13.2',
            },
          },
        },
      ],
    }),
  ),
})

export const getTestRubygemsGemNameVersionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ gemName: Schema.String, version: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.optionalKey(Schema.String) })),
})

export const postTestSbtHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      encoding: Schema.Literals(['plain', 'base64'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('base64')))
        .annotate({ description: 'the encoding for the manifest files sent.' }),
      files: Schema.Struct({
        target: Schema.Struct({
          contents: Schema.String.annotate({
            description: 'The contents of the file, encoded according to the `encoding` field.',
          }),
        }).annotate({
          description: 'the manifest file, encoded according the the "encoding" field.',
        }),
      }).annotate({ description: 'The manifest files:' }),
    }).annotate({
      jsonSchemaExamples: [
        {
          encoding: 'base64',
          files: {
            target: {
              contents:
                '\\nname := \\"subsearch\\"\\n\\nassemblyJarName in assembly := s\\"subsearch-0.2.0.jar\\"\\n\\nscalaVersion := \\"2.11.8\\"\\n\\nscalacOptions ++= Seq(\\"-unchecked\\", \\"-deprecation\\")\\n\\nresolvers += Resolver.sonatypeRepo(\\"public\\")\\n\\nlibraryDependencies += \\"org.scalatest\\" % \\"scalatest_2.11\\" % \\"2.2.1\\" % \\"test\\"\\nlibraryDependencies += \\"org.scalamock\\" %% \\"scalamock-scalatest-support\\" % \\"3.2.2\\" % \\"test\\"\\nlibraryDependencies += \\"net.databinder.dispatch\\" %% \\"dispatch-core\\" % \\"0.11.2\\"\\nlibraryDependencies += \\"org.slf4j\\" % \\"slf4j-simple\\" % \\"1.6.6\\"\\nlibraryDependencies += \\"com.github.scopt\\" %% \\"scopt\\" % \\"3.4.0\\"\\nlibraryDependencies += \\"pl.project13.scala\\" %% \\"rainbow\\" % \\"0.2\\"\\nlibraryDependencies += \\"dnsjava\\" % \\"dnsjava\\" % \\"2.1.7\\"\\nlibraryDependencies += \\"com.typesafe.akka\\" %% \\"akka-actor\\" % \\"2.4.1\\"\\nlibraryDependencies += \\"org.scala-lang.modules\\" % \\"scala-jline\\" % \\"2.12.1\\"\\nlibraryDependencies += \\"net.ruippeixotog\\" %% \\"scala-scraper\\" % \\"1.0.0\\"',
            },
          },
        },
      ],
    }),
  ),
})

export const getTestSbtGroupIdArtifactIdVersionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ groupId: Schema.String, artifactId: Schema.String, version: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      org: Schema.optionalKey(Schema.String),
      repository: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postTestYarnHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      encoding: Schema.Literals(['plain', 'base64'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('plain')))
        .annotate({ description: 'the encoding for the manifest files sent.' }),
      files: Schema.Struct({
        additional: Schema.optionalKey(
          Schema.Array(Schema.Unknown).annotate({
            description:
              'a lockfile can be sent (if needed), encoded according the the "encoding" field.',
          }),
        ),
        target: Schema.Struct({
          contents: Schema.String.annotate({
            description: 'the contents of `package.json` as a string.',
          }),
        }).annotate({
          description: 'the `package.json` file, encoded according the the "encoding" field.',
        }),
      }).annotate({ description: 'The manifest files:' }),
    }).annotate({
      jsonSchemaExamples: [
        {
          encoding: 'plain',
          files: {
            additional: [
              {
                contents:
                  '# THIS IS AN AUTOGENERATED FILE. DO NOT EDIT THIS FILE DIRECTLY.\\r\\n# yarn lockfile v1\\r\\n\\r\\n\\r\\nnode-uuid@1.4.0:\\r\\n  version \\"1.4.0\\"\\r\\n  resolved \\"https:\\/\\/registry.yarnpkg.com\\/node-uuid\\/-\\/node-uuid-1.4.0.tgz#07f9b2337572ff6275c775e1d48513f3a45d7a65\\"\\r\\n  integrity sha1-B\\/myM3Vy\\/2J1x3Xh1IUT86RdemU=\\r\\n\\r\\nqs@0.0.6:\\r\\n  version \\"0.0.6\\"\\r\\n  resolved \\"https:\\/\\/registry.yarnpkg.com\\/qs\\/-\\/qs-0.0.6.tgz#481659b7e5bf6a5ea898010de5aed35eb469e124\\"\\r\\n  integrity sha1-SBZZt+W\\/al6omAEN5a7TXrRp4SQ=\\r\\n',
              },
            ],
            target: {
              contents:
                '{ "name": "shallow-goof", "version": "0.0.1", "description": "A vulnerable demo application", "homepage": "https://snyk.io/", "repository": { "type": "git", "url": "https://github.com/Snyk/shallow-goof" }, "dependencies": { "node-uuid": "1.4.0", "qs": "0.0.6" } }',
            },
          },
        },
      ],
    }),
  ),
})

export const getUserMeHandler = defineHandler({})

export const getUserMeNotificationSettingsOrgOrgIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String })),
})

export const putUserMeNotificationSettingsOrgOrgIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      'new-issues-remediations': Schema.optionalKey(
        Schema.Struct({
          enabled: Schema.Boolean.annotate({ description: 'Whether notifications should be sent' }),
          issueSeverity: Schema.Literals(['all', 'high']).annotate({
            description:
              'The severity levels of issues to send notifications for (only applicable for `new-remediations-vulnerabilities` notificationType)',
          }),
          issueType: Schema.Literals(['all', 'vuln', 'license', 'none']).annotate({
            description:
              'Filter the types of issue to include in notifications (only applicable for `new-remediations-vulnerabilities` notificationType)',
          }),
        }),
      ),
      'project-imported': Schema.optionalKey(
        Schema.Struct({
          enabled: Schema.Boolean.annotate({ description: 'Whether notifications should be sent' }),
        }),
      ),
      'test-limit': Schema.optionalKey(
        Schema.Struct({
          enabled: Schema.Boolean.annotate({ description: 'Whether notifications should be sent' }),
        }),
      ),
      'weekly-report': Schema.optionalKey(
        Schema.Struct({
          enabled: Schema.Boolean.annotate({ description: 'Whether notifications should be sent' }),
        }),
      ),
    }).annotate({
      jsonSchemaExamples: [
        {
          'new-issues-remediations': { enabled: true, issueSeverity: 'high', issueType: 'vuln' },
          'project-imported': { enabled: true },
          'test-limit': { enabled: true },
          'weekly-report': { enabled: true },
        },
      ],
    }),
  ),
})

export const getUserMeNotificationSettingsOrgOrgIdProjectProjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ orgId: Schema.String, projectId: Schema.String }),
  ),
})

export const putUserMeNotificationSettingsOrgOrgIdProjectProjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ orgId: Schema.String, projectId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      'new-issues-remediations': Schema.optionalKey(
        Schema.Struct({
          enabled: Schema.Boolean.annotate({ description: 'Whether notifications should be sent' }),
          issueSeverity: Schema.Literals(['all', 'high']).annotate({
            description:
              'The severity levels of issues to send notifications for (only applicable for `new-remediations-vulnerabilities` notificationType)',
          }),
          issueType: Schema.Literals(['all', 'vuln', 'license', 'none']).annotate({
            description:
              'Filter the types of issue to include in notifications (only applicable for `new-remediations-vulnerabilities` notificationType)',
          }),
        }),
      ),
    }).annotate({
      jsonSchemaExamples: [
        { 'new-issues-remediations': { enabled: true, issueSeverity: 'high', issueType: 'vuln' } },
      ],
    }),
  ),
})

export const getUserUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
})

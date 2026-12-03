import { resolver } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const ASpecificEntitlementByOrganizationSchema = Schema.Unknown.annotate({
  identifier: 'A_specific_entitlement_by_organization',
})

export type ASpecificEntitlementByOrganization = Schema.Schema.Type<
  typeof ASpecificEntitlementByOrganizationSchema
>

export const ActivateAnIndividualProjectSchema = Schema.Unknown.annotate({
  identifier: 'Activate_an_individual_project',
})

export type ActivateAnIndividualProject = Schema.Schema.Type<
  typeof ActivateAnIndividualProjectSchema
>

export const AddMemberBodySchema = Schema.Struct({
  role: Schema.optionalKey(
    Schema.String.annotate({ description: 'The role of the user, "admin" or "collaborator".' }),
  ),
  userId: Schema.optionalKey(Schema.String.annotate({ description: 'The id of the user.' })),
}).annotate({ identifier: 'Add_member_body' })

export type AddMemberBody = Schema.Schema.Type<typeof AddMemberBodySchema>

export const AggregatedProjectSnapshotIssuesSchema = Schema.Unknown.annotate({
  identifier: 'Aggregated_Project_Snapshot_Issues',
})

export type AggregatedProjectSnapshotIssues = Schema.Schema.Type<
  typeof AggregatedProjectSnapshotIssuesSchema
>

export const AggregatedProjectIssuesSchema = Schema.Unknown.annotate({
  identifier: 'Aggregated_Project_issues',
})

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
}).annotate({ identifier: 'Aggregated_project_issues' })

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
}).annotate({ identifier: 'Aggregated_project_issues_filters' })

export type AggregatedProjectIssuesFilters = Schema.Schema.Type<
  typeof AggregatedProjectIssuesFiltersSchema
>

export const AllIgnoresSchema = Schema.Struct({
  issueId: Schema.Array(Schema.Unknown).annotate({
    description: 'The issue ID that should be ignored.',
  }),
}).annotate({ identifier: 'All_ignores' })

export type AllIgnores = Schema.Schema.Type<typeof AllIgnoresSchema>

export const AllJiraIssuesSchema = Schema.Struct({
  issueId: Schema.Array(Schema.Unknown).annotate({
    description: 'The issue ID and relating jira issue.',
  }),
}).annotate({ identifier: 'All_jira_issues' })

export type AllJiraIssues = Schema.Schema.Type<typeof AllJiraIssuesSchema>

export const AllProjectsSchema = Schema.Unknown.annotate({ identifier: 'All_projects' })

export type AllProjects = Schema.Schema.Type<typeof AllProjectsSchema>

export const AssignmentTypeSchema = Schema.Literals(['auto', 'manual']).annotate({
  identifier: 'AssignmentType',
})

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
}).annotate({ identifier: 'AutoRemediationPrs' })

export type AutoRemediationPrs = Schema.Schema.Type<typeof AutoRemediationPrsSchema>

export const BrokerSettingsSchema = Schema.Struct({
  enabled: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'BrokerSettings' })

export type BrokerSettings = Schema.Schema.Type<typeof BrokerSettingsSchema>

export const ComposerLockSchema = Schema.Struct({
  contents: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'ComposerLock' })

export type ComposerLock = Schema.Schema.Type<typeof ComposerLockSchema>

export const CreateOrganizationSchema = Schema.Unknown.annotate({
  identifier: 'Create_organization',
})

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
}).annotate({ identifier: 'Create_organizations_body' })

export type CreateOrganizationsBody = Schema.Schema.Type<typeof CreateOrganizationsBodySchema>

export const DeactivateAnIndividualProjectSchema = Schema.Unknown.annotate({
  identifier: 'Deactivate_an_individual_project',
})

export type DeactivateAnIndividualProject = Schema.Schema.Type<
  typeof DeactivateAnIndividualProjectSchema
>

export const DeleteTagFromGroupSchema = Schema.Unknown.annotate({
  identifier: 'Delete_Tag_From_Group',
})

export type DeleteTagFromGroup = Schema.Schema.Type<typeof DeleteTagFromGroupSchema>

export const DeleteTagBodySchema = Schema.Struct({
  force: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'force delete tag that has entities (default is `false`).',
    }),
  ),
  key: Schema.optionalKey(Schema.String.annotate({ description: 'Valid tag key.' })),
  value: Schema.optionalKey(Schema.String.annotate({ description: 'Valid tag value.' })),
}).annotate({ identifier: 'Delete_tag_body' })

export type DeleteTagBody = Schema.Schema.Type<typeof DeleteTagBodySchema>

export const DepGraphSchema = Schema.Unknown.annotate({ identifier: 'DepGraph' })

export type DepGraph = Schema.Schema.Type<typeof DepGraphSchema>

export const GraphSchema = Schema.Struct({
  nodes: Schema.Array(Schema.Unknown).annotate({ description: 'Array of node objects.' }),
  rootNodeId: Schema.String.annotate({ description: 'Root node id.' }),
}).annotate({ identifier: 'Graph' })

export type Graph = Schema.Schema.Type<typeof GraphSchema>

export const PkgManagerSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'Package manager name.' }),
  repositories: Schema.optionalKey(
    Schema.Array(Schema.Unknown).annotate({
      description:
        'A list of package repositories (i.e. maven-central, or npm) that defaults to the canonical package registry for the given package manager.',
    }),
  ),
}).annotate({ identifier: 'PkgManager' })

export type PkgManager = Schema.Schema.Type<typeof PkgManagerSchema>

export const DepGraphDataSchema = Schema.Struct({
  graph: GraphSchema,
  pkgManager: PkgManagerSchema,
  pkgs: Schema.Array(Schema.Unknown).annotate({ description: 'Array of package dependencies.' }),
  schemaVersion: Schema.String.annotate({ description: 'Snyk DepGraph library schema version.' }),
}).annotate({ identifier: 'DepGraphData' })

export type DepGraphData = Schema.Schema.Type<typeof DepGraphDataSchema>

export const DepGraph2Schema = Schema.Unknown.annotate({ identifier: 'Dep_Graph' })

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
}).annotate({ identifier: 'Dependencies' })

export type Dependencies = Schema.Schema.Type<typeof DependenciesSchema>

export const DependenciesByOrganizationSchema = Schema.Unknown.annotate({
  identifier: 'Dependencies_by_organization',
})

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
}).annotate({ identifier: 'Dependencies_filters' })

export type DependenciesFilters = Schema.Schema.Type<typeof DependenciesFiltersSchema>

export const EntitlementsByOrganizationSchema = Schema.Unknown.annotate({
  identifier: 'Entitlements_by_organization',
})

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
}).annotate({ identifier: 'Error_Response' })

export type ErrorResponse = Schema.Schema.Type<typeof ErrorResponseSchema>

export const FunctionIdSchema = Schema.Struct({
  'className?': Schema.optionalKey(
    Schema.String.annotate({ description: 'Class name (Java only).' }),
  ),
  'filePath?': Schema.optionalKey(
    Schema.String.annotate({ description: 'Path to file (Javascript only).' }),
  ),
  functionName: Schema.optionalKey(Schema.String.annotate({ description: 'Function name.' })),
}).annotate({ identifier: 'FunctionId' })

export type FunctionId = Schema.Schema.Type<typeof FunctionIdSchema>

export const FunctionSchema = Schema.Struct({
  functionId: Schema.optionalKey(FunctionIdSchema),
  version: Schema.optionalKey(
    Schema.Array(Schema.Unknown).annotate({ description: 'Versions this function relates to.' }),
  ),
}).annotate({ identifier: 'Function' })

export type Function = Schema.Schema.Type<typeof FunctionSchema>

export const GoPkgLockSchema = Schema.Struct({
  contents: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'GoPkgLock' })

export type GoPkgLock = Schema.Schema.Type<typeof GoPkgLockSchema>

export const GradleSchema = Schema.Unknown.annotate({ identifier: 'Gradle' })

export type Gradle = Schema.Schema.Type<typeof GradleSchema>

export const GradleFileSchema = Schema.Struct({
  contents: Schema.String.annotate({
    description: 'The contents of the file, encoded according to the `encoding` field.',
  }),
}).annotate({ identifier: 'GradleFile' })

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
}).annotate({ identifier: 'Gradle_request_payload' })

export type GradleRequestPayload = Schema.Schema.Type<typeof GradleRequestPayloadSchema>

export const GraphDependencySchema = Schema.Struct({
  nodeId: Schema.String.annotate({ description: 'Node id unique across the graph.' }),
}).annotate({ identifier: 'GraphDependency' })

export type GraphDependency = Schema.Schema.Type<typeof GraphDependencySchema>

export const GroupLevelAuditLogsSchema = Schema.Unknown.annotate({
  identifier: 'Group_level_audit_logs',
})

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
}).annotate({ identifier: 'Group_settings' })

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
}).annotate({ identifier: 'Groups_Audit_logs_filters' })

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
}).annotate({ identifier: 'Ignore' })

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
}).annotate({ identifier: 'Ignore_rule' })

export type IgnoreRule = Schema.Schema.Type<typeof IgnoreRuleSchema>

export const IgnoreRulesSchema = Schema.Array(Schema.Unknown).annotate({
  identifier: 'Ignore_rules',
})

export type IgnoreRules = Schema.Schema.Type<typeof IgnoreRulesSchema>

export const IgnoredIssuesSchema = Schema.Unknown.annotate({ identifier: 'Ignored_issues' })

export type IgnoredIssues = Schema.Schema.Type<typeof IgnoredIssuesSchema>

export const IgnoresSchema = Schema.Array(Schema.Unknown).annotate({ identifier: 'Ignores' })

export type Ignores = Schema.Schema.Type<typeof IgnoresSchema>

export const ImportSchema = Schema.Unknown.annotate({ identifier: 'Import' })

export type Import = Schema.Schema.Type<typeof ImportSchema>

export const ImportJobSchema = Schema.Unknown.annotate({ identifier: 'Import_job' })

export type ImportJob = Schema.Schema.Type<typeof ImportJobSchema>

export const IndividualProjectSchema = Schema.Unknown.annotate({ identifier: 'Individual_project' })

export type IndividualProject = Schema.Schema.Type<typeof IndividualProjectSchema>

export const IntegrationSchema = Schema.Unknown.annotate({ identifier: 'Integration' })

export type Integration = Schema.Schema.Type<typeof IntegrationSchema>

export const IntegrationCredentialsSchema = Schema.Struct({}).annotate({
  identifier: 'IntegrationCredentials',
})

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
]).annotate({ identifier: 'IntegrationType' })

export type IntegrationType = Schema.Schema.Type<typeof IntegrationTypeSchema>

export const IntegrationAuthenticationSchema = Schema.Unknown.annotate({
  identifier: 'Integration_authentication',
})

export type IntegrationAuthentication = Schema.Schema.Type<typeof IntegrationAuthenticationSchema>

export const IntegrationBrokerTokenProvisioningSchema = Schema.Unknown.annotate({
  identifier: 'Integration_broker_token_provisioning',
})

export type IntegrationBrokerTokenProvisioning = Schema.Schema.Type<
  typeof IntegrationBrokerTokenProvisioningSchema
>

export const IntegrationBrokerTokenSwitchingSchema = Schema.Unknown.annotate({
  identifier: 'Integration_broker_token_switching',
})

export type IntegrationBrokerTokenSwitching = Schema.Schema.Type<
  typeof IntegrationBrokerTokenSwitchingSchema
>

export const IntegrationByTypeSchema = Schema.Unknown.annotate({
  identifier: 'Integration_by_type',
})

export type IntegrationByType = Schema.Schema.Type<typeof IntegrationByTypeSchema>

export const IntegrationCloningSchema = Schema.Unknown.annotate({
  identifier: 'Integration_cloning',
})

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
}).annotate({ identifier: 'PullRequestAssignment' })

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
}).annotate({ identifier: 'Integration_settings' })

export type IntegrationSettings = Schema.Schema.Type<typeof IntegrationSettingsSchema>

export const IntegrationsSchema = Schema.Struct({
  key: Schema.optionalKey(Schema.String.annotate({ description: 'The name of an integration' })),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Alphanumeric UUID including - with a limit of 36 characters',
    }),
  ),
}).annotate({ identifier: 'Integrations' })

export type Integrations = Schema.Schema.Type<typeof IntegrationsSchema>

export const IntegrationsBodySchema = Schema.Struct({}).annotate({
  identifier: 'Integrations_body',
})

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
}).annotate({ identifier: 'Issue_Counts' })

export type IssueCounts = Schema.Schema.Type<typeof IssueCountsSchema>

export const PriorityScoreSchema = Schema.Struct({
  max: Schema.optionalKey(Schema.Number),
  min: Schema.optionalKey(Schema.Number),
}).annotate({ identifier: 'PriorityScore' })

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
}).annotate({ identifier: 'Issue_Counts_Filters' })

export type IssueCountsFilters = Schema.Schema.Type<typeof IssueCountsFiltersSchema>

export const IssueCountsOverTimeSchema = Schema.Unknown.annotate({
  identifier: 'Issue_counts_over_time',
})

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
}).annotate({ identifier: 'Issue_paths' })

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
}).annotate({ identifier: 'Issues' })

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
}).annotate({ identifier: 'Issues_Filters' })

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
}).annotate({ identifier: 'Jira_issue' })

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
}).annotate({ identifier: 'Jira_issue_request' })

export type JiraIssueRequest = Schema.Schema.Type<typeof JiraIssueRequestSchema>

export const LatestIssuesSchema = Schema.Unknown.annotate({ identifier: 'Latest_Issues' })

export type LatestIssues = Schema.Schema.Type<typeof LatestIssuesSchema>

export const LatestIssueCountsSchema = Schema.Unknown.annotate({
  identifier: 'Latest_issue_counts',
})

export type LatestIssueCounts = Schema.Schema.Type<typeof LatestIssueCountsSchema>

export const LatestProjectCountsSchema = Schema.Unknown.annotate({
  identifier: 'Latest_project_counts',
})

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
}).annotate({ identifier: 'Licenses' })

export type Licenses = Schema.Schema.Type<typeof LicensesSchema>

export const LicensesByOrganizationSchema = Schema.Unknown.annotate({
  identifier: 'Licenses_by_organization',
})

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
}).annotate({ identifier: 'Licenses_filters' })

export type LicensesFilters = Schema.Schema.Type<typeof LicensesFiltersSchema>

export const ListAllOrganizationsInAGroupSchema = Schema.Unknown.annotate({
  identifier: 'List_all_organizations_in_a_group',
})

export type ListAllOrganizationsInAGroup = Schema.Schema.Type<
  typeof ListAllOrganizationsInAGroupSchema
>

export const ProjectAttributes2Schema = Schema.Struct({
  criticality: Schema.optionalKey(Schema.Array(Schema.Unknown)),
  environment: Schema.optionalKey(Schema.Array(Schema.Unknown)),
  lifecycle: Schema.optionalKey(Schema.Array(Schema.Unknown)),
}).annotate({ identifier: 'Project_attributes' })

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
}).annotate({ identifier: 'Project_without_remediation' })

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
}).annotate({ identifier: 'List_all_projects' })

export type ListAllProjects = Schema.Schema.Type<typeof ListAllProjectsSchema>

export const ListAllRolesInAGroupSchema = Schema.Unknown.annotate({
  identifier: 'List_all_roles_in_a_group',
})

export type ListAllRolesInAGroup = Schema.Schema.Type<typeof ListAllRolesInAGroupSchema>

export const ListAllTagsInAGroupSchema = Schema.Unknown.annotate({
  identifier: 'List_all_tags_in_a_group',
})

export type ListAllTagsInAGroup = Schema.Schema.Type<typeof ListAllTagsInAGroupSchema>

export const ListMembersInAGroupSchema = Schema.Unknown.annotate({
  identifier: 'List_members_in_a_group',
})

export type ListMembersInAGroup = Schema.Schema.Type<typeof ListMembersInAGroupSchema>

export const ManageOrganizationSchema = Schema.Unknown.annotate({
  identifier: 'Manage_organization',
})

export type ManageOrganization = Schema.Schema.Type<typeof ManageOrganizationSchema>

export const ManageRolesInOrganizationSchema = Schema.Unknown.annotate({
  identifier: 'Manage_roles_in_organization',
})

export type ManageRolesInOrganization = Schema.Schema.Type<typeof ManageRolesInOrganizationSchema>

export const MavenSchema = Schema.Unknown.annotate({ identifier: 'Maven' })

export type Maven = Schema.Schema.Type<typeof MavenSchema>

export const MavenAdditionalFileSchema = Schema.Struct({
  contents: Schema.String.annotate({
    description: 'The contents of the file, encoded according to the `encoding` field.',
  }),
}).annotate({ identifier: 'MavenAdditionalFile' })

export type MavenAdditionalFile = Schema.Schema.Type<typeof MavenAdditionalFileSchema>

export const MavenFileSchema = Schema.Struct({
  contents: Schema.String.annotate({
    description: 'The contents of the file, encoded according to the `encoding` field.',
  }),
}).annotate({ identifier: 'MavenFile' })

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
}).annotate({ identifier: 'Maven_request_payload' })

export type MavenRequestPayload = Schema.Schema.Type<typeof MavenRequestPayloadSchema>

export const MembersInAnOrganizationOfAGroupSchema = Schema.Unknown.annotate({
  identifier: 'Members_in_an_organization_of_a_group',
})

export type MembersInAnOrganizationOfAGroup = Schema.Schema.Type<
  typeof MembersInAnOrganizationOfAGroupSchema
>

export const MembersInOrganizationSchema = Schema.Unknown.annotate({
  identifier: 'Members_in_organization',
})

export type MembersInOrganization = Schema.Schema.Type<typeof MembersInOrganizationSchema>

export const MonitorGraphSchema = Schema.Struct({
  nodes: Schema.Array(Schema.Unknown).annotate({ description: 'Array of node objects.' }),
  rootNodeId: Schema.String.annotate({
    description: 'Root node id. Note the root node name is used as your project name.',
  }),
}).annotate({ identifier: 'MonitorGraph' })

export type MonitorGraph = Schema.Schema.Type<typeof MonitorGraphSchema>

export const MonitorPkgManagerSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'Package manager name.' }),
  repositories: Schema.optionalKey(
    Schema.Array(Schema.Unknown).annotate({
      description:
        'A list of package repositories (i.e. maven-central, or npm) that defaults to the canonical package registry for the given package manager.',
    }),
  ),
}).annotate({ identifier: 'MonitorPkgManager' })

export type MonitorPkgManager = Schema.Schema.Type<typeof MonitorPkgManagerSchema>

export const MonitorDepGraphDataSchema = Schema.Struct({
  graph: MonitorGraphSchema,
  pkgManager: MonitorPkgManagerSchema,
  pkgs: Schema.Array(Schema.Unknown).annotate({ description: 'Array of package dependencies.' }),
  schemaVersion: Schema.String.annotate({ description: 'Snyk DepGraph library schema version.' }),
}).annotate({ identifier: 'MonitorDepGraphData' })

export type MonitorDepGraphData = Schema.Schema.Type<typeof MonitorDepGraphDataSchema>

export const MonitorGraphDependencySchema = Schema.Struct({
  nodeId: Schema.String.annotate({ description: 'Node id unique across the graph.' }),
}).annotate({ identifier: 'MonitorGraphDependency' })

export type MonitorGraphDependency = Schema.Schema.Type<typeof MonitorGraphDependencySchema>

export const MonitorMetaDataSchema = Schema.Struct({
  targetFramework: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required for a NuGet or Paket DepGraph only. Specify the target framework in your project file using Target Framework Monikers (TFMs). For example, netstandard1.0, netcoreapp1.0 or net452. Test each framework separately if you have multiple defined.',
    }),
  ),
}).annotate({ identifier: 'MonitorMetaData' })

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
}).annotate({ identifier: 'MonitorNode' })

export type MonitorNode = Schema.Schema.Type<typeof MonitorNodeSchema>

export const MonitorPackageInfoSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'Package name.' }),
  version: Schema.String.annotate({ description: 'Package version.' }),
}).annotate({ identifier: 'MonitorPackageInfo' })

export type MonitorPackageInfo = Schema.Schema.Type<typeof MonitorPackageInfoSchema>

export const MonitorPackageSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'Unique package identifier, should take the format name@version.',
  }),
  info: MonitorPackageInfoSchema,
}).annotate({ identifier: 'MonitorPackage' })

export type MonitorPackage = Schema.Schema.Type<typeof MonitorPackageSchema>

export const MonitorRepositorySchema = Schema.Struct({
  alias: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "deb, apk and rpm package managers should use an alias to indicate the target Operating System, for example 'debian:10'.",
    }),
  ),
}).annotate({ identifier: 'MonitorRepository' })

export type MonitorRepository = Schema.Schema.Type<typeof MonitorRepositorySchema>

export const MoveProjectSchema = Schema.Unknown.annotate({ identifier: 'Move_project' })

export type MoveProject = Schema.Schema.Type<typeof MoveProjectSchema>

export const MyUserDetailsSchema = Schema.Unknown.annotate({ identifier: 'My_User_Details' })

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
}).annotate({ identifier: 'New_issues_notification_setting_request' })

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
}).annotate({ identifier: 'Node' })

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
})().annotate({ identifier: 'Notification_setting_response' })

export type NotificationSettingResponse = Schema.Schema.Type<
  typeof NotificationSettingResponseSchema
>

export const NotificationSettingsSchema = Schema.Unknown.annotate({
  identifier: 'Notification_settings',
})

export type NotificationSettings = Schema.Schema.Type<typeof NotificationSettingsSchema>

export const SimpleNotificationSettingRequestSchema = Schema.Struct({
  enabled: Schema.Boolean.annotate({ description: 'Whether notifications should be sent' }),
}).annotate({ identifier: 'Simple_notification_setting_request' })

export type SimpleNotificationSettingRequest = Schema.Schema.Type<
  typeof SimpleNotificationSettingRequestSchema
>

export const NotificationSettingsRequestSchema = Schema.Struct({
  'new-issues-remediations': Schema.optionalKey(NewIssuesNotificationSettingRequestSchema),
  'project-imported': Schema.optionalKey(SimpleNotificationSettingRequestSchema),
  'test-limit': Schema.optionalKey(SimpleNotificationSettingRequestSchema),
  'weekly-report': Schema.optionalKey(SimpleNotificationSettingRequestSchema),
}).annotate({ identifier: 'Notification_settings_request' })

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
})().annotate({ identifier: 'Simple_notification_setting_response' })

export type SimpleNotificationSettingResponse = Schema.Schema.Type<
  typeof SimpleNotificationSettingResponseSchema
>

export const NotificationSettingsResponseSchema = Schema.Struct({
  'new-issues-remediations': Schema.optionalKey(NotificationSettingResponseSchema),
  'project-imported': Schema.optionalKey(SimpleNotificationSettingResponseSchema),
  'test-limit': Schema.optionalKey(SimpleNotificationSettingResponseSchema),
  'weekly-report': Schema.optionalKey(SimpleNotificationSettingResponseSchema),
}).annotate({ identifier: 'Notification_settings_response' })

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
}).annotate({ identifier: 'Org_Audit_logs_filters' })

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
}).annotate({ identifier: 'Org_settings_request' })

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
}).annotate({ identifier: 'Org_settings_response' })

export type OrgSettingsResponse = Schema.Schema.Type<typeof OrgSettingsResponseSchema>

export const OrganizationLevelAuditLogsSchema = Schema.Unknown.annotate({
  identifier: 'Organization_level_audit_logs',
})

export type OrganizationLevelAuditLogs = Schema.Schema.Type<typeof OrganizationLevelAuditLogsSchema>

export const OrganizationSettingsSchema = Schema.Unknown.annotate({
  identifier: 'Organization_settings',
})

export type OrganizationSettings = Schema.Schema.Type<typeof OrganizationSettingsSchema>

export const OrganizationsInAGroupSchema = Schema.Unknown.annotate({
  identifier: 'Organizations_in_a_group',
})

export type OrganizationsInAGroup = Schema.Schema.Type<typeof OrganizationsInAGroupSchema>

export const PackageInfoSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'Package name.' }),
  version: Schema.String.annotate({ description: 'Package version.' }),
}).annotate({ identifier: 'PackageInfo' })

export type PackageInfo = Schema.Schema.Type<typeof PackageInfoSchema>

export const PackageSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'Unique package identifier, should take the format name@version.',
  }),
  info: PackageInfoSchema,
}).annotate({ identifier: 'Package' })

export type Package = Schema.Schema.Type<typeof PackageSchema>

export const PackageLockJsonFileSchema = Schema.Struct({
  contents: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The contents of the file, encoded according to the `encoding` field.',
    }),
  ),
}).annotate({ identifier: 'PackageLockJsonFile' })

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
}).annotate({ identifier: 'Patch' })

export type Patch = Schema.Schema.Type<typeof PatchSchema>

export const PingSchema = Schema.Unknown.annotate({ identifier: 'Ping' })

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
}).annotate({ identifier: 'Project' })

export type Project = Schema.Schema.Type<typeof ProjectSchema>

export const ProjectAttributesSchema = Schema.Unknown.annotate({ identifier: 'Project_Attributes' })

export type ProjectAttributes = Schema.Schema.Type<typeof ProjectAttributesSchema>

export const ProjectCountsSchema = Schema.Struct({
  results: Schema.Array(
    Schema.Struct({
      count: Schema.Number.annotate({ description: 'The number of projects' }),
      day: Schema.String.annotate({ description: 'The date in the format `YYYY-MM-DD`' }),
    }),
  ).annotate({ description: 'A list of project counts by day' }),
}).annotate({ identifier: 'Project_Counts' })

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
}).annotate({ identifier: 'Project_Counts_Filters' })

export type ProjectCountsFilters = Schema.Schema.Type<typeof ProjectCountsFiltersSchema>

export const ProjectHistorySchema = Schema.Unknown.annotate({ identifier: 'Project_History' })

export type ProjectHistory = Schema.Schema.Type<typeof ProjectHistorySchema>

export const ProjectIssuePathsSchema = Schema.Unknown.annotate({
  identifier: 'Project_Issue_Paths',
})

export type ProjectIssuePaths = Schema.Schema.Type<typeof ProjectIssuePathsSchema>

export const ProjectSnapshotIssuePathsSchema = Schema.Unknown.annotate({
  identifier: 'Project_Snapshot_Issue_Paths',
})

export type ProjectSnapshotIssuePaths = Schema.Schema.Type<typeof ProjectSnapshotIssuePathsSchema>

export const ProjectCountsOverTimeSchema = Schema.Unknown.annotate({
  identifier: 'Project_counts_over_time',
})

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
}).annotate({ identifier: 'Project_dependency_graph' })

export type ProjectDependencyGraph = Schema.Schema.Type<typeof ProjectDependencyGraphSchema>

export const ProjectIgnoresSchema = Schema.Unknown.annotate({ identifier: 'Project_ignores' })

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
}).annotate({ identifier: 'Project_issues_filters' })

export type ProjectIssuesFilters = Schema.Schema.Type<typeof ProjectIssuesFiltersSchema>

export const ProjectJiraIssuesSchema = Schema.Unknown.annotate({
  identifier: 'Project_jira_issues',
})

export type ProjectJiraIssues = Schema.Schema.Type<typeof ProjectJiraIssuesSchema>

export const ProjectMoveSchema = Schema.Struct({
  targetOrgId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the organization that the project should be moved to. The API_KEY must have group admin permissions. If the project is moved to a new group, a personal level API key is needed.',
    }),
  ),
}).annotate({ identifier: 'Project_move' })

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
}).annotate({ identifier: 'Project_settings' })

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
}).annotate({ identifier: 'Project_snapshots' })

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
}).annotate({ identifier: 'Project_snapshots_filters' })

export type ProjectSnapshotsFilters = Schema.Schema.Type<typeof ProjectSnapshotsFiltersSchema>

export const ProjectTagsSchema = Schema.Unknown.annotate({ identifier: 'Project_tags' })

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
}).annotate({ identifier: 'Projects_filters' })

export type ProjectsFilters = Schema.Schema.Type<typeof ProjectsFiltersSchema>

export const ProvisionUserSchema = Schema.Unknown.annotate({ identifier: 'Provision_user' })

export type ProvisionUser = Schema.Schema.Type<typeof ProvisionUserSchema>

export const RemoveProjectTagSchema = Schema.Unknown.annotate({ identifier: 'Remove_project_tag' })

export type RemoveProjectTag = Schema.Schema.Type<typeof RemoveProjectTagSchema>

export const RepositorySchema = Schema.Struct({
  alias: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "deb, apk and rpm package managers should use an alias to indicate the target Operating System, for example 'debian:10'.",
    }),
  ),
}).annotate({ identifier: 'Repository' })

export type Repository = Schema.Schema.Type<typeof RepositorySchema>

export const SBTFileSchema = Schema.Struct({
  contents: Schema.String.annotate({
    description: 'The contents of the file, encoded according to the `encoding` field.',
  }),
}).annotate({ identifier: 'SBTFile' })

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
}).annotate({ identifier: 'SemverObject' })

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
}).annotate({ identifier: 'Tag' })

export type Tag = Schema.Schema.Type<typeof TagSchema>

export const TagBodySchema = Schema.Struct({
  key: Schema.optionalKey(Schema.String.annotate({ description: 'Valid tag key.' })),
  value: Schema.optionalKey(Schema.String.annotate({ description: 'Valid tag value.' })),
}).annotate({ identifier: 'Tag_body' })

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
}).annotate({ identifier: 'Test_Counts' })

export type TestCounts = Schema.Schema.Type<typeof TestCountsSchema>

export const TestCounts2Schema = Schema.Unknown.annotate({ identifier: 'Test_counts' })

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
}).annotate({ identifier: 'Tests_Filters' })

export type TestsFilters = Schema.Schema.Type<typeof TestsFiltersSchema>

export const TheSnykOrganizationForARequestSchema = Schema.Unknown.annotate({
  identifier: 'The_Snyk_organization_for_a_request',
})

export type TheSnykOrganizationForARequest = Schema.Schema.Type<
  typeof TheSnykOrganizationForARequestSchema
>

export const UpdateMemberRolesInYourOrganizationSchema = Schema.Unknown.annotate({
  identifier: 'Update_member_roles_in_your_organization',
})

export type UpdateMemberRolesInYourOrganization = Schema.Schema.Type<
  typeof UpdateMemberRolesInYourOrganizationSchema
>

export const UserDetailsSchema = Schema.Unknown.annotate({ identifier: 'User_Details' })

export type UserDetails = Schema.Schema.Type<typeof UserDetailsSchema>

export const UserInvitationToOrganizationSchema = Schema.Unknown.annotate({
  identifier: 'User_invitation_to_organization',
})

export type UserInvitationToOrganization = Schema.Schema.Type<
  typeof UserInvitationToOrganizationSchema
>

export const UserOrganizationNotificationSettingsSchema = Schema.Unknown.annotate({
  identifier: 'User_organization_notification_settings',
})

export type UserOrganizationNotificationSettings = Schema.Schema.Type<
  typeof UserOrganizationNotificationSettingsSchema
>

export const UserProjectNotificationSettingsSchema = Schema.Unknown.annotate({
  identifier: 'User_project_notification_settings',
})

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
}).annotate({ identifier: 'Vulnerability' })

export type Vulnerability = Schema.Schema.Type<typeof VulnerabilitySchema>

export const WebhookSchema = Schema.Unknown.annotate({ identifier: 'Webhook' })

export type Webhook = Schema.Schema.Type<typeof WebhookSchema>

export const WebhookCollectionSchema = Schema.Unknown.annotate({ identifier: 'Webhook_Collection' })

export type WebhookCollection = Schema.Schema.Type<typeof WebhookCollectionSchema>

export const YarnLockFileSchema = Schema.Struct({
  contents: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'YarnLockFile' })

export type YarnLockFile = Schema.Schema.Type<typeof YarnLockFileSchema>

export const ComposerSchema = Schema.Unknown.annotate({ identifier: 'composer' })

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
}).annotate({ identifier: 'composer_request_payload' })

export type ComposerRequestPayload = Schema.Schema.Type<typeof ComposerRequestPayloadSchema>

export const DepSchema = Schema.Unknown.annotate({ identifier: 'dep' })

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
}).annotate({ identifier: 'golangdep_request_payload' })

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
}).annotate({ identifier: 'govendor_request_payload' })

export type GovendorRequestPayload = Schema.Schema.Type<typeof GovendorRequestPayloadSchema>

export const GraphRequestPayloadSchema = Schema.Struct({ depGraph: DepGraphDataSchema }).annotate({
  identifier: 'graph_request_payload',
})

export type GraphRequestPayload = Schema.Schema.Type<typeof GraphRequestPayloadSchema>

export const IgnorePathSchema = Schema.Unknown.annotate({ identifier: 'ignorePath' })

export type IgnorePath = Schema.Schema.Type<typeof IgnorePathSchema>

export const IssueIdSchema = Schema.Unknown.annotate({ identifier: 'issueId' })

export type IssueId = Schema.Schema.Type<typeof IssueIdSchema>

export const MonitorGraphPayloadSchema = Schema.Struct({
  depGraph: MonitorDepGraphDataSchema,
  meta: Schema.optionalKey(MonitorMetaDataSchema),
}).annotate({ identifier: 'monitor_graph_payload' })

export type MonitorGraphPayload = Schema.Schema.Type<typeof MonitorGraphPayloadSchema>

export const NpmSchema = Schema.Unknown.annotate({ identifier: 'npm' })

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
}).annotate({ identifier: 'npm_request_payload' })

export type NpmRequestPayload = Schema.Schema.Type<typeof NpmRequestPayloadSchema>

export const PipSchema = Schema.Unknown.annotate({ identifier: 'pip' })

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
}).annotate({ identifier: 'pip_request_payload' })

export type PipRequestPayload = Schema.Schema.Type<typeof PipRequestPayloadSchema>

export const RubygemsSchema = Schema.Unknown.annotate({ identifier: 'rubygems' })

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
}).annotate({ identifier: 'rubygems_request_payload' })

export type RubygemsRequestPayload = Schema.Schema.Type<typeof RubygemsRequestPayloadSchema>

export const SbtSchema = Schema.Unknown.annotate({ identifier: 'sbt' })

export type Sbt = Schema.Schema.Type<typeof SbtSchema>

export const SbtRequestPayloadSchema = Schema.Struct({
  encoding: Schema.optionalKey(
    Schema.Literals(['plain', 'base64']).annotate({
      description: 'the encoding for the manifest files sent.',
    }),
  ),
  files: Schema.Struct({ target: SBTFileSchema }).annotate({ description: 'The manifest files:' }),
}).annotate({ identifier: 'sbt_request_payload' })

export type SbtRequestPayload = Schema.Schema.Type<typeof SbtRequestPayloadSchema>

export const VendorSchema = Schema.Unknown.annotate({ identifier: 'vendor' })

export type Vendor = Schema.Schema.Type<typeof VendorSchema>

export const YarnSchema = Schema.Unknown.annotate({ identifier: 'yarn' })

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
}).annotate({ identifier: 'yarn_request_payload' })

export type YarnRequestPayload = Schema.Schema.Type<typeof YarnRequestPayloadSchema>

export const AddATagToAProjectBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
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
          }).annotate({
            jsonSchemaExamples: [{ key: 'example-tag-key', value: 'example-tag-value' }],
          }),
        ),
      ),
    },
  },
}
export const GetLatestIssueCountsBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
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
      ),
    },
  },
}
export const GetLatestProjectCountsBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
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
      ),
    },
  },
}
export const GetListOfLatestIssuesBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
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
                  Schema.Unknown.annotate({
                    description: 'The list of issue IDs to filter issues by',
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
        Schema.toStandardSchemaV1(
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
                        description:
                          'Include issues where the priority score is between min and max',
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
                    description:
                      'The type of issues to filter the results by (Non-IaC projects only)',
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
      ),
    },
  },
}
export const ModifyOrganizationNotificationSettingsBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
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

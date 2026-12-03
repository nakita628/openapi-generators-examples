import * as z from 'zod'

export const ASpecificEntitlementByOrganizationSchema = z.any()

export type ASpecificEntitlementByOrganization = z.infer<
  typeof ASpecificEntitlementByOrganizationSchema
>

export const ActivateAnIndividualProjectSchema = z.any()

export type ActivateAnIndividualProject = z.infer<typeof ActivateAnIndividualProjectSchema>

export const AddMemberBodySchema = z.object({
  role: z
    .string()
    .meta({ description: 'The role of the user, "admin" or "collaborator".' })
    .exactOptional(),
  userId: z.string().meta({ description: 'The id of the user.' }).exactOptional(),
})

export type AddMemberBody = z.infer<typeof AddMemberBodySchema>

export const AggregatedProjectSnapshotIssuesSchema = z.any()

export type AggregatedProjectSnapshotIssues = z.infer<typeof AggregatedProjectSnapshotIssuesSchema>

export const AggregatedProjectIssuesSchema = z.any()

export type AggregatedProjectIssues = z.infer<typeof AggregatedProjectIssuesSchema>

export const AggregatedProjectIssues2Schema = z.object({
  issues: z
    .array(
      z.object({
        fixInfo: z
          .object({
            fixedIn: z
              .array(z.any())
              .meta({
                description:
                  'The set of versions in which this issue has been fixed. If the issue spanned multiple versions (i.e. `1.x` and `2.x`) then there will be multiple `fixedIn` entries',
              })
              .exactOptional(),
            isFixable: z
              .boolean()
              .meta({
                description:
                  "Whether all of the issue's paths are fixable. Paths that are already patched are not considered fixable unless they have an alternative remediation (e.g. pinning or upgrading). An upgrade path where the only changes are in transitive dependencies is only considered fixable if the package manager supports it.",
              })
              .exactOptional(),
            isPartiallyFixable: z
              .boolean()
              .meta({
                description:
                  "Whether any of the issue's paths can be fixed. Paths that are already patched are not considered fixable unless they have an alternative remediation (e.g. pinning or upgrading).  An upgrade path where the only changes are in transitive dependencies is only considered fixable if the package manager supports it.",
              })
              .exactOptional(),
            isPatchable: z
              .boolean()
              .meta({ description: "Whether all the of issue's paths are patchable" })
              .exactOptional(),
            isPinnable: z
              .boolean()
              .meta({ description: 'Whether the issue can be fixed by pinning a transitive' })
              .exactOptional(),
            isUpgradable: z
              .boolean()
              .meta({ description: "Whether all of the issue's paths are upgradable" })
              .exactOptional(),
            nearestFixedInVersion: z
              .string()
              .meta({
                description:
                  'Nearest version which includes a fix for the issue. This is populated for container projects only.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Information about fix/upgrade/pinnable options for the issue (Non-IaC projects only)',
          })
          .exactOptional(),
        id: z.string().meta({ description: 'The identifier of the issue' }),
        ignoreReasons: z
          .array(z.any())
          .meta({ description: 'The list of reasons why the issue was ignored' })
          .exactOptional(),
        introducedThrough: z
          .array(z.any())
          .meta({
            description:
              'The list of what introduced the issue (it is available only for container project with Dockerfile)',
          })
          .exactOptional(),
        isIgnored: z.boolean().meta({ description: 'Whether the issue has been ignored' }),
        isPatched: z
          .boolean()
          .meta({ description: 'Whether the issue has been patched (Non-IaC projects only)' }),
        issueData: z
          .object({
            CVSSv3: z
              .string()
              .meta({
                description:
                  'The CVSS v3 string that signifies how the CVSS score was calculated (Non-IaC projects only)',
              })
              .exactOptional(),
            credit: z
              .array(z.any())
              .meta({
                description:
                  'The list of people responsible for first uncovering or reporting the issue (Non-IaC projects only)',
              })
              .exactOptional(),
            cvssScore: z
              .number()
              .meta({
                description:
                  'The CVSS score that results from running the CVSSv3 string (Non-IaC projects only)',
              })
              .exactOptional(),
            description: z.string().exactOptional(),
            disclosureTime: z
              .string()
              .meta({ description: 'The date that the vulnerability was first disclosed' })
              .exactOptional(),
            exploitMaturity: z.string().meta({ description: 'The exploit maturity of the issue' }),
            id: z.string().meta({ description: 'The identifier of the issue' }),
            identifiers: z
              .object({
                CVE: z
                  .array(z.any())
                  .meta({ description: 'Common Vulnerability Enumeration identifiers' })
                  .exactOptional(),
                CWE: z
                  .array(z.any())
                  .meta({ description: 'Common Weakness Enumeration identifiers' })
                  .exactOptional(),
                OSVDB: z
                  .array(z.any())
                  .meta({
                    description:
                      'Identifiers assigned by the Open Source Vulnerability Database (OSVDB)',
                  })
                  .exactOptional(),
              })
              .meta({
                description: 'External identifiers assigned to the issue (Non-IaC projects only)',
              })
              .exactOptional(),
            isMaliciousPackage: z
              .boolean()
              .meta({
                description: 'Whether the issue is intentional, indicating a malicious package',
              })
              .exactOptional(),
            language: z
              .string()
              .meta({ description: 'The language of the issue (Non-IaC projects only)' })
              .exactOptional(),
            nearestFixedInVersion: z
              .string()
              .meta({
                description:
                  'Nearest version which includes a fix for the issue. This is populated for container projects only. (Non-IaC projects only)',
              })
              .exactOptional(),
            originalSeverity: z
              .string()
              .meta({
                description:
                  'The original severity status of the issue, as retrieved from Snyk Vulnerability database, before policies are applied',
              }),
            patches: z
              .array(z.any())
              .meta({
                description:
                  'A list of patches available for the given issue (Non-IaC projects only)',
              })
              .exactOptional(),
            path: z
              .string()
              .meta({
                description:
                  'Path to the resource property violating the policy within the scanned project. (IaC projects only)',
              }),
            publicationTime: z
              .string()
              .meta({
                description:
                  'The date that the vulnerability was first published by Snyk (Non-IaC projects only)',
              })
              .exactOptional(),
            semver: z
              .object({
                unaffected: z
                  .string()
                  .meta({ description: 'The ranges that are unaffected by the issue' })
                  .exactOptional(),
                vulnerable: z
                  .array(z.any())
                  .meta({
                    description:
                      'The ranges that are vulnerable to the issue. May be an array or a string.',
                  })
                  .exactOptional(),
              })
              .meta({
                description:
                  'The ranges that are vulnerable and unaffected by the issue (Non-IaC projects only)',
              })
              .exactOptional(),
            severity: z
              .string()
              .meta({
                description: 'The severity status of the issue, after policies are applied',
              }),
            title: z.string().meta({ description: 'The issue title' }),
            url: z
              .string()
              .meta({ description: 'URL to a page containing information about the issue' }),
            violatedPolicyPublicId: z
              .string()
              .meta({
                description: 'The ID of the violated policy in the issue (IaC projects only)',
              }),
          })
          .meta({ description: 'The details of the issue' }),
        issueType: z
          .string()
          .meta({ description: "type of the issue ('vuln', 'license' or 'configuration')" }),
        links: z
          .object({
            paths: z
              .string()
              .meta({ description: 'The URL for the dependency paths that introduce this issue' })
              .exactOptional(),
          })
          .meta({ description: 'Onward links from this record (Non-IaC projects only)' })
          .exactOptional(),
        pkgName: z.string().meta({ description: 'The package name (Non-IaC projects only)' }),
        pkgVersions: z
          .array(z.string())
          .meta({ description: 'List of affected package versions (Non-IaC projects only)' }),
        priority: z
          .object({
            factors: z
              .array(z.any())
              .meta({
                description: 'The list of factors that contributed to the priority of the issue',
              })
              .exactOptional(),
            score: z
              .number()
              .meta({ description: 'The priority score of the issue' })
              .exactOptional(),
          })
          .meta({
            description: 'Information about the priority of the issue (Non-IaC projects only)',
          })
          .exactOptional(),
      }),
    )
    .meta({ description: 'An array of identified issues' })
    .exactOptional(),
})

export type AggregatedProjectIssues2 = z.infer<typeof AggregatedProjectIssues2Schema>

export const AggregatedProjectIssuesFiltersSchema = z.object({
  filters: z
    .object({
      exploitMaturity: z
        .array(z.any())
        .meta({
          description:
            'The exploit maturity levels of issues to filter the results by (Non-IaC projects only)',
        })
        .exactOptional(),
      ignored: z
        .boolean()
        .meta({
          description:
            'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
        })
        .exactOptional(),
      patched: z
        .boolean()
        .meta({
          description:
            'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched (Non-IaC projects only)',
        })
        .exactOptional(),
      priority: z
        .object({
          score: z
            .object({ max: z.number().exactOptional(), min: z.number().exactOptional() })
            .meta({ description: 'Include issues where the priority score is between min and max' })
            .exactOptional(),
        })
        .meta({ description: 'The priority to filter the issues by (Non-IaC projects only)' })
        .exactOptional(),
      severities: z
        .array(z.any())
        .meta({ description: 'The severity levels of issues to filter the results by' })
        .exactOptional(),
      types: z
        .array(z.any())
        .meta({
          description: 'The type of issues to filter the results by (Non-IaC projects only)',
        })
        .exactOptional(),
    })
    .exactOptional(),
  includeDescription: z
    .boolean()
    .meta({
      description:
        "If set to `true`, Include issue's description, if set to `false` (by default), it won't (Non-IaC projects only)",
    })
    .exactOptional(),
  includeIntroducedThrough: z
    .boolean()
    .meta({
      description:
        "If set to `true`, Include issue's introducedThrough, if set to `false` (by default), it won't. It's for container only projects (Non-IaC projects only)",
    })
    .exactOptional(),
})

export type AggregatedProjectIssuesFilters = z.infer<typeof AggregatedProjectIssuesFiltersSchema>

export const AllIgnoresSchema = z.object({
  issueId: z.array(z.any()).meta({ description: 'The issue ID that should be ignored.' }),
})

export type AllIgnores = z.infer<typeof AllIgnoresSchema>

export const AllJiraIssuesSchema = z.object({
  issueId: z.array(z.any()).meta({ description: 'The issue ID and relating jira issue.' }),
})

export type AllJiraIssues = z.infer<typeof AllJiraIssuesSchema>

export const AllProjectsSchema = z.any()

export type AllProjects = z.infer<typeof AllProjectsSchema>

export const AssignmentTypeSchema = z.enum(['auto', 'manual'])

export type AssignmentType = z.infer<typeof AssignmentTypeSchema>

export const AutoRemediationPrsSchema = z.object({
  backlogPrsEnabled: z
    .boolean()
    .meta({
      description:
        'If true, allows automatic remediation of newly identified issues, or older issues where a fix has been identified',
    })
    .exactOptional(),
  freshPrsEnabled: z
    .boolean()
    .meta({ description: 'If true, allows automatic remediation of prioritized backlog issues' })
    .exactOptional(),
  usePatchRemediation: z
    .boolean()
    .meta({ description: 'If true, allows using patched remediation' })
    .exactOptional(),
})

export type AutoRemediationPrs = z.infer<typeof AutoRemediationPrsSchema>

export const BrokerSettingsSchema = z.object({ enabled: z.boolean().exactOptional() })

export type BrokerSettings = z.infer<typeof BrokerSettingsSchema>

export const ComposerLockSchema = z.object({ contents: z.string().exactOptional() })

export type ComposerLock = z.infer<typeof ComposerLockSchema>

export const CreateOrganizationSchema = z.any()

export type CreateOrganization = z.infer<typeof CreateOrganizationSchema>

export const CreateOrganizationsBodySchema = z.object({
  groupId: z
    .string()
    .meta({ description: 'The group ID. The `API_KEY` must have access to this group.' })
    .exactOptional(),
  name: z.string().meta({ description: 'The name of the new organization' }),
  sourceOrgId: z
    .string()
    .meta({
      description:
        'The id of an organization to copy settings from.\n\nIf provided, this organization must be associated with the same group.\n\nThe items that will be copied are: \nSource control integrations (GitHub, GitLab, BitBucket)\n\\+ Container registries integrations (ACR, Docker Hub, ECR, GCR)\n\\+ Container orchestrators integrations (Kubernetes)\n\\+ PaaS and Serverless Integrations (Heroku, AWS Lambda)\n\\+ Notification integrations (Slack, Jira)\n\\+ Policies\n\\+ Ignore settings\n\\+ Language settings\n\\+ Infrastructure as Code settings\n\\+ Snyk Code settings\n\nThe following will not be copied across:\nService accounts\n\\+ Members\n\\+ Projects\n\\+ Notification preferences',
    })
    .exactOptional(),
})

export type CreateOrganizationsBody = z.infer<typeof CreateOrganizationsBodySchema>

export const DeactivateAnIndividualProjectSchema = z.any()

export type DeactivateAnIndividualProject = z.infer<typeof DeactivateAnIndividualProjectSchema>

export const DeleteTagFromGroupSchema = z.any()

export type DeleteTagFromGroup = z.infer<typeof DeleteTagFromGroupSchema>

export const DeleteTagBodySchema = z.object({
  force: z
    .boolean()
    .meta({ description: 'force delete tag that has entities (default is `false`).' })
    .exactOptional(),
  key: z.string().meta({ description: 'Valid tag key.' }).exactOptional(),
  value: z.string().meta({ description: 'Valid tag value.' }).exactOptional(),
})

export type DeleteTagBody = z.infer<typeof DeleteTagBodySchema>

export const DepGraphSchema = z.any()

export type DepGraph = z.infer<typeof DepGraphSchema>

export const GraphSchema = z.object({
  nodes: z.array(z.any()).meta({ description: 'Array of node objects.' }),
  rootNodeId: z.string().meta({ description: 'Root node id.' }),
})

export type Graph = z.infer<typeof GraphSchema>

export const PkgManagerSchema = z.object({
  name: z.string().meta({ description: 'Package manager name.' }),
  repositories: z
    .array(z.any())
    .meta({
      description:
        'A list of package repositories (i.e. maven-central, or npm) that defaults to the canonical package registry for the given package manager.',
    })
    .exactOptional(),
})

export type PkgManager = z.infer<typeof PkgManagerSchema>

export const DepGraphDataSchema = z.object({
  graph: GraphSchema,
  pkgManager: PkgManagerSchema,
  pkgs: z.array(z.any()).meta({ description: 'Array of package dependencies.' }),
  schemaVersion: z.string().meta({ description: 'Snyk DepGraph library schema version.' }),
})

export type DepGraphData = z.infer<typeof DepGraphDataSchema>

export const DepGraph2Schema = z.any()

export type DepGraph2 = z.infer<typeof DepGraph2Schema>

export const DependenciesSchema = z.object({
  results: z
    .array(
      z.object({
        copyright: z
          .array(z.any())
          .meta({ description: 'The copyright notices for the package' })
          .exactOptional(),
        dependenciesWithIssues: z
          .array(z.any())
          .meta({
            description:
              'The identifiers of dependencies with issues that are depended upon as a result of this dependency',
          })
          .exactOptional(),
        deprecatedVersions: z
          .array(z.any())
          .meta({ description: 'The numbers for those versions that are marked as deprecated' })
          .exactOptional(),
        firstPublishedDate: z
          .string()
          .meta({
            description: 'The timestamp for when the specified package was first published.',
          })
          .exactOptional(),
        id: z.string().meta({ description: 'The identifier of the package' }),
        isDeprecated: z
          .boolean()
          .meta({
            description:
              'True if the latest version of the package is marked as deprecated; False otherwise.',
          })
          .exactOptional(),
        issuesCritical: z
          .number()
          .meta({ description: 'The number of critical severity issues in this dependency' })
          .exactOptional(),
        issuesHigh: z
          .number()
          .meta({ description: 'The number of high severity issues in this dependency' })
          .exactOptional(),
        issuesLow: z
          .number()
          .meta({ description: 'The number of low severity issues in this dependency' })
          .exactOptional(),
        issuesMedium: z
          .number()
          .meta({ description: 'The number of medium severity issues in this dependency' })
          .exactOptional(),
        latestVersion: z
          .string()
          .meta({ description: 'The latest version available for the specified package' })
          .exactOptional(),
        latestVersionPublishedDate: z
          .string()
          .meta({
            description:
              'The timestamp for when the latest version of the specified package was published.',
          })
          .exactOptional(),
        licenses: z
          .array(
            z.object({
              id: z.string().meta({ description: 'The identifier of the license' }),
              license: z.string().meta({ description: 'The type of the license' }),
              title: z.string().meta({ description: 'The title of the license' }),
            }),
          )
          .meta({ description: 'The licenses of the dependency' }),
        name: z.string().meta({ description: 'The name of the package' }),
        projects: z
          .array(
            z.object({
              id: z.string().meta({ description: 'The identifier of the project' }),
              name: z.string().meta({ description: 'The name of the project' }),
            }),
          )
          .meta({ description: 'The projects which depend on the dependency' }),
        type: z.string().meta({ description: 'The package type of the dependency' }),
        version: z.string().meta({ description: 'The version of the package' }),
      }),
    )
    .meta({ description: 'A list of issues' }),
  total: z.number().meta({ description: 'The number of results returned' }).exactOptional(),
})

export type Dependencies = z.infer<typeof DependenciesSchema>

export const DependenciesByOrganizationSchema = z.any()

export type DependenciesByOrganization = z.infer<typeof DependenciesByOrganizationSchema>

export const DependenciesFiltersSchema = z.object({
  filters: z
    .object({
      depStatus: z
        .string()
        .meta({
          description:
            'Status of the dependency. Requires reporting entitlement. Options: `deprecated` - Include only deprecated packages; `notDeprecated` - Include all packages that are not marked as deprecated; `any` - Include all packages (default)',
        })
        .exactOptional(),
      dependencies: z
        .array(z.any())
        .meta({
          description:
            'The list of dependency IDs to filter the results by (i.e amdefine@1.0.1 or org.javassist:javassist@3.18.1-GA)',
        })
        .exactOptional(),
      languages: z
        .array(z.any())
        .meta({ description: 'The type of languages to filter the results by' })
        .exactOptional(),
      licenses: z
        .array(z.any())
        .meta({ description: 'The list of license IDs to filter the results by' })
        .exactOptional(),
      projects: z
        .array(z.any())
        .meta({ description: 'The list of project IDs to filter the results by' })
        .exactOptional(),
      severity: z
        .array(z.any())
        .meta({ description: 'The severities to filter the results by' })
        .exactOptional(),
    })
    .exactOptional(),
})

export type DependenciesFilters = z.infer<typeof DependenciesFiltersSchema>

export const EntitlementsByOrganizationSchema = z.any()

export type EntitlementsByOrganization = z.infer<typeof EntitlementsByOrganizationSchema>

export const ErrorResponseSchema = z.object({
  code: z.number().meta({ description: 'The error response code' }),
  error: z.object({
    innerErrors: z
      .array(z.any())
      .meta({ description: 'A list of additional reasons why the error occurred' })
      .exactOptional(),
    name: z.string().meta({ description: 'A descriptive message of the error' }),
  }),
  ok: z.boolean(),
})

export type ErrorResponse = z.infer<typeof ErrorResponseSchema>

export const FunctionIdSchema = z.object({
  'className?': z.string().meta({ description: 'Class name (Java only).' }).exactOptional(),
  'filePath?': z.string().meta({ description: 'Path to file (Javascript only).' }).exactOptional(),
  functionName: z.string().meta({ description: 'Function name.' }).exactOptional(),
})

export type FunctionId = z.infer<typeof FunctionIdSchema>

export const FunctionSchema = z.object({
  functionId: FunctionIdSchema.exactOptional(),
  version: z
    .array(z.any())
    .meta({ description: 'Versions this function relates to.' })
    .exactOptional(),
})

export type Function = z.infer<typeof FunctionSchema>

export const GoPkgLockSchema = z.object({ contents: z.string().exactOptional() })

export type GoPkgLock = z.infer<typeof GoPkgLockSchema>

export const GradleSchema = z.any()

export type Gradle = z.infer<typeof GradleSchema>

export const GradleFileSchema = z.object({
  contents: z
    .string()
    .meta({ description: 'The contents of the file, encoded according to the `encoding` field.' }),
})

export type GradleFile = z.infer<typeof GradleFileSchema>

export const GradleRequestPayloadSchema = z.object({
  encoding: z
    .enum(['plain', 'base64'])
    .meta({ description: 'the encoding for the manifest files sent.' })
    .exactOptional(),
  files: z.object({ target: GradleFileSchema }).meta({ description: 'The manifest files:' }),
})

export type GradleRequestPayload = z.infer<typeof GradleRequestPayloadSchema>

export const GraphDependencySchema = z.object({
  nodeId: z.string().meta({ description: 'Node id unique across the graph.' }),
})

export type GraphDependency = z.infer<typeof GraphDependencySchema>

export const GroupLevelAuditLogsSchema = z.any()

export type GroupLevelAuditLogs = z.infer<typeof GroupLevelAuditLogsSchema>

export const GroupSettingsSchema = z.object({
  requestAccess: z
    .object({
      enabled: z
        .boolean()
        .meta({
          description:
            'Choose whether a user may request access to Snyk orgs in this group that they are not a member of.',
        }),
    })
    .meta({
      description: 'Can only be updated if `API_KEY` has edit access to request access settings.',
    })
    .exactOptional(),
  sessionLength: z
    .number()
    .meta({
      description:
        'The new session length for the group in minutes. This must be an integer between 1 and 43200 (30 days). Setting this value to null will result in this group inheriting from the global default of 30 days.',
    })
    .exactOptional(),
})

export type GroupSettings = z.infer<typeof GroupSettingsSchema>

export const GroupsAuditLogsFiltersSchema = z.object({
  filters: z
    .object({
      email: z
        .string()
        .meta({
          description:
            "User email address. Will fetch only audit logs originated from this user's actions. Ignored if the userId filter is set.",
        })
        .exactOptional(),
      event: z
        .enum([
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
        ])
        .meta({
          description:
            'Will return only logs for this specific event. Only one of event and excludeEvent may be specified in a request.',
        })
        .exactOptional(),
      excludeEvent: z
        .enum([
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
        ])
        .meta({
          description:
            'Will return logs except logs for this event. Only one of event and excludeEvent may be specified in a request.',
        })
        .exactOptional(),
      projectId: z
        .string()
        .meta({ description: 'Will return only logs for this specific project.' })
        .exactOptional(),
      userId: z
        .string()
        .meta({
          description:
            "User public ID. Will fetch only audit logs originated from this user's actions.",
        })
        .exactOptional(),
    })
    .exactOptional(),
})

export type GroupsAuditLogsFilters = z.infer<typeof GroupsAuditLogsFiltersSchema>

export const IgnoreSchema = z.object({
  ignorePath: z
    .object({
      created: z
        .string()
        .meta({ description: 'The timestamp that the issue was ignored.' })
        .exactOptional(),
      disregardIfFixable: z
        .boolean()
        .meta({ description: 'Only ignore the issue if no upgrade or patch is available.' })
        .exactOptional(),
      expires: z
        .string()
        .meta({ description: 'The timestamp that the issue will no longer be ignored.' })
        .exactOptional(),
      ignoredBy: z
        .object({
          email: z.string().meta({ description: 'The email of the person who ignored the issue.' }),
          id: z
            .string()
            .meta({ description: 'The user ID of the person who ignored the issue.' })
            .exactOptional(),
          name: z.string().meta({ description: 'The name of the person who ignored the issue.' }),
        })
        .meta({ description: 'The person who ignored the issue.' })
        .exactOptional(),
      reason: z
        .string()
        .meta({ description: 'The reason that the issue was ignored.' })
        .exactOptional(),
      reasonType: z
        .enum(['not-vulnerable', 'wont-fix', 'temporary-ignore'])
        .meta({ description: 'The classification of the ignore.' })
        .exactOptional(),
    })
    .meta({
      description: 'The path that should be ignored. Wildcards can be specified with a `*`.',
    }),
})

export type Ignore = z.infer<typeof IgnoreSchema>

export const IgnoreRuleSchema = z.object({
  disregardIfFixable: z
    .boolean()
    .meta({ description: 'Only ignore the issue if no upgrade or patch is available.' }),
  expires: z
    .string()
    .meta({ description: 'The timestamp that the issue will no longer be ignored.' })
    .exactOptional(),
  ignorePath: z
    .string()
    .meta({ description: 'The path to ignore (default is `*` which represents all paths).' })
    .exactOptional(),
  reason: z
    .string()
    .meta({ description: 'The reason that the issue was ignored.' })
    .exactOptional(),
  reasonType: z
    .enum(['not-vulnerable', 'wont-fix', 'temporary-ignore'])
    .meta({ description: 'The classification of the ignore.' }),
})

export type IgnoreRule = z.infer<typeof IgnoreRuleSchema>

export const IgnoreRulesSchema = z.array(z.any())

export type IgnoreRules = z.infer<typeof IgnoreRulesSchema>

export const IgnoredIssuesSchema = z.any()

export type IgnoredIssues = z.infer<typeof IgnoredIssuesSchema>

export const IgnoresSchema = z.array(z.any())

export type Ignores = z.infer<typeof IgnoresSchema>

export const ImportSchema = z.any()

export type Import = z.infer<typeof ImportSchema>

export const ImportJobSchema = z.any()

export type ImportJob = z.infer<typeof ImportJobSchema>

export const IndividualProjectSchema = z.any()

export type IndividualProject = z.infer<typeof IndividualProjectSchema>

export const IntegrationSchema = z.any()

export type Integration = z.infer<typeof IntegrationSchema>

export const IntegrationCredentialsSchema = z.object({})

export type IntegrationCredentials = z.infer<typeof IntegrationCredentialsSchema>

export const IntegrationTypeSchema = z.enum([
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

export type IntegrationType = z.infer<typeof IntegrationTypeSchema>

export const IntegrationAuthenticationSchema = z.any()

export type IntegrationAuthentication = z.infer<typeof IntegrationAuthenticationSchema>

export const IntegrationBrokerTokenProvisioningSchema = z.any()

export type IntegrationBrokerTokenProvisioning = z.infer<
  typeof IntegrationBrokerTokenProvisioningSchema
>

export const IntegrationBrokerTokenSwitchingSchema = z.any()

export type IntegrationBrokerTokenSwitching = z.infer<typeof IntegrationBrokerTokenSwitchingSchema>

export const IntegrationByTypeSchema = z.any()

export type IntegrationByType = z.infer<typeof IntegrationByTypeSchema>

export const IntegrationCloningSchema = z.any()

export type IntegrationCloning = z.infer<typeof IntegrationCloningSchema>

export const PullRequestAssignmentSchema = z.object({
  assignees: z
    .array(z.any())
    .meta({
      description: "an array of usernames that have contributed to the organization's project(s).",
    })
    .exactOptional(),
  enabled: z
    .boolean()
    .meta({ description: "if the organization's project(s) will assign Snyk pull requests." })
    .exactOptional(),
  type: AssignmentTypeSchema.exactOptional(),
})

export type PullRequestAssignment = z.infer<typeof PullRequestAssignmentSchema>

export const IntegrationSettingsSchema = z.object({
  autoDepUpgradeEnabled: z
    .boolean()
    .meta({ description: 'Defines if the functionality is enabled' })
    .exactOptional(),
  autoDepUpgradeIgnoredDependencies: z
    .array(z.any())
    .meta({ description: 'A list of strings defining what dependencies should be ignored' })
    .exactOptional(),
  autoDepUpgradeLimit: z
    .number()
    .meta({
      description:
        'A limit on how many automatic dependency upgrade PRs can be opened simultaneously',
    })
    .exactOptional(),
  autoDepUpgradeMinAge: z
    .number()
    .meta({ description: 'The age (in days) that an automatic dependency check is valid for' })
    .exactOptional(),
  autoRemediationPrs: z
    .object({
      backlogPrsEnabled: z
        .boolean()
        .meta({
          description: 'If true, allows automatic remediation of prioritized backlog issues',
        })
        .exactOptional(),
      freshPrsEnabled: z
        .boolean()
        .meta({
          description:
            'If true, allows automatic remediation of newly identified issues, or older issues where a fix has been identified',
        })
        .exactOptional(),
      usePatchRemediation: z
        .boolean()
        .meta({ description: 'If true, allows using patched remediation' })
        .exactOptional(),
    })
    .meta({ description: 'Defines automatic remediation policies' })
    .exactOptional(),
  dockerfileSCMEnabled: z
    .boolean()
    .meta({
      description:
        'If true, will automatically detect and scan Dockerfiles in your Git repositories, surface base image vulnerabilities and recommend possible fixes',
    })
    .exactOptional(),
  manualRemediationPrs: z
    .object({
      usePatchRemediation: z
        .boolean()
        .meta({ description: 'If true, allows using patched remediation' })
        .exactOptional(),
    })
    .meta({ description: 'Defines manual remediation policies' })
    .exactOptional(),
  pullRequestAssignment: PullRequestAssignmentSchema.exactOptional(),
  pullRequestFailOnAnyVulns: z
    .boolean()
    .meta({
      description:
        'If an opened PR should fail to be validated if any vulnerable dependencies have been detected',
    })
    .exactOptional(),
  pullRequestFailOnlyForHighSeverity: z
    .boolean()
    .meta({
      description:
        'If an opened PR only should fail its validation if any dependencies are marked as being of high severity',
    })
    .exactOptional(),
  pullRequestTestEnabled: z
    .boolean()
    .meta({ description: 'If opened PRs should be tested' })
    .exactOptional(),
})

export type IntegrationSettings = z.infer<typeof IntegrationSettingsSchema>

export const IntegrationsSchema = z.object({
  key: z.string().meta({ description: 'The name of an integration' }).exactOptional(),
  value: z
    .string()
    .meta({ description: 'Alphanumeric UUID including - with a limit of 36 characters' })
    .exactOptional(),
})

export type Integrations = z.infer<typeof IntegrationsSchema>

export const IntegrationsBodySchema = z.object({})

export type IntegrationsBody = z.infer<typeof IntegrationsBodySchema>

export const IssueCountsSchema = z.object({
  results: z
    .array(
      z.object({
        count: z.number().meta({ description: 'The number of issues' }),
        day: z.string().meta({ description: 'The date in the format `YYYY-MM-DD`' }),
        fixable: z
          .object({
            false: z
              .number()
              .meta({ description: 'The number of non-fixable issues' })
              .exactOptional(),
            true: z.number().meta({ description: 'The number of fixable issues' }).exactOptional(),
          })
          .exactOptional(),
        severity: z
          .object({
            critical: z
              .number()
              .meta({ description: 'The number of critical severity issues' })
              .exactOptional(),
            high: z
              .number()
              .meta({ description: 'The number of high severity issues' })
              .exactOptional(),
            low: z
              .number()
              .meta({ description: 'The number of low severity issues' })
              .exactOptional(),
            medium: z
              .number()
              .meta({ description: 'The number of medium severity issues' })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .meta({ description: 'A list of issue counts by day' }),
})

export type IssueCounts = z.infer<typeof IssueCountsSchema>

export const PriorityScoreSchema = z.object({
  max: z.number().exactOptional(),
  min: z.number().exactOptional(),
})

export type PriorityScore = z.infer<typeof PriorityScoreSchema>

export const IssueCountsFiltersSchema = z.object({
  filters: z
    .object({
      fixable: z
        .boolean()
        .meta({
          description:
            'If set to `true`, only include issues which are fixable, if set to `false`, only include issues which are not fixable. An issue is fixable if it is either upgradable, patchable or pinnable. Also see isUpgradable, isPatchable and isPinnable filters.',
        })
        .exactOptional(),
      ignored: z
        .boolean()
        .meta({
          description:
            'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
        })
        .exactOptional(),
      isPatchable: z
        .boolean()
        .meta({
          description:
            'If set to `true`, only include issues which are patchable, if set to `false`, only include issues which are not patchable',
        })
        .exactOptional(),
      isPinnable: z
        .boolean()
        .meta({
          description:
            'If set to `true`, only include issues which are pinnable, if set to `false`, only include issues which are not pinnable',
        })
        .exactOptional(),
      isUpgradable: z
        .boolean()
        .meta({
          description:
            'If set to `true`, only include issues which are upgradable, if set to `false`, only include issues which are not upgradable',
        })
        .exactOptional(),
      languages: z
        .array(z.any())
        .meta({ description: 'The type of languages to filter the results by' })
        .exactOptional(),
      orgs: z.array(z.any()).meta({ description: 'The list of org IDs to filter the results by' }),
      patched: z
        .boolean()
        .meta({
          description:
            'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched',
        })
        .exactOptional(),
      priorityScore: PriorityScoreSchema.exactOptional(),
      projects: z
        .array(z.any())
        .meta({
          description: 'The list of project IDs to filter issues by, max projects allowed is 1000',
        })
        .exactOptional(),
      severity: z
        .array(z.any())
        .meta({ description: 'The severity levels of issues to filter the results by' })
        .exactOptional(),
      types: z
        .array(z.any())
        .meta({ description: 'The type of issues to filter the results by' })
        .exactOptional(),
    })
    .exactOptional(),
})

export type IssueCountsFilters = z.infer<typeof IssueCountsFiltersSchema>

export const IssueCountsOverTimeSchema = z.any()

export type IssueCountsOverTime = z.infer<typeof IssueCountsOverTimeSchema>

export const IssuePathsSchema = z.object({
  links: z
    .object({
      last: z
        .string()
        .meta({ description: 'The URL of the last page of paths for the issue' })
        .exactOptional(),
      next: z
        .string()
        .meta({
          description: 'The URL of the next page of paths for the issue, if not on the last page',
        })
        .exactOptional(),
      prev: z
        .string()
        .meta({
          description:
            'The URL of the previous page of paths for the issue, if not on the first page',
        })
        .exactOptional(),
    })
    .meta({ description: 'Onward links from this record' })
    .exactOptional(),
  paths: z
    .array(
      z.array(
        z.object({
          fixVersion: z
            .string()
            .meta({
              description:
                'The version to upgrade the package to in order to resolve the issue. This will only appear on the first element of the path, and only if the issue can be fixed by upgrading packages. Note that if the fix requires upgrading transitive dependencies, `fixVersion` will be the same as `version`.',
            })
            .exactOptional(),
          name: z.string().meta({ description: 'The package name' }).exactOptional(),
          version: z.string().meta({ description: 'The package version' }).exactOptional(),
        }),
      ),
    )
    .meta({ description: 'A list of the dependency paths that introduce the issue' })
    .exactOptional(),
  snapshotId: z
    .string()
    .meta({ description: 'The identifier of the snapshot for which the paths have been found' })
    .exactOptional(),
  total: z.number().meta({ description: 'The total number of results' }).exactOptional(),
})

export type IssuePaths = z.infer<typeof IssuePathsSchema>

export const IssuesSchema = z.object({
  results: z
    .array(
      z.object({
        fixedDate: z
          .string()
          .meta({ description: 'The date that the issue was fixed' })
          .exactOptional(),
        introducedDate: z
          .string()
          .meta({ description: 'The date that the issue was introduced into the project' }),
        isFixed: z.boolean().meta({ description: 'Whether the issue has been fixed' }),
        issue: z.object({
          CVSSv3: z
            .string()
            .meta({
              description:
                'The CVSS v3 string that signifies how the CVSS score was calculated (not applicable to licenses)',
            })
            .exactOptional(),
          credit: z
            .array(z.any())
            .meta({
              description:
                'The list of people responsible for first uncovering or reporting the issue (not applicable to licenses)',
            })
            .exactOptional(),
          cvssScore: z
            .number()
            .meta({
              description:
                'The CVSS score that results from running the CVSSv3 string (not applicable to licenses)',
            })
            .exactOptional(),
          disclosureTime: z
            .string()
            .meta({
              description:
                'The date that the vulnerability was first disclosed (not applicable to licenses)',
            })
            .exactOptional(),
          exploitMaturity: z.string().meta({ description: 'The exploit maturity of the issue' }),
          id: z.string().meta({ description: 'The identifier of the issue' }),
          identifiers: z
            .object({
              CVE: z
                .array(z.any())
                .meta({ description: 'Common Vulnerability Enumeration identifiers' })
                .exactOptional(),
              CWE: z
                .array(z.any())
                .meta({ description: 'Common Weakness Enumeration identifiers' })
                .exactOptional(),
              OSVDB: z
                .array(z.any())
                .meta({
                  description:
                    'Identifiers assigned by the Open Source Vulnerability Database (OSVDB)',
                })
                .exactOptional(),
            })
            .meta({
              description:
                'External identifiers assigned to the issue (not applicable to licenses)',
            })
            .exactOptional(),
          ignored: z
            .array(z.any())
            .meta({
              description:
                'The list of ignore rules that were applied to the issue (only present if issue was ignored and no `groupBy` in the API request)',
            })
            .exactOptional(),
          isIgnored: z
            .boolean()
            .meta({
              description:
                'Whether the issue has been ignored (only present if there is no `groupBy` in the API request)',
            })
            .exactOptional(),
          isPatchable: z
            .boolean()
            .meta({ description: 'Whether the issue can be patched' })
            .exactOptional(),
          isPatched: z
            .boolean()
            .meta({
              description:
                'Whether the issue has been patched (not applicable to licenses and only present if there is no `groupBy` in the API request)',
            })
            .exactOptional(),
          isPinnable: z
            .boolean()
            .meta({ description: 'Whether the issue can be pinned' })
            .exactOptional(),
          isUpgradable: z
            .boolean()
            .meta({
              description:
                'Whether the issue can be fixed by upgrading to a later version of the dependency',
            })
            .exactOptional(),
          jiraIssueUrl: z
            .string()
            .meta({ description: 'The link to the Jira issue attached to the vulnerability' })
            .exactOptional(),
          language: z.string().meta({ description: 'The language of the issue' }).exactOptional(),
          originalSeverity: z
            .string()
            .meta({
              description:
                'The original severity status of the issue, as retrieved from Snyk Vulnerability database, before policies are applied',
            }),
          package: z
            .string()
            .meta({ description: 'The name of the package that the issue relates to' }),
          packageManager: z
            .string()
            .meta({ description: 'The package manager of the issue' })
            .exactOptional(),
          patches: z
            .array(z.any())
            .meta({
              description:
                'A list of patches available for the given issue (not applicable to licenses)',
            })
            .exactOptional(),
          priorityScore: z
            .number()
            .meta({ description: 'The priority score ranging between 0-1000' })
            .exactOptional(),
          publicationTime: z
            .string()
            .meta({
              description:
                'The date that the vulnerability was first published by Snyk (not applicable to licenses)',
            })
            .exactOptional(),
          semver: z
            .object({
              unaffected: z
                .string()
                .meta({ description: 'The ranges that are unaffected by the issue' })
                .exactOptional(),
              vulnerable: z
                .array(z.any())
                .meta({ description: 'The ranges that are vulnerable to the issue' })
                .exactOptional(),
            })
            .meta({ description: 'The ranges that are vulnerable and unaffected by the issue' })
            .exactOptional(),
          severity: z
            .string()
            .meta({ description: 'The severity status of the issue, after policies are applied' }),
          title: z.string().meta({ description: 'The issue title' }),
          type: z.string().meta({ description: 'The issue type, can be "vuln", "license"' }),
          uniqueSeveritiesList: z
            .array(z.any())
            .meta({ description: 'A list of all severities in issue per projects' })
            .exactOptional(),
          url: z
            .string()
            .meta({ description: 'URL to a page containing information about the issue' }),
          version: z
            .string()
            .meta({ description: 'The version of the package that the issue relates to' }),
        }),
        patchedDate: z
          .string()
          .meta({ description: 'The date that the issue was patched' })
          .exactOptional(),
      }),
    )
    .meta({ description: 'A list of issues' }),
  total: z.number().meta({ description: 'The total number of results found' }),
})

export type Issues = z.infer<typeof IssuesSchema>

export const IssuesFiltersSchema = z.object({
  filters: z
    .object({
      exploitMaturity: z
        .array(z.any())
        .meta({ description: 'The exploit maturity levels of issues to filter the results by' })
        .exactOptional(),
      fixable: z
        .boolean()
        .meta({
          description:
            'If set to `true`, only include issues which are fixable, if set to `false`, only include issues which are not fixable. An issue is fixable if it is either upgradable, patchable or pinnable. Also see isUpgradable, isPatchable and isPinnable filters.',
        })
        .exactOptional(),
      identifier: z
        .string()
        .meta({ description: 'Search term to filter issue name by, or an exact CVE or CWE' })
        .exactOptional(),
      ignored: z
        .boolean()
        .meta({
          description:
            'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
        })
        .exactOptional(),
      isFixed: z
        .boolean()
        .meta({
          description:
            'If set to `true`, only include issues which are fixed, if set to `false`, only include issues which are not fixed',
        })
        .exactOptional(),
      isPatchable: z
        .boolean()
        .meta({
          description:
            'If set to `true`, only include issues which are patchable, if set to `false`, only include issues which are not patchable',
        })
        .exactOptional(),
      isPinnable: z
        .boolean()
        .meta({
          description:
            'If set to `true`, only include issues which are pinnable, if set to `false`, only include issues which are not pinnable',
        })
        .exactOptional(),
      isUpgradable: z
        .boolean()
        .meta({
          description:
            'If set to `true`, only include issues which are upgradable, if set to `false`, only include issues which are not upgradable',
        })
        .exactOptional(),
      issues: z
        .array(z.any())
        .meta({ description: 'The list of issue IDs to filter issues by' })
        .exactOptional(),
      languages: z
        .array(z.any())
        .meta({ description: 'The type of languages to filter the results by' })
        .exactOptional(),
      orgs: z.array(z.any()).meta({ description: 'The list of org IDs to filter the results by' }),
      patched: z
        .boolean()
        .meta({
          description:
            'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched',
        })
        .exactOptional(),
      priorityScore: PriorityScoreSchema.exactOptional(),
      projects: z
        .array(z.any())
        .meta({
          description: 'The list of project IDs to filter issues by, max projects allowed is 1000',
        })
        .exactOptional(),
      severity: z
        .array(z.any())
        .meta({ description: 'The severity levels of issues to filter the results by' })
        .exactOptional(),
      types: z
        .array(z.any())
        .meta({ description: 'The type of issues to filter the results by' })
        .exactOptional(),
    })
    .exactOptional(),
})

export type IssuesFilters = z.infer<typeof IssuesFiltersSchema>

export const JiraIssueSchema = z.object({
  jiraIssue: z
    .object({
      id: z.string().meta({ description: 'The id of the issue in Jira.' }).exactOptional(),
      key: z.string().meta({ description: 'The key of the issue in Jira.' }).exactOptional(),
    })
    .meta({ description: 'The details about the jira issue.' })
    .exactOptional(),
})

export type JiraIssue = z.infer<typeof JiraIssueSchema>

export const JiraIssueRequestSchema = z.object({
  fields: z
    .object({
      issuetype: z
        .object({})
        .meta({
          description:
            'See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/#api-rest-api-3-issue-post for details of what to send as fields.',
        })
        .exactOptional(),
      project: z
        .object({})
        .meta({
          description:
            'See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/#api-rest-api-3-issue-post for details of what to send as fields.',
        })
        .exactOptional(),
      summary: z
        .string()
        .meta({
          description:
            'See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/#api-rest-api-3-issue-post for details of what to send as fields.',
        })
        .exactOptional(),
    })
    .exactOptional(),
})

export type JiraIssueRequest = z.infer<typeof JiraIssueRequestSchema>

export const LatestIssuesSchema = z.any()

export type LatestIssues = z.infer<typeof LatestIssuesSchema>

export const LatestIssueCountsSchema = z.any()

export type LatestIssueCounts = z.infer<typeof LatestIssueCountsSchema>

export const LatestProjectCountsSchema = z.any()

export type LatestProjectCounts = z.infer<typeof LatestProjectCountsSchema>

export const LicensesSchema = z.object({
  results: z
    .array(
      z.object({
        dependencies: z
          .array(
            z.object({
              id: z.string().meta({ description: 'The identifier of the package' }),
              name: z.string().meta({ description: 'The name of the package' }),
              packageManager: z
                .string()
                .meta({ description: 'The package manager of the dependency' }),
              version: z.string().meta({ description: 'The version of the package' }),
            }),
          )
          .meta({
            description: 'The dependencies of projects in the organization which have the license',
          }),
        id: z.string().meta({ description: 'The identifier of the license' }),
        instructions: z
          .string()
          .meta({ description: 'Custom instructions assigned to this license' })
          .exactOptional(),
        projects: z
          .array(
            z.object({
              id: z.string().meta({ description: 'The identifier of the project' }),
              name: z.string().meta({ description: 'The name of the project' }),
            }),
          )
          .meta({ description: 'The projects which contain the license' }),
        severity: z
          .enum(['none', 'high', 'medium', 'low'])
          .meta({ description: 'The severity assigned to this license' })
          .exactOptional(),
      }),
    )
    .meta({ description: 'A list of licenses' }),
  total: z.number().meta({ description: 'The number of results returned' }).exactOptional(),
})

export type Licenses = z.infer<typeof LicensesSchema>

export const LicensesByOrganizationSchema = z.any()

export type LicensesByOrganization = z.infer<typeof LicensesByOrganizationSchema>

export const LicensesFiltersSchema = z.object({
  filters: z
    .object({
      dependencies: z
        .array(z.any())
        .meta({ description: 'The list of dependency IDs to filter the results by' })
        .exactOptional(),
      languages: z
        .array(z.any())
        .meta({ description: 'The type of languages to filter the results by' })
        .exactOptional(),
      licenses: z
        .array(z.any())
        .meta({ description: 'The list of license IDs to filter the results by' })
        .exactOptional(),
      projects: z
        .array(z.any())
        .meta({ description: 'The list of project IDs to filter the results by' })
        .exactOptional(),
      severity: z
        .array(z.any())
        .meta({ description: 'The severities to filter the results by' })
        .exactOptional(),
    })
    .exactOptional(),
})

export type LicensesFilters = z.infer<typeof LicensesFiltersSchema>

export const ListAllOrganizationsInAGroupSchema = z.any()

export type ListAllOrganizationsInAGroup = z.infer<typeof ListAllOrganizationsInAGroupSchema>

export const ProjectAttributes2Schema = z.object({
  criticality: z.array(z.any()).exactOptional(),
  environment: z.array(z.any()).exactOptional(),
  lifecycle: z.array(z.any()).exactOptional(),
})

export type ProjectAttributes2 = z.infer<typeof ProjectAttributes2Schema>

export const ProjectWithoutRemediationSchema = z.object({
  attributes: ProjectAttributes2Schema.exactOptional(),
  branch: z
    .string()
    .nullable()
    .meta({ description: 'The monitored branch (if available)' })
    .exactOptional(),
  browseUrl: z.string().meta({ description: 'URL with project overview' }).exactOptional(),
  created: z
    .string()
    .meta({ description: 'The date that the project was created on' })
    .exactOptional(),
  id: z.string().meta({ description: 'The project identifier' }).exactOptional(),
  imageBaseImage: z
    .string()
    .meta({ description: 'For docker projects shows the base image' })
    .exactOptional(),
  imageCluster: z
    .string()
    .meta({ description: 'For Kubernetes projects shows the origin cluster name' })
    .exactOptional(),
  imageId: z
    .string()
    .meta({ description: 'For docker projects shows the ID of the image' })
    .exactOptional(),
  imagePlatform: z
    .string()
    .meta({ description: 'For docker projects shows the platform of the image' })
    .exactOptional(),
  imageTag: z
    .string()
    .meta({ description: 'For docker projects shows the tag of the image' })
    .exactOptional(),
  importingUser: z
    .object({
      email: z.string().meta({ description: 'The email of the user.' }).exactOptional(),
      id: z.string().meta({ description: 'The ID of the user.' }).exactOptional(),
      name: z.string().meta({ description: 'The name of the user.' }).exactOptional(),
      username: z.string().meta({ description: 'The username of the user.' }).exactOptional(),
    })
    .meta({ description: 'The user who imported the project' })
    .exactOptional(),
  isMonitored: z
    .boolean()
    .meta({ description: 'Describes if a project is currently monitored or it is de-activated' })
    .exactOptional(),
  issueCountsBySeverity: z
    .object({
      critical: z
        .number()
        .meta({ description: 'Number of critical severity vulnerabilities' })
        .exactOptional(),
      high: z
        .number()
        .meta({ description: 'Number of high severity vulnerabilities' })
        .exactOptional(),
      low: z
        .number()
        .meta({ description: 'Number of low severity vulnerabilities' })
        .exactOptional(),
      medium: z
        .number()
        .meta({ description: 'Number of medium severity vulnerabilities' })
        .exactOptional(),
    })
    .meta({
      description: 'Number of known vulnerabilities in the project, not including ignored issues',
    })
    .exactOptional(),
  lastTestedDate: z
    .string()
    .meta({ description: 'The date on which the most recent test was conducted for this project' })
    .exactOptional(),
  name: z.string().exactOptional(),
  origin: z.string().meta({ description: 'The origin the project was added from' }).exactOptional(),
  owner: z
    .object({})
    .nullable()
    .meta({
      description:
        'The user who owns the project, null if not set\n\n{\n    "id": "e713cf94-bb02-4ea0-89d9-613cce0caed2",\n    "name": "example-user@snyk.io",\n    "username": "exampleUser",\n    "email": "example-user@snyk.io"\n}',
    })
    .exactOptional(),
  readOnly: z.boolean().meta({ description: 'Whether the project is read-only' }).exactOptional(),
  remoteRepoUrl: z
    .string()
    .meta({
      description:
        'The project remote repository url. Only set for projects imported via the Snyk CLI tool.',
    })
    .exactOptional(),
  tags: z.array(z.any()).meta({ description: 'List of applied tags' }).exactOptional(),
  targetReference: z
    .string()
    .nullable()
    .meta({
      description:
        'The identifier for which revision of the resource is scanned by Snyk. For example this may be a branch for SCM project, or a tag for a container image',
    })
    .exactOptional(),
  testFrequency: z
    .string()
    .meta({
      description: "The frequency of automated Snyk re-test. Can be 'daily', 'weekly or 'never'",
    })
    .exactOptional(),
  totalDependencies: z
    .number()
    .meta({ description: 'Number of dependencies of the project' })
    .exactOptional(),
  type: z.string().meta({ description: 'The package manager of the project' }).exactOptional(),
})

export type ProjectWithoutRemediation = z.infer<typeof ProjectWithoutRemediationSchema>

export const ListAllProjectsSchema = z.object({
  org: z
    .object({
      id: z.string().meta({ description: 'The identifier of the org' }).exactOptional(),
      name: z.string().exactOptional(),
    })
    .exactOptional(),
  projects: z
    .array(ProjectWithoutRemediationSchema)
    .meta({ description: "A list of org's projects" })
    .exactOptional(),
})

export type ListAllProjects = z.infer<typeof ListAllProjectsSchema>

export const ListAllRolesInAGroupSchema = z.any()

export type ListAllRolesInAGroup = z.infer<typeof ListAllRolesInAGroupSchema>

export const ListAllTagsInAGroupSchema = z.any()

export type ListAllTagsInAGroup = z.infer<typeof ListAllTagsInAGroupSchema>

export const ListMembersInAGroupSchema = z.any()

export type ListMembersInAGroup = z.infer<typeof ListMembersInAGroupSchema>

export const ManageOrganizationSchema = z.any()

export type ManageOrganization = z.infer<typeof ManageOrganizationSchema>

export const ManageRolesInOrganizationSchema = z.any()

export type ManageRolesInOrganization = z.infer<typeof ManageRolesInOrganizationSchema>

export const MavenSchema = z.any()

export type Maven = z.infer<typeof MavenSchema>

export const MavenAdditionalFileSchema = z.object({
  contents: z
    .string()
    .meta({ description: 'The contents of the file, encoded according to the `encoding` field.' }),
})

export type MavenAdditionalFile = z.infer<typeof MavenAdditionalFileSchema>

export const MavenFileSchema = z.object({
  contents: z
    .string()
    .meta({ description: 'The contents of the file, encoded according to the `encoding` field.' }),
})

export type MavenFile = z.infer<typeof MavenFileSchema>

export const MavenRequestPayloadSchema = z.object({
  encoding: z
    .enum(['plain', 'base64'])
    .meta({ description: 'the encoding for the manifest files sent.' })
    .exactOptional(),
  files: z
    .object({
      additional: z
        .array(z.any())
        .meta({
          description:
            'additional manifest files (if needed), encoded according the the "encoding" field.',
        })
        .exactOptional(),
      target: MavenFileSchema,
    })
    .meta({ description: 'The manifest files:' }),
})

export type MavenRequestPayload = z.infer<typeof MavenRequestPayloadSchema>

export const MembersInAnOrganizationOfAGroupSchema = z.any()

export type MembersInAnOrganizationOfAGroup = z.infer<typeof MembersInAnOrganizationOfAGroupSchema>

export const MembersInOrganizationSchema = z.any()

export type MembersInOrganization = z.infer<typeof MembersInOrganizationSchema>

export const MonitorGraphSchema = z.object({
  nodes: z.array(z.any()).meta({ description: 'Array of node objects.' }),
  rootNodeId: z
    .string()
    .meta({ description: 'Root node id. Note the root node name is used as your project name.' }),
})

export type MonitorGraph = z.infer<typeof MonitorGraphSchema>

export const MonitorPkgManagerSchema = z.object({
  name: z.string().meta({ description: 'Package manager name.' }),
  repositories: z
    .array(z.any())
    .meta({
      description:
        'A list of package repositories (i.e. maven-central, or npm) that defaults to the canonical package registry for the given package manager.',
    })
    .exactOptional(),
})

export type MonitorPkgManager = z.infer<typeof MonitorPkgManagerSchema>

export const MonitorDepGraphDataSchema = z.object({
  graph: MonitorGraphSchema,
  pkgManager: MonitorPkgManagerSchema,
  pkgs: z.array(z.any()).meta({ description: 'Array of package dependencies.' }),
  schemaVersion: z.string().meta({ description: 'Snyk DepGraph library schema version.' }),
})

export type MonitorDepGraphData = z.infer<typeof MonitorDepGraphDataSchema>

export const MonitorGraphDependencySchema = z.object({
  nodeId: z.string().meta({ description: 'Node id unique across the graph.' }),
})

export type MonitorGraphDependency = z.infer<typeof MonitorGraphDependencySchema>

export const MonitorMetaDataSchema = z.object({
  targetFramework: z
    .string()
    .meta({
      description:
        'Required for a NuGet or Paket DepGraph only. Specify the target framework in your project file using Target Framework Monikers (TFMs). For example, netstandard1.0, netcoreapp1.0 or net452. Test each framework separately if you have multiple defined.',
    })
    .exactOptional(),
})

export type MonitorMetaData = z.infer<typeof MonitorMetaDataSchema>

export const MonitorNodeSchema = z.object({
  deps: z
    .array(z.any())
    .meta({ description: 'An array of package ids this package depends on.' })
    .exactOptional(),
  nodeId: z.string().meta({ description: 'Node id unique across the graph.' }),
  pkgId: z
    .string()
    .meta({
      description:
        'Package id reference should match id in pkg array and take the format name@version.',
    }),
})

export type MonitorNode = z.infer<typeof MonitorNodeSchema>

export const MonitorPackageInfoSchema = z.object({
  name: z.string().meta({ description: 'Package name.' }),
  version: z.string().meta({ description: 'Package version.' }),
})

export type MonitorPackageInfo = z.infer<typeof MonitorPackageInfoSchema>

export const MonitorPackageSchema = z.object({
  id: z
    .string()
    .meta({ description: 'Unique package identifier, should take the format name@version.' }),
  info: MonitorPackageInfoSchema,
})

export type MonitorPackage = z.infer<typeof MonitorPackageSchema>

export const MonitorRepositorySchema = z.object({
  alias: z
    .string()
    .meta({
      description:
        "deb, apk and rpm package managers should use an alias to indicate the target Operating System, for example 'debian:10'.",
    })
    .exactOptional(),
})

export type MonitorRepository = z.infer<typeof MonitorRepositorySchema>

export const MoveProjectSchema = z.any()

export type MoveProject = z.infer<typeof MoveProjectSchema>

export const MyUserDetailsSchema = z.any()

export type MyUserDetails = z.infer<typeof MyUserDetailsSchema>

export const NewIssuesNotificationSettingRequestSchema = z.object({
  enabled: z.boolean().meta({ description: 'Whether notifications should be sent' }),
  issueSeverity: z
    .enum(['all', 'high'])
    .meta({
      description:
        'The severity levels of issues to send notifications for (only applicable for `new-remediations-vulnerabilities` notificationType)',
    }),
  issueType: z
    .enum(['all', 'vuln', 'license', 'none'])
    .meta({
      description:
        'Filter the types of issue to include in notifications (only applicable for `new-remediations-vulnerabilities` notificationType)',
    }),
})

export type NewIssuesNotificationSettingRequest = z.infer<
  typeof NewIssuesNotificationSettingRequestSchema
>

export const NodeSchema = z.object({
  deps: z
    .array(z.any())
    .meta({ description: 'An array of package ids this package depends on.' })
    .exactOptional(),
  nodeId: z.string().meta({ description: 'Node id unique across the graph.' }),
  pkgId: z
    .string()
    .meta({
      description:
        'Package id reference should match id in pkg array and take the format name@version.',
    }),
})

export type Node = z.infer<typeof NodeSchema>

export const NotificationSettingResponseSchema = z.intersection(
  NewIssuesNotificationSettingRequestSchema,
  z.object({
    inherited: z
      .boolean()
      .meta({
        description:
          'Whether the setting was found on the requested context directly or inherited from a parent',
      })
      .exactOptional(),
  }),
)

export type NotificationSettingResponse = z.infer<typeof NotificationSettingResponseSchema>

export const NotificationSettingsSchema = z.any()

export type NotificationSettings = z.infer<typeof NotificationSettingsSchema>

export const SimpleNotificationSettingRequestSchema = z.object({
  enabled: z.boolean().meta({ description: 'Whether notifications should be sent' }),
})

export type SimpleNotificationSettingRequest = z.infer<
  typeof SimpleNotificationSettingRequestSchema
>

export const NotificationSettingsRequestSchema = z.object({
  'new-issues-remediations': NewIssuesNotificationSettingRequestSchema.exactOptional(),
  'project-imported': SimpleNotificationSettingRequestSchema.exactOptional(),
  'test-limit': SimpleNotificationSettingRequestSchema.exactOptional(),
  'weekly-report': SimpleNotificationSettingRequestSchema.exactOptional(),
})

export type NotificationSettingsRequest = z.infer<typeof NotificationSettingsRequestSchema>

export const SimpleNotificationSettingResponseSchema = z.intersection(
  SimpleNotificationSettingRequestSchema,
  z.object({
    inherited: z
      .boolean()
      .meta({
        description:
          'Whether the setting was found on the requested context directly or inherited from a parent',
      })
      .exactOptional(),
  }),
)

export type SimpleNotificationSettingResponse = z.infer<
  typeof SimpleNotificationSettingResponseSchema
>

export const NotificationSettingsResponseSchema = z.object({
  'new-issues-remediations': NotificationSettingResponseSchema.exactOptional(),
  'project-imported': SimpleNotificationSettingResponseSchema.exactOptional(),
  'test-limit': SimpleNotificationSettingResponseSchema.exactOptional(),
  'weekly-report': SimpleNotificationSettingResponseSchema.exactOptional(),
})

export type NotificationSettingsResponse = z.infer<typeof NotificationSettingsResponseSchema>

export const OrgAuditLogsFiltersSchema = z.object({
  filters: z
    .object({
      email: z
        .string()
        .meta({
          description:
            "User email address. Will fetch only audit logs originated from this user's actions. Ignored if the userId filter is set.",
        })
        .exactOptional(),
      event: z
        .enum([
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
        ])
        .meta({
          description:
            'Will return only logs for this specific event. Only one of event and excludeEvent may be specified in a request.',
        })
        .exactOptional(),
      excludeEvent: z
        .enum([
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
        ])
        .meta({
          description:
            'Will return logs except logs for this event. Only one of event and excludeEvent may be specified in a request.',
        })
        .exactOptional(),
      projectId: z
        .string()
        .meta({ description: 'Will return only logs for this specific project.' })
        .exactOptional(),
      userId: z
        .string()
        .meta({
          description:
            "User public ID. Will fetch only audit logs originated from this user's actions.",
        })
        .exactOptional(),
    })
    .exactOptional(),
})

export type OrgAuditLogsFilters = z.infer<typeof OrgAuditLogsFiltersSchema>

export const OrgSettingsRequestSchema = z.object({
  requestAccess: z
    .object({
      enabled: z
        .boolean()
        .meta({ description: 'Whether requesting access to the organization is enabled.' }),
    })
    .meta({
      description: 'Can only be updated if `API_KEY` has edit access to request access settings.',
    })
    .exactOptional(),
})

export type OrgSettingsRequest = z.infer<typeof OrgSettingsRequestSchema>

export const OrgSettingsResponseSchema = z.object({
  requestAccess: z
    .object({
      enabled: z
        .boolean()
        .meta({ description: 'Whether requesting access to the organization is enabled.' }),
    })
    .meta({
      description: 'Will only be returned if `API_KEY` has read access to request access settings.',
    })
    .exactOptional(),
})

export type OrgSettingsResponse = z.infer<typeof OrgSettingsResponseSchema>

export const OrganizationLevelAuditLogsSchema = z.any()

export type OrganizationLevelAuditLogs = z.infer<typeof OrganizationLevelAuditLogsSchema>

export const OrganizationSettingsSchema = z.any()

export type OrganizationSettings = z.infer<typeof OrganizationSettingsSchema>

export const OrganizationsInAGroupSchema = z.any()

export type OrganizationsInAGroup = z.infer<typeof OrganizationsInAGroupSchema>

export const PackageInfoSchema = z.object({
  name: z.string().meta({ description: 'Package name.' }),
  version: z.string().meta({ description: 'Package version.' }),
})

export type PackageInfo = z.infer<typeof PackageInfoSchema>

export const PackageSchema = z.object({
  id: z
    .string()
    .meta({ description: 'Unique package identifier, should take the format name@version.' }),
  info: PackageInfoSchema,
})

export type Package = z.infer<typeof PackageSchema>

export const PackageLockJsonFileSchema = z.object({
  contents: z
    .string()
    .meta({ description: 'The contents of the file, encoded according to the `encoding` field.' })
    .exactOptional(),
})

export type PackageLockJsonFile = z.infer<typeof PackageLockJsonFileSchema>

export const PatchSchema = z.object({
  comments: z.array(z.any()).exactOptional(),
  id: z.string().exactOptional(),
  modificationTime: z.string().exactOptional(),
  urls: z
    .array(z.any())
    .meta({ description: 'Links to patch files to fix an issue.' })
    .exactOptional(),
  version: z
    .string()
    .meta({ description: 'Versions this patch is applicable to, in semver format.' })
    .exactOptional(),
})

export type Patch = z.infer<typeof PatchSchema>

export const PingSchema = z.any()

export type Ping = z.infer<typeof PingSchema>

export const ProjectSchema = z.object({
  attributes: ProjectAttributes2Schema.exactOptional(),
  branch: z
    .string()
    .nullable()
    .meta({ description: 'The monitored branch (if available)' })
    .exactOptional(),
  browseUrl: z.string().meta({ description: 'URL with project overview' }).exactOptional(),
  created: z
    .string()
    .meta({ description: 'The date that the project was created on' })
    .exactOptional(),
  hostname: z
    .string()
    .nullable()
    .meta({ description: 'The hostname for a CLI project, null if not set' })
    .exactOptional(),
  id: z.string().meta({ description: 'The project identifier' }).exactOptional(),
  imageBaseImage: z
    .string()
    .meta({ description: 'For docker projects shows the base image' })
    .exactOptional(),
  imageCluster: z
    .string()
    .meta({ description: 'For Kubernetes projects shows the origin cluster name' })
    .exactOptional(),
  imageId: z
    .string()
    .meta({ description: 'For docker projects shows the ID of the image' })
    .exactOptional(),
  imagePlatform: z
    .string()
    .meta({ description: 'For docker projects shows the platform of the image' })
    .exactOptional(),
  imageTag: z
    .string()
    .meta({ description: 'For docker projects shows the tag of the image' })
    .exactOptional(),
  importingUser: z
    .object({
      email: z.string().meta({ description: 'The email of the user.' }).exactOptional(),
      id: z.string().meta({ description: 'The ID of the user.' }).exactOptional(),
      name: z.string().meta({ description: 'The name of the user.' }).exactOptional(),
      username: z.string().meta({ description: 'The username of the user.' }).exactOptional(),
    })
    .meta({ description: 'The user who imported the project' })
    .exactOptional(),
  isMonitored: z
    .boolean()
    .meta({ description: 'Describes if a project is currently monitored or it is de-activated' })
    .exactOptional(),
  issueCountsBySeverity: z
    .object({
      critical: z
        .number()
        .meta({ description: 'Number of critical severity vulnerabilities' })
        .exactOptional(),
      high: z
        .number()
        .meta({ description: 'Number of high severity vulnerabilities' })
        .exactOptional(),
      low: z
        .number()
        .meta({ description: 'Number of low severity vulnerabilities' })
        .exactOptional(),
      medium: z
        .number()
        .meta({ description: 'Number of medium severity vulnerabilities' })
        .exactOptional(),
    })
    .meta({
      description: 'Number of known vulnerabilities in the project, not including ignored issues',
    })
    .exactOptional(),
  lastTestedDate: z
    .string()
    .meta({ description: 'The date on which the most recent test was conducted for this project' })
    .exactOptional(),
  name: z.string().exactOptional(),
  origin: z.string().meta({ description: 'The origin the project was added from' }).exactOptional(),
  owner: z
    .object({})
    .nullable()
    .meta({
      description:
        'The user who owns the project, null if not set\n\n{\n    "id": "e713cf94-bb02-4ea0-89d9-613cce0caed2",\n    "name": "example-user@snyk.io",\n    "username": "exampleUser",\n    "email": "example-user@snyk.io"\n}',
    })
    .exactOptional(),
  readOnly: z.boolean().meta({ description: 'Whether the project is read-only' }).exactOptional(),
  remediation: z
    .object({
      patch: z
        .object({})
        .meta({
          description:
            'Recommended patches to apply to the project\n\n(object)\n   paths (array) - List of paths to the vulnerable dependency that can be patched',
        })
        .exactOptional(),
      pin: z
        .object({})
        .meta({
          description:
            'Recommended pins to apply to the project (Python only)\n\n(object)\n    + upgradeTo (string, required) - `package@version` to upgrade to\n    + vulns (array[string], required) - List of vulnerability ids that will be fixed as part of this upgrade\n    + isTransitive (boolean) - Describes if the dependency to be pinned is a transitive dependency',
        })
        .exactOptional(),
      upgrade: z
        .object({})
        .meta({
          description:
            'Recommended upgrades to apply to the project\n\n(object)\n    + upgradeTo (string, required) - `package@version` to upgrade to\n    + upgrades (array[string], required) -  List of `package@version` that will be upgraded as part of this upgrade\n    + vulns (array[string], required) - List of vulnerability ids that will be fixed as part of this upgrade',
        })
        .exactOptional(),
    })
    .meta({ description: 'Remediation data (if available)' })
    .exactOptional(),
  remoteRepoUrl: z
    .string()
    .meta({
      description:
        'The project remote repository url. Only set for projects imported via the Snyk CLI tool.',
    })
    .exactOptional(),
  tags: z.array(z.any()).meta({ description: 'List of applied tags' }).exactOptional(),
  targetReference: z
    .string()
    .nullable()
    .meta({
      description:
        'The identifier for which revision of the resource is scanned by Snyk. For example this may be a branch for SCM project, or a tag for a container image',
    })
    .exactOptional(),
  testFrequency: z
    .string()
    .meta({
      description: "The frequency of automated Snyk re-test. Can be 'daily', 'weekly or 'never'",
    })
    .exactOptional(),
  totalDependencies: z
    .number()
    .meta({ description: 'Number of dependencies of the project' })
    .exactOptional(),
  type: z.string().meta({ description: 'The package manager of the project' }).exactOptional(),
})

export type Project = z.infer<typeof ProjectSchema>

export const ProjectAttributesSchema = z.any()

export type ProjectAttributes = z.infer<typeof ProjectAttributesSchema>

export const ProjectCountsSchema = z.object({
  results: z
    .array(
      z.object({
        count: z.number().meta({ description: 'The number of projects' }),
        day: z.string().meta({ description: 'The date in the format `YYYY-MM-DD`' }),
      }),
    )
    .meta({ description: 'A list of project counts by day' }),
})

export type ProjectCounts = z.infer<typeof ProjectCountsSchema>

export const ProjectCountsFiltersSchema = z.object({
  filters: z
    .object({
      languages: z
        .array(z.any())
        .meta({ description: 'The type of languages to filter the results by' })
        .exactOptional(),
      orgs: z.array(z.any()).meta({ description: 'The list of org IDs to filter the results by' }),
      projects: z
        .array(z.any())
        .meta({
          description:
            'The list of project IDs to filter the results by, max projects allowed is 1000',
        })
        .exactOptional(),
    })
    .exactOptional(),
})

export type ProjectCountsFilters = z.infer<typeof ProjectCountsFiltersSchema>

export const ProjectHistorySchema = z.any()

export type ProjectHistory = z.infer<typeof ProjectHistorySchema>

export const ProjectIssuePathsSchema = z.any()

export type ProjectIssuePaths = z.infer<typeof ProjectIssuePathsSchema>

export const ProjectSnapshotIssuePathsSchema = z.any()

export type ProjectSnapshotIssuePaths = z.infer<typeof ProjectSnapshotIssuePathsSchema>

export const ProjectCountsOverTimeSchema = z.any()

export type ProjectCountsOverTime = z.infer<typeof ProjectCountsOverTimeSchema>

export const ProjectDependencyGraphSchema = z.object({
  depGraph: z
    .object({
      graph: z
        .object({
          nodes: z
            .array(
              z.object({
                deps: z
                  .array(
                    z.object({ nodeId: z.string().meta({ description: 'The id of the node' }) }),
                  )
                  .meta({ description: 'A list of the direct dependencies of the package' }),
                nodeId: z.string().meta({ description: 'The internal id of the node' }),
                pkgId: z.string().meta({ description: 'The id of the package' }),
              }),
            )
            .meta({ description: 'A list of the first-level packages' })
            .exactOptional(),
          rootNodeId: z.string().meta({ description: 'The internal id of the root node' }),
        })
        .meta({ description: 'A directional graph of the packages in the project' }),
      pkgManager: z
        .object({
          name: z.string().meta({ description: 'The name of the package manager' }),
          repositories: z.array(z.object({ alias: z.string() })).exactOptional(),
          version: z
            .string()
            .meta({ description: 'The version of the package manager' })
            .exactOptional(),
        })
        .meta({ description: 'The package manager of the project' }),
      pkgs: z
        .array(
          z.object({
            id: z.string().meta({ description: 'The internal id of the package' }),
            info: z.object({
              name: z.string().meta({ description: 'The name of the package' }),
              version: z
                .string()
                .meta({ description: 'The version of the package' })
                .exactOptional(),
            }),
          }),
        )
        .meta({ description: 'A list of dependencies in the project' }),
      schemaVersion: z.string().meta({ description: 'The scheme version of the depGraph object' }),
    })
    .meta({ description: 'The dependency-graph object' }),
})

export type ProjectDependencyGraph = z.infer<typeof ProjectDependencyGraphSchema>

export const ProjectIgnoresSchema = z.any()

export type ProjectIgnores = z.infer<typeof ProjectIgnoresSchema>

export const ProjectIssuesFiltersSchema = z.object({
  filters: z
    .object({
      exploitMaturity: z
        .array(z.any())
        .meta({ description: 'The exploit maturity levels of issues to filter the results by' })
        .exactOptional(),
      ignored: z
        .boolean()
        .meta({
          description:
            'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
        })
        .exactOptional(),
      patched: z
        .boolean()
        .meta({
          description:
            'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched',
        })
        .exactOptional(),
      priorityScore: z
        .object({ max: z.number().exactOptional(), min: z.number().exactOptional() })
        .meta({ description: 'Include issues that have a priority score between `min` and `max`' })
        .exactOptional(),
      severities: z
        .array(z.any())
        .meta({ description: 'The severity levels of issues to filter the results by' })
        .exactOptional(),
      types: z
        .array(z.any())
        .meta({ description: 'The type of issues to filter the results by' })
        .exactOptional(),
    })
    .exactOptional(),
})

export type ProjectIssuesFilters = z.infer<typeof ProjectIssuesFiltersSchema>

export const ProjectJiraIssuesSchema = z.any()

export type ProjectJiraIssues = z.infer<typeof ProjectJiraIssuesSchema>

export const ProjectMoveSchema = z.object({
  targetOrgId: z
    .string()
    .meta({
      description:
        'The ID of the organization that the project should be moved to. The API_KEY must have group admin permissions. If the project is moved to a new group, a personal level API key is needed.',
    })
    .exactOptional(),
})

export type ProjectMove = z.infer<typeof ProjectMoveSchema>

export const ProjectSettingsSchema = z.object({
  autoDepUpgradeEnabled: z
    .boolean()
    .meta({
      description: 'If set to `true`, Snyk will raise dependency upgrade PRs automatically.',
    })
    .exactOptional(),
  autoDepUpgradeIgnoredDependencies: z
    .array(z.any())
    .meta({
      description:
        'An array of comma-separated strings with names of dependencies you wish Snyk to ignore to upgrade.',
    })
    .exactOptional(),
  autoDepUpgradeLimit: z
    .number()
    .meta({ description: 'The limit on auto dependency upgrade PRs.' })
    .exactOptional(),
  autoDepUpgradeMinAge: z
    .number()
    .meta({ description: 'The age (in days) that an automatic dependency check is valid for' })
    .exactOptional(),
  autoRemediationPrs: AutoRemediationPrsSchema.exactOptional(),
  pullRequestAssignment: PullRequestAssignmentSchema.exactOptional(),
  pullRequestFailOnAnyVulns: z
    .boolean()
    .meta({
      description:
        'If set to `true`, fail Snyk Test if the repo has any vulnerabilities. Otherwise, fail only when the PR is adding a vulnerable dependency.',
    })
    .exactOptional(),
  pullRequestFailOnlyForHighSeverity: z
    .boolean()
    .meta({
      description:
        'If set to `true`, fail Snyk Test only for high and critical severity vulnerabilities',
    })
    .exactOptional(),
  pullRequestTestEnabled: z
    .boolean()
    .meta({ description: 'If set to `true`, Snyk Test checks PRs for vulnerabilities.:cq' })
    .exactOptional(),
})

export type ProjectSettings = z.infer<typeof ProjectSettingsSchema>

export const ProjectSnapshotsSchema = z.object({
  snapshots: z
    .array(
      z.object({
        created: z.string().meta({ description: 'The date that the snapshot was taken' }),
        id: z.string().meta({ description: 'The snapshot identifier' }),
        imageBaseImage: z.string().exactOptional(),
        imageId: z.string().exactOptional(),
        imagePlatform: z.string().exactOptional(),
        imageTag: z.string().exactOptional(),
        issueCounts: z
          .object({
            license: z
              .object({
                critical: z
                  .number()
                  .meta({ description: 'Number of critical severity vulnerabilities' }),
                high: z.number().meta({ description: 'Number of high severity vulnerabilities' }),
                low: z.number().meta({ description: 'Number of low severity vulnerabilities' }),
                medium: z
                  .number()
                  .meta({ description: 'Number of medium severity vulnerabilities' }),
              })
              .exactOptional(),
            sast: z
              .object({
                critical: z
                  .number()
                  .meta({ description: 'Number of critical severity vulnerabilities' }),
                high: z.number().meta({ description: 'Number of high severity vulnerabilities' }),
                low: z.number().meta({ description: 'Number of low severity vulnerabilities' }),
                medium: z
                  .number()
                  .meta({ description: 'Number of medium severity vulnerabilities' }),
              })
              .exactOptional(),
            vuln: z
              .object({
                critical: z
                  .number()
                  .meta({ description: 'Number of critical severity vulnerabilities' }),
                high: z.number().meta({ description: 'Number of high severity vulnerabilities' }),
                low: z.number().meta({ description: 'Number of low severity vulnerabilities' }),
                medium: z
                  .number()
                  .meta({ description: 'Number of medium severity vulnerabilities' }),
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Number of known vulnerabilities in the project, not including ignored issues',
          }),
        method: z
          .enum(['api', 'cli', 'recurring', 'web', 'web-test', 'wizard'])
          .meta({ description: 'The method by which this snapshot was created.' })
          .exactOptional(),
        totalDependencies: z
          .number()
          .meta({ description: 'Number of dependencies of the project' }),
      }),
    )
    .meta({
      description: "A list of the project's snapshots, ordered according to date (latest first).",
    })
    .exactOptional(),
  total: z.number().meta({ description: 'The total number of results' }).exactOptional(),
})

export type ProjectSnapshots = z.infer<typeof ProjectSnapshotsSchema>

export const ProjectSnapshotsFiltersSchema = z.object({
  filters: z
    .object({
      imageId: z
        .string()
        .meta({ description: 'For container projects, filter by the ID of the image' })
        .exactOptional(),
    })
    .exactOptional(),
})

export type ProjectSnapshotsFilters = z.infer<typeof ProjectSnapshotsFiltersSchema>

export const ProjectTagsSchema = z.any()

export type ProjectTags = z.infer<typeof ProjectTagsSchema>

export const ProjectsFiltersSchema = z.object({
  filters: z
    .object({
      attributes: ProjectAttributes2Schema.exactOptional(),
      isMonitored: z
        .boolean()
        .meta({
          description:
            'If set to `true`, only include projects which are monitored, if set to `false`, only include projects which are not monitored',
        })
        .exactOptional(),
      name: z
        .string()
        .meta({
          description:
            'If supplied, only projects that have a name that **starts with** this value will be returned',
        })
        .exactOptional(),
      origin: z
        .string()
        .meta({
          description: 'If supplied, only projects that exactly match this origin will be returned',
        })
        .exactOptional(),
      tags: z
        .object({
          includes: z
            .array(z.any())
            .meta({
              description:
                'A project must have all provided tags in order to be included in the response. A maximum of 3 tags can be supplied.',
            })
            .exactOptional(),
        })
        .exactOptional(),
      type: z
        .string()
        .meta({
          description: 'If supplied, only projects that exactly match this type will be returned',
        })
        .exactOptional(),
    })
    .exactOptional(),
})

export type ProjectsFilters = z.infer<typeof ProjectsFiltersSchema>

export const ProvisionUserSchema = z.any()

export type ProvisionUser = z.infer<typeof ProvisionUserSchema>

export const RemoveProjectTagSchema = z.any()

export type RemoveProjectTag = z.infer<typeof RemoveProjectTagSchema>

export const RepositorySchema = z.object({
  alias: z
    .string()
    .meta({
      description:
        "deb, apk and rpm package managers should use an alias to indicate the target Operating System, for example 'debian:10'.",
    })
    .exactOptional(),
})

export type Repository = z.infer<typeof RepositorySchema>

export const SBTFileSchema = z.object({
  contents: z
    .string()
    .meta({ description: 'The contents of the file, encoded according to the `encoding` field.' }),
})

export type SBTFile = z.infer<typeof SBTFileSchema>

export const SemverObjectSchema = z.object({
  unaffected: z
    .string()
    .meta({
      description:
        'The (semver) range of versions NOT vulnerable to this issue. *Deprecated* and should not be used.',
    })
    .exactOptional(),
  vulnerable: z
    .string()
    .meta({ description: 'The (semver) range of versions vulnerable to this issue.' })
    .exactOptional(),
})

export type SemverObject = z.infer<typeof SemverObjectSchema>

export const TagSchema = z.object({
  key: z
    .string()
    .meta({ description: 'Alphanumeric including - and _ with a limit of 30 characters' })
    .exactOptional(),
  value: z
    .string()
    .meta({ description: 'Alphanumeric including - and _ with a limit of 50 characters' })
    .exactOptional(),
})

export type Tag = z.infer<typeof TagSchema>

export const TagBodySchema = z.object({
  key: z.string().meta({ description: 'Valid tag key.' }).exactOptional(),
  value: z.string().meta({ description: 'Valid tag value.' }).exactOptional(),
})

export type TagBody = z.infer<typeof TagBodySchema>

export const TestCountsSchema = z.object({
  results: z
    .array(
      z.object({
        count: z.number().meta({ description: 'The number of tests conducted' }),
        isPrivate: z
          .object({
            false: z
              .number()
              .meta({ description: 'The number of tests conducted against public projects' })
              .exactOptional(),
            true: z
              .number()
              .meta({ description: 'The number of tests conducted against private projects' })
              .exactOptional(),
          })
          .exactOptional(),
        issuesPrevented: z
          .object({
            false: z
              .number()
              .meta({
                description:
                  'The number of tests that did not prevent issues from being introduced',
              })
              .exactOptional(),
            true: z
              .number()
              .meta({
                description: 'The number of tests that prevented issues from being introduced',
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .meta({ description: 'A list of test counts' }),
})

export type TestCounts = z.infer<typeof TestCountsSchema>

export const TestCounts2Schema = z.any()

export type TestCounts2 = z.infer<typeof TestCounts2Schema>

export const TestsFiltersSchema = z.object({
  filters: z
    .object({
      isPrivate: z
        .boolean()
        .meta({
          description:
            'If set to `true`, only include tests which were conducted against private projects, if set to `false` only include tests which were conducted against public projects',
        })
        .exactOptional(),
      issuesPrevented: z
        .boolean()
        .meta({
          description:
            'If set to `true`, only include tests which prevented issues from being introduced, if set to `false` only include tests which did not prevent issues from being introduced',
        })
        .exactOptional(),
      orgs: z.array(z.any()).meta({ description: 'The list of org IDs to filter the results by' }),
      projects: z
        .array(z.any())
        .meta({
          description: 'The list of project IDs to filter issues by, max projects allowed is 1000',
        })
        .exactOptional(),
    })
    .exactOptional(),
})

export type TestsFilters = z.infer<typeof TestsFiltersSchema>

export const TheSnykOrganizationForARequestSchema = z.any()

export type TheSnykOrganizationForARequest = z.infer<typeof TheSnykOrganizationForARequestSchema>

export const UpdateMemberRolesInYourOrganizationSchema = z.any()

export type UpdateMemberRolesInYourOrganization = z.infer<
  typeof UpdateMemberRolesInYourOrganizationSchema
>

export const UserDetailsSchema = z.any()

export type UserDetails = z.infer<typeof UserDetailsSchema>

export const UserInvitationToOrganizationSchema = z.any()

export type UserInvitationToOrganization = z.infer<typeof UserInvitationToOrganizationSchema>

export const UserOrganizationNotificationSettingsSchema = z.any()

export type UserOrganizationNotificationSettings = z.infer<
  typeof UserOrganizationNotificationSettingsSchema
>

export const UserProjectNotificationSettingsSchema = z.any()

export type UserProjectNotificationSettings = z.infer<typeof UserProjectNotificationSettingsSchema>

export const VulnerabilitySchema = z.object({
  CVSSv3: z
    .string()
    .meta({
      description:
        'Common Vulnerability Scoring System (CVSS) provides a way to capture the principal characteristics of a vulnerability, and produce a numerical score reflecting its severity, as well as a textual representation of that score.',
    })
    .exactOptional(),
  alternativeIds: z.object({}).exactOptional(),
  creationTime: z.string().exactOptional(),
  credit: z.object({}).meta({ description: 'The reporter of the vulnerability' }).exactOptional(),
  cvssScore: z.number().meta({ description: 'CVSS Score.' }).exactOptional(),
  description: z
    .string()
    .meta({ description: 'The description of the vulnerability' })
    .exactOptional(),
  disclosureTime: z.string().exactOptional(),
  exploitMaturity: z
    .string()
    .meta({
      description:
        'Snyk exploit maturity for this issue. One of: `mature`, `proof-of-concept`, `no-known-exploit` or `no-data`.',
    })
    .exactOptional(),
  from: z
    .object({})
    .meta({ description: 'Paths from which the vulnerable package is required in the code base.' })
    .exactOptional(),
  functions: z
    .array(z.any())
    .meta({ description: 'List of vulnerable functions inside the vulnerable packages.' })
    .exactOptional(),
  identifiers: z
    .object({})
    .meta({ description: 'Additional identifiers for this issue (CVE, CWE, etc).' })
    .exactOptional(),
  isPatchable: z
    .boolean()
    .meta({ description: 'Is a patch by Snyk available to fix this vulnerability?' })
    .exactOptional(),
  isPinnable: z
    .boolean()
    .meta({ description: 'Will pinning this package to a newer version fix the vulnerability?' })
    .exactOptional(),
  isUpgradable: z
    .boolean()
    .meta({ description: 'Will upgrading a top-level dependency fix the vulnerability?' })
    .exactOptional(),
  language: z
    .string()
    .meta({ description: 'The programming language for this package.' })
    .exactOptional(),
  modificationTime: z.string().exactOptional(),
  'packageManager `npm`': z.string().exactOptional(),
  packageName: z
    .string()
    .meta({ description: 'The name of the vulnerable package.' })
    .exactOptional(),
  patches: z
    .array(z.any())
    .meta({ description: 'Patches to fix this issue, by Snyk.' })
    .exactOptional(),
  publicationTime: z.string().exactOptional(),
  semver: SemverObjectSchema.exactOptional(),
  severity: z
    .string()
    .meta({
      description:
        'Snyk severity for this issue. One of: `critical`, `medium`, `high`, `medium` or `low`.',
    })
    .exactOptional(),
  title: z.string().meta({ description: 'The title of the vulnerability' }).exactOptional(),
  upgradePath: z.object({}).exactOptional(),
})

export type Vulnerability = z.infer<typeof VulnerabilitySchema>

export const WebhookSchema = z.any()

export type Webhook = z.infer<typeof WebhookSchema>

export const WebhookCollectionSchema = z.any()

export type WebhookCollection = z.infer<typeof WebhookCollectionSchema>

export const YarnLockFileSchema = z.object({ contents: z.string().exactOptional() })

export type YarnLockFile = z.infer<typeof YarnLockFileSchema>

export const ComposerSchema = z.any()

export type Composer = z.infer<typeof ComposerSchema>

export const ComposerRequestPayloadSchema = z.object({
  encoding: z
    .enum(['plain', 'base64'])
    .meta({ description: 'the encoding for the manifest files sent.' })
    .exactOptional(),
  files: z
    .object({
      additional: z
        .array(z.any())
        .meta({ description: 'a lockfile encoded according the the "encoding" field.' }),
      target: z
        .object({ contents: z.string().exactOptional() })
        .meta({
          description: 'the `composer.json` file, encoded according the the "encoding" field.',
        }),
    })
    .meta({ description: 'The manifest files:' }),
})

export type ComposerRequestPayload = z.infer<typeof ComposerRequestPayloadSchema>

export const DepSchema = z.any()

export type Dep = z.infer<typeof DepSchema>

export const GolangdepRequestPayloadSchema = z.object({
  encoding: z
    .enum(['plain', 'base64'])
    .meta({ description: 'the encoding for the manifest files sent.' })
    .exactOptional(),
  files: z
    .object({
      additional: z
        .array(z.any())
        .meta({ description: 'a lockfile encoded according the the "encoding" field.' }),
      target: z
        .object({ contents: z.string().exactOptional() })
        .meta({
          description: 'the `Gopkg.toml` file, encoded according the the "encoding" field.',
        }),
    })
    .meta({ description: 'The manifest files:' }),
})

export type GolangdepRequestPayload = z.infer<typeof GolangdepRequestPayloadSchema>

export const GovendorRequestPayloadSchema = z.object({
  encoding: z
    .enum(['plain', 'base64'])
    .meta({ description: 'the encoding for the manifest files sent.' })
    .exactOptional(),
  files: z
    .object({
      target: z
        .object({ contents: z.string().exactOptional() })
        .meta({
          description: 'the `vendor.json` file, encoded according the the "encoding" field.',
        }),
    })
    .meta({ description: 'The manifest files:' }),
})

export type GovendorRequestPayload = z.infer<typeof GovendorRequestPayloadSchema>

export const GraphRequestPayloadSchema = z.object({ depGraph: DepGraphDataSchema })

export type GraphRequestPayload = z.infer<typeof GraphRequestPayloadSchema>

export const IgnorePathSchema = z.any()

export type IgnorePath = z.infer<typeof IgnorePathSchema>

export const IssueIdSchema = z.any()

export type IssueId = z.infer<typeof IssueIdSchema>

export const MonitorGraphPayloadSchema = z.object({
  depGraph: MonitorDepGraphDataSchema,
  meta: MonitorMetaDataSchema.exactOptional(),
})

export type MonitorGraphPayload = z.infer<typeof MonitorGraphPayloadSchema>

export const NpmSchema = z.any()

export type Npm = z.infer<typeof NpmSchema>

export const NpmRequestPayloadSchema = z.object({
  encoding: z
    .enum(['plain', 'base64'])
    .meta({ description: 'the encoding for the manifest files sent.' })
    .exactOptional(),
  files: z
    .object({
      additional: z
        .array(z.any())
        .meta({
          description:
            'a lockfile can be sent (if needed), encoded according the the "encoding" field.',
        })
        .exactOptional(),
      target: z
        .object({
          contents: z.string().meta({ description: 'the contents of `package.json` as a string.' }),
        })
        .meta({
          description: 'the `package.json` file, encoded according the the "encoding" field.',
        }),
    })
    .meta({ description: 'The manifest files:' }),
})

export type NpmRequestPayload = z.infer<typeof NpmRequestPayloadSchema>

export const PipSchema = z.any()

export type Pip = z.infer<typeof PipSchema>

export const PipRequestPayloadSchema = z.object({
  encoding: z
    .enum(['plain', 'base64'])
    .meta({ description: 'the encoding for the manifest files sent.' })
    .exactOptional(),
  files: z
    .object({
      target: z
        .object({
          contents: z
            .string()
            .meta({
              description:
                'the contents of `requirements.txt` as a string, encoded according to `encoding` above.',
            }),
        })
        .meta({
          description: 'the `requirements.txt` file, encoded according the the "encoding" field.',
        }),
    })
    .meta({ description: 'The manifest files:' }),
})

export type PipRequestPayload = z.infer<typeof PipRequestPayloadSchema>

export const RubygemsSchema = z.any()

export type Rubygems = z.infer<typeof RubygemsSchema>

export const RubygemsRequestPayloadSchema = z.object({
  encoding: z
    .enum(['plain', 'base64'])
    .meta({ description: 'the encoding for the manifest files sent.' })
    .exactOptional(),
  files: z
    .object({
      target: z
        .object({
          contents: z.string().meta({ description: 'the contents of `Gemfile.lock` as a string.' }),
        })
        .meta({
          description: 'the `Gemfile.lock` file, encoded according the the "encoding" field.',
        }),
    })
    .meta({ description: 'The manifest files:' }),
})

export type RubygemsRequestPayload = z.infer<typeof RubygemsRequestPayloadSchema>

export const SbtSchema = z.any()

export type Sbt = z.infer<typeof SbtSchema>

export const SbtRequestPayloadSchema = z.object({
  encoding: z
    .enum(['plain', 'base64'])
    .meta({ description: 'the encoding for the manifest files sent.' })
    .exactOptional(),
  files: z.object({ target: SBTFileSchema }).meta({ description: 'The manifest files:' }),
})

export type SbtRequestPayload = z.infer<typeof SbtRequestPayloadSchema>

export const VendorSchema = z.any()

export type Vendor = z.infer<typeof VendorSchema>

export const YarnSchema = z.any()

export type Yarn = z.infer<typeof YarnSchema>

export const YarnRequestPayloadSchema = z.object({
  encoding: z
    .enum(['plain', 'base64'])
    .meta({ description: 'the encoding for the manifest files sent.' })
    .exactOptional(),
  files: z
    .object({
      additional: z
        .array(z.any())
        .meta({
          description:
            'a lockfile can be sent (if needed), encoded according the the "encoding" field.',
        })
        .exactOptional(),
      target: z
        .object({
          contents: z.string().meta({ description: 'the contents of `package.json` as a string.' }),
        })
        .meta({
          description: 'the `package.json` file, encoded according the the "encoding" field.',
        }),
    })
    .meta({ description: 'The manifest files:' }),
})

export type YarnRequestPayload = z.infer<typeof YarnRequestPayloadSchema>

export const AddATagToAProjectBodyRequestBody = {
  content: {
    'application/json': {
      schema: z
        .object({
          key: z
            .string()
            .meta({ description: 'Alphanumeric including - and _ with a limit of 30 characters' })
            .exactOptional(),
          value: z
            .string()
            .meta({ description: 'Alphanumeric including - and _ with a limit of 50 characters' })
            .exactOptional(),
        })
        .meta({ examples: [{ key: 'example-tag-key', value: 'example-tag-value' }] }),
    },
  },
}
export const GetLatestIssueCountsBodyRequestBody = {
  content: {
    'application/json': {
      schema: z
        .object({
          filters: z
            .object({
              fixable: z
                .boolean()
                .meta({
                  description:
                    'If set to `true`, only include issues which are fixable, if set to `false`, only include issues which are not fixable. An issue is fixable if it is either upgradable, patchable or pinnable. Also see isUpgradable, isPatchable and isPinnable filters.',
                })
                .exactOptional(),
              ignored: z
                .boolean()
                .meta({
                  description:
                    'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
                })
                .exactOptional(),
              isPatchable: z
                .boolean()
                .meta({
                  description:
                    'If set to `true`, only include issues which are patchable, if set to `false`, only include issues which are not patchable',
                })
                .exactOptional(),
              isPinnable: z
                .boolean()
                .meta({
                  description:
                    'If set to `true`, only include issues which are pinnable, if set to `false`, only include issues which are not pinnable',
                })
                .exactOptional(),
              isUpgradable: z
                .boolean()
                .meta({
                  description:
                    'If set to `true`, only include issues which are upgradable, if set to `false`, only include issues which are not upgradable',
                })
                .exactOptional(),
              languages: z
                .array(z.any())
                .meta({ description: 'The type of languages to filter the results by' })
                .exactOptional(),
              orgs: z.any().meta({ description: 'The list of org IDs to filter the results by' }),
              patched: z
                .boolean()
                .meta({
                  description:
                    'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched',
                })
                .exactOptional(),
              priorityScore: z
                .object({ max: z.number().exactOptional(), min: z.number().exactOptional() })
                .meta({ description: 'The priority score ranging between 0-1000' })
                .exactOptional(),
              projects: z
                .any()
                .meta({
                  description:
                    'The list of project IDs to filter issues by, max projects allowed is 1000',
                })
                .exactOptional(),
              severity: z
                .array(z.any())
                .meta({ description: 'The severity levels of issues to filter the results by' })
                .exactOptional(),
              types: z
                .array(z.any())
                .meta({ description: 'The type of issues to filter the results by' })
                .exactOptional(),
            })
            .exactOptional(),
        })
        .meta({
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
    },
  },
}
export const GetLatestProjectCountsBodyRequestBody = {
  content: {
    'application/json': {
      schema: z
        .object({
          filters: z
            .object({
              languages: z
                .array(z.any())
                .meta({ description: 'The type of languages to filter the results by' })
                .exactOptional(),
              orgs: z.any().meta({ description: 'The list of org IDs to filter the results by' }),
              projects: z
                .any()
                .meta({
                  description:
                    'The list of project IDs to filter the results by, max projects allowed is 1000',
                })
                .exactOptional(),
            })
            .exactOptional(),
        })
        .meta({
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
    },
  },
}
export const GetListOfLatestIssuesBodyRequestBody = {
  content: {
    'application/json': {
      schema: z
        .object({
          filters: z
            .object({
              exploitMaturity: z
                .array(z.any())
                .meta({
                  description: 'The exploit maturity levels of issues to filter the results by',
                })
                .exactOptional(),
              fixable: z
                .boolean()
                .meta({
                  description:
                    'If set to `true`, only include issues which are fixable, if set to `false`, only include issues which are not fixable. An issue is fixable if it is either upgradable, patchable or pinnable. Also see isUpgradable, isPatchable and isPinnable filters.',
                })
                .exactOptional(),
              identifier: z
                .string()
                .meta({
                  description: 'Search term to filter issue name by, or an exact CVE or CWE',
                })
                .exactOptional(),
              ignored: z
                .boolean()
                .meta({
                  description:
                    'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
                })
                .exactOptional(),
              isFixed: z
                .boolean()
                .meta({
                  description:
                    'If set to `true`, only include issues which are fixed, if set to `false`, only include issues which are not fixed',
                })
                .exactOptional(),
              isPatchable: z
                .boolean()
                .meta({
                  description:
                    'If set to `true`, only include issues which are patchable, if set to `false`, only include issues which are not patchable',
                })
                .exactOptional(),
              isPinnable: z
                .boolean()
                .meta({
                  description:
                    'If set to `true`, only include issues which are pinnable, if set to `false`, only include issues which are not pinnable',
                })
                .exactOptional(),
              isUpgradable: z
                .boolean()
                .meta({
                  description:
                    'If set to `true`, only include issues which are upgradable, if set to `false`, only include issues which are not upgradable',
                })
                .exactOptional(),
              issues: z
                .any()
                .meta({ description: 'The list of issue IDs to filter issues by' })
                .exactOptional(),
              languages: z
                .array(z.any())
                .meta({ description: 'The type of languages to filter the results by' })
                .exactOptional(),
              orgs: z.any().meta({ description: 'The list of org IDs to filter the results by' }),
              patched: z
                .boolean()
                .meta({
                  description:
                    'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched',
                })
                .exactOptional(),
              priorityScore: z
                .object({ max: z.number().exactOptional(), min: z.number().exactOptional() })
                .meta({ description: 'The priority score ranging between 0-1000' })
                .exactOptional(),
              projects: z
                .any()
                .meta({
                  description:
                    'The list of project IDs to filter issues by, max projects allowed is 1000',
                })
                .exactOptional(),
              severity: z
                .array(z.any())
                .meta({ description: 'The severity levels of issues to filter the results by' })
                .exactOptional(),
              types: z
                .array(z.any())
                .meta({ description: 'The type of issues to filter the results by' })
                .exactOptional(),
            })
            .exactOptional(),
        })
        .meta({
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
    },
  },
}
export const ListAllAggregatedIssuesBodyRequestBody = {
  content: {
    'application/json': {
      schema: z
        .object({
          filters: z
            .object({
              exploitMaturity: z
                .array(z.any())
                .meta({
                  description:
                    'The exploit maturity levels of issues to filter the results by (Non-IaC projects only)',
                })
                .exactOptional(),
              ignored: z
                .boolean()
                .meta({
                  description:
                    'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
                })
                .exactOptional(),
              patched: z
                .boolean()
                .meta({
                  description:
                    'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched (Non-IaC projects only)',
                })
                .exactOptional(),
              priority: z
                .object({
                  score: z
                    .object({ max: z.number().exactOptional(), min: z.number().exactOptional() })
                    .meta({
                      description: 'Include issues where the priority score is between min and max',
                    })
                    .exactOptional(),
                })
                .meta({
                  description: 'The priority to filter the issues by (Non-IaC projects only)',
                })
                .exactOptional(),
              severities: z
                .array(z.any())
                .meta({ description: 'The severity levels of issues to filter the results by' })
                .exactOptional(),
              types: z
                .array(z.any())
                .meta({
                  description:
                    'The type of issues to filter the results by (Non-IaC projects only)',
                })
                .exactOptional(),
            })
            .exactOptional(),
          includeDescription: z
            .boolean()
            .meta({
              description:
                "If set to `true`, Include issue's description, if set to `false` (by default), it won't (Non-IaC projects only)",
            })
            .exactOptional(),
          includeIntroducedThrough: z
            .boolean()
            .meta({
              description:
                "If set to `true`, Include issue's introducedThrough, if set to `false` (by default), it won't. It's for container only projects (Non-IaC projects only)",
            })
            .exactOptional(),
        })
        .meta({ examples: [{ includeDescription: false, includeIntroducedThrough: false }] }),
    },
  },
}
export const ModifyOrganizationNotificationSettingsBodyRequestBody = {
  content: {
    'application/json': {
      schema: z
        .object({
          'new-issues-remediations': z
            .object({
              enabled: z.boolean().meta({ description: 'Whether notifications should be sent' }),
              issueSeverity: z
                .enum(['all', 'high'])
                .meta({
                  description:
                    'The severity levels of issues to send notifications for (only applicable for `new-remediations-vulnerabilities` notificationType)',
                }),
              issueType: z
                .enum(['all', 'vuln', 'license', 'none'])
                .meta({
                  description:
                    'Filter the types of issue to include in notifications (only applicable for `new-remediations-vulnerabilities` notificationType)',
                }),
            })
            .exactOptional(),
          'project-imported': z
            .object({
              enabled: z.boolean().meta({ description: 'Whether notifications should be sent' }),
            })
            .exactOptional(),
          'test-limit': z
            .object({
              enabled: z.boolean().meta({ description: 'Whether notifications should be sent' }),
            })
            .exactOptional(),
          'weekly-report': z
            .object({
              enabled: z.boolean().meta({ description: 'Whether notifications should be sent' }),
            })
            .exactOptional(),
        })
        .meta({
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
    },
  },
}

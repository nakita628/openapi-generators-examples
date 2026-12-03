import { defineHandler } from 'hono/factory'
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

export const postGroupGroupIdAuditHandler = defineHandler({
  param: z.object({ groupId: z.string() }),
  query: z.object({
    from: z.string().exactOptional(),
    to: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    sortOrder: z.string().exactOptional(),
  }),
  json: z
    .object({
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
    .meta({ examples: [{ filters: { event: 'api.access', excludeEvent: 'api.access' } }] }),
})

export const getGroupGroupIdMembersHandler = defineHandler({
  param: z.object({ groupId: z.string() }),
})

export const postGroupGroupIdOrgOrgIdMembersHandler = defineHandler({
  param: z.object({ groupId: z.string(), orgId: z.string() }),
  json: z
    .object({
      role: z
        .string()
        .meta({ description: 'The role of the user, "admin" or "collaborator".' })
        .exactOptional(),
      userId: z.string().meta({ description: 'The id of the user.' }).exactOptional(),
    })
    .meta({ examples: [{ role: '', userId: '' }] }),
})

export const getGroupGroupIdOrgsHandler = defineHandler({
  param: z.object({ groupId: z.string() }),
  query: z.object({
    perPage: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(100)
      .exactOptional(),
    page: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    name: z.string().exactOptional(),
  }),
})

export const getGroupGroupIdRolesHandler = defineHandler({
  param: z.object({ groupId: z.string() }),
})

export const getGroupGroupIdSettingsHandler = defineHandler({
  param: z.object({ groupId: z.string() }),
})

export const putGroupGroupIdSettingsHandler = defineHandler({
  param: z.object({ groupId: z.string() }),
})

export const getGroupGroupIdTagsHandler = defineHandler({
  param: z.object({ groupId: z.string() }),
  query: z.object({
    perPage: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
  }),
})

export const postGroupGroupIdTagsDeleteHandler = defineHandler({
  param: z.object({ groupId: z.string() }),
  json: z
    .object({
      force: z
        .boolean()
        .meta({ description: 'force delete tag that has entities (default is `false`).' })
        .exactOptional(),
      key: z.string().meta({ description: 'Valid tag key.' }).exactOptional(),
      value: z.string().meta({ description: 'Valid tag value.' }).exactOptional(),
    })
    .meta({ examples: [{ force: false, key: '', value: '' }] }),
})

export const postMonitorDepGraphHandler = defineHandler({
  query: z.object({ org: z.string().exactOptional() }),
  json: z
    .object({
      depGraph: z
        .object({
          graph: z
            .object({
              nodes: z.array(z.any()).meta({ description: 'Array of node objects.' }),
              rootNodeId: z
                .string()
                .meta({
                  description:
                    'Root node id. Note the root node name is used as your project name.',
                }),
            })
            .meta({
              description:
                'Graph object references each pkg and how they depend on each other through the deps property.',
            }),
          pkgManager: z
            .object({
              name: z.string().meta({ description: 'Package manager name.' }),
              repositories: z
                .array(z.any())
                .meta({
                  description:
                    'A list of package repositories (i.e. maven-central, or npm) that defaults to the canonical package registry for the given package manager.',
                })
                .exactOptional(),
            })
            .meta({ description: 'Package manager information.' }),
          pkgs: z.array(z.any()).meta({ description: 'Array of package dependencies.' }),
          schemaVersion: z.string().meta({ description: 'Snyk DepGraph library schema version.' }),
        })
        .meta({
          description:
            'A [DepGraph data object](https://github.com/snyk/dep-graph#depgraphdata) defining all packages and their relationships.',
        }),
      meta: z
        .object({
          targetFramework: z
            .string()
            .meta({
              description:
                'Required for a NuGet or Paket DepGraph only. Specify the target framework in your project file using Target Framework Monikers (TFMs). For example, netstandard1.0, netcoreapp1.0 or net452. Test each framework separately if you have multiple defined.',
            })
            .exactOptional(),
        })
        .meta({ description: 'Project metadata' })
        .exactOptional(),
    })
    .meta({
      examples: [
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
})

export const postOrgHandler = defineHandler({
  json: z
    .object({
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
    .meta({
      examples: [
        {
          groupId: '4a18d42f-0706-4ad0-b127-24078731fbed',
          name: 'new-org',
          sourceOrgId: '6b4a3261-b68f-43a0-9218-1f082e77f879',
        },
      ],
    }),
})

export const deleteOrgOrgIdHandler = defineHandler({ param: z.object({ orgId: z.string() }) })

export const postOrgOrgIdAuditHandler = defineHandler({
  param: z.object({ orgId: z.string() }),
  query: z.object({
    from: z.string().exactOptional(),
    to: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    sortOrder: z.string().exactOptional(),
  }),
  json: z
    .object({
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
    .meta({ examples: [{ filters: { event: 'api.access', excludeEvent: 'api.access' } }] }),
})

export const postOrgOrgIdDependenciesHandler = defineHandler({
  param: z.object({ orgId: z.string() }),
  query: z.object({
    sortBy: z
      .enum(['projects', 'dependency', 'severity', 'dependenciesWithIssues'])
      .default('dependency')
      .exactOptional(),
    order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
    page: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(1)
      .exactOptional(),
    perPage: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(20)
      .exactOptional(),
  }),
  json: z
    .object({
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
            .any()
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
            .any()
            .meta({ description: 'The list of license IDs to filter the results by' })
            .exactOptional(),
          projects: z
            .any()
            .meta({ description: 'The list of project IDs to filter the results by' })
            .exactOptional(),
          severity: z
            .array(z.any())
            .meta({ description: 'The severities to filter the results by' })
            .exactOptional(),
        })
        .exactOptional(),
    })
    .meta({
      examples: [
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
})

export const getOrgOrgIdEntitlementEntitlementKeyHandler = defineHandler({
  param: z.object({
    orgId: z.string(),
    entitlementKey: z.enum(['licenses', 'reports', 'fullVulnDB']),
  }),
})

export const getOrgOrgIdEntitlementsHandler = defineHandler({
  param: z.object({ orgId: z.string() }),
})

export const getOrgOrgIdIntegrationsHandler = defineHandler({
  param: z.object({ orgId: z.string() }),
})

export const postOrgOrgIdIntegrationsHandler = defineHandler({
  param: z.object({ orgId: z.string() }),
  json: z.union([
    z
      .object({
        credentials: z
          .xor([
            z.object({
              AcrCredentials: z
                .object({
                  password: z.string(),
                  registryBase: z.string().meta({ description: 'e.g.: `name.azurecr.io`' }),
                  username: z.string(),
                })
                .exactOptional(),
            }),
            z.object({
              ArtifactoryCrCredentials: z
                .object({
                  password: z.string(),
                  registryBase: z.string().meta({ description: 'e.g.: `name.jfrog.io`' }),
                  username: z.string(),
                })
                .exactOptional(),
            }),
            z.object({
              AzureReposCredentials: z
                .object({ url: z.string(), username: z.string() })
                .exactOptional(),
            }),
            z.object({
              BitbucketCloudCredentials: z
                .object({ password: z.string(), username: z.string() })
                .exactOptional(),
            }),
            z.object({
              BitbucketServerCredentials: z
                .object({ password: z.string(), url: z.string(), username: z.string() })
                .exactOptional(),
            }),
            z.object({
              DigitalOceanCrCredentials: z
                .object({ token: z.string().meta({ description: 'Personal Access Token' }) })
                .exactOptional(),
            }),
            z.object({
              DockerHubCredentials: z
                .object({
                  password: z.string().meta({ description: 'Access Token' }),
                  username: z.string(),
                })
                .exactOptional(),
            }),
            z.object({
              EcrCredentials: z
                .object({
                  region: z.string().meta({ description: 'e.g.: `eu-west-3`' }),
                  roleArn: z
                    .string()
                    .meta({ description: 'e.g.: `arn:aws:iam::<account-id>:role/<newRole>`' }),
                })
                .exactOptional(),
            }),
            z.object({
              GcrCredentials: z
                .object({
                  password: z.string().meta({ description: 'JSON key file' }),
                  registryBase: z
                    .string()
                    .meta({
                      description: 'e.g.: `gcr.io`, `us.gcr.io`, `eu.gcr.io`, `asia.gcr.io`',
                    }),
                })
                .exactOptional(),
            }),
            z.object({ GitHubCredentials: z.object({ token: z.string() }).exactOptional() }),
            z.object({
              GitHubCrCredentials: z
                .object({
                  password: z.string(),
                  registryBase: z.string().meta({ description: 'e.g.: `ghcr.io`' }),
                  username: z.string(),
                })
                .exactOptional(),
            }),
            z.object({
              GitHubEnterpriseCredentials: z
                .object({ token: z.string(), url: z.string() })
                .exactOptional(),
            }),
            z.object({
              GitLabCredentials: z
                .object({
                  token: z.string(),
                  url: z
                    .string()
                    .meta({ description: 'for self-hosted GitLab only' })
                    .exactOptional(),
                })
                .exactOptional(),
            }),
            z.object({
              GitLabCrCredentials: z
                .object({
                  password: z.string(),
                  registryBase: z.string().meta({ description: 'e.g.: `your.gitlab.host`' }),
                  username: z.string(),
                })
                .exactOptional(),
            }),
            z.object({
              GoogleArtifactCrCredentials: z
                .object({
                  password: z.string().meta({ description: 'JSON key file' }),
                  registryBase: z
                    .string()
                    .meta({
                      description: 'e.g.: `us-east1-docker.pkg.dev`, `europe-west1-docker.pkg.dev`',
                    }),
                })
                .exactOptional(),
            }),
            z.object({
              HarborCrCredentials: z
                .object({
                  password: z.string(),
                  registryBase: z.string().meta({ description: 'e.g.: `your.harbor.host`' }),
                  username: z.string(),
                })
                .exactOptional(),
            }),
            z.object({
              NexusCrCredentials: z
                .object({
                  password: z.string(),
                  registryBase: z.string().meta({ description: 'e.g.: `your.nexus.host`' }),
                  username: z.string(),
                })
                .exactOptional(),
            }),
            z.object({
              QuayCrCredentials: z
                .object({
                  password: z.string(),
                  registryBase: z
                    .string()
                    .meta({ description: 'e.g.: `quay.io`, `your.quay.host`' }),
                  username: z.string(),
                })
                .exactOptional(),
            }),
          ])
          .meta({ description: 'credentials for given integration' }),
        type: z
          .enum([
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
          .meta({ description: 'integration type' }),
      })
      .meta({ examples: [{ credentials: { token: 'GITHUB_TOKEN' }, type: 'github' }] }),
    z
      .object({
        broker: z
          .object({ enabled: z.boolean().exactOptional() })
          .meta({ description: 'brokered integration settings' }),
        type: z
          .enum([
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
          .meta({ description: 'integration type' }),
      })
      .meta({ examples: [{ broker: { enabled: true }, type: 'bitbucket-server' }] }),
  ]),
})

export const putOrgOrgIdIntegrationsIntegrationIdHandler = defineHandler({
  param: z.object({ orgId: z.string(), integrationId: z.string() }),
  json: z.union([
    z
      .object({
        broker: z
          .object({ enabled: z.boolean().exactOptional() })
          .meta({ description: 'brokered integration settings' }),
        type: z
          .enum([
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
          .meta({ description: 'integration type' }),
      })
      .meta({ examples: [{ broker: { enabled: true }, type: 'github' }] }),
    z
      .object({
        credentials: z
          .xor([
            z.object({
              AcrCredentials: z
                .object({
                  password: z.string(),
                  registryBase: z.string().meta({ description: 'e.g.: `name.azurecr.io`' }),
                  username: z.string(),
                })
                .exactOptional(),
            }),
            z.object({
              ArtifactoryCrCredentials: z
                .object({
                  password: z.string(),
                  registryBase: z.string().meta({ description: 'e.g.: `name.jfrog.io`' }),
                  username: z.string(),
                })
                .exactOptional(),
            }),
            z.object({
              AzureReposCredentials: z
                .object({ url: z.string(), username: z.string() })
                .exactOptional(),
            }),
            z.object({
              BitbucketCloudCredentials: z
                .object({ password: z.string(), username: z.string() })
                .exactOptional(),
            }),
            z.object({
              BitbucketServerCredentials: z
                .object({ password: z.string(), url: z.string(), username: z.string() })
                .exactOptional(),
            }),
            z.object({
              DigitalOceanCrCredentials: z
                .object({ token: z.string().meta({ description: 'Personal Access Token' }) })
                .exactOptional(),
            }),
            z.object({
              DockerHubCredentials: z
                .object({
                  password: z.string().meta({ description: 'Access Token' }),
                  username: z.string(),
                })
                .exactOptional(),
            }),
            z.object({
              EcrCredentials: z
                .object({
                  region: z.string().meta({ description: 'e.g.: `eu-west-3`' }),
                  roleArn: z
                    .string()
                    .meta({ description: 'e.g.: `arn:aws:iam::<account-id>:role/<newRole>`' }),
                })
                .exactOptional(),
            }),
            z.object({
              GcrCredentials: z
                .object({
                  password: z.string().meta({ description: 'JSON key file' }),
                  registryBase: z
                    .string()
                    .meta({
                      description: 'e.g.: `gcr.io`, `us.gcr.io`, `eu.gcr.io`, `asia.gcr.io`',
                    }),
                })
                .exactOptional(),
            }),
            z.object({ GitHubCredentials: z.object({ token: z.string() }).exactOptional() }),
            z.object({
              GitHubCrCredentials: z
                .object({
                  password: z.string(),
                  registryBase: z.string().meta({ description: 'e.g.: `ghcr.io`' }),
                  username: z.string(),
                })
                .exactOptional(),
            }),
            z.object({
              GitHubEnterpriseCredentials: z
                .object({ token: z.string(), url: z.string() })
                .exactOptional(),
            }),
            z.object({
              GitLabCredentials: z
                .object({
                  token: z.string(),
                  url: z
                    .string()
                    .meta({ description: 'for self-hosted GitLab only' })
                    .exactOptional(),
                })
                .exactOptional(),
            }),
            z.object({
              GitLabCrCredentials: z
                .object({
                  password: z.string(),
                  registryBase: z.string().meta({ description: 'e.g.: `your.gitlab.host`' }),
                  username: z.string(),
                })
                .exactOptional(),
            }),
            z.object({
              GoogleArtifactCrCredentials: z
                .object({
                  password: z.string().meta({ description: 'JSON key file' }),
                  registryBase: z
                    .string()
                    .meta({
                      description: 'e.g.: `us-east1-docker.pkg.dev`, `europe-west1-docker.pkg.dev`',
                    }),
                })
                .exactOptional(),
            }),
            z.object({
              HarborCrCredentials: z
                .object({
                  password: z.string(),
                  registryBase: z.string().meta({ description: 'e.g.: `your.harbor.host`' }),
                  username: z.string(),
                })
                .exactOptional(),
            }),
            z.object({
              NexusCrCredentials: z
                .object({
                  password: z.string(),
                  registryBase: z.string().meta({ description: 'e.g.: `your.nexus.host`' }),
                  username: z.string(),
                })
                .exactOptional(),
            }),
            z.object({
              QuayCrCredentials: z
                .object({
                  password: z.string(),
                  registryBase: z
                    .string()
                    .meta({ description: 'e.g.: `quay.io`, `your.quay.host`' }),
                  username: z.string(),
                })
                .exactOptional(),
            }),
          ])
          .meta({ description: 'credentials for given integration' }),
        type: z
          .enum([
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
          .meta({ description: 'integration type' }),
      })
      .meta({ examples: [{ credentials: { token: 'GITLAB_TOKEN' }, type: 'gitlab' }] }),
    z
      .object({
        broker: z
          .object({ enabled: z.boolean().exactOptional() })
          .meta({ description: 'brokered integration settings' }),
        credentials: z
          .xor([
            z.object({
              AcrCredentials: z
                .object({
                  password: z.string(),
                  registryBase: z.string().meta({ description: 'e.g.: `name.azurecr.io`' }),
                  username: z.string(),
                })
                .exactOptional(),
            }),
            z.object({
              ArtifactoryCrCredentials: z
                .object({
                  password: z.string(),
                  registryBase: z.string().meta({ description: 'e.g.: `name.jfrog.io`' }),
                  username: z.string(),
                })
                .exactOptional(),
            }),
            z.object({
              AzureReposCredentials: z
                .object({ url: z.string(), username: z.string() })
                .exactOptional(),
            }),
            z.object({
              BitbucketCloudCredentials: z
                .object({ password: z.string(), username: z.string() })
                .exactOptional(),
            }),
            z.object({
              BitbucketServerCredentials: z
                .object({ password: z.string(), url: z.string(), username: z.string() })
                .exactOptional(),
            }),
            z.object({
              DigitalOceanCrCredentials: z
                .object({ token: z.string().meta({ description: 'Personal Access Token' }) })
                .exactOptional(),
            }),
            z.object({
              DockerHubCredentials: z
                .object({
                  password: z.string().meta({ description: 'Access Token' }),
                  username: z.string(),
                })
                .exactOptional(),
            }),
            z.object({
              EcrCredentials: z
                .object({
                  region: z.string().meta({ description: 'e.g.: `eu-west-3`' }),
                  roleArn: z
                    .string()
                    .meta({ description: 'e.g.: `arn:aws:iam::<account-id>:role/<newRole>`' }),
                })
                .exactOptional(),
            }),
            z.object({
              GcrCredentials: z
                .object({
                  password: z.string().meta({ description: 'JSON key file' }),
                  registryBase: z
                    .string()
                    .meta({
                      description: 'e.g.: `gcr.io`, `us.gcr.io`, `eu.gcr.io`, `asia.gcr.io`',
                    }),
                })
                .exactOptional(),
            }),
            z.object({ GitHubCredentials: z.object({ token: z.string() }).exactOptional() }),
            z.object({
              GitHubCrCredentials: z
                .object({
                  password: z.string(),
                  registryBase: z.string().meta({ description: 'e.g.: `ghcr.io`' }),
                  username: z.string(),
                })
                .exactOptional(),
            }),
            z.object({
              GitHubEnterpriseCredentials: z
                .object({ token: z.string(), url: z.string() })
                .exactOptional(),
            }),
            z.object({
              GitLabCredentials: z
                .object({
                  token: z.string(),
                  url: z
                    .string()
                    .meta({ description: 'for self-hosted GitLab only' })
                    .exactOptional(),
                })
                .exactOptional(),
            }),
            z.object({
              GitLabCrCredentials: z
                .object({
                  password: z.string(),
                  registryBase: z.string().meta({ description: 'e.g.: `your.gitlab.host`' }),
                  username: z.string(),
                })
                .exactOptional(),
            }),
            z.object({
              GoogleArtifactCrCredentials: z
                .object({
                  password: z.string().meta({ description: 'JSON key file' }),
                  registryBase: z
                    .string()
                    .meta({
                      description: 'e.g.: `us-east1-docker.pkg.dev`, `europe-west1-docker.pkg.dev`',
                    }),
                })
                .exactOptional(),
            }),
            z.object({
              HarborCrCredentials: z
                .object({
                  password: z.string(),
                  registryBase: z.string().meta({ description: 'e.g.: `your.harbor.host`' }),
                  username: z.string(),
                })
                .exactOptional(),
            }),
            z.object({
              NexusCrCredentials: z
                .object({
                  password: z.string(),
                  registryBase: z.string().meta({ description: 'e.g.: `your.nexus.host`' }),
                  username: z.string(),
                })
                .exactOptional(),
            }),
            z.object({
              QuayCrCredentials: z
                .object({
                  password: z.string(),
                  registryBase: z
                    .string()
                    .meta({ description: 'e.g.: `quay.io`, `your.quay.host`' }),
                  username: z.string(),
                })
                .exactOptional(),
            }),
          ])
          .meta({ description: 'credentials for given integration' }),
        type: z
          .enum([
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
          .meta({ description: 'integration type' }),
      })
      .meta({
        examples: [
          { broker: { enabled: false }, credentials: { token: 'GITHUB_TOKEN' }, type: 'github' },
        ],
      }),
  ]),
})

export const deleteOrgOrgIdIntegrationsIntegrationIdAuthenticationHandler = defineHandler({
  param: z.object({ orgId: z.string(), integrationId: z.string() }),
})

export const postOrgOrgIdIntegrationsIntegrationIdAuthenticationProvisionTokenHandler =
  defineHandler({ param: z.object({ orgId: z.string(), integrationId: z.string() }) })

export const postOrgOrgIdIntegrationsIntegrationIdAuthenticationSwitchTokenHandler = defineHandler({
  param: z.object({ orgId: z.string(), integrationId: z.string() }),
})

export const postOrgOrgIdIntegrationsIntegrationIdCloneHandler = defineHandler({
  param: z.object({ orgId: z.string(), integrationId: z.string() }),
  json: z
    .object({
      destinationOrgPublicId: z
        .string()
        .meta({
          description:
            'The organization public ID. The `API_KEY` must have access to this organization.',
        }),
    })
    .meta({ examples: [{ destinationOrgPublicId: '9a3e5d90-b782-468a-a042-9a2073736f0b1' }] }),
})

export const postOrgOrgIdIntegrationsIntegrationIdImportHandler = defineHandler({
  param: z.object({ orgId: z.string(), integrationId: z.string() }),
  json: z.union([
    z
      .object({
        exclusionGlobs: z
          .string()
          .meta({
            description:
              'a comma-separated list of up to 10 folder names to exclude from scanning (each folder name must not exceed 100 characters). If not specified, it will default to "fixtures, tests, \\_\\_tests\\_\\_, node_modules". If an empty string is provided - no folders will be excluded. This attribute is only respected with Open Source and Container scan targets.',
          })
          .exactOptional(),
        files: z.array(z.any()).meta({ description: 'an array of file objects' }).exactOptional(),
        target: z
          .object({
            branch: z
              .string()
              .meta({
                description:
                  'default branch of the repo (Please contact support if you want to import a non default repo branch)',
              }),
            name: z.string().meta({ description: 'name of the repo' }),
            owner: z
              .string()
              .meta({
                description:
                  'for Github: account owner of the repository; for Azure Repos, this is `Project ID`; for Bitbucket Cloud, this is the `Workspace ID`',
              }),
          })
          .exactOptional(),
      })
      .meta({
        examples: [
          {
            files: [{ path: 'example/package.json' }],
            target: { branch: 'main', name: 'goof', owner: 'org-security' },
          },
        ],
      }),
    z
      .object({
        exclusionGlobs: z
          .string()
          .meta({
            description:
              'a comma-separated list of up to 10 folder names to exclude from scanning. If not specified, it will default to "fixtures, tests, \\_\\_tests\\_\\_, node_modules". If an empty string is provided - no folders will be excluded. This attribute is only respected with Open Source and Container scan targets.',
          })
          .exactOptional(),
        files: z.array(z.any()).meta({ description: 'an array of file objects' }).exactOptional(),
        target: z
          .object({
            branch: z.string().meta({ description: 'repo branch' }),
            id: z.number().meta({ description: 'id of the repo' }),
          })
          .exactOptional(),
      })
      .meta({
        examples: [
          { files: [{ path: 'example/package.json' }], target: { branch: 'develop', id: 11 } },
        ],
      }),
    z
      .object({
        exclusionGlobs: z
          .string()
          .meta({
            description:
              'a comma-separated list of up to 10 folder names to exclude from scanning. If not specified, it will default to "fixtures, tests, \\_\\_tests\\_\\_, node_modules". If an empty string is provided - no folders will be excluded. This attribute is only respected with Open Source and Container scan targets.',
          })
          .exactOptional(),
        files: z.array(z.any()).meta({ description: 'an array of file objects' }).exactOptional(),
        target: z
          .object({
            branch: z.string().meta({ description: 'target branch name' }).exactOptional(),
            name: z.string().meta({ description: 'custom name for the project' }).exactOptional(),
            projectKey: z.string().meta({ description: 'project key' }),
            repoSlug: z.string().meta({ description: 'slug of the repo' }),
          })
          .exactOptional(),
      })
      .meta({
        examples: [
          {
            files: [{ path: 'example/package.json' }],
            target: { projectKey: 'SNYK_REPOS', repoSlug: 'test' },
          },
        ],
      }),
    z
      .object({
        files: z.array(z.any()).meta({ description: 'an array of file objects' }).exactOptional(),
        target: z
          .object({
            appId: z.string().meta({ description: 'ID of the app' }),
            slugId: z.string().meta({ description: 'ID of the slug' }),
          })
          .exactOptional(),
      })
      .meta({ examples: [{ files: [{ path: '' }], target: { appId: '', slugId: '' } }] }),
    z
      .object({
        files: z.array(z.any()).meta({ description: 'an array of file objects' }).exactOptional(),
        target: z
          .object({ functionId: z.string().meta({ description: 'ID of the app' }) })
          .exactOptional(),
      })
      .meta({ examples: [{ files: [{ path: '' }], target: { functionId: '' } }] }),
    z
      .object({
        files: z.array(z.any()).meta({ description: 'an array of file objects' }).exactOptional(),
        target: z
          .object({ appId: z.string().meta({ description: 'ID of the app' }) })
          .exactOptional(),
      })
      .meta({ examples: [{ files: [{ path: '' }], target: { appId: '' } }] }),
    z
      .object({
        target: z
          .object({
            name: z
              .string()
              .meta({ description: 'image name including tag prefixed by organization name' }),
          })
          .exactOptional(),
      })
      .meta({ examples: [{ target: { name: 'organization/repository:tag' } }] }),
    z
      .object({
        target: z
          .object({ name: z.string().meta({ description: 'image name including tag' }) })
          .exactOptional(),
      })
      .meta({ examples: [{ target: { name: 'repository:tag' } }] }),
    z
      .object({
        target: z
          .object({
            name: z
              .string()
              .meta({
                description: 'image name including tag prefixed by project id or project name',
              }),
          })
          .exactOptional(),
      })
      .meta({ examples: [{ target: { name: 'project/repository:tag' } }] }),
  ]),
})

export const getOrgOrgIdIntegrationsIntegrationIdImportJobIdHandler = defineHandler({
  param: z.object({ orgId: z.string(), integrationId: z.string(), jobId: z.string() }),
})

export const getOrgOrgIdIntegrationsIntegrationIdSettingsHandler = defineHandler({
  param: z.object({ orgId: z.string(), integrationId: z.string() }),
})

export const putOrgOrgIdIntegrationsIntegrationIdSettingsHandler = defineHandler({
  param: z.object({ orgId: z.string(), integrationId: z.string() }),
  json: z
    .object({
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
      pullRequestAssignment: z
        .object({
          assignees: z
            .array(z.any())
            .meta({
              description:
                "an array of usernames that have contributed to the organization's project(s).",
            })
            .exactOptional(),
          enabled: z
            .boolean()
            .meta({
              description: "if the organization's project(s) will assign Snyk pull requests.",
            })
            .exactOptional(),
          type: z
            .enum(['auto', 'manual'])
            .meta({
              description: 'a string representing the type of assignment your projects require.',
            })
            .exactOptional(),
        })
        .meta({ description: 'assign Snyk pull requests' })
        .exactOptional(),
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
    .meta({
      examples: [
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
})

export const getOrgOrgIdIntegrationsTypeHandler = defineHandler({
  param: z.object({ orgId: z.string(), type: z.string() }),
})

export const postOrgOrgIdInviteHandler = defineHandler({
  param: z.object({ orgId: z.string() }),
  json: z
    .object({
      email: z.string().meta({ description: 'The email of the user.' }).exactOptional(),
      isAdmin: z
        .boolean()
        .meta({ description: '(optional) Set the role as admin.' })
        .exactOptional(),
    })
    .meta({ examples: [{ email: '' }] }),
})

export const postOrgOrgIdLicensesHandler = defineHandler({
  param: z.object({ orgId: z.string() }),
  query: z.object({
    sortBy: z
      .enum(['license', 'dependencies', 'projects', 'severity'])
      .default('license')
      .exactOptional(),
    order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
  }),
  json: z
    .object({
      filters: z
        .object({
          dependencies: z
            .any()
            .meta({ description: 'The list of dependency IDs to filter the results by' })
            .exactOptional(),
          languages: z
            .array(z.any())
            .meta({ description: 'The type of languages to filter the results by' })
            .exactOptional(),
          licenses: z
            .any()
            .meta({ description: 'The list of license IDs to filter the results by' })
            .exactOptional(),
          projects: z
            .any()
            .meta({ description: 'The list of project IDs to filter the results by' })
            .exactOptional(),
          severity: z
            .array(z.any())
            .meta({ description: 'The severities to filter the results by' })
            .exactOptional(),
        })
        .exactOptional(),
    })
    .meta({
      examples: [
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
})

export const getOrgOrgIdMembersHandler = defineHandler({
  param: z.object({ orgId: z.string() }),
  query: z.object({ includeGroupAdmins: z.stringbool().default(false).exactOptional() }),
})

export const putOrgOrgIdMembersUpdateUserIdHandler = defineHandler({
  param: z.object({ orgId: z.string(), userId: z.string() }),
  json: z
    .object({
      rolePublicId: z
        .string()
        .meta({ description: 'The new role public ID to update the user to.' })
        .exactOptional(),
    })
    .meta({ examples: [{ rolePublicId: '' }] }),
})

export const putOrgOrgIdMembersUserIdHandler = defineHandler({
  param: z.object({ orgId: z.string(), userId: z.string() }),
  json: z
    .object({
      role: z
        .string()
        .meta({ description: 'The new role of the user, "admin" or "collaborator".' })
        .exactOptional(),
    })
    .meta({ examples: [{ role: '' }] }),
})

export const deleteOrgOrgIdMembersUserIdHandler = defineHandler({
  param: z.object({ orgId: z.string(), userId: z.string() }),
})

export const getOrgOrgIdNotificationSettingsHandler = defineHandler({
  param: z.object({ orgId: z.string() }),
})

export const putOrgOrgIdNotificationSettingsHandler = defineHandler({
  param: z.object({ orgId: z.string() }),
  json: z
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
          'new-issues-remediations': { enabled: true, issueSeverity: 'high', issueType: 'vuln' },
          'project-imported': { enabled: true },
          'test-limit': { enabled: true },
          'weekly-report': { enabled: true },
        },
      ],
    }),
})

export const getOrgOrgIdProjectProjectIdHandler = defineHandler({
  param: z.object({ orgId: z.string(), projectId: z.string() }),
})

export const putOrgOrgIdProjectProjectIdHandler = defineHandler({
  param: z.object({ orgId: z.string(), projectId: z.string() }),
  json: z
    .object({
      branch: z
        .string()
        .meta({ description: 'The branch that this project should be monitoring' })
        .exactOptional(),
      owner: z
        .object({
          id: z
            .string()
            .meta({ description: 'A user to assign as the project owner.' })
            .exactOptional(),
        })
        .meta({
          description:
            'Set to `null` to remove all ownership. User must be a member of the same organization as the project.',
        })
        .exactOptional(),
    })
    .meta({
      examples: [{ branch: 'main', owner: { id: '1acd4d09-5602-4d04-9640-045fe928aaea' } }],
    }),
})

export const deleteOrgOrgIdProjectProjectIdHandler = defineHandler({
  param: z.object({ orgId: z.string(), projectId: z.string() }),
})

export const postOrgOrgIdProjectProjectIdActivateHandler = defineHandler({
  param: z.object({ orgId: z.string(), projectId: z.string() }),
})

export const postOrgOrgIdProjectProjectIdAggregatedIssuesHandler = defineHandler({
  param: z.object({ orgId: z.string(), projectId: z.string() }),
  json: z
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
    .meta({ examples: [{ includeDescription: false, includeIntroducedThrough: false }] }),
})

export const postOrgOrgIdProjectProjectIdAttributesHandler = defineHandler({
  param: z.object({ orgId: z.string(), projectId: z.string() }),
  json: z
    .object({
      criticality: z.array(z.any()).exactOptional(),
      environment: z.array(z.any()).exactOptional(),
      lifecycle: z.array(z.any()).exactOptional(),
    })
    .meta({
      examples: [{ criticality: ['high'], environment: ['backend'], lifecycle: ['development'] }],
    }),
})

export const postOrgOrgIdProjectProjectIdDeactivateHandler = defineHandler({
  param: z.object({ orgId: z.string(), projectId: z.string() }),
})

export const getOrgOrgIdProjectProjectIdDepGraphHandler = defineHandler({
  param: z.object({ orgId: z.string(), projectId: z.string() }),
})

export const postOrgOrgIdProjectProjectIdHistoryHandler = defineHandler({
  param: z.object({ orgId: z.string(), projectId: z.string() }),
  query: z.object({
    perPage: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
  }),
  json: z
    .object({
      filters: z
        .object({
          imageId: z
            .string()
            .meta({ description: 'For container projects, filter by the ID of the image' })
            .exactOptional(),
        })
        .exactOptional(),
    })
    .meta({
      examples: [
        {
          filters: {
            imageId: 'sha256:a368cbcfa6789bc347345f6d78902afe138b62ff5373d2aa5f37120277c90a67',
          },
        },
      ],
    }),
})

export const postOrgOrgIdProjectProjectIdHistorySnapshotIdAggregatedIssuesHandler = defineHandler({
  param: z.object({ orgId: z.string(), projectId: z.string(), snapshotId: z.string() }),
  json: z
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
    .meta({ examples: [{ includeDescription: false, includeIntroducedThrough: false }] }),
})

export const getOrgOrgIdProjectProjectIdHistorySnapshotIdIssueIssueIdPathsHandler = defineHandler({
  param: z.object({
    orgId: z.string(),
    projectId: z.string(),
    snapshotId: z.string(),
    issueId: z.string(),
  }),
  query: z.object({
    perPage: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(100)
      .exactOptional(),
    page: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(1)
      .exactOptional(),
  }),
})

export const getOrgOrgIdProjectProjectIdIgnoreIssueIdHandler = defineHandler({
  param: z.object({ orgId: z.string(), projectId: z.string(), issueId: z.string() }),
})

export const putOrgOrgIdProjectProjectIdIgnoreIssueIdHandler = defineHandler({
  param: z.object({ orgId: z.string(), projectId: z.string(), issueId: z.string() }),
})

export const postOrgOrgIdProjectProjectIdIgnoreIssueIdHandler = defineHandler({
  param: z.object({ orgId: z.string(), projectId: z.string(), issueId: z.string() }),
  json: z
    .object({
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
    .meta({
      examples: [
        {
          disregardIfFixable: false,
          expires: '',
          ignorePath: '',
          reason: '',
          reasonType: 'not-vulnerable',
        },
      ],
    }),
})

export const deleteOrgOrgIdProjectProjectIdIgnoreIssueIdHandler = defineHandler({
  param: z.object({ orgId: z.string(), projectId: z.string(), issueId: z.string() }),
})

export const getOrgOrgIdProjectProjectIdIgnoresHandler = defineHandler({
  param: z.object({ orgId: z.string(), projectId: z.string() }),
})

export const postOrgOrgIdProjectProjectIdIssueIssueIdJiraIssueHandler = defineHandler({
  param: z.object({ issueId: z.string(), orgId: z.string(), projectId: z.string() }),
  json: z
    .object({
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
    .meta({ examples: [{ fields: { issuetype: {}, project: {}, summary: '' } }] }),
})

export const getOrgOrgIdProjectProjectIdIssueIssueIdPathsHandler = defineHandler({
  param: z.object({ orgId: z.string(), projectId: z.string(), issueId: z.string() }),
  query: z.object({
    snapshotId: z.string().default('latest').exactOptional(),
    perPage: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(100)
      .exactOptional(),
    page: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(1)
      .exactOptional(),
  }),
})

export const getOrgOrgIdProjectProjectIdJiraIssuesHandler = defineHandler({
  param: z.object({ orgId: z.string(), projectId: z.string() }),
})

export const putOrgOrgIdProjectProjectIdMoveHandler = defineHandler({
  param: z.object({ orgId: z.string(), projectId: z.string() }),
  json: z
    .object({
      targetOrgId: z
        .string()
        .meta({
          description:
            'The ID of the organization that the project should be moved to. The API_KEY must have group admin permissions. If the project is moved to a new group, a personal level API key is needed.',
        })
        .exactOptional(),
    })
    .meta({ examples: [{ targetOrgId: '4a18d42f-0706-4ad0-b127-24078731fbed' }] }),
})

export const getOrgOrgIdProjectProjectIdSettingsHandler = defineHandler({
  param: z.object({ orgId: z.string(), projectId: z.string() }),
})

export const putOrgOrgIdProjectProjectIdSettingsHandler = defineHandler({
  param: z.object({ orgId: z.string(), projectId: z.string() }),
  json: z
    .object({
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
      autoRemediationPrs: z
        .object({
          backlogPrsEnabled: z
            .boolean()
            .meta({
              description:
                'If true, allows automatic remediation of newly identified issues, or older issues where a fix has been identified',
            })
            .exactOptional(),
          freshPrsEnabled: z
            .boolean()
            .meta({
              description: 'If true, allows automatic remediation of prioritized backlog issues',
            })
            .exactOptional(),
          usePatchRemediation: z
            .boolean()
            .meta({ description: 'If true, allows using patched remediation' })
            .exactOptional(),
        })
        .meta({ description: 'Defines automatic remediation policies' })
        .exactOptional(),
      pullRequestAssignment: z
        .object({
          assignees: z
            .array(z.any())
            .meta({
              description:
                "an array of usernames that have contributed to the organization's project(s).",
            })
            .exactOptional(),
          enabled: z
            .boolean()
            .meta({
              description: "if the organization's project(s) will assign Snyk pull requests.",
            })
            .exactOptional(),
          type: z
            .enum(['auto', 'manual'])
            .meta({
              description: 'a string representing the type of assignment your projects require.',
            })
            .exactOptional(),
        })
        .meta({ description: 'assign Snyk pull requests' })
        .exactOptional(),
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
    .meta({
      examples: [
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
})

export const deleteOrgOrgIdProjectProjectIdSettingsHandler = defineHandler({
  param: z.object({ orgId: z.string(), projectId: z.string() }),
})

export const postOrgOrgIdProjectProjectIdTagsHandler = defineHandler({
  param: z.object({ orgId: z.string(), projectId: z.string() }),
  json: z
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
})

export const postOrgOrgIdProjectProjectIdTagsRemoveHandler = defineHandler({
  param: z.object({ orgId: z.string(), projectId: z.string() }),
  json: z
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
})

export const postOrgOrgIdProjectsHandler = defineHandler({
  param: z.object({ orgId: z.string() }),
  json: z
    .object({
      filters: z
        .object({
          attributes: z
            .object({
              criticality: z.array(z.any()).exactOptional(),
              environment: z.array(z.any()).exactOptional(),
              lifecycle: z.array(z.any()).exactOptional(),
            })
            .meta({
              description:
                'When you filter by multiple values on a single attribute, you will return projects that have been assigned one or more of the values in the filter.\n\nWhen you filter by multiple attributes, you will return projects which have been assigned values of both attributes in the filter.',
            })
            .exactOptional(),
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
              description:
                'If supplied, only projects that exactly match this origin will be returned',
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
              description:
                'If supplied, only projects that exactly match this type will be returned',
            })
            .exactOptional(),
        })
        .exactOptional(),
    })
    .meta({
      examples: [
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
})

export const getOrgOrgIdProvisionHandler = defineHandler({ param: z.object({ orgId: z.string() }) })

export const postOrgOrgIdProvisionHandler = defineHandler({
  param: z.object({ orgId: z.string() }),
  json: z
    .object({
      email: z.string().meta({ description: 'The email of the user.' }),
      role: z
        .string()
        .meta({
          description:
            'Deprecated. Name of the role to grant this user. Must be one of `ADMIN`, `COLLABORATOR`, or `RESTRICTED_COLLABORATOR`. This field is invalid if `rolePublicId` is supplied with the request.',
        })
        .exactOptional(),
      rolePublicId: z
        .string()
        .meta({ description: 'ID of the role to grant this user.' })
        .exactOptional(),
    })
    .meta({ examples: [{ email: '', role: '', rolePublicId: '' }] }),
})

export const deleteOrgOrgIdProvisionHandler = defineHandler({
  param: z.object({ orgId: z.string() }),
})

export const getOrgOrgIdSettingsHandler = defineHandler({ param: z.object({ orgId: z.string() }) })

export const putOrgOrgIdSettingsHandler = defineHandler({
  param: z.object({ orgId: z.string() }),
  json: z
    .object({
      requestAccess: z
        .object({
          enabled: z
            .boolean()
            .meta({ description: 'Whether requesting access to the organization is enabled.' }),
        })
        .meta({
          description:
            'Can only be updated if `API_KEY` has edit access to request access settings.',
        })
        .exactOptional(),
    })
    .meta({ examples: [{ requestAccess: { enabled: true } }] }),
})

export const getOrgOrgIdWebhooksHandler = defineHandler({ param: z.object({ orgId: z.string() }) })

export const postOrgOrgIdWebhooksHandler = defineHandler({
  param: z.object({ orgId: z.string() }),
  json: z.object({
    secret: z
      .string()
      .meta({
        description:
          'This is a password you create, that Snyk uses to sign our transports to you, so you be sure the notification is authentic. Your `secret` should: Be a random string with high entropy; Not be used for anything else; Only known to Snyk and your webhook transport consuming code;',
      })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description:
          'Webhooks can only be configured for URLs using the `https` protocol. `http` is not allowed.',
      })
      .exactOptional(),
  }),
})

export const getOrgOrgIdWebhooksWebhookIdHandler = defineHandler({
  param: z.object({ orgId: z.string(), webhookId: z.string() }),
})

export const deleteOrgOrgIdWebhooksWebhookIdHandler = defineHandler({
  param: z.object({ orgId: z.string(), webhookId: z.string() }),
})

export const postOrgOrgIdWebhooksWebhookIdPingHandler = defineHandler({
  param: z.object({ orgId: z.string(), webhookId: z.string() }),
})

export const getOrgsHandler = defineHandler({})

export const postReportingCountsIssuesHandler = defineHandler({
  query: z.object({
    from: z.string(),
    to: z.string(),
    groupBy: z.enum(['severity', 'fixable', 'project,[severity|fixable]']).exactOptional(),
  }),
  json: z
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
})

export const postReportingCountsIssuesLatestHandler = defineHandler({
  query: z.object({
    groupBy: z.enum(['severity', 'fixable', 'project,[severity|fixable]']).exactOptional(),
  }),
  json: z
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
})

export const postReportingCountsProjectsHandler = defineHandler({
  query: z.object({ from: z.string(), to: z.string() }),
  json: z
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
})

export const postReportingCountsProjectsLatestHandler = defineHandler({
  json: z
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
})

export const postReportingCountsTestsHandler = defineHandler({
  query: z.object({
    from: z.string(),
    to: z.string(),
    groupBy: z.enum(['isPrivate', 'issuesPrevented']).exactOptional(),
  }),
  json: z
    .object({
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
          orgs: z.any().meta({ description: 'The list of org IDs to filter the results by' }),
          projects: z
            .any()
            .meta({
              description:
                'The list of project IDs to filter issues by, max projects allowed is 1000',
            })
            .exactOptional(),
        })
        .exactOptional(),
    })
    .meta({
      examples: [{ filters: { isPrivate: false, issuesPrevented: false, orgs: [], projects: [] } }],
    }),
})

export const postReportingIssuesIndexHandler = defineHandler({
  query: z.object({
    from: z.string(),
    to: z.string(),
    page: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    perPage: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    sortBy: z
      .enum([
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
      ])
      .exactOptional(),
    order: z.string().exactOptional(),
    groupBy: z.literal('issue').exactOptional(),
  }),
  json: z
    .object({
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
})

export const postReportingIssuesLatestHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    perPage: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    sortBy: z
      .enum([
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
      ])
      .exactOptional(),
    order: z.string().exactOptional(),
    groupBy: z.literal('issue').exactOptional(),
  }),
  json: z
    .object({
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
})

export const postTestComposerHandler = defineHandler({
  json: z
    .object({
      encoding: z
        .enum(['plain', 'base64'])
        .default('base64')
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
    .meta({
      examples: [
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
})

export const postTestDepGraphHandler = defineHandler({
  query: z.object({ org: z.string().exactOptional() }),
  json: z
    .object({
      depGraph: z
        .object({
          graph: z
            .object({
              nodes: z.array(z.any()).meta({ description: 'Array of node objects.' }),
              rootNodeId: z.string().meta({ description: 'Root node id.' }),
            })
            .meta({
              description:
                'Graph object references each pkg and how they depend on each other through the deps property.',
            }),
          pkgManager: z
            .object({
              name: z.string().meta({ description: 'Package manager name.' }),
              repositories: z
                .array(z.any())
                .meta({
                  description:
                    'A list of package repositories (i.e. maven-central, or npm) that defaults to the canonical package registry for the given package manager.',
                })
                .exactOptional(),
            })
            .meta({ description: 'Package manager information.' }),
          pkgs: z.array(z.any()).meta({ description: 'Array of package dependencies.' }),
          schemaVersion: z.string().meta({ description: 'Snyk DepGraph library schema version.' }),
        })
        .meta({
          description:
            'A [DepGraph data object](https://github.com/snyk/dep-graph#depgraphdata) defining all packages and their relationships.',
        }),
    })
    .meta({
      examples: [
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
})

export const postTestGolangdepHandler = defineHandler({
  query: z.object({ org: z.string().exactOptional() }),
  json: z
    .object({
      encoding: z
        .enum(['plain', 'base64'])
        .default('base64')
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
    .meta({
      examples: [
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
})

export const postTestGovendorHandler = defineHandler({
  json: z
    .object({
      encoding: z
        .enum(['plain', 'base64'])
        .default('base64')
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
    .meta({
      examples: [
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
})

export const postTestGradleHandler = defineHandler({
  json: z
    .object({
      encoding: z
        .enum(['plain', 'base64'])
        .default('base64')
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
                    'The contents of the file, encoded according to the `encoding` field.',
                }),
            })
            .meta({
              description: 'the manifest file, encoded according the the "encoding" field.',
            }),
        })
        .meta({ description: 'The manifest files:' }),
    })
    .meta({
      examples: [
        {
          encoding: 'base64',
          files: { target: { contents: "dependencies { compile 'axis:axis:1.4' }" } },
        },
      ],
    }),
})

export const getTestGradleGroupNameVersionHandler = defineHandler({
  param: z.object({ group: z.string(), name: z.string(), version: z.string() }),
  query: z.object({ org: z.string().exactOptional(), repository: z.string().exactOptional() }),
})

export const postTestMavenHandler = defineHandler({
  query: z.object({ org: z.string().exactOptional(), repository: z.string().exactOptional() }),
  json: z
    .object({
      encoding: z
        .enum(['plain', 'base64'])
        .default('base64')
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
          target: z
            .object({
              contents: z
                .string()
                .meta({
                  description:
                    'The contents of the file, encoded according to the `encoding` field.',
                }),
            })
            .meta({
              description:
                'the main/root manifest file, encoded according the the "encoding" field.',
            }),
        })
        .meta({ description: 'The manifest files:' }),
    })
    .meta({
      examples: [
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
})

export const getTestMavenGroupIdArtifactIdVersionHandler = defineHandler({
  param: z.object({ groupId: z.string(), artifactId: z.string(), version: z.string() }),
  query: z.object({ org: z.string().exactOptional(), repository: z.string().exactOptional() }),
})

export const postTestNpmHandler = defineHandler({
  json: z
    .object({
      encoding: z
        .enum(['plain', 'base64'])
        .default('base64')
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
              contents: z
                .string()
                .meta({ description: 'the contents of `package.json` as a string.' }),
            })
            .meta({
              description: 'the `package.json` file, encoded according the the "encoding" field.',
            }),
        })
        .meta({ description: 'The manifest files:' }),
    })
    .meta({
      examples: [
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
})

export const getTestNpmPackageNameVersionHandler = defineHandler({
  param: z.object({ packageName: z.string(), version: z.string() }),
  query: z.object({ org: z.string().exactOptional() }),
})

export const postTestPipHandler = defineHandler({
  json: z
    .object({
      encoding: z
        .enum(['plain', 'base64'])
        .default('base64')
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
              description:
                'the `requirements.txt` file, encoded according the the "encoding" field.',
            }),
        })
        .meta({ description: 'The manifest files:' }),
    })
    .meta({
      examples: [
        {
          encoding: 'base64',
          files: { target: { contents: 'supervisor==3.1\\noauth2==1.5.211' } },
        },
      ],
    }),
})

export const getTestPipPackageNameVersionHandler = defineHandler({
  param: z.object({ packageName: z.string(), version: z.string() }),
  query: z.object({ org: z.string().exactOptional() }),
})

export const postTestRubygemsHandler = defineHandler({
  json: z
    .object({
      encoding: z
        .enum(['plain', 'base64'])
        .default('base64')
        .meta({ description: 'the encoding for the manifest files sent.' })
        .exactOptional(),
      files: z
        .object({
          target: z
            .object({
              contents: z
                .string()
                .meta({ description: 'the contents of `Gemfile.lock` as a string.' }),
            })
            .meta({
              description: 'the `Gemfile.lock` file, encoded according the the "encoding" field.',
            }),
        })
        .meta({ description: 'The manifest files:' }),
    })
    .meta({
      examples: [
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
})

export const getTestRubygemsGemNameVersionHandler = defineHandler({
  param: z.object({ gemName: z.string(), version: z.string() }),
  query: z.object({ org: z.string().exactOptional() }),
})

export const postTestSbtHandler = defineHandler({
  json: z
    .object({
      encoding: z
        .enum(['plain', 'base64'])
        .default('base64')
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
                    'The contents of the file, encoded according to the `encoding` field.',
                }),
            })
            .meta({
              description: 'the manifest file, encoded according the the "encoding" field.',
            }),
        })
        .meta({ description: 'The manifest files:' }),
    })
    .meta({
      examples: [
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
})

export const getTestSbtGroupIdArtifactIdVersionHandler = defineHandler({
  param: z.object({ groupId: z.string(), artifactId: z.string(), version: z.string() }),
  query: z.object({ org: z.string().exactOptional(), repository: z.string().exactOptional() }),
})

export const postTestYarnHandler = defineHandler({
  json: z
    .object({
      encoding: z
        .enum(['plain', 'base64'])
        .default('plain')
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
              contents: z
                .string()
                .meta({ description: 'the contents of `package.json` as a string.' }),
            })
            .meta({
              description: 'the `package.json` file, encoded according the the "encoding" field.',
            }),
        })
        .meta({ description: 'The manifest files:' }),
    })
    .meta({
      examples: [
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
})

export const getUserMeHandler = defineHandler({})

export const getUserMeNotificationSettingsOrgOrgIdHandler = defineHandler({
  param: z.object({ orgId: z.string() }),
})

export const putUserMeNotificationSettingsOrgOrgIdHandler = defineHandler({
  param: z.object({ orgId: z.string() }),
  json: z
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
          'new-issues-remediations': { enabled: true, issueSeverity: 'high', issueType: 'vuln' },
          'project-imported': { enabled: true },
          'test-limit': { enabled: true },
          'weekly-report': { enabled: true },
        },
      ],
    }),
})

export const getUserMeNotificationSettingsOrgOrgIdProjectProjectIdHandler = defineHandler({
  param: z.object({ orgId: z.string(), projectId: z.string() }),
})

export const putUserMeNotificationSettingsOrgOrgIdProjectProjectIdHandler = defineHandler({
  param: z.object({ orgId: z.string(), projectId: z.string() }),
  json: z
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
    })
    .meta({
      examples: [
        { 'new-issues-remediations': { enabled: true, issueSeverity: 'high', issueType: 'vuln' } },
      ],
    }),
})

export const getUserUserIdHandler = defineHandler({ param: z.object({ userId: z.string() }) })

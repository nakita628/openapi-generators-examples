import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  WebhookSubscriptionSchema,
  PaginatedWebhookSubscriptionsSchema,
  ApplicationPropertySchema,
  DeploymentEnvironmentSchema,
  PaginatedEnvironmentsSchema,
  DeploymentSchema,
  PaginatedDeploymentsSchema,
  DeploymentVariableSchema,
  PaginatedDeploymentVariableSchema,
  ReportSchema,
  ReportAnnotationSchema,
  PaginatedReportsSchema,
  PaginatedAnnotationsSchema,
  PipelinesConfigSchema,
  PipelineSchema,
  PaginatedPipelineCachesSchema,
  PipelineCacheContentUriSchema,
  PipelineKnownHostSchema,
  PipelineSshKeyPairSchema,
  PipelineScheduleSchema,
  PipelineSchedulePostRequestBodySchema,
  PipelineSchedulePutRequestBodySchema,
  PaginatedPipelineSchedulesSchema,
  PaginatedPipelineScheduleExecutionsSchema,
  PipelineBuildNumberSchema,
  PipelineVariableSchema,
  PipelineStepSchema,
  PaginatedPipelinesSchema,
  PaginatedPipelineKnownHostsSchema,
  PaginatedPipelineVariablesSchema,
  PaginatedPipelineStepsSchema,
  PipelineRunnerSchema,
  PaginatedPipelineRunnersSchema,
  MergeQueueSchema,
  PaginatedMergeQueuesSchema,
  MergeQueuePullrequestSchema,
  PaginatedMergeQueuePullrequestsSchema,
  PaginatedPullrequestsSchema,
  BitbucketAppsPermissionsSerializersRepoPermissionUpdateSchemaSchema,
  PullrequestMergeabilityChecksSchema,
  PullrequestTaskCreateSchema,
  PullrequestTaskUpdateSchema,
  ErrorSchema,
  AccountSchema,
  PaginatedAccountsSchema,
  PaginatedRepositoriesSchema,
  RepositoryInheritanceStateSchema,
  RepositorySchema,
  BranchingModelSchema,
  BranchingModelSettingsSchema,
  EffectiveRepoBranchingModelSchema,
  PaginatedBranchrestrictionsSchema,
  CommitstatusSchema,
  PaginatedCommitstatusesSchema,
  RepositoryGroupPermissionSchema,
  PaginatedRepositoryGroupPermissionsSchema,
  PaginatedRepositoryUserPermissionsSchema,
  CommentResolutionSchema,
  PaginatedDefaultReviewerAndTypeSchema,
  PaginatedPullrequestCommentsSchema,
  PaginatedTasksSchema,
  ParticipantSchema,
  PullrequestMergeParametersSchema,
  PullrequestSchema,
  PaginatedFileConflictsSchema,
  PaginatedChangesetSchema,
  PaginatedCommitCommentsSchema,
  PaginatedDiffstatsSchema,
  PaginatedFilesSchema,
  PaginatedRefsSchema,
  PaginatedTreeentriesSchema,
  DeployKeySchema,
  PaginatedDeployKeysSchema,
  BranchrestrictionSchema,
  RepositoryUserPermissionSchema,
  PullrequestCommentSchema,
  PullrequestCommentTaskSchema,
  BranchSchema,
  CommitCommentSchema,
  PaginatedBranchesSchema,
  PaginatedTagsSchema,
  CommitSchema,
  TagSchema,
} from '../components'

export const repositoriesHandler = new Hono()
  .get(
    '/repositories/:workspace',
    describeRoute({
      tags: ['Repositories'],
      description:
        "Returns a paginated list of all repositories owned by the specified\nworkspace.\n\nThe result can be narrowed down based on the authenticated user's role.\n\nE.g. with `?role=contributor`, only those repositories that the\nauthenticated user has write access to are returned (this includes any\nrepo the user is an admin on, as that implies write access).\n\nThis endpoint also supports filtering and sorting of the results. See\n[filtering and sorting](/cloud/bitbucket/rest/intro/#filtering) for more details.",
      summary: 'List repositories in a workspace',
      responses: {
        '200': {
          description: 'The repositories owned by the specified account.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedRepositoriesSchema)),
            },
          },
        },
        '404': {
          description: 'If the specified account does not exist.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '410': {
          description: 'If the specified account marked as spam.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['repository'] }, { basic: [] }, { api_key: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          role: Schema.optionalKey(Schema.Literals(['admin', 'contributor', 'member', 'owner'])),
          q: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug',
    describeRoute({
      tags: ['Repositories'],
      description: 'Returns the object describing this repository.',
      summary: 'Get a repository',
      responses: {
        '200': {
          description: 'The repository object.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(RepositorySchema)) },
          },
        },
        '403': {
          description:
            'If the repository is private and the authenticated user does not have access to it.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'If no repository exists at this location.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['repository'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug',
    describeRoute({
      tags: ['Repositories'],
      description:
        "Since this endpoint can be used to both update and to create a\nrepository, the request body depends on the intent.\n\n#### Creation\n\nSee the POST documentation for the repository endpoint for an example\nof the request body.\n\n#### Update\n\nNote: Changing the `name` of the repository will cause the location to\nbe changed. This is because the URL of the repo is derived from the\nname (a process called slugification). In such a scenario, it is\npossible for the request to fail if the newly created slug conflicts\nwith an existing repository's slug. But if there is no conflict,\nthe new location will be returned in the `Location` header of the\nresponse.\n\nNote: Changing the `enforced_signed_commits` setting requires the workspace\nto be on a Premium plan. Cannot be disabled while the setting is enforced\nat the project or workspace level.",
      summary: 'Update a repository',
      responses: {
        '200': {
          description: 'The existing repository has been updated',
          headers: {
            Location: {
              description:
                "The location of the repository. This header is only\nprovided when the repository's name is changed.",
              schema: { type: 'string' },
            },
          },
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(RepositorySchema)) },
          },
        },
        '201': {
          description: 'A new repository has been created',
          headers: {
            Location: {
              description: 'The location of the newly created repository',
              schema: { type: 'string' },
            },
          },
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(RepositorySchema)) },
          },
        },
        '400': {
          description:
            'If the input document was invalid, if the caller lacks the privilege to create repositories under the targeted account, or if `enforced_signed_commits` cannot be changed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '401': {
          description: 'If the request was not authenticated.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['repository:admin'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(RepositorySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug',
    describeRoute({
      tags: ['Repositories'],
      description:
        'Creates a new repository.\n\nNote: In order to set the project for the newly created repository,\npass in either the project key or the project UUID as part of the\nrequest body as shown in the examples below:\n\n```\n$ curl -X POST -H "Content-Type: application/json" -d \'{\n    "scm": "git",\n    "project": {\n        "key": "MARS"\n    }\n}\' https://api.bitbucket.org/2.0/repositories/teamsinspace/hablanding\n```\n\nor\n\n```\n$ curl -X POST -H "Content-Type: application/json" -d \'{\n    "scm": "git",\n    "project": {\n        "key": "{ba516952-992a-4c2d-acbd-17d502922f96}"\n    }\n}\' https://api.bitbucket.org/2.0/repositories/teamsinspace/hablanding\n```\n\nThe project must be assigned for all repositories. If the project is not provided,\nthe repository is automatically assigned to the oldest project in the workspace.\n\nNote: In order to require signed commits for the newly created repository,\npass in `enforced_signed_commits` as part of the request body as shown in\nthe example below. This requires the workspace to be on a Premium plan.\nCannot be disabled while the setting is enforced at the project or\nworkspace level.\n\n```\n$ curl -X POST -H "Content-Type: application/json" -d \'{\n    "enforced_signed_commits": true\n}\' https://api.bitbucket.org/2.0/repositories/teamsinspace/hablanding\n```\n\nNote: In the examples above, the workspace ID `teamsinspace`,\nand/or the repository name `hablanding` can be replaced by UUIDs.',
      summary: 'Create a repository',
      responses: {
        '200': {
          description: 'The newly created repository.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(RepositorySchema)) },
          },
        },
        '400': {
          description:
            'If the input document was invalid, if the caller lacks the privilege to create repositories under the targeted account, or if `enforced_signed_commits` cannot be changed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '401': {
          description: 'If the request was not authenticated.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['repository:admin'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(RepositorySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug',
    describeRoute({
      tags: ['Repositories'],
      description:
        'Deletes the repository. This is an irreversible operation.\n\nThis does not affect its forks.',
      summary: 'Delete a repository',
      responses: {
        '204': { description: 'Indicates successful deletion.' },
        '403': {
          description:
            'If the caller either does not have admin access to the repository, or the repository is set to read-only.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'If the repository does not exist.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['repository:delete'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ redirect_to: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/branch-restrictions',
    describeRoute({
      tags: ['Branch restrictions'],
      description: 'Returns a paginated list of all branch restrictions on the\nrepository.',
      summary: 'List branch restrictions',
      responses: {
        '200': {
          description: 'A paginated list of branch restrictions',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedBranchrestrictionsSchema)),
            },
          },
        },
        '401': {
          description: 'If the request was not authenticated',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '403': {
          description: 'If the authenticated user does not have admin access to the repository',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'If the repository does not exist',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['repository:admin'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          kind: Schema.optionalKey(Schema.String),
          pattern: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/branch-restrictions',
    describeRoute({
      tags: ['Branch restrictions'],
      description:
        "Creates a new branch restriction rule for a repository.\n\n`kind` describes what will be restricted. Allowed values include:\n`push`, `force`, `delete`, `restrict_merges`, `require_tasks_to_be_completed`,\n`require_approvals_to_merge`, `require_default_reviewer_approvals_to_merge`,\n`require_no_changes_requested`, `require_passing_builds_to_merge`, `require_commits_behind`,\n`reset_pullrequest_approvals_on_change`, `smart_reset_pullrequest_approvals`,\n`reset_pullrequest_changes_requested_on_change`, `require_all_dependencies_merged`,\n`enforce_merge_checks`, and `allow_auto_merge_when_builds_pass`.\n\nDifferent kinds of branch restrictions have different requirements:\n\n* `push` and `restrict_merges` require `users` and `groups` to be\n  specified. Empty lists are allowed, in which case permission is\n  denied for everybody.\n\nThe restriction applies to all branches that match. There are\ntwo ways to match a branch. It is configured in `branch_match_kind`:\n\n1. `glob`: Matches a branch against the `pattern`. A `'*'` in\n   `pattern` will expand to match zero or more characters, and every\n   other character matches itself. For example, `'foo*'` will match\n   `'foo'` and `'foobar'`, but not `'barfoo'`. `'*'` will match all\n   branches.\n2. `branching_model`: Matches a branch against the repository's\n   branching model. The `branch_type` controls the type of branch\n   to match. Allowed values include: `production`, `development`,\n   `bugfix`, `release`, `feature` and `hotfix`.\n\nThe combination of `kind` and match must be unique. This means that\ntwo `glob` restrictions in a repository cannot have the same `kind` and\n`pattern`. Additionally, two `branching_model` restrictions in a\nrepository cannot have the same `kind` and `branch_type`.\n\n`users` and `groups` are lists of users and groups that are except from\nthe restriction. They can only be configured in `push` and\n`restrict_merges` restrictions. The `push` restriction stops a user\npushing to matching branches unless that user is in `users` or is a\nmember of a group in `groups`. The `restrict_merges` stops a user\nmerging pull requests to matching branches unless that user is in\n`users` or is a member of a group in `groups`. Adding new users or\ngroups to an existing restriction should be done via `PUT`.\n\nNote that branch restrictions with overlapping matchers is allowed,\nbut the resulting behavior may be surprising.",
      summary: 'Create a branch restriction rule',
      responses: {
        '201': {
          description: 'A paginated list of branch restrictions',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BranchrestrictionSchema)),
            },
          },
        },
        '401': {
          description: 'If the request was not authenticated',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '403': {
          description: 'If the authenticated user does not have admin access to the repository',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'If the repository does not exist',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['repository:admin'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(BranchrestrictionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/branch-restrictions/:id',
    describeRoute({
      tags: ['Branch restrictions'],
      description: 'Returns a specific branch restriction rule.',
      summary: 'Get a branch restriction rule',
      responses: {
        '200': {
          description: 'The branch restriction rule',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BranchrestrictionSchema)),
            },
          },
        },
        '401': {
          description: 'If the request was not authenticated',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '403': {
          description: 'If the authenticated user does not have admin access to the repository',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'If the repository or branch restriction id does not exist',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['repository:admin'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, repo_slug: Schema.String, workspace: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/branch-restrictions/:id',
    describeRoute({
      tags: ['Branch restrictions'],
      description:
        'Updates an existing branch restriction rule.\n\nFields not present in the request body are ignored.\n\nSee [`POST`](/cloud/bitbucket/rest/api-group-branch-restrictions/#api-repositories-workspace-repo-slug-branch-restrictions-post) for details.',
      summary: 'Update a branch restriction rule',
      responses: {
        '200': {
          description: 'The updated branch restriction rule',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BranchrestrictionSchema)),
            },
          },
        },
        '401': {
          description: 'If the request was not authenticated',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '403': {
          description: 'If the authenticated user does not have admin access to the repository',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'If the repository or branch restriction id does not exist',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['repository:admin'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, repo_slug: Schema.String, workspace: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(BranchrestrictionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/branch-restrictions/:id',
    describeRoute({
      tags: ['Branch restrictions'],
      description: 'Deletes an existing branch restriction rule.',
      summary: 'Delete a branch restriction rule',
      responses: {
        '204': { description: '' },
        '401': {
          description: 'If the request was not authenticated',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '403': {
          description: 'If the authenticated user does not have admin access to the repository',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'If the repository or branch restriction id does not exist',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['repository:admin'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, repo_slug: Schema.String, workspace: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/branching-model',
    describeRoute({
      tags: ['Branching model'],
      description:
        'Return the branching model as applied to the repository. This view is\nread-only. The branching model settings can be changed using the\n[settings](#api-repositories-workspace-repo-slug-branching-model-settings-get) API.\n\nThe returned object:\n\n1. Always has a `development` property. `development.branch` contains\n   the actual repository branch object that is considered to be the\n   `development` branch. `development.branch` will not be present\n   if it does not exist.\n2. Might have a `production` property. `production` will not\n   be present when `production` is disabled.\n   `production.branch` contains the actual branch object that is\n   considered to be the `production` branch. `production.branch` will\n   not be present if it does not exist.\n3. Always has a `branch_types` array which contains all enabled branch\n   types.',
      summary: 'Get the branching model for a repository',
      responses: {
        '200': {
          description: 'The branching model object',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BranchingModelSchema)),
              examples: {
                response: {
                  value: {
                    development: {
                      name: 'master',
                      branch: {
                        type: 'branch',
                        name: 'master',
                        target: { hash: '16dffcb0de1b22e249db6799532074cf32efe80f' },
                      },
                      use_mainbranch: true,
                    },
                    production: {
                      name: 'production',
                      branch: {
                        type: 'branch',
                        name: 'production',
                        target: { hash: '16dffcb0de1b22e249db6799532074cf32efe80f' },
                      },
                      use_mainbranch: false,
                    },
                    branch_types: [
                      { kind: 'release', prefix: 'release/' },
                      { kind: 'hotfix', prefix: 'hotfix/' },
                      { kind: 'feature', prefix: 'feature/' },
                      { kind: 'bugfix', prefix: 'bugfix/' },
                    ],
                    type: 'branching_model',
                    links: { self: { href: 'https://api.bitbucket.org/.../branching-model' } },
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'If the request was not authenticated',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '403': {
          description: 'If the authenticated user does not have read access to the repository',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'If the repository does not exist',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['repository'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/branching-model/settings',
    describeRoute({
      tags: ['Branching model'],
      description:
        'Return the branching model configuration for a repository. The returned\nobject:\n\n1. Always has a `development` property for the development branch.\n2. Always a `production` property for the production branch. The\n   production branch can be disabled.\n3. The `branch_types` contains all the branch types.\n4. `default_branch_deletion` indicates whether branches will be\n    deleted by default on merge.\n\nThis is the raw configuration for the branching model. A client\nwishing to see the branching model with its actual current branches may\nfind the [active model API](/cloud/bitbucket/rest/api-group-branching-model/#api-repositories-workspace-repo-slug-branching-model-get) more useful.',
      summary: 'Get the branching model config for a repository',
      responses: {
        '200': {
          description: 'The branching model configuration',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BranchingModelSettingsSchema)),
              examples: {
                response: {
                  value: {
                    development: { is_valid: true, name: 'null', use_mainbranch: true },
                    production: {
                      is_valid: true,
                      name: 'production',
                      use_mainbranch: false,
                      enabled: false,
                    },
                    branch_types: [
                      { kind: 'release', enabled: true, prefix: 'release/' },
                      { kind: 'hotfix', enabled: true, prefix: 'hotfix/' },
                      { kind: 'feature', enabled: true, prefix: 'feature/' },
                      { kind: 'bugfix', enabled: false, prefix: 'bugfix/' },
                    ],
                    type: 'branching_model_settings',
                    links: {
                      self: { href: 'https://api.bitbucket.org/.../branching-model/settings' },
                    },
                    default_branch_deletion: 'false',
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'If the request was not authenticated',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '403': {
          description: 'If the authenticated user does not have admin access to the repository',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'If the repository does not exist',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['repository:admin'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/branching-model/settings',
    describeRoute({
      tags: ['Branching model'],
      description:
        "Update the branching model configuration for a repository.\n\nThe `development` branch can be configured to a specific branch or to\ntrack the main branch. When set to a specific branch it must\ncurrently exist. Only the passed properties will be updated. The\nproperties not passed will be left unchanged. A request without a\n`development` property will leave the development branch unchanged.\n\nIt is possible for the `development` branch to be invalid. This\nhappens when it points at a specific branch that has been\ndeleted. This is indicated in the `is_valid` field for the branch. It is\nnot possible to update the settings for `development` if that\nwould leave the branch in an invalid state. Such a request will be\nrejected.\n\nThe `production` branch can be a specific branch, the main\nbranch or disabled. When set to a specific branch it must currently\nexist. The `enabled` property can be used to enable (`true`) or\ndisable (`false`) it. Only the passed properties will be updated. The\nproperties not passed will be left unchanged. A request without a\n`production` property will leave the production branch unchanged.\n\nIt is possible for the `production` branch to be invalid. This\nhappens when it points at a specific branch that has been\ndeleted. This is indicated in the `is_valid` field for the branch. A\nrequest that would leave `production` enabled and invalid will be\nrejected. It is possible to update `production` and make it invalid if\nit would also be left disabled.\n\nThe `branch_types` property contains the branch types to be updated.\nOnly the branch types passed will be updated. All updates will be\nrejected if it would leave the branching model in an invalid state.\nFor branch types this means that:\n\n1. The prefixes for all enabled branch types are valid. For example,\n   it is not possible to use '*' inside a Git prefix.\n2. A prefix of an enabled branch type must not be a prefix of another\n   enabled branch type. This is to ensure that a branch can be easily\n   classified by its prefix unambiguously.\n\nIt is possible to store an invalid prefix if that branch type would be\nleft disabled. Only the passed properties will be updated. The\nproperties not passed will be left unchanged. Each branch type must\nhave a `kind` property to identify it.\n\nThe `default_branch_deletion` property is a string. The value of `true`\nindicates to delete branches by default. The value of `false` indicates\nthat branches will not be deleted by default. A request without a\n`default_branch_deletion` property will leave it unchanged. Other values\nwould be ignored.\n\nThere is currently a side effect when using this API endpoint. If the\nrepository is inheriting branching model settings from its project,\nupdating the branching model for this repository will disable the\nproject setting inheritance.\n\n\nWe have deprecated this side effect and will remove it on 1 August 2022.",
      summary: 'Update the branching model config for a repository',
      responses: {
        '200': {
          description: 'The updated branching model configuration',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BranchingModelSettingsSchema)),
              examples: {
                response: {
                  value: {
                    development: { use_mainbranch: true },
                    production: { enabled: true, use_mainbranch: false, name: 'production' },
                    branch_types: [
                      { kind: 'bugfix', enabled: true, prefix: 'bugfix/' },
                      { kind: 'feature', enabled: true, prefix: 'feature/' },
                      { kind: 'hotfix', prefix: 'hotfix/' },
                      { kind: 'release', enabled: false },
                    ],
                    default_branch_deletion: 'true',
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'If the request contains invalid branching model configuration',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '401': {
          description: 'If the request was not authenticated',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '403': {
          description: 'If the authenticated user does not have admin access to the repository',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'If the repository does not exist',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['repository:admin'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/commit/:commit',
    describeRoute({
      tags: ['Commits'],
      description: 'Returns the specified commit.',
      summary: 'Get a commit',
      responses: {
        '200': {
          description: 'The commit object',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CommitSchema)),
              examples: {
                response: {
                  value: {
                    rendered: {
                      message: {
                        raw: 'Add a GEORDI_OUTPUT_DIR setting',
                        markup: 'markdown',
                        html: '<p>Add a GEORDI_OUTPUT_DIR setting</p>',
                        type: 'rendered',
                      },
                    },
                    hash: 'f7591a13eda445d9a9167f98eb870319f4b6c2d8',
                    repository: {
                      name: 'geordi',
                      type: 'repository',
                      full_name: 'bitbucket/geordi',
                      links: {
                        self: {
                          href: 'https://api.bitbucket.org/2.0/repositories/bitbucket/geordi',
                        },
                        html: { href: 'https://bitbucket.org/bitbucket/geordi' },
                        avatar: {
                          href: 'https://bytebucket.org/ravatar/%7B85d08b4e-571d-44e9-a507-fa476535aa98%7D?ts=1730260',
                        },
                      },
                      uuid: '{85d08b4e-571d-44e9-a507-fa476535aa98}',
                    },
                    links: {
                      self: {
                        href: 'https://api.bitbucket.org/2.0/repositories/bitbucket/geordi/commit/f7591a13eda445d9a9167f98eb870319f4b6c2d8',
                      },
                      comments: {
                        href: 'https://api.bitbucket.org/2.0/repositories/bitbucket/geordi/commit/f7591a13eda445d9a9167f98eb870319f4b6c2d8/comments',
                      },
                      patch: {
                        href: 'https://api.bitbucket.org/2.0/repositories/bitbucket/geordi/patch/f7591a13eda445d9a9167f98eb870319f4b6c2d8',
                      },
                      html: {
                        href: 'https://bitbucket.org/bitbucket/geordi/commits/f7591a13eda445d9a9167f98eb870319f4b6c2d8',
                      },
                      diff: {
                        href: 'https://api.bitbucket.org/2.0/repositories/bitbucket/geordi/diff/f7591a13eda445d9a9167f98eb870319f4b6c2d8',
                      },
                      approve: {
                        href: 'https://api.bitbucket.org/2.0/repositories/bitbucket/geordi/commit/f7591a13eda445d9a9167f98eb870319f4b6c2d8/approve',
                      },
                      statuses: {
                        href: 'https://api.bitbucket.org/2.0/repositories/bitbucket/geordi/commit/f7591a13eda445d9a9167f98eb870319f4b6c2d8/statuses',
                      },
                    },
                    author: {
                      raw: 'Brodie Rao <a@b.c>',
                      type: 'author',
                      user: {
                        display_name: 'Brodie Rao',
                        uuid: '{9484702e-c663-4afd-aefb-c93a8cd31c28}',
                        links: {
                          self: {
                            href: 'https://api.bitbucket.org/2.0/users/%7B9484702e-c663-4afd-aefb-c93a8cd31c28%7D',
                          },
                          html: {
                            href: 'https://bitbucket.org/%7B9484702e-c663-4afd-aefb-c93a8cd31c28%7D/',
                          },
                          avatar: {
                            href: 'https://avatar-management--avatars.us-west-2.prod.public.atl-paas.net/557058:3aae1e05-702a-41e5-81c8-f36f29afb6ca/613070db-28b0-421f-8dba-ae8a87e2a5c7/128',
                          },
                        },
                        type: 'user',
                        nickname: 'brodie',
                        account_id: '557058:3aae1e05-702a-41e5-81c8-f36f29afb6ca',
                      },
                    },
                    summary: {
                      raw: 'Add a GEORDI_OUTPUT_DIR setting',
                      markup: 'markdown',
                      html: '<p>Add a GEORDI_OUTPUT_DIR setting</p>',
                      type: 'rendered',
                    },
                    participants: [],
                    parents: [
                      {
                        type: 'commit',
                        hash: 'f06941fec4ef6bcb0c2456927a0cf258fa4f899b',
                        links: {
                          self: {
                            href: 'https://api.bitbucket.org/2.0/repositories/bitbucket/geordi/commit/f06941fec4ef6bcb0c2456927a0cf258fa4f899b',
                          },
                          html: {
                            href: 'https://bitbucket.org/bitbucket/geordi/commits/f06941fec4ef6bcb0c2456927a0cf258fa4f899b',
                          },
                        },
                      },
                    ],
                    date: '2012-07-16T19:37:54+00:00',
                    message: 'Add a GEORDI_OUTPUT_DIR setting',
                    type: 'commit',
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'If the specified commit or repository does not exist.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['repository'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          commit: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/commit/:commit/approve',
    describeRoute({
      tags: ['Commits'],
      description:
        'Approve the specified commit as the authenticated user.\n\nThis operation is only available to users that have explicit access to\nthe repository. In contrast, just the fact that a repository is\npublicly accessible to users does not give them the ability to approve\ncommits.',
      summary: 'Approve a commit',
      responses: {
        '200': {
          description:
            'The `participant` object recording that the authenticated user approved the commit.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ParticipantSchema)) },
          },
        },
        '404': {
          description: 'If the specified commit, or the repository does not exist.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['repository:write'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          commit: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/commit/:commit/approve',
    describeRoute({
      tags: ['Commits'],
      description:
        "Redact the authenticated user's approval of the specified commit.\n\nThis operation is only available to users that have explicit access to\nthe repository. In contrast, just the fact that a repository is\npublicly accessible to users does not give them the ability to approve\ncommits.",
      summary: 'Unapprove a commit',
      responses: {
        '204': {
          description:
            "An empty response indicating the authenticated user's approval has been withdrawn.",
        },
        '404': {
          description: 'If the specified commit, or the repository does not exist.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['repository:write'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          commit: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/commit/:commit/comments',
    describeRoute({
      tags: ['Commits'],
      description:
        "Returns the commit's comments.\n\nThis includes both global and inline comments.\n\nThe default sorting is oldest to newest and can be overridden with\nthe `sort` query parameter.",
      summary: "List a commit's comments",
      responses: {
        '200': {
          description: 'A paginated list of commit comments.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedCommitCommentsSchema)),
            },
          },
        },
      },
      security: [{ oauth2: ['repository'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          commit: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/commit/:commit/comments',
    describeRoute({
      tags: ['Commits'],
      description:
        'Creates new comment on the specified commit.\n\nTo post a reply to an existing comment, include the `parent.id` field:\n\n```\n$ curl https://api.bitbucket.org/2.0/repositories/atlassian/prlinks/commit/db9ba1e031d07a02603eae0e559a7adc010257fc/comments/ \\\n  -X POST -u evzijst \\\n  -H \'Content-Type: application/json\' \\\n  -d \'{"content": {"raw": "One more thing!"},\n       "parent": {"id": 5728901}}\'\n```',
      summary: 'Create comment for a commit',
      responses: {
        '201': {
          description: 'The newly created comment.',
          headers: {
            Location: {
              description: 'The location of the newly created comment.',
              schema: { type: 'string' },
            },
          },
        },
        '400': {
          description:
            'If the comment was detected as spam, or if the parent comment is not attached to the same node as the new comment',
        },
        '404': { description: 'If a parent ID was passed in that cannot be found' },
      },
      security: [{ oauth2: ['repository'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          commit: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CommitCommentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/commit/:commit/comments/:comment_id',
    describeRoute({
      tags: ['Commits'],
      description: 'Returns the specified commit comment.',
      summary: 'Get a commit comment',
      responses: {
        '200': {
          description: 'The commit comment.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CommitCommentSchema)),
            },
          },
        },
      },
      security: [{ oauth2: ['repository'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          comment_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          commit: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/commit/:commit/comments/:comment_id',
    describeRoute({
      tags: ['Commits'],
      description:
        'Used to update the contents of a comment. Only the content of the comment can be updated.\n\n```\n$ curl https://api.bitbucket.org/2.0/repositories/atlassian/prlinks/commit/7f71b5/comments/5728901 \\\n  -X PUT -u evzijst \\\n  -H \'Content-Type: application/json\' \\\n  -d \'{"content": {"raw": "One more thing!"}\'\n```',
      summary: 'Update a commit comment',
      responses: {
        '201': {
          description: 'The newly updated comment.',
          headers: {
            Location: {
              description: 'The location of the newly updated comment.',
              schema: { type: 'string' },
            },
          },
        },
        '400': { description: 'If the comment update was detected as spam' },
      },
      security: [{ oauth2: ['repository'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          comment_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          commit: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CommitCommentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/commit/:commit/comments/:comment_id',
    describeRoute({
      tags: ['Commits'],
      description:
        'Deletes the specified commit comment.\n\nNote that deleting comments that have visible replies that point to\nthem will not really delete the resource. This is to retain the integrity\nof the original comment tree. Instead, the `deleted` element is set to\n`true` and the content is blanked out. The comment will continue to be\nreturned by the collections and self endpoints.',
      summary: 'Delete a commit comment',
      responses: {
        '204': {
          description: 'Indicates the comment was deleted by this action or a previous delete.',
        },
        '404': { description: "If the comment doesn't exist" },
      },
      security: [{ oauth2: ['repository'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          comment_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          commit: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/commit/:commit/properties/:app_key/:property_name',
    describeRoute({
      deprecated: true,
      responses: {
        '200': {
          description: 'The value of the property.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApplicationPropertySchema)),
            },
          },
        },
      },
      operationId: 'getCommitHostedPropertyValue',
      summary: 'Get a commit application property',
      description:
        'This API will be deprecated on January 31, 2027 as part of [end of support for Connect app](https://community.developer.atlassian.com/t/bitbucket-cloud-announcing-connect-end-of-support-timeline-and-next-steps/98760).\n\nRetrieve an [application property](/cloud/bitbucket/application-properties/) value stored against a commit.\n',
      tags: ['properties'],
      security: [{ oauth2: [] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          commit: Schema.String,
          app_key: Schema.String,
          property_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/commit/:commit/properties/:app_key/:property_name',
    describeRoute({
      deprecated: true,
      responses: { '204': { description: 'An empty response.' } },
      operationId: 'updateCommitHostedPropertyValue',
      summary: 'Update a commit application property',
      description:
        'This API will be deprecated on January 31, 2027 as part of [end of support for Connect app](https://community.developer.atlassian.com/t/bitbucket-cloud-announcing-connect-end-of-support-timeline-and-next-steps/98760).\n\nUpdate an [application property](/cloud/bitbucket/application-properties/) value stored against a commit.\n',
      tags: ['properties'],
      security: [{ oauth2: [] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          commit: Schema.String,
          app_key: Schema.String,
          property_name: Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ApplicationPropertySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/commit/:commit/properties/:app_key/:property_name',
    describeRoute({
      deprecated: true,
      responses: { '204': { description: 'An empty response.' } },
      operationId: 'deleteCommitHostedPropertyValue',
      summary: 'Delete a commit application property',
      description:
        'This API will be deprecated on January 31, 2027 as part of [end of support for Connect app](https://community.developer.atlassian.com/t/bitbucket-cloud-announcing-connect-end-of-support-timeline-and-next-steps/98760).\n\nDelete an [application property](/cloud/bitbucket/application-properties/) value stored against a commit.\n',
      tags: ['properties'],
      security: [{ oauth2: [] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          commit: Schema.String,
          app_key: Schema.String,
          property_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/commit/:commit/pullrequests',
    describeRoute({
      tags: ['Pullrequests'],
      summary: 'List pull requests that contain a commit',
      description:
        "Returns a paginated list of all pull requests as part of which this commit was reviewed. Pull Request Commit Links app must be installed first before using this API; installation automatically occurs when 'Go to pull request' is clicked from the web interface for a commit's details.",
      operationId: 'getPullrequestsForCommit',
      responses: {
        '200': {
          description: 'The paginated list of pull requests.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedPullrequestsSchema)),
            },
          },
        },
        '202': {
          description: "The repository's pull requests are still being indexed.",
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedPullrequestsSchema)),
            },
          },
        },
        '404': {
          description:
            'Either the repository does not exist, or pull request commit links have not yet been indexed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['pullrequest'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          commit: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          pagelen: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/commit/:commit/reports',
    describeRoute({
      tags: ['Reports', 'Commits'],
      description: 'Returns a paginated list of Reports linked to this commit.',
      summary: 'List reports',
      operationId: 'getReportsForCommit',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedReportsSchema)),
            },
          },
        },
      },
      security: [{ oauth2: ['repository'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          commit: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/commit/:commit/reports/:reportId',
    describeRoute({
      tags: ['Reports', 'Commits'],
      description: 'Returns a single Report matching the provided ID.',
      summary: 'Get a report',
      operationId: 'getReport',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ReportSchema)) },
          },
        },
        '404': {
          description: 'The report with the given ID was not found.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['repository'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          commit: Schema.String,
          reportId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/commit/:commit/reports/:reportId',
    describeRoute({
      tags: ['Reports', 'Commits'],
      description:
        'Creates or updates a report for the specified commit.\nTo upload a report, make sure to generate an ID that is unique across all reports for that commit. If you want to use an existing id from your own system, we recommend prefixing it with your system\'s name to avoid collisions, for example, mySystem-001.\n\n### Sample cURL request:\n```\ncurl --request PUT \'https://api.bitbucket.org/2.0/repositories/<username>/<reposity-name>/commit/<commit-hash>/reports/mysystem-001\' \\\n--header \'Content-Type: application/json\' \\\n--data-raw \'{\n    "title": "Security scan report",\n    "details": "This pull request introduces 10 new dependency vulnerabilities.",\n    "report_type": "SECURITY",\n    "reporter": "mySystem",\n    "link": "http://www.mysystem.com/reports/001",\n    "result": "FAILED",\n    "data": [\n        {\n            "title": "Duration (seconds)",\n            "type": "DURATION",\n            "value": 14\n        },\n        {\n            "title": "Safe to merge?",\n            "type": "BOOLEAN",\n            "value": false\n        }\n    ]\n}\'\n```\n\n### Possible field values:\nreport_type: SECURITY, COVERAGE, TEST, BUG\nresult: PASSED, FAILED, PENDING\ndata.type: BOOLEAN, DATE, DURATION, LINK, NUMBER, PERCENTAGE, TEXT\n\n#### Data field formats\n| Type  Field   | Value Field Type  | Value Field Display |\n|:--------------|:------------------|:--------------------|\n| None/ Omitted | Number, String or Boolean (not an array or object) | Plain text |\n| BOOLEAN\t| Boolean | The value will be read as a JSON boolean and displayed as \'Yes\' or \'No\'. |\n| DATE  | Number | The value will be read as a JSON number in the form of a Unix timestamp (milliseconds) and will be displayed as a relative date if the date is less than one week ago, otherwise  it will be displayed as an absolute date. |\n| DURATION | Number | The value will be read as a JSON number in milliseconds and will be displayed in a human readable duration format. |\n| LINK | Object: `{"text": "Link text here", "href": "https://link.to.annotation/in/external/tool"}` | The value will be read as a JSON object containing the fields "text" and "href" and will be displayed as a clickable link on the report. |\n| NUMBER | Number | The value will be read as a JSON number and large numbers will be  displayed in a human readable format (e.g. 14.3k). |\n| PERCENTAGE | Number (between 0 and 100) | The value will be read as a JSON number between 0 and 100 and will be displayed with a percentage sign. |\n| TEXT | String | The value will be read as a JSON string and will be displayed as-is |\n\nPlease refer to the [Code Insights documentation](https://confluence.atlassian.com/bitbucket/code-insights-994316785.html) for more information.\n',
      operationId: 'createOrUpdateReport',
      summary: 'Create or update a report',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ReportSchema)) },
          },
        },
        '400': {
          description: 'The provided Report object is malformed or incomplete.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['repository'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          commit: Schema.String,
          reportId: Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ReportSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/commit/:commit/reports/:reportId',
    describeRoute({
      tags: ['Reports', 'Commits'],
      description: 'Deletes a single Report matching the provided ID.',
      summary: 'Delete a report',
      operationId: 'deleteReport',
      responses: { '204': { description: 'No content' } },
      security: [{ oauth2: ['repository'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          commit: Schema.String,
          reportId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/commit/:commit/reports/:reportId/annotations',
    describeRoute({
      tags: ['Reports', 'Commits'],
      description: 'Returns a paginated list of Annotations for a specified report.',
      summary: 'List annotations',
      operationId: 'getAnnotationsForReport',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedAnnotationsSchema)),
            },
          },
        },
      },
      security: [{ oauth2: ['repository'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          commit: Schema.String,
          reportId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/commit/:commit/reports/:reportId/annotations',
    describeRoute({
      tags: ['Reports', 'Commits'],
      description:
        'Bulk upload of annotations.\nAnnotations are individual findings that have been identified as part of a report, for example, a line of code that represents a vulnerability. These annotations can be attached to a specific file and even a specific line in that file, however, that is optional. Annotations are not mandatory and a report can contain up to 1000 annotations.\n\nAdd the annotations you want to upload as objects in a JSON array and make sure each annotation has the external_id field set to a unique value. If you want to use an existing id from your own system, we recommend prefixing it with your system\'s name to avoid collisions, for example, mySystem-annotation001. The external id can later be used to identify the report as an alternative to the generated [UUID](https://developer.atlassian.com/bitbucket/api/2/reference/meta/uri-uuid#uuid). You can upload up to 100 annotations per POST request.\n\n### Sample cURL request:\n```\ncurl --location \'https://api.bitbucket.org/2.0/repositories/<username>/<reposity-name>/commit/<commit-hash>/reports/mysystem-001/annotations\' \\\n--header \'Content-Type: application/json\' \\\n--data-raw \'[\n  {\n        "external_id": "mysystem-annotation001",\n        "title": "Security scan report",\n        "annotation_type": "VULNERABILITY",\n        "summary": "This line represents a security threat.",\n        "severity": "HIGH",\n      "path": "my-service/src/main/java/com/myCompany/mysystem/logic/Main.java",\n        "line": 42\n  },\n  {\n        "external_id": "mySystem-annotation002",\n        "title": "Bug report",\n        "annotation_type": "BUG",\n        "result": "FAILED",\n        "summary": "This line might introduce a bug.",\n        "severity": "MEDIUM",\n      "path": "my-service/src/main/java/com/myCompany/mysystem/logic/Helper.java",\n        "line": 13\n  }\n]\'\n```\n\n### Possible field values:\nannotation_type: VULNERABILITY, CODE_SMELL, BUG\nresult: PASSED, FAILED, IGNORED, SKIPPED\nseverity: HIGH, MEDIUM, LOW, CRITICAL\n\nPlease refer to the [Code Insights documentation](https://confluence.atlassian.com/bitbucket/code-insights-994316785.html) for more information.\n',
      operationId: 'bulkCreateOrUpdateAnnotations',
      summary: 'Bulk create or update annotations',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ReportAnnotationSchema))),
            },
          },
        },
      },
      security: [{ oauth2: ['repository'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          commit: Schema.String,
          reportId: Schema.String,
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(ReportAnnotationSchema).check(Schema.isMinLength(1), Schema.isMaxLength(100)),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/commit/:commit/reports/:reportId/annotations/:annotationId',
    describeRoute({
      tags: ['Reports', 'Commits'],
      description: 'Returns a single Annotation matching the provided ID.',
      summary: 'Get an annotation',
      operationId: 'getAnnotation',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ReportAnnotationSchema)),
            },
          },
        },
        '404': {
          description: 'The annotation with the given ID was not found.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['repository'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          commit: Schema.String,
          reportId: Schema.String,
          annotationId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/commit/:commit/reports/:reportId/annotations/:annotationId',
    describeRoute({
      tags: ['Reports', 'Commits'],
      description:
        'Creates or updates an individual annotation for the specified report.\nAnnotations are individual findings that have been identified as part of a report, for example, a line of code that represents a vulnerability. These annotations can be attached to a specific file and even a specific line in that file, however, that is optional. Annotations are not mandatory and a report can contain up to 1000 annotations.\n\nJust as reports, annotation needs to be uploaded with a unique ID that can later be used to identify the report as an alternative to the generated [UUID](https://developer.atlassian.com/bitbucket/api/2/reference/meta/uri-uuid#uuid). If you want to use an existing id from your own system, we recommend prefixing it with your system\'s name to avoid collisions, for example, mySystem-annotation001.\n\n### Sample cURL request:\n```\ncurl --request PUT \'https://api.bitbucket.org/2.0/repositories/<username>/<reposity-name>/commit/<commit-hash>/reports/mySystem-001/annotations/mysystem-annotation001\' \\\n--header \'Content-Type: application/json\' \\\n--data-raw \'{\n    "title": "Security scan report",\n    "annotation_type": "VULNERABILITY",\n    "summary": "This line represents a security thread.",\n    "severity": "HIGH",\n    "path": "my-service/src/main/java/com/myCompany/mysystem/logic/Main.java",\n    "line": 42\n}\'\n```\n\n### Possible field values:\nannotation_type: VULNERABILITY, CODE_SMELL, BUG\nresult: PASSED, FAILED, IGNORED, SKIPPED\nseverity: HIGH, MEDIUM, LOW, CRITICAL\n\nPlease refer to the [Code Insights documentation](https://confluence.atlassian.com/bitbucket/code-insights-994316785.html) for more information.\n',
      operationId: 'createOrUpdateAnnotation',
      summary: 'Create or update an annotation',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ReportAnnotationSchema)),
            },
          },
        },
        '400': {
          description: 'The provided Annotation object is malformed or incomplete.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['repository'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          commit: Schema.String,
          reportId: Schema.String,
          annotationId: Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ReportAnnotationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/commit/:commit/reports/:reportId/annotations/:annotationId',
    describeRoute({
      tags: ['Reports', 'Commits'],
      description: 'Deletes a single Annotation matching the provided ID.',
      summary: 'Delete an annotation',
      operationId: 'deleteAnnotation',
      responses: { '204': { description: 'No content' } },
      security: [{ oauth2: ['repository'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          commit: Schema.String,
          reportId: Schema.String,
          annotationId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/commit/:commit/statuses',
    describeRoute({
      tags: ['Commit statuses'],
      description: 'Returns all statuses (e.g. build results) for a specific commit.',
      summary: 'List commit statuses for a commit',
      responses: {
        '200': {
          description: 'A paginated list of all commit statuses for this commit.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedCommitstatusesSchema)),
            },
          },
        },
        '401': {
          description: 'If the repository is private and the request was not authenticated.',
        },
        '404': {
          description: 'If the repository or commit does not exist',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['repository'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          commit: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          refname: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/commit/:commit/statuses/build',
    describeRoute({
      tags: ['Commit statuses'],
      description:
        'Creates a new build status against the specified commit.\n\nIf the specified key already exists, the existing status object will\nbe overwritten.\n\nExample:\n\n```\ncurl https://api.bitbucket.org/2.0/repositories/my-workspace/my-repo/commit/e10dae226959c2194f2b07b077c07762d93821cf/statuses/build/           -X POST -u jdoe -H \'Content-Type: application/json\'           -d \'{\n    "key": "MY-BUILD",\n    "state": "SUCCESSFUL",\n    "description": "42 tests passed",\n    "url": "https://www.example.org/my-build-result"\n  }\'\n```\n\nWhen creating a new commit status, you can use a URI template for the URL.\nTemplates are URLs that contain variable names that Bitbucket will\nevaluate at runtime whenever the URL is displayed anywhere similar to\nparameter substitution in\n[Bitbucket Connect](https://developer.atlassian.com/bitbucket/concepts/context-parameters.html).\nFor example, one could use `https://foo.com/builds/{repository.full_name}`\nwhich Bitbucket will turn into `https://foo.com/builds/foo/bar` at render time.\nThe context variables available are `repository` and `commit`.\n\nTo associate a commit status to a pull request, the refname field must be set to the source branch\nof the pull request.\n\nExample:\n```\ncurl https://api.bitbucket.org/2.0/repositories/my-workspace/my-repo/commit/e10dae226959c2194f2b07b077c07762d93821cf/statuses/build/           -X POST -u jdoe -H \'Content-Type: application/json\'           -d \'{\n    "key": "MY-BUILD",\n    "state": "SUCCESSFUL",\n    "description": "42 tests passed",\n    "url": "https://www.example.org/my-build-result",\n    "refname": "my-pr-branch"\n  }\'\n```',
      summary: 'Create a build status for a commit',
      responses: {
        '201': {
          description: 'The newly created build status object.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CommitstatusSchema)) },
          },
        },
        '401': {
          description: 'If the repository is private and the request was not authenticated.',
        },
        '404': {
          description: 'If the repository, commit, or build status key does not exist',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['repository'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          commit: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CommitstatusSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/commit/:commit/statuses/build/:key',
    describeRoute({
      tags: ['Commit statuses'],
      description: 'Returns the specified build status for a commit.',
      summary: 'Get a build status for a commit',
      responses: {
        '200': {
          description: 'The build status object with the specified key.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CommitstatusSchema)) },
          },
        },
        '401': {
          description: 'If the repository is private and the request was not authenticated.',
        },
        '404': {
          description: 'If the repository, commit, or build status key does not exist',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['repository'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          commit: Schema.String,
          key: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/commit/:commit/statuses/build/:key',
    describeRoute({
      tags: ['Commit statuses'],
      description:
        'Used to update the current status of a build status object on the\nspecific commit.\n\nThis operation can also be used to change other properties of the\nbuild status:\n\n* `state`\n* `name`\n* `description`\n* `url`\n* `refname`\n\nThe `key` cannot be changed.',
      summary: 'Update a build status for a commit',
      responses: {
        '200': {
          description: 'The updated build status object.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CommitstatusSchema)) },
          },
        },
        '401': {
          description: 'If the repository is private and the request was not authenticated.',
        },
        '404': {
          description: 'If the repository or build does not exist',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['repository'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          commit: Schema.String,
          key: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CommitstatusSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/commits',
    describeRoute({
      tags: ['Commits'],
      description:
        "These are the repository's commits. They are paginated and returned\nin reverse chronological order, similar to the output of `git log`.\nLike these tools, the DAG can be filtered.\n\n#### GET /repositories/{workspace}/{repo_slug}/commits/\n\nReturns all commits in the repo in topological order (newest commit\nfirst). All branches and tags are included (similar to\n`git log --all`).\n\n#### GET /repositories/{workspace}/{repo_slug}/commits/?exclude=master\n\nReturns all commits in the repo that are not on master\n(similar to `git log --all ^master`).\n\n#### GET /repositories/{workspace}/{repo_slug}/commits/?include=foo&include=bar&exclude=fu&exclude=fubar\n\nReturns all commits that are on refs `foo` or `bar`, but not on `fu` or\n`fubar` (similar to `git log foo bar ^fu ^fubar`).\n\nAn optional `path` parameter can be specified that will limit the\nresults to commits that affect that path. `path` can either be a file\nor a directory. If a directory is specified, commits are returned that\nhave modified any file in the directory tree rooted by `path`. It is\nimportant to note that if the `path` parameter is specified, the commits\nreturned by this endpoint may no longer be a DAG, parent commits that\ndo not modify the path will be omitted from the response.\n\n#### GET /repositories/{workspace}/{repo_slug}/commits/?path=README.md&include=foo&include=bar&exclude=master\n\nReturns all commits that are on refs `foo` or `bar`, but not on `master`\nthat changed the file README.md.\n\n#### GET /repositories/{workspace}/{repo_slug}/commits/?path=src/&include=foo&include=bar&exclude=master\n\nReturns all commits that are on refs `foo` or `bar`, but not on `master`\nthat changed to a file in any file in the directory src or its children.\n\nBecause the response could include a very large number of commits, it\nis paginated. Follow the 'next' link in the response to navigate to the\nnext page of commits. As with other paginated resources, do not\nconstruct your own links.\n\nWhen the include and exclude parameters are more than can fit in a\nquery string, clients can use a `x-www-form-urlencoded` POST instead.",
      summary: 'List commits',
      responses: {
        '200': {
          description: 'A paginated list of commits',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedChangesetSchema)),
            },
          },
        },
        '404': {
          description: 'If the specified repository does not exist.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['repository'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/commits',
    describeRoute({
      tags: ['Commits'],
      description:
        'Identical to `GET /repositories/{workspace}/{repo_slug}/commits`,\nexcept that POST allows clients to place the include and exclude\nparameters in the request body to avoid URL length issues.\n\n**Note that this resource does NOT support new commit creation.**',
      summary: 'List commits with include/exclude',
      responses: {
        '200': {
          description: 'A paginated list of commits',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedChangesetSchema)),
            },
          },
        },
        '404': {
          description: 'If the specified repository does not exist.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['repository'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/commits/:revision',
    describeRoute({
      tags: ['Commits'],
      description:
        "These are the repository's commits. They are paginated and returned\nin reverse chronological order, similar to the output of `git log`.\nLike these tools, the DAG can be filtered.\n\n#### GET /repositories/{workspace}/{repo_slug}/commits/master\n\nReturns all commits on ref `master` (similar to `git log master`).\n\n#### GET /repositories/{workspace}/{repo_slug}/commits/dev?include=foo&exclude=master\n\nReturns all commits on ref `dev` or `foo`, except those that are reachable on\n`master` (similar to `git log dev foo ^master`).\n\nAn optional `path` parameter can be specified that will limit the\nresults to commits that affect that path. `path` can either be a file\nor a directory. If a directory is specified, commits are returned that\nhave modified any file in the directory tree rooted by `path`. It is\nimportant to note that if the `path` parameter is specified, the commits\nreturned by this endpoint may no longer be a DAG, parent commits that\ndo not modify the path will be omitted from the response.\n\n#### GET /repositories/{workspace}/{repo_slug}/commits/dev?path=README.md&include=foo&include=bar&exclude=master\n\nReturns all commits that are on refs `dev` or `foo` or `bar`, but not on `master`\nthat changed the file README.md.\n\n#### GET /repositories/{workspace}/{repo_slug}/commits/dev?path=src/&include=foo&exclude=master\n\nReturns all commits that are on refs `dev` or `foo`, but not on `master`\nthat changed to a file in any file in the directory src or its children.\n\nBecause the response could include a very large number of commits, it\nis paginated. Follow the 'next' link in the response to navigate to the\nnext page of commits. As with other paginated resources, do not\nconstruct your own links.\n\nWhen the include and exclude parameters are more than can fit in a\nquery string, clients can use a `x-www-form-urlencoded` POST instead.",
      summary: 'List commits for revision',
      responses: {
        '200': {
          description: 'A paginated list of commits',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedChangesetSchema)),
            },
          },
        },
        '404': {
          description: 'If the specified revision does not exist.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['repository'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repo_slug: Schema.String,
          revision: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/commits/:revision',
    describeRoute({
      tags: ['Commits'],
      description:
        'Identical to `GET /repositories/{workspace}/{repo_slug}/commits/{revision}`,\nexcept that POST allows clients to place the include and exclude\nparameters in the request body to avoid URL length issues.\n\n**Note that this resource does NOT support new commit creation.**',
      summary: 'List commits for revision using include/exclude',
      responses: {
        '200': {
          description: 'A paginated list of commits',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedChangesetSchema)),
            },
          },
        },
        '404': {
          description: 'If the specified revision does not exist.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['repository'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repo_slug: Schema.String,
          revision: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/default-reviewers',
    describeRoute({
      tags: ['Pullrequests'],
      description:
        "Returns the repository's default reviewers.\n\nThese are the users that are automatically added as reviewers on every\nnew pull request that is created. To obtain the repository's default reviewers\nas well as the default reviewers inherited from the project, use the\n[effective-default-reveiwers](#api-repositories-workspace-repo-slug-effective-default-reviewers-get) endpoint.",
      summary: 'List default reviewers',
      responses: {
        '200': {
          description: 'The paginated list of default reviewers',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedAccountsSchema)),
            },
          },
        },
        '403': {
          description:
            'If the authenticated user does not have access to view the default reviewers',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['pullrequest'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/default-reviewers/:target_username',
    describeRoute({
      tags: ['Pullrequests'],
      description:
        "Returns the specified reviewer.\n\nThis can be used to test whether a user is among the repository's\ndefault reviewers list. A 404 indicates that that specified user is not\na default reviewer.",
      summary: 'Get a default reviewer',
      responses: {
        '200': {
          description: 'The specified user is a default reviewer',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AccountSchema)) },
          },
        },
        '403': {
          description:
            'If the authenticated user does not have access to check if the specified user is a default reviewer',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'If the specified user does not exist or is not a default reviewer',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['pullrequest'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repo_slug: Schema.String,
          target_username: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/default-reviewers/:target_username',
    describeRoute({
      tags: ['Pullrequests'],
      description:
        "Adds the specified user to the repository's list of default\nreviewers.\n\nThis method is idempotent. Adding a user a second time has no effect.",
      summary: 'Add a user to the default reviewers',
      responses: {
        '200': {
          description: 'The specified user was successfully added to the default reviewers',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AccountSchema)) },
          },
        },
        '400': {
          description:
            'If the authenticated user tried to add a team, bot user, or user without access to the repository to the default reviewers',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '403': {
          description:
            'If the authenticated user does not have permission to modify the default reviewers',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'If the specified user does not exist',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['repository:admin'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repo_slug: Schema.String,
          target_username: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/default-reviewers/:target_username',
    describeRoute({
      tags: ['Pullrequests'],
      description: 'Removes a default reviewer from the repository.',
      summary: 'Remove a user from the default reviewers',
      responses: {
        '204': {
          description: 'The specified user successfully removed from the default reviewers',
        },
        '403': {
          description:
            'If the authenticated user does not have access modify the default reviewers',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'If the specified user does not exist',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['repository:admin'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repo_slug: Schema.String,
          target_username: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/deploy-keys',
    describeRoute({
      tags: ['Deployments'],
      description: 'Returns all deploy-keys belonging to a repository.',
      summary: 'List repository deploy keys',
      responses: {
        '200': {
          description: 'Deploy keys matching the repository',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedDeployKeysSchema)),
              examples: {
                response: {
                  value: {
                    pagelen: 10,
                    values: [
                      {
                        id: 123,
                        key: 'ssh-rsa AAAAB3NzaC1yc2EAAAADAQABAAABAQDAK/b1cHHDr/TEV1JGQl+WjCwStKG6Bhrv0rFpEsYlyTBm1fzN0VOJJYn4ZOPCPJwqse6fGbXntEs+BbXiptR+++HycVgl65TMR0b5ul5AgwrVdZdT7qjCOCgaSV74/9xlHDK8oqgGnfA7ZoBBU+qpVyaloSjBdJfLtPY/xqj4yHnXKYzrtn/uFc4Kp9Tb7PUg9Io3qohSTGJGVHnsVblq/rToJG7L5xIo0OxK0SJSQ5vuId93ZuFZrCNMXj8JDHZeSEtjJzpRCBEXHxpOPhAcbm4MzULgkFHhAVgp4JbkrT99/wpvZ7r9AdkTg7HGqL3rlaDrEcWfL7Lu6TnhBdq5',
                        label: 'mykey',
                        type: 'deploy_key',
                        created_on: '2018-08-15T23:50:59.993890+00:00',
                        repository: {
                          full_name: 'mleu/test',
                          name: 'test',
                          type: 'repository',
                          uuid: '{85d08b4e-571d-44e9-a507-fa476535aa98}',
                        },
                        links: {
                          self: {
                            href: 'https://api.bitbucket.org/2.0/repositories/mleu/test/deploy-keys/123',
                          },
                        },
                        last_used: null,
                        comment: 'mleu@C02W454JHTD8',
                      },
                    ],
                    page: 1,
                    size: 1,
                  },
                },
              },
            },
          },
        },
        '403': {
          description: 'If the specified user or repository is not accessible to the current user',
        },
        '404': {
          description: 'If the specified user or repository does not exist',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['repository', 'repository:admin'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/deploy-keys',
    describeRoute({
      tags: ['Deployments'],
      description:
        'Create a new deploy key in a repository. Note: If authenticating a deploy key\nwith an OAuth consumer, any changes to the OAuth consumer will subsequently\ninvalidate the deploy key.\n\n\nExample:\n```\n$ curl -X POST \\\n-H "Authorization <auth header>" \\\n-H "Content-type: application/json" \\\nhttps://api.bitbucket.org/2.0/repositories/mleu/test/deploy-keys -d \\\n\'{\n    "key": "ssh-rsa AAAAB3NzaC1yc2EAAAADAQABAAABAQDAK/b1cHHDr/TEV1JGQl+WjCwStKG6Bhrv0rFpEsYlyTBm1fzN0VOJJYn4ZOPCPJwqse6fGbXntEs+BbXiptR+++HycVgl65TMR0b5ul5AgwrVdZdT7qjCOCgaSV74/9xlHDK8oqgGnfA7ZoBBU+qpVyaloSjBdJfLtPY/xqj4yHnXKYzrtn/uFc4Kp9Tb7PUg9Io3qohSTGJGVHnsVblq/rToJG7L5xIo0OxK0SJSQ5vuId93ZuFZrCNMXj8JDHZeSEtjJzpRCBEXHxpOPhAcbm4MzULgkFHhAVgp4JbkrT99/wpvZ7r9AdkTg7HGqL3rlaDrEcWfL7Lu6TnhBdq5 mleu@C02W454JHTD8",\n    "label": "mydeploykey"\n}\'\n```',
      summary: 'Add a repository deploy key',
      responses: {
        '200': {
          description: 'The deploy key that was created',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeployKeySchema)),
              examples: {
                response: {
                  value: {
                    id: 123,
                    key: 'ssh-rsa AAAAB3NzaC1yc2EAAAADAQABAAABAQDAK/b1cHHDr/TEV1JGQl+WjCwStKG6Bhrv0rFpEsYlyTBm1fzN0VOJJYn4ZOPCPJwqse6fGbXntEs+BbXiptR+++HycVgl65TMR0b5ul5AgwrVdZdT7qjCOCgaSV74/9xlHDK8oqgGnfA7ZoBBU+qpVyaloSjBdJfLtPY/xqj4yHnXKYzrtn/uFc4Kp9Tb7PUg9Io3qohSTGJGVHnsVblq/rToJG7L5xIo0OxK0SJSQ5vuId93ZuFZrCNMXj8JDHZeSEtjJzpRCBEXHxpOPhAcbm4MzULgkFHhAVgp4JbkrT99/wpvZ7r9AdkTg7HGqL3rlaDrEcWfL7Lu6TnhBdq5',
                    label: 'mydeploykey',
                    type: 'deploy_key',
                    created_on: '2018-08-15T23:50:59.993890+00:00',
                    repository: {
                      full_name: 'mleu/test',
                      name: 'test',
                      type: 'repository',
                      uuid: '{85d08b4e-571d-44e9-a507-fa476535aa98}',
                    },
                    links: {
                      self: {
                        href: 'https://api.bitbucket.org/2.0/repositories/mleu/test/deploy-keys/123',
                      },
                    },
                    last_used: null,
                    comment: 'mleu@C02W454JHTD8',
                  },
                },
              },
            },
          },
        },
        '400': { description: 'Invalid deploy key inputs' },
        '403': {
          description: 'If the specified user or repository is not accessible to the current user',
        },
        '404': {
          description: 'If the specified user or repository does not exist',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['repository', 'repository:admin'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/deploy-keys/:key_id',
    describeRoute({
      tags: ['Deployments'],
      description: 'Returns the deploy key belonging to a specific key.',
      summary: 'Get a repository deploy key',
      responses: {
        '200': {
          description: 'Deploy key matching the key ID',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeployKeySchema)),
              examples: {
                response: {
                  value: {
                    comment: 'mleu@C02W454JHTD8',
                    last_used: null,
                    links: {
                      self: {
                        href: 'https://api.bitbucket.org/2.0/repositories/mleu/test/deploy-key/1234',
                      },
                    },
                    repository: {
                      full_name: 'mleu/test',
                      name: 'test',
                      type: 'repository',
                      uuid: '{85d08b4e-571d-44e9-a507-fa476535aa98}',
                    },
                    label: 'mykey',
                    created_on: '2018-08-15T23:50:59.993890+00:00',
                    key: 'ssh-rsa AAAAB3NzaC1yc2EAAAADAQABAAABAQDAK/b1cHHDr/TEV1JGQl+WjCwStKG6Bhrv0rFpEsYlyTBm1fzN0VOJJYn4ZOPCPJwqse6fGbXntEs+BbXiptR+++HycVgl65TMR0b5ul5AgwrVdZdT7qjCOCgaSV74/9xlHDK8oqgGnfA7ZoBBU+qpVyaloSjBdJfLtPY/xqj4yHnXKYzrtn/uFc4Kp9Tb7PUg9Io3qohSTGJGVHnsVblq/rToJG7L5xIo0OxK0SJSQ5vuId93ZuFZrCNMXj8JDHZeSEtjJzpRCBEXHxpOPhAcbm4MzULgkFHhAVgp4JbkrT99/wpvZ7r9AdkTg7HGqL3rlaDrEcWfL7Lu6TnhBdq5',
                    id: 1234,
                    type: 'deploy_key',
                  },
                },
              },
            },
          },
        },
        '403': {
          description: 'If the specified user or repository is not accessible to the current user',
        },
        '404': {
          description: 'If the specified user or repository does not exist',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['repository', 'repository:admin'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key_id: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/deploy-keys/:key_id',
    describeRoute({
      tags: ['Deployments'],
      description:
        'Update an existing deploy key in a repository.\n\nThe same key needs to be passed in but the comment and label can change.\n\nExample:\n```\n$ curl -X PUT \\\n-H "Authorization <auth header>" \\\n-H "Content-type: application/json" \\\nhttps://api.bitbucket.org/2.0/repositories/mleu/test/deploy-keys/1234 -d \\\n\'{\n    "label": "newlabel",\n    "key": "ssh-rsa AAAAB3NzaC1yc2EAAAADAQABAAABAQDAK/b1cHHDr/TEV1JGQl+WjCwStKG6Bhrv0rFpEsYlyTBm1fzN0VOJJYn4ZOPCPJwqse6fGbXntEs+BbXiptR+++HycVgl65TMR0b5ul5AgwrVdZdT7qjCOCgaSV74/9xlHDK8oqgGnfA7ZoBBU+qpVyaloSjBdJfLtPY/xqj4yHnXKYzrtn/uFc4Kp9Tb7PUg9Io3qohSTGJGVHnsVblq/rToJG7L5xIo0OxK0SJSQ5vuId93ZuFZrCNMXj8JDHZeSEtjJzpRCBEXHxpOPhAcbm4MzULgkFHhAVgp4JbkrT99/wpvZ7r9AdkTg7HGqL3rlaDrEcWfL7Lu6TnhBdq5 newcomment",\n}\'\n```',
      summary: 'Update a repository deploy key',
      responses: {
        '200': {
          description: 'The newly updated deploy key.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeployKeySchema)),
              examples: {
                response: {
                  value: {
                    comment: 'newcomment',
                    last_used: null,
                    links: {
                      self: {
                        href: 'https://api.bitbucket.org/2.0/repositories/mleu/test/deploy-keys/1234',
                      },
                    },
                    repository: {
                      full_name: 'mleu/test',
                      name: 'test',
                      type: 'repository',
                      uuid: '{85d08b4e-571d-44e9-a507-fa476535aa98}',
                    },
                    label: 'newlabel',
                    created_on: '2018-08-15T23:50:59.993890+00:00',
                    key: 'ssh-rsa AAAAB3NzaC1yc2EAAAADAQABAAABAQDAK/b1cHHDr/TEV1JGQl+WjCwStKG6Bhrv0rFpEsYlyTBm1fzN0VOJJYn4ZOPCPJwqse6fGbXntEs+BbXiptR+++HycVgl65TMR0b5ul5AgwrVdZdT7qjCOCgaSV74/9xlHDK8oqgGnfA7ZoBBU+qpVyaloSjBdJfLtPY/xqj4yHnXKYzrtn/uFc4Kp9Tb7PUg9Io3qohSTGJGVHnsVblq/rToJG7L5xIo0OxK0SJSQ5vuId93ZuFZrCNMXj8JDHZeSEtjJzpRCBEXHxpOPhAcbm4MzULgkFHhAVgp4JbkrT99/wpvZ7r9AdkTg7HGqL3rlaDrEcWfL7Lu6TnhBdq5',
                    id: 1234,
                    type: 'deploy_key',
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'If the submitted key or related value is invalid',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '403': {
          description:
            'If the current user does not have permission to add a key for the specified user',
        },
        '404': {
          description: 'If the specified user, repository, or deploy key does not exist',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['repository', 'repository:admin'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key_id: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/deploy-keys/:key_id',
    describeRoute({
      tags: ['Deployments'],
      description: 'This deletes a deploy key from a repository.',
      summary: 'Delete a repository deploy key',
      responses: {
        '204': { description: 'The key has been deleted' },
        '403': {
          description:
            'If the current user does not have permission to delete a key for the specified user',
        },
        '404': {
          description: 'If the specified user, repository, or deploy key does not exist',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['repository', 'repository:admin'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key_id: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/deployments',
    describeRoute({
      tags: ['Deployments'],
      description: 'Find deployments',
      summary: 'List deployments',
      operationId: 'getDeploymentsForRepository',
      responses: {
        '200': {
          description: 'The matching deployments.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedDeploymentsSchema)),
            },
          },
        },
      },
      security: [{ oauth2: ['pipeline'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, repo_slug: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/deployments/:deployment_uuid',
    describeRoute({
      tags: ['Deployments'],
      description: 'Retrieve a deployment',
      summary: 'Get a deployment',
      operationId: 'getDeploymentForRepository',
      responses: {
        '200': {
          description: 'The deployment.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DeploymentSchema)) },
          },
        },
        '404': {
          description: 'No account, repository or deployment with the UUID provided exists.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['pipeline'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          deployment_uuid: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/deployments_config/environments/:environment_uuid/variables',
    describeRoute({
      tags: ['Pipelines'],
      description: 'Find deployment environment level variables.',
      summary: 'List variables for an environment',
      operationId: 'getDeploymentVariables',
      responses: {
        '200': {
          description: 'The retrieved deployment variables.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedDeploymentVariableSchema)),
            },
          },
        },
      },
      security: [{ oauth2: ['pipeline'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          environment_uuid: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/deployments_config/environments/:environment_uuid/variables',
    describeRoute({
      tags: ['Pipelines'],
      description: 'Create a deployment environment level variable.',
      summary: 'Create a variable for an environment',
      operationId: 'createDeploymentVariable',
      responses: {
        '201': {
          description: 'The variable was created.',
          headers: {
            Location: {
              description: 'The URL of the newly created variable.',
              schema: { type: 'string' },
            },
          },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeploymentVariableSchema)),
            },
          },
        },
        '404': {
          description:
            'The account, repository, environment or variable with the given UUID was not found.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '409': {
          description: 'A variable with the provided key already exists.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['pipeline:variable'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          environment_uuid: Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DeploymentVariableSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/deployments_config/environments/:environment_uuid/variables/:variable_uuid',
    describeRoute({
      tags: ['Pipelines'],
      description: 'Update a deployment environment level variable.',
      summary: 'Update a variable for an environment',
      operationId: 'updateDeploymentVariable',
      responses: {
        '200': {
          description: 'The deployment variable was updated.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeploymentVariableSchema)),
            },
          },
        },
        '404': {
          description:
            'The account, repository, environment or variable with the given UUID was not found.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['pipeline:variable'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          environment_uuid: Schema.String,
          variable_uuid: Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DeploymentVariableSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/deployments_config/environments/:environment_uuid/variables/:variable_uuid',
    describeRoute({
      tags: ['Pipelines'],
      description: 'Delete a deployment environment level variable.',
      summary: 'Delete a variable for an environment',
      operationId: 'deleteDeploymentVariable',
      responses: {
        '204': { description: 'The variable was deleted.' },
        '404': {
          description:
            'The account, repository, environment or variable with given UUID was not found.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['pipeline:variable'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          environment_uuid: Schema.String,
          variable_uuid: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/diff/:spec',
    describeRoute({
      tags: ['Commits'],
      description:
        "Produces a raw git-style diff.\n\n#### Single commit spec\n\nIf the `spec` argument to this API is a single commit, the diff is\nproduced against the first parent of the specified commit.\n\n#### Two commit spec\n\nTwo commits separated by `..` may be provided as the `spec`, e.g.,\n`3a8b42..9ff173`. When two commits are provided and the `topic` query\nparameter is true, this API produces a 2-way three dot diff.\nThis is the diff between source commit and the merge base of the source\ncommit and the destination commit. When the `topic` query param is false,\na simple git-style diff is produced.\n\nThe two commits are interpreted as follows:\n\n* First commit: the commit containing the changes we wish to preview\n* Second commit: the commit representing the state to which we want to\n  compare the first commit\n* **Note**: This is the opposite of the order used in `git diff`.\n\n#### Comparison to patches\n\nWhile similar to patches, diffs:\n\n* Don't have a commit header (username, commit message, etc)\n* Support the optional `path=foo/bar.py` query param to filter\n  the diff to just that one file diff\n\n#### Response\n\nThe raw diff is returned as-is, in whatever encoding the files in the\nrepository use. It is not decoded into unicode. As such, the\ncontent-type is `text/plain`.",
      summary: 'Compare two commits',
      responses: {
        '200': { description: 'The raw diff' },
        '555': {
          description:
            'If the diff was too large and timed out.\n\nSince this endpoint does not employ any form of pagination, but\ninstead returns the diff as a single document, it can run into\ntrouble on very large diffs. If Bitbucket times out in cases\nlike these, a 555 status code is returned.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['repository'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, spec: Schema.String, workspace: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          context: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          path: Schema.optionalKey(Schema.String),
          ignore_whitespace: Schema.optionalKey(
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
          binary: Schema.optionalKey(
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
          renames: Schema.optionalKey(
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
          merge: Schema.optionalKey(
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
          topic: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/diffstat/:spec',
    describeRoute({
      tags: ['Commits'],
      description:
        'Produces a response in JSON format with a record for every path\nmodified, including information on the type of the change and the\nnumber of lines added and removed.\n\n#### Single commit spec\n\nIf the `spec` argument to this API is a single commit, the diff is\nproduced against the first parent of the specified commit.\n\n#### Two commit spec\n\nTwo commits separated by `..` may be provided as the `spec`, e.g.,\n`3a8b42..9ff173`. When two commits are provided and the `topic` query\nparameter is true, this API produces a 2-way three dot diff.\nThis is the diff between source commit and the merge base of the source\ncommit and the destination commit. When the `topic` query param is false,\na simple git-style diff is produced.\n\nThe two commits are interpreted as follows:\n\n* First commit: the commit containing the changes we wish to preview\n* Second commit: the commit representing the state to which we want to\n  compare the first commit\n* **Note**: This is the opposite of the order used in `git diff`.',
      summary: 'Compare two commit diff stats',
      responses: {
        '200': {
          description: 'The diff stats',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedDiffstatsSchema)),
              examples: {
                response: {
                  value: {
                    pagelen: 500,
                    values: [
                      {
                        type: 'diffstat',
                        status: 'modified',
                        lines_removed: 1,
                        lines_added: 2,
                        old: {
                          path: 'setup.py',
                          escaped_path: 'setup.py',
                          type: 'commit_file',
                          links: {
                            self: {
                              href: 'https://api.bitbucket.org/2.0/repositories/bitbucket/geordi/src/e1749643d655d7c7014001a6c0f58abaf42ad850/setup.py',
                            },
                          },
                        },
                        new: {
                          path: 'setup.py',
                          escaped_path: 'setup.py',
                          type: 'commit_file',
                          links: {
                            self: {
                              href: 'https://api.bitbucket.org/2.0/repositories/bitbucket/geordi/src/d222fa235229c55dad20b190b0b571adf737d5a6/setup.py',
                            },
                          },
                        },
                      },
                    ],
                    page: 1,
                    size: 1,
                  },
                },
              },
            },
          },
        },
        '555': {
          description: 'If generating the diffstat timed out.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['repository'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, spec: Schema.String, workspace: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ignore_whitespace: Schema.optionalKey(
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
          merge: Schema.optionalKey(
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
          path: Schema.optionalKey(Schema.String),
          renames: Schema.optionalKey(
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
          topic: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/downloads',
    describeRoute({
      tags: ['Downloads'],
      description: 'Returns a list of download links associated with the repository.',
      summary: 'List download artifacts',
      responses: {
        '200': {
          description: 'Returns a paginated list of the downloads associated with the repository.',
        },
        '403': {
          description: 'User is not authorized to read from the repository.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['repository'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/downloads',
    describeRoute({
      tags: ['Downloads'],
      description:
        'Upload new download artifacts.\n\nTo upload files, perform a `multipart/form-data` POST containing one\nor more `files` fields:\n\n    $ echo Hello World > hello.txt\n    $ curl -s -u evzijst -X POST https://api.bitbucket.org/2.0/repositories/evzijst/git-tests/downloads -F files=@hello.txt\n\nWhen a file is uploaded with the same name as an existing artifact,\nthen the existing file will be replaced.',
      summary: 'Upload a download artifact',
      responses: {
        '201': { description: 'The artifact was uploaded sucessfully.' },
        '400': {
          description: 'Bad Request.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '403': {
          description: 'User is not authorized to write to the repository.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '406': {
          description: 'Unsupported Content-Type. Use multiplart/form-data.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['repository:write'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/downloads/:filename',
    describeRoute({
      tags: ['Downloads'],
      description:
        "Return a redirect to the contents of a download artifact.\n\nThis endpoint returns the actual file contents and not the artifact's\nmetadata.\n\n    $ curl -s -L https://api.bitbucket.org/2.0/repositories/evzijst/git-tests/downloads/hello.txt\n    Hello World",
      summary: 'Get a download artifact link',
      responses: {
        '302': { description: 'Redirects to the url of the specified download artifact.' },
        '403': {
          description: 'User is not authorized to read from the repository.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'The specified download artifact does not exist.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['repository'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filename: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/downloads/:filename',
    describeRoute({
      tags: ['Downloads'],
      description: 'Deletes the specified download artifact from the repository.',
      summary: 'Delete a download artifact',
      responses: {
        '204': { description: 'The specified download artifact was deleted.' },
        '403': {
          description: 'User is not authorized to write to the repository.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'The specified download does not exist.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['repository:write'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filename: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/effective-branching-model',
    describeRoute({
      tags: ['Branching model'],
      description: '',
      summary: 'Get the effective, or currently applied, branching model for a repository',
      responses: {
        '200': {
          description: 'The effective branching model object',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EffectiveRepoBranchingModelSchema)),
            },
          },
        },
        '401': {
          description: 'If the request was not authenticated',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '403': {
          description: 'If the authenticated user does not have read access to the repository',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'If the repository does not exist',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['repository'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/effective-default-reviewers',
    describeRoute({
      tags: ['Pullrequests'],
      description:
        "Returns the repository's effective default reviewers. This includes both default\nreviewers defined at the repository level as well as those inherited from its project.\n\nThese are the users that are automatically added as reviewers on every\nnew pull request that is created.",
      summary: 'List effective default reviewers',
      responses: {
        '200': {
          description: 'The paginated list of effective default reviewers',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedDefaultReviewerAndTypeSchema)),
              examples: {
                response: {
                  value: {
                    pagelen: 20,
                    values: [
                      {
                        user: {
                          display_name: 'Patrick Wolf',
                          uuid: '{9565301a-a3cf-4b5d-88f4-dd6af8078d7e}',
                        },
                        reviewer_type: 'project',
                        type: 'default_reviewer',
                      },
                      {
                        user: {
                          display_name: 'Davis Lee',
                          uuid: '{f0e0e8e9-66c1-4b85-a784-44a9eb9ef1a6}',
                        },
                        reviewer_type: 'repository',
                        type: 'default_reviewer',
                      },
                    ],
                    page: 1,
                    size: 2,
                  },
                },
              },
            },
          },
        },
        '403': {
          description:
            'If the authenticated user does not have access to view the default reviewers',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['pullrequest'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/environments',
    describeRoute({
      tags: ['Deployments'],
      description: 'Find environments',
      summary: 'List environments',
      operationId: 'getEnvironmentsForRepository',
      responses: {
        '200': {
          description: 'The matching environments.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedEnvironmentsSchema)),
            },
          },
        },
      },
      security: [{ oauth2: ['pipeline'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, repo_slug: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/environments',
    describeRoute({
      tags: ['Deployments'],
      description: 'Create an environment.',
      summary: 'Create an environment',
      operationId: 'createEnvironment',
      responses: {
        '201': {
          description: 'The environment was created.',
          headers: {
            Location: {
              description: 'The URL of the newly created environment.',
              schema: { type: 'string' },
            },
          },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeploymentEnvironmentSchema)),
            },
          },
        },
        '404': {
          description: 'The account or repository does not exist.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '409': {
          description: 'An environment host with the provided name already exists.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['pipeline'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, repo_slug: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DeploymentEnvironmentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/environments/:environment_uuid',
    describeRoute({
      tags: ['Deployments'],
      summary: 'Get an environment',
      description: 'Retrieve an environment',
      operationId: 'getEnvironmentForRepository',
      responses: {
        '200': {
          description: 'The environment.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeploymentEnvironmentSchema)),
            },
          },
        },
        '404': {
          description: 'No account, repository or environment with the UUID provided exists.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['pipeline'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          environment_uuid: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/environments/:environment_uuid',
    describeRoute({
      tags: ['Deployments'],
      description: 'Delete an environment',
      summary: 'Delete an environment',
      operationId: 'deleteEnvironmentForRepository',
      responses: {
        '204': { description: 'The environment was deleted.' },
        '404': {
          description: 'No account or repository with the UUID provided exists.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['pipeline'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          environment_uuid: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/environments/:environment_uuid/changes',
    describeRoute({
      tags: ['Deployments'],
      description: 'Update an environment',
      summary: 'Update an environment',
      operationId: 'updateEnvironmentForRepository',
      responses: {
        '202': { description: 'The environment update request was accepted.' },
        '404': {
          description: 'No account, repository or environment with the UUID provided exists.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['pipeline'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          environment_uuid: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/file-conflicts/:spec',
    describeRoute({
      tags: ['Commits'],
      description: 'Get file conflicts for a commit spec',
      summary: 'Get file conflicts for a commit spec',
      responses: {
        '200': {
          description: 'A paginated list of file conflicts',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedFileConflictsSchema)),
              examples: {
                response: {
                  value: {
                    pagelen: 500,
                    page: 1,
                    size: 2,
                    values: [
                      {
                        path: 'src/main/App.java',
                        scenario: 'content',
                        message: 'File modified in both source and destination',
                      },
                      {
                        path: 'README.md',
                        scenario: 'content',
                        message: 'File modified in both source and destination',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '404': {
          description:
            'If the spec cannot be resolved, which may be due to an invalid spec, or commits/refs not present in the repository',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['repository'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, spec: Schema.String, workspace: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/filehistory/:commit/:path',
    describeRoute({
      tags: ['Source', 'Repositories'],
      description:
        "Returns a paginated list of commits that modified the specified file.\n\nCommits are returned in reverse chronological order. This is roughly\nequivalent to the following commands:\n\n    $ git log --follow --date-order <sha> <path>\n\nBy default, Bitbucket will follow renames and the path name in the\nreturned entries reflects that. This can be turned off using the\n`?renames=false` query parameter.\n\nResults are returned in descending chronological order by default, and\nlike most endpoints you can\n[filter and sort](/cloud/bitbucket/rest/intro/#filtering) the response to\nonly provide exactly the data you want.\n\nThe example response returns commits made before 2011-05-18 against a file\nnamed `README.rst`. The results are filtered to only return the path and\ndate. This request can be made using:\n\n```\n$ curl 'https://api.bitbucket.org/2.0/repositories/evzijst/dogslow/filehistory/master/README.rst'\\\n  '?fields=values.next,values.path,values.commit.date&q=commit.date<=2011-05-18'\n```\n\nIn the response you can see that the file was renamed to `README.rst`\nby the commit made on 2011-05-16, and was previously named `README.txt`.",
      summary: 'List commits that modified a file',
      responses: {
        '200': {
          description: 'A paginated list of commits that modified the specified file',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedFilesSchema)),
              examples: {
                response: {
                  value: {
                    values: [
                      { commit: { date: '2011-05-17T07:32:09+00:00' }, path: 'README.rst' },
                      { commit: { date: '2011-05-16T06:33:28+00:00' }, path: 'README.txt' },
                      { commit: { date: '2011-05-16T06:15:39+00:00' }, path: 'README.txt' },
                    ],
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'If the repository does not exist.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['repository'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          commit: Schema.String,
          path: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          renames: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/forks',
    describeRoute({
      tags: ['Repositories'],
      description: 'Returns a paginated list of all the forks of the specified\nrepository.',
      summary: 'List repository forks',
      responses: {
        '200': {
          description: 'All forks.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedRepositoriesSchema)),
            },
          },
        },
      },
      security: [{ oauth2: ['repository'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          role: Schema.optionalKey(Schema.Literals(['admin', 'contributor', 'member', 'owner'])),
          q: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/forks',
    describeRoute({
      tags: ['Repositories'],
      description:
        "Creates a new fork of the specified repository.\n\n#### Forking a repository\n\nTo create a fork, specify the workspace explicitly as part of the\nrequest body:\n\n```\n$ curl -X POST -u jdoe https://api.bitbucket.org/2.0/repositories/atlassian/bbql/forks \\\n  -H 'Content-Type: application/json' -d '{\n    \"name\": \"bbql_fork\",\n    \"workspace\": {\n      \"slug\": \"atlassian\"\n    }\n}'\n```\n\nTo fork a repository into the same workspace, also specify a new `name`.\n\nWhen you specify a value for `name`, it will also affect the `slug`.\nThe `slug` is reflected in the repository URL of the new fork. It is\nderived from `name` by substituting non-ASCII characters, removes\nwhitespace, and changes characters to lower case. For example,\n`My repo` would turn into `my_repo`.\n\nYou need contributor access to create new forks within a workspace.\n\n\n#### Change the properties of a new fork\n\nBy default the fork inherits most of its properties from the parent.\nHowever, since the optional POST body document follows the normal\n`repository` JSON schema and you can override the new fork's\nproperties.\n\nProperties that can be overridden include:\n\n* description\n* fork_policy\n* language\n* mainbranch\n* is_private (note that a private repo's fork_policy might prohibit\n  the creation of public forks, in which `is_private=False` would fail)\n* has_issues (to initialize or disable the new repo's issue tracker --\n  note that the actual contents of the parent repository's issue\n  tracker are not copied during forking)\n* has_wiki (to initialize or disable the new repo's wiki --\n  note that the actual contents of the parent repository's wiki are not\n  copied during forking)\n* project (when forking into a private project, the fork's `is_private`\n  must be `true`)\n\nProperties that cannot be modified include:\n\n* scm\n* parent\n* full_name",
      summary: 'Fork a repository',
      responses: {
        '201': {
          description: 'The newly created fork.',
          headers: {
            Location: {
              description: 'The URL of the newly created fork',
              schema: { type: 'string' },
            },
          },
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(RepositorySchema)) },
          },
        },
      },
      security: [{ oauth2: ['repository:write'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(RepositorySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/hooks',
    describeRoute({
      operationId: 'list_repository_hooks',
      summary: 'List webhooks for a repository',
      description: 'Returns a paginated list of webhooks installed on this repository.\n',
      tags: ['Repositories', 'Webhooks'],
      responses: {
        '200': {
          description: 'The paginated list of installed webhooks.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedWebhookSubscriptionsSchema)),
            },
          },
        },
        '403': {
          description: 'If the authenticated user is not an owner on the specified repository.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'If the webhook or repository does not exist.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['webhook'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, repo_slug: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/hooks',
    describeRoute({
      operationId: 'create_repository_hook',
      summary: 'Create a webhook for a repository',
      description:
        'Creates a new webhook on the specified repository.\n\nWorkspace webhooks are fired for events from all repositories\ncontained by that workspace.\n\nExample:\n```\n$ curl -X POST -u credentials -H \'Content-Type: application/json\'\n  https://api.bitbucket.org/2.0/workspaces/my-workspace/hooks\n  -d \'\n    {\n      "description": "Webhook Description",\n      "url": "https://example.com/",\n      "active": true,\n      "secret": "this is a really bad secret",\n      "events": [\n        "repo:push",\n        "issue:created",\n        "issue:updated"\n      ]\n    }\'\n```\n\nWhen the `secret` is provided it will be used as the key to\ngenerate a HMAC digest value sent in the `X-Hub-Signature` header\nat delivery time. Passing a `null` or empty `secret` or not\npassing a `secret` will leave the webhook\'s secret unset.\nBitbucket only generates the `X-Hub-Signature` when the webhook\'s\nsecret is set.\n\nThis call requires the webhook scope, as well as any scope\nthat applies to the events that the webhook subscribes to. In the\nexample above that means: `webhook`, `repository` and `issue`.\n\nThe `url` must properly resolve and cannot be an internal,\nnon-routed address.\n',
      tags: ['Repositories', 'Webhooks'],
      responses: {
        '201': {
          description: 'If the webhook was registered successfully.',
          headers: {
            Location: {
              description: 'The URL of new newly created webhook.',
              schema: { type: 'string' },
            },
          },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WebhookSubscriptionSchema)),
            },
          },
        },
        '403': {
          description:
            'If the authenticated user does not have permission to install webhooks on the specified repository.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'If the webhook or repository does not exist.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['webhook'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, repo_slug: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/hooks/:uid',
    describeRoute({
      operationId: 'get_repository_hook',
      summary: 'Get a webhook for a repository',
      description:
        'Returns the webhook with the specified id installed on the\nspecified repository.\n',
      tags: ['Repositories', 'Webhooks'],
      responses: {
        '200': {
          description: 'The webhook subscription object.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WebhookSubscriptionSchema)),
            },
          },
        },
        '404': {
          description: 'If the webhook or repository does not exist.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['webhook'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, repo_slug: Schema.String, uid: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/hooks/:uid',
    describeRoute({
      operationId: 'update_repository_hook',
      summary: 'Update a webhook for a repository',
      description:
        "Updates the specified webhook subscription.\n\nThe following properties can be mutated:\n\n* `description`\n* `url`\n* `secret`\n* `active`\n* `events`\n\nThe hook's secret is used as a key to generate the HMAC hex digest\nsent in the `X-Hub-Signature` header at delivery time. This\nsignature is only generated when the hook has a secret.\n\nSet the hook's secret by passing the new value in the `secret`\nfield. Passing a `null` value in the `secret` field will remove\nthe secret from the hook. The hook's secret can be left unchanged\nby not passing the `secret` field in the request.\n",
      tags: ['Repositories', 'Webhooks'],
      responses: {
        '200': {
          description: 'The webhook subscription object.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WebhookSubscriptionSchema)),
            },
          },
        },
        '403': {
          description:
            'If the authenticated user does not have permission to update\nthe webhook.\n',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'If the webhook or repository does not exist.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['webhook'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, repo_slug: Schema.String, uid: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/hooks/:uid',
    describeRoute({
      operationId: 'delete_repository_hook',
      summary: 'Delete a webhook for a repository',
      description: 'Deletes the specified webhook subscription from the given\nrepository.\n',
      tags: ['Repositories', 'Webhooks'],
      responses: {
        '204': { description: 'When the webhook was deleted successfully' },
        '403': {
          description:
            'If the authenticated user does not have permission to update\nthe webhook.\n',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'If the webhook or repository does not exist.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['webhook'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, repo_slug: Schema.String, uid: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/merge-base/:revspec',
    describeRoute({
      tags: ['Commits'],
      description:
        'Returns the best common ancestor between two commits, specified in a revspec\nof 2 commits (e.g. 3a8b42..9ff173).\n\nIf more than one best common ancestor exists, only one will be returned. It is\nunspecified which will be returned.',
      summary: 'Get the common ancestor between two commits',
      responses: {
        '200': {
          description: 'The merge base of the provided spec.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CommitSchema)) },
          },
        },
        '401': {
          description: 'If the request was not authenticated.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '403': {
          description:
            'If the authenticated user does not have access to any of the repositories specified.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'If the repository or ref in the spec does not exist.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['repository'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repo_slug: Schema.String,
          revspec: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/merge-queues',
    describeRoute({
      tags: ['Merge queues'],
      summary: 'List merge queues',
      description: 'Lists merge queues configured for a repository. Optionally filter by branch.',
      operationId: 'listMergeQueues',
      responses: {
        '200': {
          description: 'Merge queues retrieved successfully.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedMergeQueuesSchema)),
            },
          },
        },
        '401': {
          description: 'Authentication is required.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '403': {
          description: 'The caller does not have read access to the repository.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'The repository does not exist.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['repository'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, repo_slug: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          target_branch: Schema.optionalKey(Schema.String),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          pagelen: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/merge-queues/:merge_queue_uuid',
    describeRoute({
      tags: ['Merge queues'],
      summary: 'Get a merge queue',
      description: 'Gets a merge queue by UUID.',
      operationId: 'getMergeQueue',
      responses: {
        '200': {
          description: 'Merge queue retrieved successfully.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(MergeQueueSchema)) },
          },
        },
        '400': {
          description: 'The merge queue UUID is invalid.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '401': {
          description: 'Authentication is required.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '403': {
          description: 'The caller does not have read access to the repository.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'The repository or merge queue does not exist.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['repository'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          merge_queue_uuid: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/merge-queues/:merge_queue_uuid/queue',
    describeRoute({
      tags: ['Merge queues'],
      summary: 'List pullrequests in a merge queue',
      description: 'Lists pullrequests currently associated with a merge queue.',
      operationId: 'listMergeQueuePullRequests',
      responses: {
        '200': {
          description: 'Merge queue pullrequests retrieved successfully.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedMergeQueuePullrequestsSchema)),
            },
          },
        },
        '400': {
          description: 'The merge queue UUID is invalid.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '401': {
          description: 'Authentication is required.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '403': {
          description: 'The caller does not have read access to the pullrequest.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'The repository or merge queue does not exist.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['pullrequest'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          merge_queue_uuid: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          pagelen: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/merge-queues/:merge_queue_uuid/queue/:pullrequest_id',
    describeRoute({
      tags: ['Merge queues'],
      summary: 'Get a pullrequest in a merge queue',
      description: 'Gets a specific pullrequest in a merge queue.',
      operationId: 'getMergeQueuePullRequest',
      responses: {
        '200': {
          description: 'Merge queue pullrequest retrieved successfully.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MergeQueuePullrequestSchema)),
            },
          },
        },
        '400': {
          description: 'The merge queue UUID is invalid.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '401': {
          description: 'Authentication is required.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '403': {
          description: 'The caller does not have read access to the pullrequest.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description:
            'The repository, merge queue, or pullrequest does not exist, or the pullrequest is no longer in the merge queue.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['pullrequest'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          merge_queue_uuid: Schema.String.check(Schema.isUUID()),
          pullrequest_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/merge-queues/:merge_queue_uuid/queue/:pullrequest_id',
    describeRoute({
      tags: ['Merge queues'],
      summary: 'Remove a pullrequest from a merge queue',
      description: 'Removes a pullrequest from the specified merge queue asynchronously.',
      operationId: 'removePullRequestFromMergeQueue',
      responses: {
        '202': { description: 'The remove request was accepted.' },
        '400': {
          description: 'The merge queue UUID is invalid.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '401': {
          description: 'Authentication is required.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '403': {
          description: 'The caller does not have write access to the pullrequest.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'The repository, merge queue, or pullrequest does not exist.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['pullrequest:write'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          merge_queue_uuid: Schema.String.check(Schema.isUUID()),
          pullrequest_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/override-settings',
    describeRoute({
      tags: ['Repositories'],
      description: '',
      summary: 'Retrieve the inheritance state for repository settings',
      responses: {
        '200': {
          description: 'The repository setting inheritance state',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RepositoryInheritanceStateSchema)),
            },
          },
        },
        '404': {
          description: 'If no repository exists at this location',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['repository:admin'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/override-settings',
    describeRoute({
      tags: ['Repositories'],
      description: '',
      summary: 'Set the inheritance state for repository settings\n                ',
      responses: {
        '204': {
          description: 'The repository setting inheritance state was set and no content returned',
        },
        '404': {
          description: 'If no repository exists at this location',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['repository:admin'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/patch/:spec',
    describeRoute({
      tags: ['Commits'],
      description:
        'Produces a raw patch for a single commit (diffed against its first\nparent), or a patch-series for a revspec of 2 commits (e.g.\n`3a8b42..9ff173` where the first commit represents the source and the\nsecond commit the destination).\n\nIn case of the latter (diffing a revspec), a patch series is returned\nfor the commits on the source branch (`3a8b42` and its ancestors in\nour example).\n\nWhile similar to diffs, patches:\n\n* Have a commit header (username, commit message, etc)\n* Do not support the `path=foo/bar.py` query parameter\n\nThe raw patch is returned as-is, in whatever encoding the files in the\nrepository use. It is not decoded into unicode. As such, the\ncontent-type is `text/plain`.',
      summary: 'Get a patch for two commits',
      responses: {
        '200': { description: 'The raw patches' },
        '555': {
          description:
            'If the diff was too large and timed out.\n\nSince this endpoint does not employ any form of pagination, but\ninstead returns the diff as a single document, it can run into\ntrouble on very large diffs. If Bitbucket times out in cases\nlike these, a 555 status code is returned.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['repository'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, spec: Schema.String, workspace: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/permissions-config/groups',
    describeRoute({
      tags: ['Repositories'],
      description:
        'Returns a paginated list of explicit group permissions for the given repository.\nThis endpoint does not support BBQL features.',
      summary: 'List explicit group permissions for a repository',
      responses: {
        '200': {
          description: 'Paginated of explicit group permissions on the repository.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(PaginatedRepositoryGroupPermissionsSchema),
              ),
              examples: {
                response: {
                  value: {
                    pagelen: 10,
                    values: [
                      {
                        type: 'repository_group_permission',
                        group: { type: 'group', name: 'Administrators', slug: 'administrators' },
                        permission: 'admin',
                        links: {
                          self: {
                            href: 'https://api.bitbucket.org/2.0/repositories/atlassian_tutorial/geordi/permissions-config/groups/administrators',
                          },
                        },
                      },
                      {
                        type: 'repository_group_permission',
                        group: { type: 'group', name: 'Developers', slug: 'developers' },
                        permission: 'read',
                        links: {
                          self: {
                            href: 'https://api.bitbucket.org/2.0/repositories/atlassian_tutorial/geordi/permissions-config/groups/developers',
                          },
                        },
                      },
                    ],
                    page: 1,
                    size: 2,
                  },
                },
              },
            },
          },
        },
        '401': {
          description: "The user couldn't be authenticated.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '403': {
          description: "The requesting user isn't an admin of the repository.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description:
            "One or both of the workspace and repository doesn't exist for the given identifiers.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['repository:admin'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/permissions-config/groups/:group_slug',
    describeRoute({
      tags: ['Repositories'],
      description:
        'Returns the group permission for a given group slug and repository\n\nOnly users with admin permission for the repository may access this resource.\n\nPermissions can be:\n\n* `admin`\n* `write`\n* `read`\n* `none`',
      summary: 'Get an explicit group permission for a repository',
      responses: {
        '200': {
          description: 'Group permission for group slug and repository',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RepositoryGroupPermissionSchema)),
              examples: {
                response: {
                  value: {
                    type: 'repository_group_permission',
                    group: {
                      type: 'group',
                      name: 'Developers',
                      slug: 'developers',
                      full_slug: 'atlassian_tutorial:developers',
                    },
                    permission: 'read',
                    links: {
                      self: {
                        href: 'https://api.bitbucket.org/2.0/repositories/atlassian_tutorial/geordi/permissions-config/groups/developers',
                      },
                    },
                  },
                },
              },
            },
          },
        },
        '401': {
          description: "The user couldn't be authenticated.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '403': {
          description: "The requesting user isn't an admin of the repository.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'The given user, workspace, and/or repository could not be found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['repository:admin'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_slug: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/permissions-config/groups/:group_slug',
    describeRoute({
      tags: ['Repositories'],
      description:
        'Updates the group permission, or grants a new permission if one does not already exist.\n\nOnly users with admin permission for the repository may access this resource.\n\nThe only authentication method supported for this endpoint is via app passwords.\n\nPermissions can be:\n\n* `admin`\n* `write`\n* `read`',
      summary: 'Update an explicit group permission for a repository',
      responses: {
        '200': {
          description: 'Group permission updated',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RepositoryGroupPermissionSchema)),
              examples: {
                response: {
                  value: {
                    type: 'repository_group_permission',
                    group: {
                      type: 'group',
                      name: 'Developers',
                      slug: 'developers',
                      full_slug: 'atlassian_tutorial:developers',
                    },
                    permission: 'write',
                    links: {
                      self: {
                        href: 'https://api.bitbucket.org/2.0/repositories/atlassian_tutorial/geordi/permissions-config/groups/developers',
                      },
                    },
                  },
                },
              },
            },
          },
        },
        '400': {
          description:
            'No permission value was provided or the value is invalid(not one of read, write, or admin)',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '401': {
          description: "The user couldn't be authenticated.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '402': {
          description:
            "You have reached your plan's user limit and must upgrade before giving access to additional users.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '403': {
          description:
            "The requesting user isn't an admin of the repository, or the authentication method was not via app password.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description:
            'The workspace does not exist, the repository does not exist, or the group does not exist.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['repository:admin'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_slug: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        BitbucketAppsPermissionsSerializersRepoPermissionUpdateSchemaSchema,
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/permissions-config/groups/:group_slug',
    describeRoute({
      tags: ['Repositories'],
      description:
        'Deletes the repository group permission between the requested repository and group, if one exists.\n\nOnly users with admin permission for the repository may access this resource.\n\nThe only authentication method supported for this endpoint is via app passwords.',
      summary: 'Delete an explicit group permission for a repository',
      responses: {
        '204': { description: 'Group permission deleted' },
        '401': {
          description: "The user couldn't be authenticated.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '403': {
          description:
            "The requesting user isn't an admin of the repository, or the authentication method was not via app password.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description:
            'The workspace does not exist, the repository does not exist, or the group does not exist.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['repository:admin'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_slug: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/permissions-config/users',
    describeRoute({
      tags: ['Repositories'],
      description:
        'Returns a paginated list of explicit user permissions for the given repository.\nThis endpoint does not support BBQL features.',
      summary: 'List explicit user permissions for a repository',
      responses: {
        '200': {
          description: 'Paginated of explicit user permissions on the repository.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedRepositoryUserPermissionsSchema)),
              examples: {
                response: {
                  value: {
                    pagelen: 10,
                    values: [
                      {
                        type: 'repository_user_permission',
                        user: {
                          type: 'user',
                          display_name: 'Colin Cameron',
                          uuid: '{d301aafa-d676-4ee0-88be-962be7417567}',
                          account_id: '557058:ba8948b2-49da-43a9-9e8b-e7249b8e324a',
                        },
                        permission: 'admin',
                        links: {
                          self: {
                            href: 'https://api.bitbucket.org/2.0/repositories/atlassian_tutorial/geordi/permissions-config/users/557058:ba8948b2-49da-43a9-9e8b-e7249b8e324a',
                          },
                        },
                      },
                      {
                        type: 'repository_user_permission',
                        user: {
                          type: 'user',
                          display_name: 'Sean Conaty',
                          uuid: '{504c3b62-8120-4f0c-a7bc-87800b9d6f70}',
                          account_id: '557058:ba8948b2-49da-43a9-9e8b-e7249b8e324c',
                        },
                        permission: 'write',
                        links: {
                          self: {
                            href: 'https://api.bitbucket.org/2.0//repositories/atlassian_tutorial/geordi/permissions-config/users/557058:ba8948b2-49da-43a9-9e8b-e7249b8e324c',
                          },
                        },
                      },
                    ],
                    page: 1,
                    size: 2,
                  },
                },
              },
            },
          },
        },
        '401': {
          description: "The user couldn't be authenticated.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '403': {
          description: "The requesting user isn't an admin of the repository.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'No repository exists for the given repository slug and workspace.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['repository:admin'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/permissions-config/users/:selected_user_id',
    describeRoute({
      tags: ['Repositories'],
      description:
        'Returns the explicit user permission for a given user and repository.\n\nOnly users with admin permission for the repository may access this resource.\n\nPermissions can be:\n\n* `admin`\n* `write`\n* `read`\n* `none`',
      summary: 'Get an explicit user permission for a repository',
      responses: {
        '200': {
          description: 'Explicit user permission for user and repository',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RepositoryUserPermissionSchema)),
              examples: {
                response: {
                  value: {
                    type: 'repository_user_permission',
                    user: {
                      type: 'user',
                      display_name: 'Colin Cameron',
                      uuid: '{d301aafa-d676-4ee0-88be-962be7417567}',
                      account_id: '557058:ba8948b2-49da-43a9-9e8b-e7249b8e324a',
                      nickname: 'Colin Cameron',
                    },
                    permission: 'admin',
                    links: {
                      self: {
                        href: 'https://api.bitbucket.org/2.0/repositories/atlassian_tutorial/geordi/permissions-config/users/557058:ba8948b2-49da-43a9-9e8b-e7249b8e324a',
                      },
                    },
                  },
                },
              },
            },
          },
        },
        '401': {
          description: "The user couldn't be authenticated.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '403': {
          description: "The requesting user isn't an admin of the repository.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description:
            "One or both of the workspace and repository doesn't exist for the given identifiers.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['repository:admin'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repo_slug: Schema.String,
          selected_user_id: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/permissions-config/users/:selected_user_id',
    describeRoute({
      tags: ['Repositories'],
      description:
        'Updates the explicit user permission for a given user and repository. The selected user must be a member of\nthe workspace, and cannot be the workspace owner.\nOnly users with admin permission for the repository may access this resource.\n\nThe only authentication method for this endpoint is via app passwords.\n\nPermissions can be:\n\n* `admin`\n* `write`\n* `read`',
      summary: 'Update an explicit user permission for a repository',
      responses: {
        '200': {
          description: 'Explicit user permission updated',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RepositoryUserPermissionSchema)),
              examples: {
                response: {
                  value: {
                    type: 'repository_user_permission',
                    user: {
                      type: 'user',
                      display_name: 'Colin Cameron',
                      uuid: '{d301aafa-d676-4ee0-88be-962be7417567}',
                      account_id: '557058:ba8948b2-49da-43a9-9e8b-e7249b8e324a',
                      nickname: 'Colin Cameron',
                    },
                    permission: 'write',
                    links: {
                      self: {
                        href: 'https://api.bitbucket.org/2.0/repositories/atlassian_tutorial/geordi/permissions-config/users/557058:ba8948b2-49da-43a9-9e8b-e7249b8e324a',
                      },
                    },
                  },
                },
              },
            },
          },
        },
        '400': {
          description:
            'No permission value was provided or the value is invalid (not one of read, write, or admin), or the selected user is not a valid user to update.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '401': {
          description: "The user couldn't be authenticated.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '402': {
          description:
            "You have reached your plan's user limit and must upgrade before giving access to additional users.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '403': {
          description:
            "The requesting user isn't an admin of the repository, or the authentication method was not via app password.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description:
            "One or more of the workspace, repository, and selected user doesn't exist for the given identifiers.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['repository:admin'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repo_slug: Schema.String,
          selected_user_id: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        BitbucketAppsPermissionsSerializersRepoPermissionUpdateSchemaSchema,
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/permissions-config/users/:selected_user_id',
    describeRoute({
      tags: ['Repositories'],
      description:
        'Deletes the repository user permission between the requested repository and user, if one exists.\n\nOnly users with admin permission for the repository may access this resource.\n\nThe only authentication method for this endpoint is via app passwords.',
      summary: 'Delete an explicit user permission for a repository',
      responses: {
        '204': {
          description: 'The repository user permission was deleted and no content returned.',
        },
        '401': {
          description: "The user couldn't be authenticated.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '403': {
          description:
            "The requesting user isn't an admin of the repository, or the authentication method was not via app password.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description:
            "One or more of the workspace, repository, and user doesn't exist for the given identifiers.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['repository:admin'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repo_slug: Schema.String,
          selected_user_id: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines',
    describeRoute({
      tags: ['Pipelines'],
      summary: 'List pipelines',
      description:
        'Find pipelines in a repository.\n\nNote that unlike other endpoints in the Bitbucket API, this endpoint utilizes query parameters to allow filtering\nand sorting of returned results. See [query parameters](#api-repositories-workspace-repo-slug-pipelines-get-request-Query%20parameters)\nfor specific details.\n',
      operationId: 'getPipelinesForRepository',
      responses: {
        '200': {
          description: 'The matching pipelines.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedPipelinesSchema)),
            },
          },
        },
      },
      security: [{ oauth2: ['pipeline'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, repo_slug: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'creator.uuid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          'target.ref_type': Schema.optionalKey(
            Schema.Literals(['BRANCH', 'TAG', 'ANNOTATED_TAG']),
          ),
          'target.ref_name': Schema.optionalKey(Schema.String),
          'target.branch': Schema.optionalKey(Schema.String),
          'target.commit.hash': Schema.optionalKey(Schema.String),
          'target.selector.pattern': Schema.optionalKey(Schema.String),
          'target.selector.type': Schema.optionalKey(
            Schema.Literals(['BRANCH', 'TAG', 'CUSTOM', 'PULLREQUESTS', 'DEFAULT']),
          ),
          created_on: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          trigger_type: Schema.optionalKey(
            Schema.Literals(['PUSH', 'MANUAL', 'SCHEDULED', 'PARENT_STEP']),
          ),
          status: Schema.optionalKey(
            Schema.Literals([
              'PARSING',
              'PENDING',
              'PAUSED',
              'HALTED',
              'BUILDING',
              'ERROR',
              'PASSED',
              'FAILED',
              'STOPPED',
              'UNKNOWN',
            ]),
          ),
          sort: Schema.optionalKey(
            Schema.Literals(['creator.uuid', 'created_on', 'run_creation_date']),
          ),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          pagelen: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/pipelines',
    describeRoute({
      tags: ['Pipelines'],
      summary: 'Run a pipeline',
      description:
        'Endpoint to create and initiate a pipeline.\nThere are a number of different options to initiate a pipeline, where the payload of the request will determine which type of pipeline will be instantiated.\n\n## Trigger a pipeline for a branch\n\nOne way to trigger pipelines is by specifying the branch for which you want to trigger a pipeline.\nThe specified branch will be used to determine which pipeline definition from the `bitbucket-pipelines.yml` file will be applied to initiate the pipeline. The pipeline will then do a clone of the repository and checkout the latest revision of the specified branch.\n\n### Example\n\n```\n$ curl -X POST -is -u \'{atlassian_account_email}:{api_token}\' \\\n      -H \'Content-Type: application/json\' \\\n      https://api.bitbucket.org/2.0/repositories/{workspace}/{repo_slug}/pipelines/ \\\n      -d \'\n      {\n        "target": {\n          "ref_type": "branch",\n          "type": "pipeline_ref_target",\n          "ref_name": "master"\n        }\n      }\'\n```\n\n## Trigger a pipeline for a commit on a branch or tag\n\nYou can initiate a pipeline for a specific commit and in the context of a specified reference (e.g. a branch, tag or bookmark).\nThe specified reference will be used to determine which pipeline definition from the bitbucket-pipelines.yml file will be applied to initiate the pipeline. The pipeline will clone the repository and then do a checkout the specified reference.\n\nThe following reference types are supported:\n\n* `branch`\n* `named_branch`\n* `bookmark`\n * `tag`\n\n### Example\n\n```\n$ curl -X POST -is -u \'{atlassian_account_email}:{api_token}\' \\\n      -H \'Content-Type: application/json\' \\\n      https://api.bitbucket.org/2.0/repositories/{workspace}/{repo_slug}/pipelines/ \\\n      -d \'\n      {\n        "target": {\n          "commit": {\n            "type": "commit",\n            "hash": "ce5b7431602f7cbba007062eeb55225c6e18e956"\n          },\n          "ref_type": "branch",\n          "type": "pipeline_ref_target",\n          "ref_name": "master"\n        }\n      }\'\n```\n\n## Trigger a specific pipeline definition for a commit\n\nYou can trigger a specific pipeline that is defined in your `bitbucket-pipelines.yml` file for a specific commit.\nIn addition to the commit revision, you specify the type and pattern of the selector that identifies the pipeline definition. The resulting pipeline will then clone the repository and checkout the specified revision.\n\n### Example\n\n```\n$ curl -X POST -is -u \'{atlassian_account_email}:{api_token}\' \\\n      -H \'Content-Type: application/json\' \\\n      https://api.bitbucket.org/2.0/repositories/{workspace}/{repo_slug}/pipelines/ \\\n      -d \'\n      {\n        "target": {\n          "commit": {\n            "hash":"a3c4e02c9a3755eccdc3764e6ea13facdf30f923",\n            "type":"commit"\n          },\n          "selector": {\n            "type":"custom",\n            "pattern":"Deploy to production"\n          },\n          "type":"pipeline_commit_target"\n        }\n      }\'\n```\n\n## Trigger a specific pipeline definition for a commit on a branch or tag\n\nYou can trigger a specific pipeline that is defined in your `bitbucket-pipelines.yml` file for a specific commit in the context of a specified reference.\nIn addition to the commit revision, you specify the type and pattern of the selector that identifies the pipeline definition, as well as the reference information. The resulting pipeline will then clone the repository a checkout the specified reference.\n\n### Example\n\n```\n$ curl -X POST -is -u \'{atlassian_account_email}:{api_token}\' \\\n      -H \'Content-Type: application/json\' \\\n      https://api.bitbucket.org/2.0/repositories/{workspace}/{repo_slug}/pipelines/ \\\n      -d \'\n      {\n        "target": {\n          "commit": {\n            "hash":"a3c4e02c9a3755eccdc3764e6ea13facdf30f923",\n            "type":"commit"\n          },\n          "selector": {\n            "type": "custom",\n            "pattern": "Deploy to production"\n          },\n          "type": "pipeline_ref_target",\n          "ref_name": "master",\n          "ref_type": "branch"\n        }\n      }\'\n```\n\n## Trigger a custom pipeline with variables\n\nIn addition to triggering a custom pipeline that is defined in your `bitbucket-pipelines.yml` file as shown in the examples above, you can specify variables that will be available for your build. In the request, provide a list of variables, specifying the following for each variable: key, value, and whether it should be secured or not (this field is optional and defaults to not secured).\n\n### Example\n\n```\n$ curl -X POST -is -u \'{atlassian_account_email}:{api_token}\' \\\n      -H \'Content-Type: application/json\' \\\n      https://api.bitbucket.org/2.0/repositories/{workspace}/{repo_slug}/pipelines/ \\\n      -d \'\n      {\n        "target": {\n          "type": "pipeline_ref_target",\n          "ref_type": "branch",\n          "ref_name": "master",\n          "selector": {\n            "type": "custom",\n            "pattern": "Deploy to production"\n          }\n        },\n        "variables": [\n          {\n            "key": "var1key",\n            "value": "var1value",\n            "secured": true\n          },\n          {\n            "key": "var2key",\n            "value": "var2value"\n          }\n        ]\n      }\'\n```\n\n## Trigger a pull request pipeline\n\nYou can also initiate a pipeline for a specific pull request.\n\n### Example\n\n```\n$ curl -X POST -is -u \'{atlassian_account_email}:{api_token}\' \\\n      -H \'Content-Type: application/json\' \\\n      https://api.bitbucket.org/2.0/repositories/{workspace}/{repo_slug}/pipelines/ \\\n      -d \'\n      {\n        "target": {\n          "type": "pipeline_pullrequest_target",\n          "source": "pull-request-branch",\n          "destination": "master",\n          "destination_commit": {\n            "hash": "9f848b7"\n          },\n          "commit": {\n            "hash": "1a372fc"\n          },\n          "pullrequest": {\n            "id": "3"\n          },\n          "selector": {\n            "type": "pull-requests",\n            "pattern": "**"\n          }\n        }\n      }\'\n```\n\n# On-demand pipeline\n\nBy default, pipelines run using the YAML in the repository’s `bitbucket-pipelines.yml` configuration file.\nWith an _on-demand_ pipeline, you include the pipeline’s YAML in the request body. That YAML applies only\nto that run and overrides the YAML in `bitbucket-pipelines.yml`.\n\nJust like with regular pipelines, there is a number of different options to initiate an on-demand pipeline.\nHowever, since the payload contains YAML configuration in this case, _query parameters_ are used to supply\nthe necessary metadata to determine which type of pipeline will be instantiated. These query parameters\nare derived from the JSON equivalent by turning each property into a key-value pair with the JSON path\nof the property as the new key.\n\n## Optional on-demand query parameters\n\nUse `merge_defaults=true` to merge repository-level defaults into the supplied YAML. Pipelines merges\n`image`, `options`, `clone`, `export`, `labels`, and definitions. The supplied YAML still controls\npipeline steps.\n\nUse `target_branch_to_create` to create a branch from the requested branch or commit target before the\nrun starts. Pipelines then uses the new branch as the on-demand pipeline target.\n\n## Trigger on-demand pipeline for a branch\n\nYou can initiate an on-demand pipeline for a specific branch. This branch will be used to determine\nwhich pipeline definition from the supplied YAML configuration will be applied to initiate the pipeline.\nThe pipeline will then do a clone of the repository and check out the latest revision of the specified branch.\n\nTo trigger an on-demand pipeline for a _branch_ the requesting user must have **write permission** for\nthat branch (which can be limited by [branch restrictions](https://support.atlassian.com/bitbucket-cloud/docs/use-branch-permissions/)).\n\n### Example\n\n```\n$ curl -X POST -is -u \'{atlassian_account_email}:{api_token}\' \\\n      -H \'Content-Type: application/yaml\' \\\n      https://api.bitbucket.org/2.0/repositories/{workspace}/{repo_slug}/pipelines?target.type=pipeline_ref_target&target.ref_type=branch&target.ref_name=master \\\n      -d \'\npipelines:\n  default:\n    - step:\n        script:\n          - echo This is an on-demand pipeline\'\n```\n\n## Trigger on-demand pipeline for a commit on a branch or tag\n\nYou can initiate an on-demand pipeline for a specific commit and in the context of a specified reference\n(branch or tag). The specified reference will be used to determine which pipeline definition from the supplied\nYAML configuration will be applied to initiate the pipeline. The pipeline will clone the repository and\ncheck out the specified reference.\n\nTo trigger an on-demand pipeline for a _branch_ the requesting user must have **write permission** for\nthat branch (which can be limited by [branch restrictions](https://support.atlassian.com/bitbucket-cloud/docs/use-branch-permissions/)).\n\n### Example\n\n```\n$ curl -X POST -is -u \'{atlassian_account_email}:{api_token}\' \\\n      -H \'Content-Type: application/yaml\' \\\n      https://api.bitbucket.org/2.0/repositories/{workspace}/{repo_slug}/pipelines?target.type=pipeline_ref_target&target.ref_type=branch&target.ref_name=master&target.commit.hash=ce5b7431602f7cbba007062eeb55225c6e18e956 \\\n      -d \'\npipelines:\n  default:\n    - step:\n        script:\n          - echo This is an on-demand pipeline\'\n```\n\n## Trigger a specific on-demand pipeline definition for a commit\n\nYou can trigger a specific pipeline that is defined in the supplied YAML configuration for a specific commit.\nIn addition to the commit revision, you specify the type and pattern of the selector that identifies\nthe pipeline definition. The resulting pipeline will then clone the repository and checkout the specified revision.\n\n### Example\n\n```\n$ curl -X POST -is -u \'{atlassian_account_email}:{api_token}\' \\\n      -H \'Content-Type: application/yaml\' \\\n      https://api.bitbucket.org/2.0/repositories/{workspace}/{repo_slug}/pipelines?target.type=pipeline_commit_target&target.commit.hash=a3c4e02c9a3755eccdc3764e6ea13facdf30f923&target.selector.type=custom&target.selector.pattern=security-scan \\\n      -d \'\npipelines:\n  custom:\n    security-scan:\n      - step:\n          script:\n            - echo Run on-demand security scan\n```\n\n## Trigger a custom on-demand pipeline with variables\n\nIn addition to triggering a custom on-demand pipeline that is defined in the supplied YAML configuration\nas shown in the examples above, you can specify variables that will be available for your build.\nIn the request, provide each variable as an indexed set of query parameters representing its key, value,\nand whether it should be secured or not (this field is optional and defaults to not secured).\n\n### Example\n\n```\n$ curl -X POST -is -u \'{atlassian_account_email}:{api_token}\' \\\n      -H \'Content-Type: application/yaml\' \\\n      https://api.bitbucket.org/2.0/repositories/{workspace}/{repo_slug}/pipelines?target.type=pipeline_ref_target&target.ref_type=branch&target.ref_name=master&target.selector.type=custom&target.selector.pattern=security-scan&variables[0].key=var1key&variables[0].value=var1value&variables[0].secured=true&variables[1].key=var2key&variables[1].value=var2value \\\n      -d \'\npipelines:\n  custom:\n    security-scan:\n      - variables:\n          - name: var1key\n          - name: var2key\n      - step:\n          script:\n            - echo Run on-demand security scan\'\n```\n\n## Trigger a pull request pipeline\n\nYou can also initiate an on-demand pipeline for a specific pull request.\n\n### Example\n\n```\n$ curl -X POST -is -u \'{atlassian_account_email}:{api_token}\' \\\n      -H \'Content-Type: application/yaml\' \\\n      https://api.bitbucket.org/2.0/repositories/{workspace}/{repo_slug}/pipelines?target.type=pipeline_pullrequest_target&target.source=pull-request-branch&target.destination=destination&target.destination_commit.hash=9f848b7&target.commit.hash=1a372fc&target.pullrequest.id=3&target.selector.type=pull-requests&target.selector.pattern=** \\\n      -d \'\npipelines:\n  pull-requests:\n    "**":\n      - step:\n          script:\n            - echo This is an on-demand pipeline\'\n```\n',
      operationId: 'createPipelineForRepository',
      responses: {
        '201': {
          description: 'The initiated pipeline.',
          headers: {
            Location: {
              description: 'The URL of the newly created pipeline.',
              schema: { type: 'string' },
            },
          },
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PipelineSchema)) },
          },
        },
        '400': {
          description:
            'The account or repository is not enabled, the yml file does not exist in the repository for the given revision, or the request body contained invalid properties.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'The account or repository was not found.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['pipeline:write'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, repo_slug: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          merge_defaults: Schema.String.check(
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
          target_branch_to_create: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PipelineSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines-config/caches',
    describeRoute({
      tags: ['Pipelines'],
      summary: 'List caches',
      description: 'Retrieve the repository pipelines caches.',
      operationId: 'getRepositoryPipelineCaches',
      responses: {
        '200': {
          description: 'The list of caches for the given repository.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedPipelineCachesSchema)),
            },
          },
        },
        '404': {
          description: 'The account or repository was not found.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['pipeline'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, repo_slug: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pipelines-config/caches',
    describeRoute({
      tags: ['Pipelines'],
      summary: 'Delete caches',
      description: 'Delete repository cache versions by name.',
      operationId: 'deleteRepositoryPipelineCaches',
      responses: {
        '204': { description: 'The caches were deleted.' },
        '404': {
          description: 'The workspace, repository or cache name was not found.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['pipeline:write'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, repo_slug: Schema.String }),
      ),
    ),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pipelines-config/caches/:cache_uuid',
    describeRoute({
      tags: ['Pipelines'],
      summary: 'Delete a cache',
      description: 'Delete a repository cache.',
      operationId: 'deleteRepositoryPipelineCache',
      responses: {
        '204': { description: 'The cache was deleted.' },
        '404': {
          description: 'The workspace, repository or cache_uuid with given UUID was not found.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['pipeline:write'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          cache_uuid: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines-config/caches/:cache_uuid/content-uri',
    describeRoute({
      tags: ['Pipelines'],
      summary: 'Get cache content URI',
      description: 'Retrieve the URI of the content of the specified cache.',
      operationId: 'getRepositoryPipelineCacheContentURI',
      responses: {
        '200': {
          description: 'The cache content uri.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PipelineCacheContentUriSchema)),
            },
          },
        },
        '404': {
          description: 'The workspace, repository or cache_uuid with given UUID was not found.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['pipeline'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          cache_uuid: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines-config/runners',
    describeRoute({
      tags: ['Pipelines'],
      summary: 'Get repository runners',
      description: 'Retrieve repository runners.',
      operationId: 'getRepositoryRunners',
      responses: {
        '200': {
          description: 'The repository runners.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedPipelineRunnersSchema)),
            },
          },
        },
      },
      security: [{ oauth2: ['runner'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, repo_slug: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/pipelines-config/runners',
    describeRoute({
      tags: ['Pipelines'],
      summary: 'Create repository runner',
      description: 'Create repository runner.',
      operationId: 'createRepositoryRunner',
      responses: {
        '200': {
          description: 'The repository runner.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PipelineRunnerSchema)),
            },
          },
        },
        '400': {
          description: 'The request body contained invalid properties or runner limit exceeded.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '409': {
          description: 'The repository runner with the provided UUID already exists.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['runner:write'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, repo_slug: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines-config/runners/:runner_uuid',
    describeRoute({
      tags: ['Pipelines'],
      summary: 'Get repository runner',
      description: 'Retrieve repository runner by uuid.',
      operationId: 'getRepositoryRunner',
      responses: {
        '200': {
          description: 'The repository runner.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PipelineRunnerSchema)),
            },
          },
        },
        '404': {
          description: 'The repository runner was not found.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['runner'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          runner_uuid: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/pipelines-config/runners/:runner_uuid',
    describeRoute({
      tags: ['Pipelines'],
      summary: 'Update repository runner',
      description: 'Update repository runner.',
      operationId: 'updateRepositoryRunner',
      responses: {
        '200': {
          description: 'The repository runner.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PipelineRunnerSchema)),
            },
          },
        },
        '404': {
          description: 'The repository runner was not found.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['runner:write'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          runner_uuid: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pipelines-config/runners/:runner_uuid',
    describeRoute({
      tags: ['Pipelines'],
      summary: 'Delete repository runner',
      description: 'Delete repository runner by uuid.',
      operationId: 'deleteRepositoryRunner',
      responses: {
        '204': { description: 'The repository runner was deleted.' },
        '404': {
          description: 'The repository runner was not found.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['runner:write'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          runner_uuid: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines/:pipeline_uuid',
    describeRoute({
      tags: ['Pipelines'],
      summary: 'Get a pipeline',
      description: 'Retrieve a specified pipeline',
      operationId: 'getPipelineForRepository',
      responses: {
        '200': {
          description: 'The pipeline.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PipelineSchema)) },
          },
        },
        '404': {
          description: 'No account, repository or pipeline with the UUID provided exists.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['pipeline'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          pipeline_uuid: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines/:pipeline_uuid/steps',
    describeRoute({
      tags: ['Pipelines'],
      summary: 'List steps for a pipeline',
      description: 'Find steps for the given pipeline.',
      operationId: 'getPipelineStepsForRepository',
      responses: {
        '200': {
          description: 'The steps.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedPipelineStepsSchema)),
            },
          },
        },
      },
      security: [{ oauth2: ['pipeline'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          pipeline_uuid: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines/:pipeline_uuid/steps/:step_uuid',
    describeRoute({
      tags: ['Pipelines'],
      summary: 'Get a step of a pipeline',
      description: 'Retrieve a given step of a pipeline.',
      operationId: 'getPipelineStepForRepository',
      responses: {
        '200': {
          description: 'The step.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PipelineStepSchema)) },
          },
        },
        '404': {
          description:
            'No account, repository, pipeline or step with the UUID provided exists for the pipeline with the UUID provided.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['pipeline'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          pipeline_uuid: Schema.String,
          step_uuid: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines/:pipeline_uuid/steps/:step_uuid/log',
    describeRoute({
      tags: ['Pipelines'],
      summary: 'Get log file for a step',
      description:
        'Retrieve the log file for a given step of a pipeline.\n\nThis endpoint supports (and encourages!) the use of [HTTP Range requests](https://tools.ietf.org/html/rfc7233) to deal with potentially very large log files.',
      operationId: 'getPipelineStepLogForRepository',
      responses: {
        '200': { description: 'The raw log file for this pipeline step.' },
        '304': {
          description: 'The log has the same etag as the provided If-None-Match header.',
          content: {
            'application/octet-stream': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '307': {
          description:
            'After the step is completed, the log is moved to long term storage and a redirection to the log file is returned.',
        },
        '404': {
          description:
            'A pipeline with the given UUID does not exist, a step with the given UUID does not exist in the pipeline or a log file does not exist for the given step.',
          content: {
            'application/octet-stream': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '416': {
          description:
            'The requested range does not exist for requests that specified the [HTTP Range header](https://tools.ietf.org/html/rfc7233#section-3.1).',
          content: {
            'application/octet-stream': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
      security: [{ oauth2: ['pipeline'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          pipeline_uuid: Schema.String,
          step_uuid: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines/:pipeline_uuid/steps/:step_uuid/logs/:log_uuid',
    describeRoute({
      tags: ['Pipelines'],
      summary:
        'Get the logs for the build container or a service container for a given step of a pipeline.',
      description:
        'Retrieve the log file for a build container or service container.\n\nThis endpoint supports (and encourages!) the use of [HTTP Range requests](https://tools.ietf.org/html/rfc7233) to deal with potentially very large log files.',
      operationId: 'getPipelineContainerLog',
      responses: {
        '200': { description: 'The raw log file for the build container or service container.' },
        '307': {
          description:
            'After the step is completed, the log is moved to long term storage and a redirection to the log file is returned.',
        },
        '404': {
          description: 'No account, repository, pipeline, step or log exist for the provided path.',
          content: {
            'application/octet-stream': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
      security: [{ oauth2: ['pipeline'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          pipeline_uuid: Schema.String,
          step_uuid: Schema.String,
          log_uuid: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines/:pipeline_uuid/steps/:step_uuid/test_reports',
    describeRoute({
      tags: ['Pipelines'],
      summary: 'Get a summary of test reports for a given step of a pipeline.',
      operationId: 'getPipelineTestReports',
      responses: {
        '200': { description: 'A summary of test reports for this pipeline step.' },
        '404': {
          description:
            'No account, repository, pipeline, step or test reports exist for the provided path.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['pipeline'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          pipeline_uuid: Schema.String,
          step_uuid: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines/:pipeline_uuid/steps/:step_uuid/test_reports/test_cases',
    describeRoute({
      tags: ['Pipelines'],
      summary: 'Get test cases for a given step of a pipeline.',
      operationId: 'getPipelineTestReportTestCases',
      responses: {
        '200': { description: 'Test cases for this pipeline step.' },
        '404': {
          description:
            'No account, repository, pipeline, step or test reports exist for the provided path.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['pipeline'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          pipeline_uuid: Schema.String,
          step_uuid: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines/:pipeline_uuid/steps/:step_uuid/test_reports/test_cases/:test_case_uuid/test_case_reasons',
    describeRoute({
      tags: ['Pipelines'],
      summary: 'Get test case reasons (output) for a given test case in a step of a pipeline.',
      operationId: 'getPipelineTestReportTestCaseReasons',
      responses: {
        '200': { description: 'Test case reasons (output).' },
        '404': {
          description:
            'No account, repository, pipeline, step or test case with the UUID provided exists for the pipeline with the UUID provided.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['pipeline'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          pipeline_uuid: Schema.String,
          step_uuid: Schema.String,
          test_case_uuid: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/pipelines/:pipeline_uuid/stopPipeline',
    describeRoute({
      tags: ['Pipelines'],
      summary: 'Stop a pipeline',
      description:
        'Signal the stop of a pipeline and all of its steps that not have completed yet.',
      operationId: 'stopPipeline',
      responses: {
        '204': { description: 'The pipeline has been signaled to stop.' },
        '400': {
          description: 'The specified pipeline has already completed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description:
            'Either the account, repository or pipeline with the given UUID does not exist.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['pipeline:write'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          pipeline_uuid: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines_config',
    describeRoute({
      tags: ['Pipelines'],
      summary: 'Get configuration',
      description: 'Retrieve the repository pipelines configuration.',
      operationId: 'getRepositoryPipelineConfig',
      responses: {
        '200': {
          description: 'The repository pipelines configuration.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PipelinesConfigSchema)),
            },
          },
        },
      },
      security: [{ oauth2: ['repository:admin'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, repo_slug: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/pipelines_config',
    describeRoute({
      tags: ['Pipelines'],
      summary: 'Update configuration',
      description: 'Update the pipelines configuration for a repository.',
      operationId: 'updateRepositoryPipelineConfig',
      responses: {
        '200': {
          description: 'The repository pipelines configuration was updated.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PipelinesConfigSchema)),
            },
          },
        },
      },
      security: [{ oauth2: ['repository:admin'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, repo_slug: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PipelinesConfigSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/pipelines_config/build_number',
    describeRoute({
      tags: ['Pipelines'],
      summary: 'Update the next build number',
      description:
        'Update the next build number that should be assigned to a pipeline. The next build number that will be configured has to be strictly higher than the current latest build number for this repository.',
      operationId: 'updateRepositoryBuildNumber',
      responses: {
        '200': {
          description: 'The build number has been configured.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PipelineBuildNumberSchema)),
            },
          },
        },
        '400': {
          description:
            'The update failed because the next number was invalid (it should be higher than the current number).',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'The account or repository was not found.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['pipeline:variable'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, repo_slug: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PipelineBuildNumberSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines_config/schedules',
    describeRoute({
      tags: ['Pipelines'],
      summary: 'List schedules',
      description: 'Retrieve the configured schedules for the given repository.',
      operationId: 'getRepositoryPipelineSchedules',
      responses: {
        '200': {
          description: 'The list of schedules.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedPipelineSchedulesSchema)),
            },
          },
        },
        '404': {
          description: 'The account or repository was not found.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['pipeline'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, repo_slug: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/pipelines_config/schedules',
    describeRoute({
      tags: ['Pipelines'],
      summary: 'Create a schedule',
      description: 'Create a schedule for the given repository.',
      operationId: 'createRepositoryPipelineSchedule',
      responses: {
        '201': {
          description: 'The created schedule.',
          headers: {
            Location: {
              description: 'The URL of the newly created schedule.',
              schema: { type: 'string' },
            },
          },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PipelineScheduleSchema)),
            },
          },
        },
        '400': {
          description: 'There were errors validating the request.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '401': {
          description: 'The maximum limit of schedules for this repository was reached.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'The account or repository was not found.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['pipeline:write'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, repo_slug: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PipelineSchedulePostRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines_config/schedules/:schedule_uuid',
    describeRoute({
      tags: ['Pipelines'],
      summary: 'Get a schedule',
      description: 'Retrieve a schedule by its UUID.',
      operationId: 'getRepositoryPipelineSchedule',
      responses: {
        '200': {
          description: 'The requested schedule.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PipelineScheduleSchema)),
            },
          },
        },
        '404': {
          description: 'The account, repository or schedule was not found.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['pipeline'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          schedule_uuid: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/pipelines_config/schedules/:schedule_uuid',
    describeRoute({
      tags: ['Pipelines'],
      summary: 'Update a schedule',
      description: 'Update a schedule.',
      operationId: 'updateRepositoryPipelineSchedule',
      responses: {
        '200': {
          description: 'The schedule is updated.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PipelineScheduleSchema)),
            },
          },
        },
        '404': {
          description: 'The account, repository or schedule was not found.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['pipeline:write'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          schedule_uuid: Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PipelineSchedulePutRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pipelines_config/schedules/:schedule_uuid',
    describeRoute({
      tags: ['Pipelines'],
      summary: 'Delete a schedule',
      description: 'Delete a schedule.',
      operationId: 'deleteRepositoryPipelineSchedule',
      responses: {
        '204': { description: 'The schedule was deleted.' },
        '404': {
          description: 'The account, repository or schedule was not found.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['pipeline:write'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          schedule_uuid: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines_config/schedules/:schedule_uuid/executions',
    describeRoute({
      tags: ['Pipelines'],
      summary: 'List executions of a schedule',
      description: 'Retrieve the executions of a given schedule.',
      operationId: 'getRepositoryPipelineScheduleExecutions',
      responses: {
        '200': {
          description: 'The list of executions of a schedule.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(PaginatedPipelineScheduleExecutionsSchema),
              ),
            },
          },
        },
        '404': {
          description: 'The account or repository was not found.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['pipeline'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          schedule_uuid: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines_config/ssh/key_pair',
    describeRoute({
      tags: ['Pipelines'],
      summary: 'Get SSH key pair',
      description:
        'Retrieve the repository SSH key pair excluding the SSH private key. The private key is a write only field and will never be exposed in the logs or the REST API.',
      operationId: 'getRepositoryPipelineSshKeyPair',
      responses: {
        '200': {
          description: 'The SSH key pair.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PipelineSshKeyPairSchema)),
            },
          },
        },
        '404': {
          description: 'The account, repository or SSH key pair was not found.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['pipeline'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, repo_slug: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/pipelines_config/ssh/key_pair',
    describeRoute({
      tags: ['Pipelines'],
      summary: 'Update SSH key pair',
      description:
        'Create or update the repository SSH key pair. The private key will be set as a default SSH identity in your build container.',
      operationId: 'updateRepositoryPipelineKeyPair',
      responses: {
        '200': {
          description: 'The SSH key pair was created or updated.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PipelineSshKeyPairSchema)),
            },
          },
        },
        '404': {
          description: 'The account, repository or SSH key pair was not found.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['pipeline:variable'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, repo_slug: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PipelineSshKeyPairSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pipelines_config/ssh/key_pair',
    describeRoute({
      tags: ['Pipelines'],
      summary: 'Delete SSH key pair',
      description: 'Delete the repository SSH key pair.',
      operationId: 'deleteRepositoryPipelineKeyPair',
      responses: {
        '204': { description: 'The SSH key pair was deleted.' },
        '404': {
          description: 'The account, repository or SSH key pair was not found.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['pipeline:variable'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, repo_slug: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines_config/ssh/known_hosts',
    describeRoute({
      tags: ['Pipelines'],
      summary: 'List known hosts',
      description: 'Find repository level known hosts.',
      operationId: 'getRepositoryPipelineKnownHosts',
      responses: {
        '200': {
          description: 'The retrieved known hosts.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedPipelineKnownHostsSchema)),
            },
          },
        },
      },
      security: [{ oauth2: ['pipeline'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, repo_slug: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/pipelines_config/ssh/known_hosts',
    describeRoute({
      tags: ['Pipelines'],
      summary: 'Create a known host',
      description: 'Create a repository level known host.',
      operationId: 'createRepositoryPipelineKnownHost',
      responses: {
        '201': {
          description: 'The known host was created.',
          headers: {
            Location: {
              description: 'The URL of the newly created pipeline known host.',
              schema: { type: 'string' },
            },
          },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PipelineKnownHostSchema)),
            },
          },
        },
        '404': {
          description: 'The account or repository does not exist.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '409': {
          description: 'A known host with the provided hostname already exists.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['pipeline:variable'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, repo_slug: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PipelineKnownHostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines_config/ssh/known_hosts/:known_host_uuid',
    describeRoute({
      tags: ['Pipelines'],
      summary: 'Get a known host',
      description: 'Retrieve a repository level known host.',
      operationId: 'getRepositoryPipelineKnownHost',
      responses: {
        '200': {
          description: 'The known host.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PipelineKnownHostSchema)),
            },
          },
        },
        '404': {
          description:
            'The account, repository or known host with the specified UUID was not found.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['pipeline'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          known_host_uuid: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/pipelines_config/ssh/known_hosts/:known_host_uuid',
    describeRoute({
      tags: ['Pipelines'],
      summary: 'Update a known host',
      description: 'Update a repository level known host.',
      operationId: 'updateRepositoryPipelineKnownHost',
      responses: {
        '200': {
          description: 'The known host was updated.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PipelineKnownHostSchema)),
            },
          },
        },
        '404': {
          description: 'The account, repository or known host with the given UUID was not found.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['pipeline:variable'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          known_host_uuid: Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PipelineKnownHostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pipelines_config/ssh/known_hosts/:known_host_uuid',
    describeRoute({
      tags: ['Pipelines'],
      summary: 'Delete a known host',
      description: 'Delete a repository level known host.',
      operationId: 'deleteRepositoryPipelineKnownHost',
      responses: {
        '204': { description: 'The known host was deleted.' },
        '404': {
          description: 'The account, repository or known host with given UUID was not found.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['pipeline:variable'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          known_host_uuid: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines_config/variables',
    describeRoute({
      tags: ['Pipelines'],
      summary: 'List variables for a repository',
      description: 'Find repository level variables.',
      operationId: 'getRepositoryPipelineVariables',
      responses: {
        '200': {
          description: 'The retrieved variables.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedPipelineVariablesSchema)),
            },
          },
        },
      },
      security: [{ oauth2: ['pipeline'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, repo_slug: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/pipelines_config/variables',
    describeRoute({
      tags: ['Pipelines'],
      summary: 'Create a variable for a repository',
      description: 'Create a repository level variable.',
      operationId: 'createRepositoryPipelineVariable',
      responses: {
        '201': {
          description: 'The variable was created.',
          headers: {
            Location: {
              description: 'The URL of the newly created pipeline variable.',
              schema: { type: 'string' },
            },
          },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PipelineVariableSchema)),
            },
          },
        },
        '404': {
          description: 'The account or repository does not exist.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '409': {
          description: 'A variable with the provided key already exists.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['pipeline:variable'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, repo_slug: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PipelineVariableSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pipelines_config/variables/:variable_uuid',
    describeRoute({
      tags: ['Pipelines'],
      summary: 'Get a variable for a repository',
      description: 'Retrieve a repository level variable.',
      operationId: 'getRepositoryPipelineVariable',
      responses: {
        '200': {
          description: 'The variable.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PipelineVariableSchema)),
            },
          },
        },
        '404': {
          description: 'The account, repository or variable with the specified UUID was not found.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['pipeline'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          variable_uuid: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/pipelines_config/variables/:variable_uuid',
    describeRoute({
      tags: ['Pipelines'],
      summary: 'Update a variable for a repository',
      description: 'Update a repository level variable.',
      operationId: 'updateRepositoryPipelineVariable',
      responses: {
        '200': {
          description: 'The variable was updated.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PipelineVariableSchema)),
            },
          },
        },
        '404': {
          description: 'The account, repository or variable with the given UUID was not found.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['pipeline:variable'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          variable_uuid: Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PipelineVariableSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pipelines_config/variables/:variable_uuid',
    describeRoute({
      tags: ['Pipelines'],
      summary: 'Delete a variable for a repository',
      description: 'Delete a repository level variable.',
      operationId: 'deleteRepositoryPipelineVariable',
      responses: {
        '204': { description: 'The variable was deleted.' },
        '404': {
          description: 'The account, repository or variable with given UUID was not found.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['pipeline:variable'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          variable_uuid: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/properties/:app_key/:property_name',
    describeRoute({
      deprecated: true,
      responses: {
        '200': {
          description: 'The value of the property.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApplicationPropertySchema)),
            },
          },
        },
      },
      operationId: 'getRepositoryHostedPropertyValue',
      summary: 'Get a repository application property',
      description:
        'This API will be deprecated on January 31, 2027 as part of [end of support for Connect app](https://community.developer.atlassian.com/t/bitbucket-cloud-announcing-connect-end-of-support-timeline-and-next-steps/98760).\n\nRetrieve an [application property](/cloud/bitbucket/application-properties/) value stored against a repository.\n',
      tags: ['properties'],
      security: [{ oauth2: [] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          app_key: Schema.String,
          property_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/properties/:app_key/:property_name',
    describeRoute({
      deprecated: true,
      responses: { '204': { description: 'An empty response.' } },
      operationId: 'updateRepositoryHostedPropertyValue',
      summary: 'Update a repository application property',
      description:
        'This API will be deprecated on January 31, 2027 as part of [end of support for Connect app](https://community.developer.atlassian.com/t/bitbucket-cloud-announcing-connect-end-of-support-timeline-and-next-steps/98760).\n\nUpdate an [application property](/cloud/bitbucket/application-properties/) value stored against a repository.\n',
      tags: ['properties'],
      security: [{ oauth2: [] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          app_key: Schema.String,
          property_name: Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ApplicationPropertySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/properties/:app_key/:property_name',
    describeRoute({
      deprecated: true,
      responses: { '204': { description: 'An empty response.' } },
      operationId: 'deleteRepositoryHostedPropertyValue',
      summary: 'Delete a repository application property',
      description:
        'This API will be deprecated on January 31, 2027 as part of [end of support for Connect app](https://community.developer.atlassian.com/t/bitbucket-cloud-announcing-connect-end-of-support-timeline-and-next-steps/98760).\n\nDelete an [application property](/cloud/bitbucket/application-properties/) value stored against a repository.\n',
      tags: ['properties'],
      security: [{ oauth2: [] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          app_key: Schema.String,
          property_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests',
    describeRoute({
      tags: ['Pullrequests'],
      description:
        'Returns all pull requests on the specified repository.\n\nBy default only open pull requests are returned. This can be controlled\nusing the `state` query parameter. To retrieve pull requests that are\nin one of multiple states, repeat the `state` parameter for each\nindividual state.\n\nThis endpoint also supports filtering and sorting of the results. See\n[filtering and sorting](/cloud/bitbucket/rest/intro/#filtering) for more details.',
      summary: 'List pull requests',
      responses: {
        '200': {
          description: 'All pull requests on the specified repository.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedPullrequestsSchema)),
            },
          },
        },
        '401': {
          description: 'If the repository is private and the request was not authenticated.',
        },
        '404': {
          description: 'If the specified repository does not exist.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['pullrequest'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          state: Schema.optionalKey(Schema.Literals(['OPEN', 'MERGED', 'DECLINED', 'SUPERSEDED'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/pullrequests',
    describeRoute({
      tags: ['Pullrequests'],
      description:
        'Creates a new pull request where the destination repository is\nthis repository and the author is the authenticated user.\n\nThe minimum required fields to create a pull request are `title` and\n`source`, specified by a branch name.\n\n```\ncurl https://api.bitbucket.org/2.0/repositories/my-workspace/my-repository/pullrequests \\\n    -u my-username:my-password \\\n    --request POST \\\n    --header \'Content-Type: application/json\' \\\n    --data \'{\n        "title": "My Title",\n        "source": {\n            "branch": {\n                "name": "staging"\n            }\n        }\n    }\'\n```\n\nIf the pull request\'s `destination` is not specified, it will default\nto the `repository.mainbranch`. To open a pull request to a\ndifferent branch, say from a feature branch to a staging branch,\nspecify a `destination` (same format as the `source`):\n\n```\n{\n    "title": "My Title",\n    "source": {\n        "branch": {\n            "name": "my-feature-branch"\n        }\n    },\n    "destination": {\n        "branch": {\n            "name": "staging"\n        }\n    }\n}\n```\n\nReviewers can be specified by adding an array of user objects as the\n`reviewers` property.\n\n```\n{\n    "title": "My Title",\n    "source": {\n        "branch": {\n            "name": "my-feature-branch"\n        }\n    },\n    "reviewers": [\n        {\n            "uuid": "{504c3b62-8120-4f0c-a7bc-87800b9d6f70}"\n        }\n    ]\n}\n```\n\nOther fields:\n\n* `description` - a string\n* `close_source_branch` - boolean that specifies if the source branch should be closed upon merging\n* `draft` - boolean that specifies whether the pull request is a draft',
      summary: 'Create a pull request',
      responses: {
        '201': {
          description: 'The newly created pull request.',
          headers: {
            Location: {
              description: 'The URL of new newly created pull request.',
              schema: { type: 'string' },
            },
          },
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PullrequestSchema)) },
          },
        },
        '400': {
          description:
            'If the input document was invalid, or if the caller lacks the privilege to create repositories under the targeted account.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '401': {
          description: 'If the request was not authenticated.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['pullrequest:write'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PullrequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/activity',
    describeRoute({
      tags: ['Pullrequests'],
      description:
        'Returns a paginated list of the pull request\'s activity log.\n\nThis handler serves both a v20 and internal endpoint. The v20 endpoint\nreturns reviewer comments, updates, approvals and request changes. The internal\nendpoint includes those plus tasks and attachments.\n\nComments created on a file or a line of code have an inline property.\n\nComment example:\n```\n{\n    "pagelen": 20,\n    "values": [\n        {\n            "comment": {\n                "links": {\n                    "self": {\n                        "href": "https://api.bitbucket.org/2.0/repositories/atlassian/atlaskit-mk-2/pullrequests/5695/comments/118571088"\n                    },\n                    "html": {\n                        "href": "https://bitbucket.org/atlassian/atlaskit-mk-2/pull-requests/5695/_/diff#comment-118571088"\n                    }\n                },\n                "deleted": false,\n                "pullrequest": {\n                    "type": "pullrequest",\n                    "id": 5695,\n                    "links": {\n                        "self": {\n                            "href": "https://api.bitbucket.org/2.0/repositories/atlassian/atlaskit-mk-2/pullrequests/5695"\n                        },\n                        "html": {\n                            "href": "https://bitbucket.org/atlassian/atlaskit-mk-2/pull-requests/5695"\n                        }\n                    },\n                    "title": "username/NONE: small change from onFocus to onClick to handle tabbing through the page and not expand the editor unless a click event triggers it"\n                },\n                "content": {\n                    "raw": "inline with to a dn from lines",\n                    "markup": "markdown",\n                    "html": "<p>inline with to a dn from lines</p>",\n                    "type": "rendered"\n                },\n                "created_on": "2019-09-27T00:33:46.039178+00:00",\n                "user": {\n                    "display_name": "Name Lastname",\n                    "uuid": "{}",\n                    "links": {\n                        "self": {\n                            "href": "https://api.bitbucket.org/2.0/users/%7B%7D"\n                        },\n                        "html": {\n                            "href": "https://bitbucket.org/%7B%7D/"\n                        },\n                        "avatar": {\n                            "href": "https://avatar-management--avatars.us-west-2.prod.public.atl-paas.net/:/128"\n                        }\n                    },\n                    "type": "user",\n                    "nickname": "Name",\n                    "account_id": ""\n                },\n                "created_on": "2019-09-27T00:33:46.039178+00:00",\n                "user": {\n                    "display_name": "Name Lastname",\n                    "uuid": "{}",\n                    "links": {\n                        "self": {\n                            "href": "https://api.bitbucket.org/2.0/users/%7B%7D"\n                        },\n                        "html": {\n                            "href": "https://bitbucket.org/%7B%7D/"\n                        },\n                        "avatar": {\n                            "href": "https://avatar-management--avatars.us-west-2.prod.public.atl-paas.net/:/128"\n                        }\n                    },\n                    "type": "user",\n                    "nickname": "Name",\n                    "account_id": ""\n                },\n                "updated_on": "2019-09-27T00:33:46.055384+00:00",\n                "inline": {\n                    "context_lines": "",\n                    "to": null,\n                    "path": "",\n                    "outdated": false,\n                    "from": 211\n                },\n                "type": "pullrequest_comment",\n                "id": 118571088\n            },\n            "pull_request": {\n                "type": "pullrequest",\n                "id": 5695,\n                "links": {\n                    "self": {\n                        "href": "https://api.bitbucket.org/2.0/repositories/atlassian/atlaskit-mk-2/pullrequests/5695"\n                    },\n                    "html": {\n                        "href": "https://bitbucket.org/atlassian/atlaskit-mk-2/pull-requests/5695"\n                    }\n                },\n                "title": "username/NONE: small change from onFocus to onClick to handle tabbing through the page and not expand the editor unless a click event triggers it"\n            }\n        }\n    ]\n}\n```\n\nUpdates include a state property of OPEN, MERGED, or DECLINED.\n\nUpdate example:\n```\n{\n    "pagelen": 20,\n    "values": [\n        {\n            "update": {\n                "description": "",\n                "title": "username/NONE: small change from onFocus to onClick to handle tabbing through the page and not expand the editor unless a click event triggers it",\n                "destination": {\n                    "commit": {\n                        "type": "commit",\n                        "hash": "6a2c16e4a152",\n                        "links": {\n                            "self": {\n                                "href": "https://api.bitbucket.org/2.0/repositories/atlassian/atlaskit-mk-2/commit/6a2c16e4a152"\n                            },\n                            "html": {\n                                "href": "https://bitbucket.org/atlassian/atlaskit-mk-2/commits/6a2c16e4a152"\n                            }\n                        }\n                    },\n                    "branch": {\n                        "name": "master"\n                    },\n                    "repository": {\n                        "name": "Atlaskit-MK-2",\n                        "type": "repository",\n                        "full_name": "atlassian/atlaskit-mk-2",\n                        "links": {\n                            "self": {\n                                "href": "https://api.bitbucket.org/2.0/repositories/atlassian/atlaskit-mk-2"\n                            },\n                            "html": {\n                                "href": "https://bitbucket.org/atlassian/atlaskit-mk-2"\n                            },\n                            "avatar": {\n                                "href": "https://bytebucket.org/ravatar/%7B%7D?ts=js"\n                            }\n                        },\n                        "uuid": "{}"\n                    }\n                },\n                "reason": "",\n                "source": {\n                    "commit": {\n                        "type": "commit",\n                        "hash": "728c8bad1813",\n                        "links": {\n                            "self": {\n                                "href": "https://api.bitbucket.org/2.0/repositories/atlassian/atlaskit-mk-2/commit/728c8bad1813"\n                            },\n                            "html": {\n                                "href": "https://bitbucket.org/atlassian/atlaskit-mk-2/commits/728c8bad1813"\n                            }\n                        }\n                    },\n                    "branch": {\n                        "name": "username/NONE-add-onClick-prop-for-accessibility"\n                    },\n                    "repository": {\n                        "name": "Atlaskit-MK-2",\n                        "type": "repository",\n                        "full_name": "atlassian/atlaskit-mk-2",\n                        "links": {\n                            "self": {\n                                "href": "https://api.bitbucket.org/2.0/repositories/atlassian/atlaskit-mk-2"\n                            },\n                            "html": {\n                                "href": "https://bitbucket.org/atlassian/atlaskit-mk-2"\n                            },\n                            "avatar": {\n                                "href": "https://bytebucket.org/ravatar/%7B%7D?ts=js"\n                            }\n                        },\n                        "uuid": "{}"\n                    }\n                },\n                "state": "OPEN",\n                "author": {\n                    "display_name": "Name Lastname",\n                    "uuid": "{}",\n                    "links": {\n                        "self": {\n                            "href": "https://api.bitbucket.org/2.0/users/%7B%7D"\n                        },\n                        "html": {\n                            "href": "https://bitbucket.org/%7B%7D/"\n                        },\n                        "avatar": {\n                            "href": "https://avatar-management--avatars.us-west-2.prod.public.atl-paas.net/:/128"\n                        }\n                    },\n                    "type": "user",\n                    "nickname": "Name",\n                    "account_id": ""\n                },\n                "date": "2019-05-10T06:48:25.305565+00:00"\n            },\n            "pull_request": {\n                "type": "pullrequest",\n                "id": 5695,\n                "links": {\n                    "self": {\n                        "href": "https://api.bitbucket.org/2.0/repositories/atlassian/atlaskit-mk-2/pullrequests/5695"\n                    },\n                    "html": {\n                        "href": "https://bitbucket.org/atlassian/atlaskit-mk-2/pull-requests/5695"\n                    }\n                },\n                "title": "username/NONE: small change from onFocus to onClick to handle tabbing through the page and not expand the editor unless a click event triggers it"\n            }\n        }\n    ]\n}\n```\n\nApproval example:\n```\n{\n    "pagelen": 20,\n    "values": [\n        {\n            "approval": {\n                "date": "2019-09-27T00:37:19.849534+00:00",\n                "pullrequest": {\n                    "type": "pullrequest",\n                    "id": 5695,\n                    "links": {\n                        "self": {\n                            "href": "https://api.bitbucket.org/2.0/repositories/atlassian/atlaskit-mk-2/pullrequests/5695"\n                        },\n                        "html": {\n                            "href": "https://bitbucket.org/atlassian/atlaskit-mk-2/pull-requests/5695"\n                        }\n                    },\n                    "title": "username/NONE: small change from onFocus to onClick to handle tabbing through the page and not expand the editor unless a click event triggers it"\n                },\n                "user": {\n                    "display_name": "Name Lastname",\n                    "uuid": "{}",\n                    "links": {\n                        "self": {\n                            "href": "https://api.bitbucket.org/2.0/users/%7B%7D"\n                        },\n                        "html": {\n                            "href": "https://bitbucket.org/%7B%7D/"\n                        },\n                        "avatar": {\n                            "href": "https://avatar-management--avatars.us-west-2.prod.public.atl-paas.net/:/128"\n                        }\n                    },\n                    "type": "user",\n                    "nickname": "Name",\n                    "account_id": ""\n                }\n            },\n            "pull_request": {\n                "type": "pullrequest",\n                "id": 5695,\n                "links": {\n                    "self": {\n                        "href": "https://api.bitbucket.org/2.0/repositories/atlassian/atlaskit-mk-2/pullrequests/5695"\n                    },\n                    "html": {\n                        "href": "https://bitbucket.org/atlassian/atlaskit-mk-2/pull-requests/5695"\n                    }\n                },\n                "title": "username/NONE: small change from onFocus to onClick to handle tabbing through the page and not expand the editor unless a click event triggers it"\n            }\n        }\n    ]\n}\n```',
      summary: 'List a pull request activity log',
      responses: {
        '200': { description: 'The pull request activity log' },
        '401': {
          description: 'If the repository is private and the request was not authenticated.',
        },
        '404': {
          description: 'If the specified repository does not exist.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['pullrequest'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id',
    describeRoute({
      tags: ['Pullrequests'],
      description: 'Returns the specified pull request.',
      summary: 'Get a pull request',
      responses: {
        '200': {
          description: 'The pull request object',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PullrequestSchema)) },
          },
        },
        '401': {
          description: 'If the repository is private and the request was not authenticated.',
        },
        '404': {
          description: 'If the repository or pull request does not exist',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['pullrequest'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pull_request_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id',
    describeRoute({
      tags: ['Pullrequests'],
      description:
        "Mutates the specified pull request.\n\nThis can be used to change the pull request's branches or description.\n\nOnly open pull requests can be mutated.",
      summary: 'Update a pull request',
      responses: {
        '200': {
          description: 'The updated pull request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PullrequestSchema)) },
          },
        },
        '400': {
          description: 'If the input document was invalid.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '401': {
          description: 'If the request was not authenticated.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'If the repository or pull request id does not exist',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['pullrequest:write'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pull_request_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PullrequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/activity',
    describeRoute({
      tags: ['Pullrequests'],
      description:
        'Returns a paginated list of the pull request\'s activity log.\n\nThis handler serves both a v20 and internal endpoint. The v20 endpoint\nreturns reviewer comments, updates, approvals and request changes. The internal\nendpoint includes those plus tasks and attachments.\n\nComments created on a file or a line of code have an inline property.\n\nComment example:\n```\n{\n    "pagelen": 20,\n    "values": [\n        {\n            "comment": {\n                "links": {\n                    "self": {\n                        "href": "https://api.bitbucket.org/2.0/repositories/atlassian/atlaskit-mk-2/pullrequests/5695/comments/118571088"\n                    },\n                    "html": {\n                        "href": "https://bitbucket.org/atlassian/atlaskit-mk-2/pull-requests/5695/_/diff#comment-118571088"\n                    }\n                },\n                "deleted": false,\n                "pullrequest": {\n                    "type": "pullrequest",\n                    "id": 5695,\n                    "links": {\n                        "self": {\n                            "href": "https://api.bitbucket.org/2.0/repositories/atlassian/atlaskit-mk-2/pullrequests/5695"\n                        },\n                        "html": {\n                            "href": "https://bitbucket.org/atlassian/atlaskit-mk-2/pull-requests/5695"\n                        }\n                    },\n                    "title": "username/NONE: small change from onFocus to onClick to handle tabbing through the page and not expand the editor unless a click event triggers it"\n                },\n                "content": {\n                    "raw": "inline with to a dn from lines",\n                    "markup": "markdown",\n                    "html": "<p>inline with to a dn from lines</p>",\n                    "type": "rendered"\n                },\n                "created_on": "2019-09-27T00:33:46.039178+00:00",\n                "user": {\n                    "display_name": "Name Lastname",\n                    "uuid": "{}",\n                    "links": {\n                        "self": {\n                            "href": "https://api.bitbucket.org/2.0/users/%7B%7D"\n                        },\n                        "html": {\n                            "href": "https://bitbucket.org/%7B%7D/"\n                        },\n                        "avatar": {\n                            "href": "https://avatar-management--avatars.us-west-2.prod.public.atl-paas.net/:/128"\n                        }\n                    },\n                    "type": "user",\n                    "nickname": "Name",\n                    "account_id": ""\n                },\n                "created_on": "2019-09-27T00:33:46.039178+00:00",\n                "user": {\n                    "display_name": "Name Lastname",\n                    "uuid": "{}",\n                    "links": {\n                        "self": {\n                            "href": "https://api.bitbucket.org/2.0/users/%7B%7D"\n                        },\n                        "html": {\n                            "href": "https://bitbucket.org/%7B%7D/"\n                        },\n                        "avatar": {\n                            "href": "https://avatar-management--avatars.us-west-2.prod.public.atl-paas.net/:/128"\n                        }\n                    },\n                    "type": "user",\n                    "nickname": "Name",\n                    "account_id": ""\n                },\n                "updated_on": "2019-09-27T00:33:46.055384+00:00",\n                "inline": {\n                    "context_lines": "",\n                    "to": null,\n                    "path": "",\n                    "outdated": false,\n                    "from": 211\n                },\n                "type": "pullrequest_comment",\n                "id": 118571088\n            },\n            "pull_request": {\n                "type": "pullrequest",\n                "id": 5695,\n                "links": {\n                    "self": {\n                        "href": "https://api.bitbucket.org/2.0/repositories/atlassian/atlaskit-mk-2/pullrequests/5695"\n                    },\n                    "html": {\n                        "href": "https://bitbucket.org/atlassian/atlaskit-mk-2/pull-requests/5695"\n                    }\n                },\n                "title": "username/NONE: small change from onFocus to onClick to handle tabbing through the page and not expand the editor unless a click event triggers it"\n            }\n        }\n    ]\n}\n```\n\nUpdates include a state property of OPEN, MERGED, or DECLINED.\n\nUpdate example:\n```\n{\n    "pagelen": 20,\n    "values": [\n        {\n            "update": {\n                "description": "",\n                "title": "username/NONE: small change from onFocus to onClick to handle tabbing through the page and not expand the editor unless a click event triggers it",\n                "destination": {\n                    "commit": {\n                        "type": "commit",\n                        "hash": "6a2c16e4a152",\n                        "links": {\n                            "self": {\n                                "href": "https://api.bitbucket.org/2.0/repositories/atlassian/atlaskit-mk-2/commit/6a2c16e4a152"\n                            },\n                            "html": {\n                                "href": "https://bitbucket.org/atlassian/atlaskit-mk-2/commits/6a2c16e4a152"\n                            }\n                        }\n                    },\n                    "branch": {\n                        "name": "master"\n                    },\n                    "repository": {\n                        "name": "Atlaskit-MK-2",\n                        "type": "repository",\n                        "full_name": "atlassian/atlaskit-mk-2",\n                        "links": {\n                            "self": {\n                                "href": "https://api.bitbucket.org/2.0/repositories/atlassian/atlaskit-mk-2"\n                            },\n                            "html": {\n                                "href": "https://bitbucket.org/atlassian/atlaskit-mk-2"\n                            },\n                            "avatar": {\n                                "href": "https://bytebucket.org/ravatar/%7B%7D?ts=js"\n                            }\n                        },\n                        "uuid": "{}"\n                    }\n                },\n                "reason": "",\n                "source": {\n                    "commit": {\n                        "type": "commit",\n                        "hash": "728c8bad1813",\n                        "links": {\n                            "self": {\n                                "href": "https://api.bitbucket.org/2.0/repositories/atlassian/atlaskit-mk-2/commit/728c8bad1813"\n                            },\n                            "html": {\n                                "href": "https://bitbucket.org/atlassian/atlaskit-mk-2/commits/728c8bad1813"\n                            }\n                        }\n                    },\n                    "branch": {\n                        "name": "username/NONE-add-onClick-prop-for-accessibility"\n                    },\n                    "repository": {\n                        "name": "Atlaskit-MK-2",\n                        "type": "repository",\n                        "full_name": "atlassian/atlaskit-mk-2",\n                        "links": {\n                            "self": {\n                                "href": "https://api.bitbucket.org/2.0/repositories/atlassian/atlaskit-mk-2"\n                            },\n                            "html": {\n                                "href": "https://bitbucket.org/atlassian/atlaskit-mk-2"\n                            },\n                            "avatar": {\n                                "href": "https://bytebucket.org/ravatar/%7B%7D?ts=js"\n                            }\n                        },\n                        "uuid": "{}"\n                    }\n                },\n                "state": "OPEN",\n                "author": {\n                    "display_name": "Name Lastname",\n                    "uuid": "{}",\n                    "links": {\n                        "self": {\n                            "href": "https://api.bitbucket.org/2.0/users/%7B%7D"\n                        },\n                        "html": {\n                            "href": "https://bitbucket.org/%7B%7D/"\n                        },\n                        "avatar": {\n                            "href": "https://avatar-management--avatars.us-west-2.prod.public.atl-paas.net/:/128"\n                        }\n                    },\n                    "type": "user",\n                    "nickname": "Name",\n                    "account_id": ""\n                },\n                "date": "2019-05-10T06:48:25.305565+00:00"\n            },\n            "pull_request": {\n                "type": "pullrequest",\n                "id": 5695,\n                "links": {\n                    "self": {\n                        "href": "https://api.bitbucket.org/2.0/repositories/atlassian/atlaskit-mk-2/pullrequests/5695"\n                    },\n                    "html": {\n                        "href": "https://bitbucket.org/atlassian/atlaskit-mk-2/pull-requests/5695"\n                    }\n                },\n                "title": "username/NONE: small change from onFocus to onClick to handle tabbing through the page and not expand the editor unless a click event triggers it"\n            }\n        }\n    ]\n}\n```\n\nApproval example:\n```\n{\n    "pagelen": 20,\n    "values": [\n        {\n            "approval": {\n                "date": "2019-09-27T00:37:19.849534+00:00",\n                "pullrequest": {\n                    "type": "pullrequest",\n                    "id": 5695,\n                    "links": {\n                        "self": {\n                            "href": "https://api.bitbucket.org/2.0/repositories/atlassian/atlaskit-mk-2/pullrequests/5695"\n                        },\n                        "html": {\n                            "href": "https://bitbucket.org/atlassian/atlaskit-mk-2/pull-requests/5695"\n                        }\n                    },\n                    "title": "username/NONE: small change from onFocus to onClick to handle tabbing through the page and not expand the editor unless a click event triggers it"\n                },\n                "user": {\n                    "display_name": "Name Lastname",\n                    "uuid": "{}",\n                    "links": {\n                        "self": {\n                            "href": "https://api.bitbucket.org/2.0/users/%7B%7D"\n                        },\n                        "html": {\n                            "href": "https://bitbucket.org/%7B%7D/"\n                        },\n                        "avatar": {\n                            "href": "https://avatar-management--avatars.us-west-2.prod.public.atl-paas.net/:/128"\n                        }\n                    },\n                    "type": "user",\n                    "nickname": "Name",\n                    "account_id": ""\n                }\n            },\n            "pull_request": {\n                "type": "pullrequest",\n                "id": 5695,\n                "links": {\n                    "self": {\n                        "href": "https://api.bitbucket.org/2.0/repositories/atlassian/atlaskit-mk-2/pullrequests/5695"\n                    },\n                    "html": {\n                        "href": "https://bitbucket.org/atlassian/atlaskit-mk-2/pull-requests/5695"\n                    }\n                },\n                "title": "username/NONE: small change from onFocus to onClick to handle tabbing through the page and not expand the editor unless a click event triggers it"\n            }\n        }\n    ]\n}\n```',
      summary: 'List a pull request activity log',
      responses: {
        '200': { description: 'The pull request activity log' },
        '401': {
          description: 'If the repository is private and the request was not authenticated.',
        },
        '404': {
          description: 'If the specified repository does not exist.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['pullrequest'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pull_request_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/approve',
    describeRoute({
      tags: ['Pullrequests'],
      description: 'Approve the specified pull request as the authenticated user.',
      summary: 'Approve a pull request',
      responses: {
        '200': {
          description:
            'The `participant` object recording that the authenticated user approved the pull request.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ParticipantSchema)) },
          },
        },
        '401': {
          description: "The request wasn't authenticated.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'The specified pull request or the repository does not exist.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['pullrequest:write'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pull_request_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/approve',
    describeRoute({
      tags: ['Pullrequests'],
      description: "Redact the authenticated user's approval of the specified pull\nrequest.",
      summary: 'Unapprove a pull request',
      responses: {
        '204': {
          description:
            "An empty response indicating the authenticated user's approval has been withdrawn.",
        },
        '400': {
          description:
            'Pull request cannot be unapproved because the pull request has already been merged.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '401': {
          description: "The request wasn't authenticated.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'The specified pull request or the repository does not exist.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['pullrequest:write'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pull_request_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/comments',
    describeRoute({
      tags: ['Pullrequests'],
      description:
        "Returns a paginated list of the pull request's comments.\n\nThis includes both global, inline comments and replies.\n\nThe default sorting is oldest to newest and can be overridden with\nthe `sort` query parameter.\n\nThis endpoint also supports filtering and sorting of the results. See\n[filtering and sorting](/cloud/bitbucket/rest/intro/#filtering) for more\ndetails.",
      summary: 'List comments on a pull request',
      responses: {
        '200': {
          description:
            'A paginated list of comments made on the given pull request, in chronological order.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedPullrequestCommentsSchema)),
            },
          },
        },
        '403': {
          description: 'If the authenticated user does not have access to the pull request.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'If the pull request does not exist.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['pullrequest'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pull_request_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/comments',
    describeRoute({
      tags: ['Pullrequests'],
      description:
        'Creates a new pull request comment.\n\nReturns the newly created pull request comment.',
      summary: 'Create a comment on a pull request',
      responses: {
        '201': {
          description: 'The newly created comment.',
          headers: {
            Location: { description: 'The URL of the new comment', schema: { type: 'string' } },
          },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PullrequestCommentSchema)),
            },
          },
        },
        '403': {
          description: 'If the authenticated user does not have access to the pull request.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'If the pull request does not exist.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['pullrequest'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pull_request_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PullrequestCommentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/comments/:comment_id',
    describeRoute({
      tags: ['Pullrequests'],
      description: 'Returns a specific pull request comment.',
      summary: 'Get a comment on a pull request',
      responses: {
        '200': {
          description: 'The comment.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PullrequestCommentSchema)),
            },
          },
        },
        '403': {
          description: 'If the authenticated user does not have access to the pull request.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'If the comment does not exist.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['pullrequest'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          comment_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          pull_request_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/comments/:comment_id',
    describeRoute({
      tags: ['Pullrequests'],
      description: 'Updates a specific pull request comment.',
      summary: 'Update a comment on a pull request',
      responses: {
        '200': {
          description: 'The updated comment.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PullrequestCommentSchema)),
            },
          },
        },
        '403': {
          description: 'If the authenticated user does not have access to the comment.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'If the comment does not exist.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['pullrequest'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          comment_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          pull_request_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PullrequestCommentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/comments/:comment_id',
    describeRoute({
      tags: ['Pullrequests'],
      description: 'Deletes a specific pull request comment.',
      summary: 'Delete a comment on a pull request',
      responses: {
        '204': { description: 'Successful deletion.' },
        '403': {
          description: 'If the authenticated user does not have access to delete the comment.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'If the comment does not exist.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['pullrequest'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          comment_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          pull_request_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/comments/:comment_id/resolve',
    describeRoute({
      tags: ['Pullrequests'],
      description: '',
      summary: 'Resolve a comment thread',
      responses: {
        '200': {
          description: 'The comment resolution details.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CommentResolutionSchema)),
            },
          },
        },
        '403': {
          description:
            'If the authenticated user does not have access to the pull request,\nor if the provided comment is not a top-level comment.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'If the comment does not exist.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '409': {
          description: 'If the comment has already been resolved.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['pullrequest'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          comment_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          pull_request_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/comments/:comment_id/resolve',
    describeRoute({
      tags: ['Pullrequests'],
      description: '',
      summary: 'Reopen a comment thread',
      responses: {
        '204': { description: 'The comment is reopened.' },
        '403': {
          description:
            'If the authenticated user does not have access to the pull request,\nor if the provided comment is not a top-level comment.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'If the comment does not exist, or if the comment has not been resolved',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['pullrequest'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          comment_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          pull_request_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/commits',
    describeRoute({
      tags: ['Pullrequests'],
      description:
        "Returns a paginated list of the pull request's commits.\n\nThese are the commits that are being merged into the destination\nbranch when the pull requests gets accepted.",
      summary: 'List commits on a pull request',
      responses: {
        '200': {
          description:
            'A paginated list of commits made on the given pull request, in chronological order. This list will be empty if the source branch no longer exists.',
        },
        '403': {
          description: 'If the authenticated user does not have access to the pull request.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description:
            'If the pull request does not exist or the source branch is from a forked repository which no longer exists.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['pullrequest'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pull_request_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/conflicts',
    describeRoute({
      tags: ['Pullrequests'],
      description:
        'Redirects to the [repository file conflicts](/cloud/bitbucket/rest/api-group-commits/#api-repositories-workspace-repo-slug-file-conflicts-spec-get)\nwith the revspec that corresponds to the pull request.',
      summary: 'Get file conflicts for a pull request',
      responses: {
        '302': {
          description:
            'Redirects to the [repository file conflicts](/cloud/bitbucket/rest/api-group-commits/#api-repositories-workspace-repo-slug-file-conflicts-spec-get) with the\nrevspec that corresponds to the pull request.\n',
        },
      },
      security: [{ oauth2: ['pullrequest'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pull_request_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/decline',
    describeRoute({
      tags: ['Pullrequests'],
      description: 'Declines the pull request.',
      summary: 'Decline a pull request',
      responses: {
        '200': {
          description: 'The pull request was successfully declined.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PullrequestSchema)) },
          },
        },
        '555': {
          description:
            'If the decline took too long and timed out.\nIn this case the caller should retry the request later.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['pullrequest:write'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pull_request_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/diff',
    describeRoute({
      tags: ['Pullrequests'],
      description:
        'Redirects to the [repository diff](/cloud/bitbucket/rest/api-group-commits/#api-repositories-workspace-repo-slug-diff-spec-get)\nwith the revspec that corresponds to the pull request.',
      summary: 'List changes in a pull request',
      responses: {
        '302': {
          description:
            'Redirects to the [repository diff](/cloud/bitbucket/rest/api-group-commits/#api-repositories-workspace-repo-slug-diff-spec-get) with the\nrevspec that corresponds to the pull request.\n',
        },
      },
      security: [{ oauth2: ['pullrequest'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pull_request_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/diffstat',
    describeRoute({
      tags: ['Pullrequests'],
      description:
        'Redirects to the [repository diffstat](/cloud/bitbucket/rest/api-group-commits/#api-repositories-workspace-repo-slug-diffstat-spec-get)\nwith the revspec that corresponds to the pull request.',
      summary: 'Get the diff stat for a pull request',
      responses: {
        '302': {
          description:
            'Redirects to the [repository diffstat](/cloud/bitbucket/rest/api-group-commits/#api-repositories-workspace-repo-slug-diffstat-spec-get) with\nthe revspec that corresponds to pull request.\n',
        },
      },
      security: [{ oauth2: ['pullrequest'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pull_request_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/merge',
    describeRoute({
      tags: ['Pullrequests'],
      description:
        "Merges the pull request.\n\nIf the destination branch has an active merge queue, the pull request\nis added to the queue instead. The API returns a 202 with a polling\nlink to the task-status API in the Location header, even when `async`\nis false. Calling it again on a queued pull request returns the same\nlink.\n\nMerge queues support the `merge_commit`, `squash` and `rebase_merge`\nstrategies. If no strategy is given, the queue's default is used.",
      summary: 'Merge a pull request',
      responses: {
        '200': {
          description: 'The pull request object.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PullrequestSchema)) },
          },
        },
        '202': {
          description: 'In the Location header, the URL to poll for the pull request merge status',
        },
        '400': {
          description:
            'If the pull request cannot be merged, or its merge queue is not accepting pull requests',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '409': {
          description:
            'Unable to merge because one of the refs involved changed while attempting to merge',
        },
        '503': {
          description:
            'If the merge queue for the destination branch could not be checked. Retry the request later',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '555': {
          description:
            'If the merge took too long and timed out.\nIn this case the caller should retry the request later',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['pullrequest:write'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pull_request_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          async: Schema.optionalKey(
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
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PullrequestMergeParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/merge/task-status/:task_id',
    describeRoute({
      tags: ['Pullrequests'],
      description:
        'When merging a pull request takes too long, the client receives a\ntask ID along with a 202 status code. The task ID can be used in a call\nto this endpoint to check the status of a merge task.\n\n```\ncurl -X GET https://api.bitbucket.org/2.0/repositories/atlassian/bitbucket/pullrequests/2286/merge/task-status/<task_id>\n```\n\nIf the merge task is not yet finished, a PENDING status will be returned.\n\n```\nHTTP/2 200\n{\n    "task_status": "PENDING",\n    "links": {\n        "self": {\n            "href": "https://api.bitbucket.org/2.0/repositories/atlassian/bitbucket/pullrequests/2286/merge/task-status/<task_id>"\n        }\n    }\n}\n```\n\nIf the merge was successful, a SUCCESS status will be returned.\n\n```\nHTTP/2 200\n{\n    "task_status": "SUCCESS",\n    "links": {\n        "self": {\n            "href": "https://api.bitbucket.org/2.0/repositories/atlassian/bitbucket/pullrequests/2286/merge/task-status/<task_id>"\n        }\n    },\n    "merge_result": <the merged pull request object>\n}\n```\n\nIf the merge task failed, an error will be returned.\n\n```\n{\n    "type": "error",\n    "error": {\n        "message": "<error message>"\n    }\n}\n```\n\nIf the pull request was added to a merge queue, the task reports its\nlanding through the queue. A PENDING status is returned while it is in\nthe queue, with a `queued_pullrequest` object once the queue has it. A\nSUCCESS status is returned once it merges, and an error if it leaves\nthe queue without merging. The error message can contain Markdown.\n\nUnknown or expired task IDs return a PENDING status.',
      summary: 'Get the merge task status for a pull request',
      responses: {
        '200': {
          description:
            'Returns a task status if the merge is either pending or successful, and if it is successful, a pull request',
        },
        '400': {
          description:
            'If the provided task ID does not relate to this pull request, if something went wrong during the merge operation, or if the pull request left the merge queue without merging',
        },
        '403': {
          description:
            'The user making the request does not have permission to the repo and is different from the user who queued the task',
        },
        '409': {
          description:
            'Unable to merge because one of the refs involved changed while attempting to merge',
        },
      },
      security: [{ oauth2: ['pullrequest'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pull_request_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          repo_slug: Schema.String,
          task_id: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/mergeability/checks',
    describeRoute({
      tags: ['Pullrequests'],
      description:
        "Returns the mergeability checks Bitbucket performs for this pull request, and whether each one\ncurrently allows the pull request to be merged - simulating what the merge endpoint checks before\nactually merging.\n\nChecks cover pull request state, the current user's merge permissions, Git conflicts, configured\nstandard and custom merge checks, and merge queue status when available. Each check's `blocking`\nattribute indicates whether it currently prevents merging. A failed check does not necessarily block a merge.\n\n`pullrequest_state_check`, `current_user_permission_check`, and `git_mergeability_check` cover state,\npermission, and Git eligibility. One `standard_merge_check` is included per configured branch/merge\nrestriction, and one `custom_pre_merge_check`/`custom_on_merge_check` per activated custom check - both\nomitted entirely, not reported as passing, when not configured. Not exhaustive: conditions Bitbucket can't\nevaluate without attempting the merge (e.g. dependency-merge requirements) aren't included. See\n`PullRequestMergeabilityCheckSchema` for per-check fields, and `q` below to exclude the checks that\nare expensive to evaluate.\n\nFor repositories with merge queues enabled, a `merge_queue_check` reports queue availability and\nwhether the pull request is already queued. It is included for open, non-draft pull requests when the\ndestination branch requires queueing, and for already-queued pull requests with a configured queue.\nThe check is omitted when no merge queue is configured for the destination branch. When the check is\npresent, `merge_queue` contains that configured queue's UUID, name and state. Already-queued pull requests\nreturn their blocking state check and any applicable queue check, without evaluating Git or other merge checks.\nA failed queue configuration read fails the whole request with `500`, as for custom merge check results.\n\nReturns `500` if custom merge checks are configured but their results aren't currently retrievable,\nsince the real merge action requires them too and would fail the same way.",
      summary: 'List pull request mergeability checks',
      responses: {
        '200': {
          description:
            'The collection of checks that determine whether the specified pull request can be merged.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PullrequestMergeabilityChecksSchema)),
            },
          },
        },
        '400': {
          description: 'If `q` is an unsupported filter expression.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '401': {
          description: 'If the request was not authenticated.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '403': {
          description: 'If the authenticated user does not have access to the pull request.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'If the repository or pull request does not exist.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '429': { description: 'If the mergeability request rate limit has been exceeded.' },
        '500': {
          description:
            'If activated custom merge check results or enabled merge queue configuration could not be retrieved.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['pullrequest'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pull_request_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ q: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/patch',
    describeRoute({
      tags: ['Pullrequests'],
      description:
        'Redirects to the [repository patch](/cloud/bitbucket/rest/api-group-commits/#api-repositories-workspace-repo-slug-patch-spec-get)\nwith the revspec that corresponds to pull request.',
      summary: 'Get the patch for a pull request',
      responses: {
        '302': {
          description:
            'Redirects to the [repository patch](/cloud/bitbucket/rest/api-group-commits/#api-repositories-workspace-repo-slug-patch-spec-get) with\nthe revspec that corresponds to pull request.\n',
        },
      },
      security: [{ oauth2: ['pullrequest'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pull_request_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/request-changes',
    describeRoute({
      tags: ['Pullrequests'],
      description: '',
      summary: 'Request changes for a pull request',
      responses: {
        '200': {
          description:
            'The `participant` object recording that the authenticated user requested changes on the pull request.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ParticipantSchema)) },
          },
        },
        '400': {
          description:
            'Pull request changes cannot be requested because the pull request has already been merged.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '401': {
          description: "The request wasn't authenticated.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'The specified pull request or the repository does not exist.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['pullrequest:write'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pull_request_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/request-changes',
    describeRoute({
      tags: ['Pullrequests'],
      description: '',
      summary: 'Remove change request for a pull request',
      responses: {
        '204': {
          description:
            "An empty response indicating the authenticated user's request for change has been withdrawn.",
        },
        '400': {
          description:
            'Pull request requested changes cannot be removed because the pull request has already been merged.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '401': {
          description: "The request wasn't authenticated.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'The specified pull request or the repository does not exist.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['pullrequest:write'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pull_request_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/statuses',
    describeRoute({
      tags: ['Pullrequests', 'Commit statuses'],
      description: 'Returns all statuses (e.g. build results) for the given pull\nrequest.',
      summary: 'List commit statuses for a pull request',
      responses: {
        '200': {
          description: 'A paginated list of all commit statuses for this pull request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedCommitstatusesSchema)),
            },
          },
        },
        '401': {
          description: 'If the repository is private and the request was not authenticated.',
        },
        '404': {
          description: 'If the specified repository or pull request does not exist.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['pullrequest'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pull_request_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/tasks',
    describeRoute({
      tags: ['Pullrequests'],
      description:
        "Returns a paginated list of the pull request's tasks.\n\nThis endpoint supports filtering and sorting of the results by the 'task' field.\nSee [filtering and sorting](/cloud/bitbucket/rest/intro/#filtering) for more details.",
      summary: 'List tasks on a pull request',
      responses: {
        '200': {
          description: 'A paginated list of pull request tasks for the given pull request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedTasksSchema)),
            },
          },
        },
        '400': {
          description: 'If the user provides an invalid filter, sort, or fields query parameter.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '403': {
          description: 'If the authenticated user does not have access to the pull request.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'If the pull request does not exist.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['pullrequest'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pull_request_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          pagelen: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/tasks',
    describeRoute({
      tags: ['Pullrequests'],
      description:
        "Creates a new pull request task.\n\nReturns the newly created pull request task.\n\nTasks can optionally be created in relation to a comment specified by the comment's ID which\nwill cause the task to appear below the comment on a pull request when viewed in Bitbucket.",
      summary: 'Create a task on a pull request',
      responses: {
        '201': {
          description: 'The newly created task.',
          headers: {
            Location: { description: 'The URL of the new task', schema: { type: 'string' } },
          },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PullrequestCommentTaskSchema)),
            },
          },
        },
        '400': {
          description:
            'There is a missing required field in the request or the task content is blank.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '403': {
          description: 'If the authenticated user does not have access to the pull request.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'If the pull request does not exist.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['pullrequest'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pull_request_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PullrequestTaskCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/tasks/:task_id',
    describeRoute({
      tags: ['Pullrequests'],
      description: 'Returns a specific pull request task.',
      summary: 'Get a task on a pull request',
      responses: {
        '200': {
          description: 'The task.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PullrequestCommentTaskSchema)),
            },
          },
        },
        '403': {
          description: 'If the authenticated user does not have access to the pull request.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'If the task does not exist.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['pullrequest'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pull_request_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          repo_slug: Schema.String,
          task_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/tasks/:task_id',
    describeRoute({
      tags: ['Pullrequests'],
      description: 'Updates a specific pull request task.',
      summary: 'Update a task on a pull request',
      responses: {
        '200': {
          description: 'The updated task.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PullrequestCommentTaskSchema)),
            },
          },
        },
        '400': {
          description:
            'There is a missing required field in the request or the task content is blank.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '403': {
          description: 'If the authenticated user does not have access to the pull request.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'If the task does not exist.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['pullrequest'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pull_request_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          repo_slug: Schema.String,
          task_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          workspace: Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PullrequestTaskUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/tasks/:task_id',
    describeRoute({
      tags: ['Pullrequests'],
      description: 'Deletes a specific pull request task.',
      summary: 'Delete a task on a pull request',
      responses: {
        '204': { description: 'Successful deletion.' },
        '403': {
          description: 'If the authenticated user does not have access to delete the task.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'If the task does not exist.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['pullrequest'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pull_request_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          repo_slug: Schema.String,
          task_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/pullrequests/:pullrequest_id/properties/:app_key/:property_name',
    describeRoute({
      deprecated: true,
      responses: {
        '200': {
          description: 'The value of the property.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApplicationPropertySchema)),
            },
          },
        },
      },
      operationId: 'getPullRequestHostedPropertyValue',
      summary: 'Get a pull request application property',
      description:
        'This API will be deprecated on January 31, 2027 as part of [end of support for Connect app](https://community.developer.atlassian.com/t/bitbucket-cloud-announcing-connect-end-of-support-timeline-and-next-steps/98760).\n\nRetrieve an [application property](/cloud/bitbucket/application-properties/) value stored against a pull\nrequest.\n',
      tags: ['properties'],
      security: [{ oauth2: [] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          pullrequest_id: Schema.String,
          app_key: Schema.String,
          property_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/repositories/:workspace/:repo_slug/pullrequests/:pullrequest_id/properties/:app_key/:property_name',
    describeRoute({
      deprecated: true,
      responses: { '204': { description: 'An empty response.' } },
      operationId: 'updatePullRequestHostedPropertyValue',
      summary: 'Update a pull request application property',
      description:
        'This API will be deprecated on January 31, 2027 as part of [end of support for Connect app](https://community.developer.atlassian.com/t/bitbucket-cloud-announcing-connect-end-of-support-timeline-and-next-steps/98760).\n\nUpdate an [application property](/cloud/bitbucket/application-properties/) value stored against a pull \nrequest.\n',
      tags: ['properties'],
      security: [{ oauth2: [] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          pullrequest_id: Schema.String,
          app_key: Schema.String,
          property_name: Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ApplicationPropertySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/pullrequests/:pullrequest_id/properties/:app_key/:property_name',
    describeRoute({
      deprecated: true,
      responses: { '204': { description: 'An empty response.' } },
      operationId: 'deletePullRequestHostedPropertyValue',
      summary: 'Delete a pull request application property',
      description:
        'This API will be deprecated on January 31, 2027 as part of [end of support for Connect app](https://community.developer.atlassian.com/t/bitbucket-cloud-announcing-connect-end-of-support-timeline-and-next-steps/98760).\n\nDelete an [application property](/cloud/bitbucket/application-properties/) value stored against a pull\nrequest.\n',
      tags: ['properties'],
      security: [{ oauth2: [] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_slug: Schema.String,
          pullrequest_id: Schema.String,
          app_key: Schema.String,
          property_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/refs',
    describeRoute({
      tags: ['Refs'],
      description:
        'Returns the branches and tags in the repository.\n\nBy default, results will be in the order the underlying source control system returns them and identical to\nthe ordering one sees when running "$ git show-ref". Note that this follows simple\nlexical ordering of the ref names.\n\nThis can be undesirable as it does apply any natural sorting semantics, meaning for instance that refs are\nsorted ["branch1", "branch10", "branch2", "v10", "v11", "v9"] instead of ["branch1", "branch2",\n"branch10", "v9", "v10", "v11"].\n\nSorting can be changed using the ?sort= query parameter. When using ?sort=name to explicitly sort on ref name,\nBitbucket will apply natural sorting and interpret numerical values as numbers instead of strings.',
      summary: 'List branches and tags',
      responses: {
        '200': {
          description: 'A paginated list of refs matching any filter criteria that were provided.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedRefsSchema)),
            },
          },
        },
        '403': {
          description:
            'If the repository is private and the authenticated user does not have\naccess to it.\n',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'The specified repository does not exist.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['repository'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/refs/branches',
    describeRoute({
      tags: ['Refs'],
      description:
        'Returns a list of all open branches within the specified repository.\nResults will be in the order the source control manager returns them.\n\nBranches support [filtering and sorting](/cloud/bitbucket/rest/intro/#filtering)\nthat can be used to search for specific branches. For instance, to find\nall branches that have "stab" in their name:\n\n```\ncurl -s https://api.bitbucket.org/2.0/repositories/atlassian/aui/refs/branches -G --data-urlencode \'q=name ~ "stab"\'\n```\n\nBy default, results will be in the order the underlying source control system returns them and identical to\nthe ordering one sees when running "$ git branch --list". Note that this follows simple\nlexical ordering of the ref names.\n\nThis can be undesirable as it does apply any natural sorting semantics, meaning for instance that tags are\nsorted ["v10", "v11", "v9"] instead of ["v9", "v10", "v11"].\n\nSorting can be changed using the ?q= query parameter. When using ?q=name to explicitly sort on ref name,\nBitbucket will apply natural sorting and interpret numerical values as numbers instead of strings.',
      summary: 'List open branches',
      responses: {
        '200': {
          description:
            'A paginated list of branches matching any filter criteria that were provided.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedBranchesSchema)),
              examples: {
                response: {
                  value: {
                    pagelen: 1,
                    size: 187,
                    values: [
                      {
                        name: 'issue-9.3/AUI-5343-assistive-class',
                        links: {
                          commits: {
                            href: 'https://api.bitbucket.org/2.0/repositories/atlassian/aui/commits/issue-9.3/AUI-5343-assistive-class',
                          },
                          self: {
                            href: 'https://api.bitbucket.org/2.0/repositories/atlassian/aui/refs/branches/issue-9.3/AUI-5343-assistive-class',
                          },
                          html: {
                            href: 'https://bitbucket.org/atlassian/aui/branch/issue-9.3/AUI-5343-assistive-class',
                          },
                        },
                        default_merge_strategy: 'squash',
                        merge_strategies: [
                          'merge_commit',
                          'squash',
                          'fast_forward',
                          'squash_fast_forward',
                          'rebase_fast_forward',
                          'rebase_merge',
                        ],
                        type: 'branch',
                        target: {
                          hash: 'e5d1cde9069fcb9f0af90403a4de2150c125a148',
                          repository: {
                            links: {
                              self: {
                                href: 'https://api.bitbucket.org/2.0/repositories/atlassian/aui',
                              },
                              html: { href: 'https://bitbucket.org/atlassian/aui' },
                              avatar: {
                                href: 'https://bytebucket.org/ravatar/%7B585074de-7b60-4fd1-81ed-e0bc7fafbda5%7D?ts=86317',
                              },
                            },
                            type: 'repository',
                            name: 'aui',
                            full_name: 'atlassian/aui',
                            uuid: '{585074de-7b60-4fd1-81ed-e0bc7fafbda5}',
                          },
                          links: {
                            self: {
                              href: 'https://api.bitbucket.org/2.0/repositories/atlassian/aui/commit/e5d1cde9069fcb9f0af90403a4de2150c125a148',
                            },
                            comments: {
                              href: 'https://api.bitbucket.org/2.0/repositories/atlassian/aui/commit/e5d1cde9069fcb9f0af90403a4de2150c125a148/comments',
                            },
                            patch: {
                              href: 'https://api.bitbucket.org/2.0/repositories/atlassian/aui/patch/e5d1cde9069fcb9f0af90403a4de2150c125a148',
                            },
                            html: {
                              href: 'https://bitbucket.org/atlassian/aui/commits/e5d1cde9069fcb9f0af90403a4de2150c125a148',
                            },
                            diff: {
                              href: 'https://api.bitbucket.org/2.0/repositories/atlassian/aui/diff/e5d1cde9069fcb9f0af90403a4de2150c125a148',
                            },
                            approve: {
                              href: 'https://api.bitbucket.org/2.0/repositories/atlassian/aui/commit/e5d1cde9069fcb9f0af90403a4de2150c125a148/approve',
                            },
                            statuses: {
                              href: 'https://api.bitbucket.org/2.0/repositories/atlassian/aui/commit/e5d1cde9069fcb9f0af90403a4de2150c125a148/statuses',
                            },
                          },
                          author: {
                            raw: 'Marcin Konopka <mkonopka@atlassian.com>',
                            type: 'author',
                            user: {
                              display_name: 'Marcin Konopka',
                              uuid: '{47cc24f4-2a05-4420-88fe-0417535a110a}',
                              links: {
                                self: {
                                  href: 'https://api.bitbucket.org/2.0/users/%7B47cc24f4-2a05-4420-88fe-0417535a110a%7D',
                                },
                                html: {
                                  href: 'https://bitbucket.org/%7B47cc24f4-2a05-4420-88fe-0417535a110a%7D/',
                                },
                                avatar: {
                                  href: 'https://avatar-management--avatars.us-west-2.prod.public.atl-paas.net/initials/MK-1.png',
                                },
                              },
                              nickname: 'Marcin Konopka',
                              type: 'user',
                              account_id: '60113d2b47a9540069f4de03',
                            },
                          },
                          parents: [
                            {
                              hash: '87f7fc92b00464ae47b13ef65c91884e4ac9be51',
                              type: 'commit',
                              links: {
                                self: {
                                  href: 'https://api.bitbucket.org/2.0/repositories/atlassian/aui/commit/87f7fc92b00464ae47b13ef65c91884e4ac9be51',
                                },
                                html: {
                                  href: 'https://bitbucket.org/atlassian/aui/commits/87f7fc92b00464ae47b13ef65c91884e4ac9be51',
                                },
                              },
                            },
                          ],
                          date: '2021-04-13T13:44:49+00:00',
                          message: 'wip\n',
                          type: 'commit',
                        },
                      },
                    ],
                    page: 1,
                    next: 'https://api.bitbucket.org/2.0/repositories/atlassian/aui/refs/branches?pagelen=1&page=2',
                  },
                },
              },
            },
          },
        },
        '403': {
          description:
            'If the repository is private and the authenticated user does not have\naccess to it.\n',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'The specified repository does not exist.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['repository'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/refs/branches',
    describeRoute({
      tags: ['Refs'],
      description:
        'Creates a new branch in the specified repository.\n\nThe payload of the POST should consist of a JSON document that\ncontains the name of the tag and the target hash.\n\n```\ncurl https://api.bitbucket.org/2.0/repositories/seanfarley/hg/refs/branches \\\n-s -u seanfarley -X POST -H "Content-Type: application/json" \\\n-d \'{\n    "name" : "smf/create-feature",\n    "target" : {\n        "hash" : "default",\n    }\n}\'\n```\n\nThis call requires authentication. Private repositories require the\ncaller to authenticate with an account that has appropriate\nauthorization.\n\nThe branch name should not include any prefixes (e.g.\nrefs/heads). This endpoint does support using short hash prefixes for\nthe commit hash, but it may return a 400 response if the provided\nprefix is ambiguous. Using a full commit hash is the preferred\napproach.',
      summary: 'Create a branch',
      responses: {
        '201': {
          description: 'The newly created branch object.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BranchSchema)) },
          },
        },
        '403': {
          description:
            'If the repository is private and the authenticated user does not have\naccess to it.\n',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'The specified repository or branch does not exist.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['repository:write'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/refs/branches/:name',
    describeRoute({
      tags: ['Refs'],
      description:
        'Returns a branch object within the specified repository.\n\nThis call requires authentication. Private repositories require the\ncaller to authenticate with an account that has appropriate\nauthorization.\n\nFor Git, the branch name should not include any prefixes (e.g.\nrefs/heads).',
      summary: 'Get a branch',
      responses: {
        '200': {
          description: 'The branch object.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BranchSchema)),
              examples: {
                response: {
                  value: {
                    name: 'master',
                    links: {
                      commits: {
                        href: 'https://api.bitbucket.org/2.0/repositories/atlassian/aui/commits/master',
                      },
                      self: {
                        href: 'https://api.bitbucket.org/2.0/repositories/atlassian/aui/refs/branches/master',
                      },
                      html: { href: 'https://bitbucket.org/atlassian/aui/branch/master' },
                    },
                    default_merge_strategy: 'squash',
                    merge_strategies: [
                      'merge_commit',
                      'squash',
                      'fast_forward',
                      'squash_fast_forward',
                      'rebase_fast_forward',
                      'rebase_merge',
                    ],
                    type: 'branch',
                    target: {
                      hash: 'e7d158ff7ed5538c28f94cd97a9ad569680fc94e',
                      repository: {
                        links: {
                          self: {
                            href: 'https://api.bitbucket.org/2.0/repositories/atlassian/aui',
                          },
                          html: { href: 'https://bitbucket.org/atlassian/aui' },
                          avatar: {
                            href: 'https://bytebucket.org/ravatar/%7B585074de-7b60-4fd1-81ed-e0bc7fafbda5%7D?ts=86317',
                          },
                        },
                        type: 'repository',
                        name: 'aui',
                        full_name: 'atlassian/aui',
                        uuid: '{585074de-7b60-4fd1-81ed-e0bc7fafbda5}',
                      },
                      links: {
                        self: {
                          href: 'https://api.bitbucket.org/2.0/repositories/atlassian/aui/commit/e7d158ff7ed5538c28f94cd97a9ad569680fc94e',
                        },
                        comments: {
                          href: 'https://api.bitbucket.org/2.0/repositories/atlassian/aui/commit/e7d158ff7ed5538c28f94cd97a9ad569680fc94e/comments',
                        },
                        patch: {
                          href: 'https://api.bitbucket.org/2.0/repositories/atlassian/aui/patch/e7d158ff7ed5538c28f94cd97a9ad569680fc94e',
                        },
                        html: {
                          href: 'https://bitbucket.org/atlassian/aui/commits/e7d158ff7ed5538c28f94cd97a9ad569680fc94e',
                        },
                        diff: {
                          href: 'https://api.bitbucket.org/2.0/repositories/atlassian/aui/diff/e7d158ff7ed5538c28f94cd97a9ad569680fc94e',
                        },
                        approve: {
                          href: 'https://api.bitbucket.org/2.0/repositories/atlassian/aui/commit/e7d158ff7ed5538c28f94cd97a9ad569680fc94e/approve',
                        },
                        statuses: {
                          href: 'https://api.bitbucket.org/2.0/repositories/atlassian/aui/commit/e7d158ff7ed5538c28f94cd97a9ad569680fc94e/statuses',
                        },
                      },
                      author: {
                        raw: 'psre-renovate-bot <psre-renovate-bot@atlassian.com>',
                        type: 'author',
                        user: {
                          display_name: 'psre-renovate-bot',
                          uuid: '{250a442a-3ab3-4fcb-87c3-3c8f3df65ec7}',
                          links: {
                            self: {
                              href: 'https://api.bitbucket.org/2.0/users/%7B250a442a-3ab3-4fcb-87c3-3c8f3df65ec7%7D',
                            },
                            html: {
                              href: 'https://bitbucket.org/%7B250a442a-3ab3-4fcb-87c3-3c8f3df65ec7%7D/',
                            },
                            avatar: {
                              href: 'https://secure.gravatar.com/avatar/6972ee037c9f36360170a86f544071a2?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FP-3.png',
                            },
                          },
                          nickname: 'Renovate Bot',
                          type: 'user',
                          account_id: '5d5355e8c6b9320d9ea5b28d',
                        },
                      },
                      parents: [
                        {
                          hash: 'eab868a309e75733de80969a7bed1ec6d4651e06',
                          type: 'commit',
                          links: {
                            self: {
                              href: 'https://api.bitbucket.org/2.0/repositories/atlassian/aui/commit/eab868a309e75733de80969a7bed1ec6d4651e06',
                            },
                            html: {
                              href: 'https://bitbucket.org/atlassian/aui/commits/eab868a309e75733de80969a7bed1ec6d4651e06',
                            },
                          },
                        },
                      ],
                      date: '2021-04-12T06:44:38+00:00',
                      message:
                        'Merged in issue/NONE-renovate-master-babel-monorepo (pull request #2883)\n\nchore(deps): update babel monorepo to v7.13.15 (master)\n\nApproved-by: Chris "Daz" Darroch\n',
                      type: 'commit',
                    },
                  },
                },
              },
            },
          },
        },
        '403': {
          description:
            'If the repository is private and the authenticated user does not have\naccess to it.\n',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'The specified repository or branch does not exist.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['repository'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ name: Schema.String, repo_slug: Schema.String, workspace: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/refs/branches/:name',
    describeRoute({
      tags: ['Refs'],
      description:
        'Delete a branch in the specified repository.\n\nThe main branch is not allowed to be deleted and will return a 400\nresponse.\n\nThe branch name should not include any prefixes (e.g.\nrefs/heads).',
      summary: 'Delete a branch',
      responses: {
        '204': { description: 'Indicates that the specified branch was successfully deleted.' },
        '403': {
          description:
            'If the repository is private and the authenticated user does not have\naccess to it.\n',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'The specified repository or branch does not exist.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['repository:write'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ name: Schema.String, repo_slug: Schema.String, workspace: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/refs/tags',
    describeRoute({
      tags: ['Refs'],
      description:
        'Returns the tags in the repository.\n\nBy default, results will be in the order the underlying source control system returns them and identical to\nthe ordering one sees when running "$ git tag --list". Note that this follows simple\nlexical ordering of the ref names.\n\nThis can be undesirable as it does apply any natural sorting semantics, meaning for instance that tags are\nsorted ["v10", "v11", "v9"] instead of ["v9", "v10", "v11"].\n\nSorting can be changed using the ?sort= query parameter. When using ?sort=name to explicitly sort on ref name,\nBitbucket will apply natural sorting and interpret numerical values as numbers instead of strings.',
      summary: 'List tags',
      responses: {
        '200': {
          description: 'A paginated list of tags matching any filter criteria that were provided.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedTagsSchema)),
            },
          },
        },
        '403': {
          description:
            'If the repository is private and the authenticated user does not have\naccess to it.\n',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'The specified repository does not exist.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['repository'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/refs/tags',
    describeRoute({
      tags: ['Refs'],
      description:
        'Creates a new annotated tag in the specified repository.\n\nThe payload of the POST should consist of a JSON document that\ncontains the name of the tag and the target hash.\n\n```\ncurl https://api.bitbucket.org/2.0/repositories/jdoe/myrepo/refs/tags \\\n-s -u jdoe -X POST -H "Content-Type: application/json" \\\n-d \'{\n    "name" : "new-tag-name",\n    "target" : {\n        "hash" : "a1b2c3d4e5f6",\n    }\n}\'\n```\n\nThis endpoint does support using short hash prefixes for the commit\nhash, but it may return a 400 response if the provided prefix is\nambiguous. Using a full commit hash is the preferred approach.\n\nA message for the tag object may optionally be provided. If it is\nomitted or the provided message is empty, a default message of\n"Added tag <tagname> for changeset <shorthash>" will be used.',
      summary: 'Create a tag',
      responses: {
        '201': {
          description: 'The newly created tag.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TagSchema)) },
          },
        },
        '400': {
          description:
            'If the target hash is missing, ambiguous, or invalid, or if the name is not provided.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['repository:write'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(TagSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/refs/tags/:name',
    describeRoute({
      tags: ['Refs'],
      description:
        'Returns the specified tag.\n\n```\n$ curl -s https://api.bitbucket.org/2.0/repositories/seanfarley/hg/refs/tags/3.8 -G | jq .\n{\n  "name": "3.8",\n  "links": {\n    "commits": {\n      "href": "https://api.bitbucket.org/2.0/repositories/seanfarley/hg/commits/3.8"\n    },\n    "self": {\n      "href": "https://api.bitbucket.org/2.0/repositories/seanfarley/hg/refs/tags/3.8"\n    },\n    "html": {\n      "href": "https://bitbucket.org/seanfarley/hg/commits/tag/3.8"\n    }\n  },\n  "tagger": {\n    "raw": "Matt Mackall <mpm@selenic.com>",\n    "type": "author",\n    "user": {\n      "username": "mpmselenic",\n      "nickname": "mpmselenic",\n      "display_name": "Matt Mackall",\n      "type": "user",\n      "uuid": "{a4934530-db4c-419c-a478-9ab4964c2ee7}",\n      "links": {\n        "self": {\n          "href": "https://api.bitbucket.org/2.0/users/mpmselenic"\n        },\n        "html": {\n          "href": "https://bitbucket.org/mpmselenic/"\n        },\n        "avatar": {\n          "href": "https://bitbucket.org/account/mpmselenic/avatar/32/"\n        }\n      }\n    }\n  },\n  "date": "2016-05-01T18:52:25+00:00",\n  "message": "Added tag 3.8 for changeset f85de28eae32",\n  "type": "tag",\n  "target": {\n    "hash": "f85de28eae32e7d3064b1a1321309071bbaaa069",\n    "repository": {\n      "links": {\n        "self": {\n          "href": "https://api.bitbucket.org/2.0/repositories/seanfarley/hg"\n        },\n        "html": {\n          "href": "https://bitbucket.org/seanfarley/hg"\n        },\n        "avatar": {\n          "href": "https://bitbucket.org/seanfarley/hg/avatar/32/"\n        }\n      },\n      "type": "repository",\n      "name": "hg",\n      "full_name": "seanfarley/hg",\n      "uuid": "{c75687fb-e99d-4579-9087-190dbd406d30}"\n    },\n    "links": {\n      "self": {\n        "href": "https://api.bitbucket.org/2.0/repositories/seanfarley/hg/commit/f85de28eae32e7d3064b1a1321309071bbaaa069"\n      },\n      "comments": {\n        "href": "https://api.bitbucket.org/2.0/repositories/seanfarley/hg/commit/f85de28eae32e7d3064b1a1321309071bbaaa069/comments"\n      },\n      "patch": {\n        "href": "https://api.bitbucket.org/2.0/repositories/seanfarley/hg/patch/f85de28eae32e7d3064b1a1321309071bbaaa069"\n      },\n      "html": {\n        "href": "https://bitbucket.org/seanfarley/hg/commits/f85de28eae32e7d3064b1a1321309071bbaaa069"\n      },\n      "diff": {\n        "href": "https://api.bitbucket.org/2.0/repositories/seanfarley/hg/diff/f85de28eae32e7d3064b1a1321309071bbaaa069"\n      },\n      "approve": {\n        "href": "https://api.bitbucket.org/2.0/repositories/seanfarley/hg/commit/f85de28eae32e7d3064b1a1321309071bbaaa069/approve"\n      },\n      "statuses": {\n        "href": "https://api.bitbucket.org/2.0/repositories/seanfarley/hg/commit/f85de28eae32e7d3064b1a1321309071bbaaa069/statuses"\n      }\n    },\n    "author": {\n      "raw": "Sean Farley <sean@farley.io>",\n      "type": "author",\n      "user": {\n        "username": "seanfarley",\n        "nickname": "seanfarley",\n        "display_name": "Sean Farley",\n        "type": "user",\n        "uuid": "{a295f8a8-5876-4d43-89b5-3ad8c6c3c51d}",\n        "links": {\n          "self": {\n            "href": "https://api.bitbucket.org/2.0/users/seanfarley"\n          },\n          "html": {\n            "href": "https://bitbucket.org/seanfarley/"\n          },\n          "avatar": {\n            "href": "https://bitbucket.org/account/seanfarley/avatar/32/"\n          }\n        }\n      }\n    },\n    "parents": [\n      {\n        "hash": "9a98d0e5b07fc60887f9d3d34d9ac7d536f470d2",\n        "type": "commit",\n        "links": {\n          "self": {\n            "href": "https://api.bitbucket.org/2.0/repositories/seanfarley/hg/commit/9a98d0e5b07fc60887f9d3d34d9ac7d536f470d2"\n          },\n          "html": {\n            "href": "https://bitbucket.org/seanfarley/hg/commits/9a98d0e5b07fc60887f9d3d34d9ac7d536f470d2"\n          }\n        }\n      }\n    ],\n    "date": "2016-05-01T04:21:17+00:00",\n    "message": "debian: alphabetize build deps",\n    "type": "commit"\n  }\n}\n```',
      summary: 'Get a tag',
      responses: {
        '200': {
          description: 'The tag object.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TagSchema)) },
          },
        },
        '403': {
          description:
            'If the repository is private and the authenticated user does not have\naccess to it.\n',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'The specified repository or tag does not exist.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['repository'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ name: Schema.String, repo_slug: Schema.String, workspace: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/repositories/:workspace/:repo_slug/refs/tags/:name',
    describeRoute({
      tags: ['Refs'],
      description:
        'Delete a tag in the specified repository.\n\nThe tag name should not include any prefixes (e.g. refs/tags).',
      summary: 'Delete a tag',
      responses: {
        '204': { description: 'Indicates the specified tag was successfully deleted.' },
        '403': {
          description:
            'If the repository is private and the authenticated user does not have\naccess to it.\n',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'The specified repository or tag does not exist.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['repository:write'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ name: Schema.String, repo_slug: Schema.String, workspace: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/src',
    describeRoute({
      tags: ['Source', 'Repositories'],
      description:
        "This endpoint redirects the client to the directory listing of the\nroot directory on the main branch.\n\nThis is equivalent to directly hitting\n[/2.0/repositories/{username}/{repo_slug}/src/{commit}/{path}](src/%7Bcommit%7D/%7Bpath%7D)\nwithout having to know the name or SHA1 of the repo's main branch.\n\nTo create new commits, [POST to this endpoint](#post)",
      summary: 'Get the root directory of the main branch',
      responses: {
        '200': {
          description:
            "If the path matches a file, then the raw contents of the file are\nreturned (unless the `format=meta` query parameter was provided,\nin which case a json document containing the file's meta data is\nreturned). If the path matches a directory, then a paginated\nlist of file and directory entries is returned (if the\n`format=meta` query parameter was provided, then the json document\ncontaining the directory's meta data is returned).\n",
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedTreeentriesSchema)),
            },
          },
        },
        '404': {
          description: 'If the path or commit in the URL does not exist.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['repository'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ format: Schema.optionalKey(Schema.Literal('meta')) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repositories/:workspace/:repo_slug/src',
    describeRoute({
      tags: ['Source', 'Repositories'],
      description:
        'This endpoint is used to create new commits in the repository by\nuploading files.\n\nTo add a new file to a repository:\n\n```\n$ curl https://api.bitbucket.org/2.0/repositories/username/slug/src \\\n  -F /repo/path/to/image.png=@image.png\n```\n\nThis will create a new commit on top of the main branch, inheriting the\ncontents of the main branch, but adding (or overwriting) the\n`image.png` file to the repository in the `/repo/path/to` directory.\n\nTo create a commit that deletes files, use the `files` parameter:\n\n```\n$ curl https://api.bitbucket.org/2.0/repositories/username/slug/src \\\n  -F files=/file/to/delete/1.txt \\\n  -F files=/file/to/delete/2.txt\n```\n\nYou can add/modify/delete multiple files in a request. Rename/move a\nfile by deleting the old path and adding the content at the new path.\n\nThis endpoint accepts `multipart/form-data` (as in the examples above),\nas well as `application/x-www-form-urlencoded`.\n\nNote: `multipart/form-data` is currently not supported by Forge apps\nfor this API.\n\n#### multipart/form-data\n\nA `multipart/form-data` post contains a series of "form fields" that\nidentify both the individual files that are being uploaded, as well as\nadditional, optional meta data.\n\nFiles are uploaded in file form fields (those that have a\n`Content-Disposition` parameter) whose field names point to the remote\npath in the repository where the file should be stored. Path field\nnames are always interpreted to be absolute from the root of the\nrepository, regardless whether the client uses a leading slash (as the\nabove `curl` example did).\n\nFile contents are treated as bytes and are not decoded as text.\n\nThe commit message, as well as other non-file meta data for the\nrequest, is sent along as normal form field elements. Meta data fields\nshare the same namespace as the file objects. For `multipart/form-data`\nbodies that should not lead to any ambiguity, as the\n`Content-Disposition` header will contain the `filename` parameter to\ndistinguish between a file named "message" and the commit message field.\n\n#### application/x-www-form-urlencoded\n\nIt is also possible to upload new files using a simple\n`application/x-www-form-urlencoded` POST. This can be convenient when\nuploading pure text files:\n\n```\n$ curl https://api.bitbucket.org/2.0/repositories/atlassian/bbql/src \\\n  --data-urlencode "/path/to/me.txt=Lorem ipsum." \\\n  --data-urlencode "message=Initial commit" \\\n  --data-urlencode "author=Erik van Zijst <erik.van.zijst@gmail.com>"\n```\n\nThere could be a field name clash if a client were to upload a file\nnamed "message", as this filename clashes with the meta data property\nfor the commit message. To avoid this and to upload files whose names\nclash with the meta data properties, use a leading slash for the files,\ne.g. `curl --data-urlencode "/message=file contents"`.\n\nWhen an explicit slash is omitted for a file whose path matches that of\na meta data parameter, then it is interpreted as meta data, not as a\nfile.\n\n#### Executables and links\n\nWhile this API aims to facilitate the most common use cases, it is\npossible to perform some more advanced operations like creating a new\nsymlink in the repository, or creating an executable file.\n\nFiles can be supplied with a `x-attributes` value in the\n`Content-Disposition` header. For example, to upload an executable\nfile, as well as create a symlink from `README.txt` to `README`:\n\n```\n--===============1438169132528273974==\nContent-Type: text/plain; charset="us-ascii"\nMIME-Version: 1.0\nContent-Transfer-Encoding: 7bit\nContent-ID: "bin/shutdown.sh"\nContent-Disposition: attachment; filename="shutdown.sh"; x-attributes:"executable"\n\n#!/bin/sh\nhalt\n\n--===============1438169132528273974==\nContent-Type: text/plain; charset="us-ascii"\nMIME-Version: 1.0\nContent-Transfer-Encoding: 7bit\nContent-ID: "/README.txt"\nContent-Disposition: attachment; filename="README.txt"; x-attributes:"link"\n\nREADME\n--===============1438169132528273974==--\n```\n\nLinks are files that contain the target path and have\n`x-attributes:"link"` set.\n\nWhen overwriting links with files, or vice versa, the newly uploaded\nfile determines both the new contents, as well as the attributes. That\nmeans uploading a file without specifying `x-attributes="link"` will\ncreate a regular file, even if the parent commit hosted a symlink at\nthe same path.\n\nThe same applies to executables. When modifying an existing executable\nfile, the form-data file element must include\n`x-attributes="executable"` in order to preserve the executable status\nof the file.\n\nNote that this API does not support the creation or manipulation of\nsubrepos / submodules.',
      summary: 'Create a commit by uploading a file',
      responses: {
        '201': { description: '\n' },
        '403': {
          description: 'If the authenticated user does not have write or admin access',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'If the repository does not exist.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['repository:write'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message: Schema.optionalKey(Schema.String),
          author: Schema.optionalKey(Schema.String),
          parents: Schema.optionalKey(Schema.String),
          files: Schema.optionalKey(Schema.String),
          branch: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/src/:commit/:path',
    describeRoute({
      tags: ['Source', 'Repositories'],
      description:
        'This endpoints is used to retrieve the contents of a single file,\nor the contents of a directory at a specified revision.\n\n#### Raw file contents\n\nWhen `path` points to a file, this endpoint returns the raw contents.\nThe response\'s Content-Type is derived from the filename\nextension (not from the contents). The file contents are not processed\nand no character encoding/recoding is performed and as a result no\ncharacter encoding is included as part of the Content-Type.\n\nThe `Content-Disposition` header will be "attachment" to prevent\nbrowsers from running executable files.\n\nIf the file is managed by LFS, then a 301 redirect pointing to\nAtlassian\'s media services platform is returned.\n\nThe response includes an ETag that is based on the contents of the file\nand its attributes. This means that an empty `__init__.py` always\nreturns the same ETag, regardless on the directory it lives in, or the\ncommit it is on.\n\n#### File meta data\n\nWhen the request for a file path includes the query parameter\n`?format=meta`, instead of returning the file\'s raw contents, Bitbucket\ninstead returns the JSON object describing the file\'s properties:\n\n```javascript\n$ curl https://api.bitbucket.org/2.0/repositories/atlassian/bbql/src/eefd5ef/tests/__init__.py?format=meta\n{\n  "links": {\n    "self": {\n      "href": "https://api.bitbucket.org/2.0/repositories/atlassian/bbql/src/eefd5ef5d3df01aed629f650959d6706d54cd335/tests/__init__.py"\n    },\n    "meta": {\n      "href": "https://api.bitbucket.org/2.0/repositories/atlassian/bbql/src/eefd5ef5d3df01aed629f650959d6706d54cd335/tests/__init__.py?format=meta"\n    }\n  },\n  "path": "tests/__init__.py",\n  "commit": {\n    "type": "commit",\n    "hash": "eefd5ef5d3df01aed629f650959d6706d54cd335",\n    "links": {\n      "self": {\n        "href": "https://api.bitbucket.org/2.0/repositories/atlassian/bbql/commit/eefd5ef5d3df01aed629f650959d6706d54cd335"\n      },\n      "html": {\n        "href": "https://bitbucket.org/atlassian/bbql/commits/eefd5ef5d3df01aed629f650959d6706d54cd335"\n      }\n    }\n  },\n  "attributes": [],\n  "type": "commit_file",\n  "size": 0\n}\n```\n\nFile objects contain an `attributes` element that contains a list of\npossible modifiers. Currently defined values are:\n\n* `link` -- indicates that the entry is a symbolic link. The contents\n    of the file represent the path the link points to.\n* `executable` -- indicates that the file has the executable bit set.\n* `subrepository` -- indicates that the entry points to a submodule or\n    subrepo. The contents of the file is the SHA1 of the repository\n    pointed to.\n* `binary` -- indicates whether Bitbucket thinks the file is binary.\n\nThis endpoint can provide an alternative to how a HEAD request can be\nused to check for the existence of a file, or a file\'s size without\nincurring the overhead of receiving its full contents.\n\n\n#### Directory listings\n\nWhen `path` points to a directory instead of a file, the response is a\npaginated list of directory and file objects in the same order as the\nunderlying SCM system would return them.\n\nFor example:\n\n```javascript\n$ curl https://api.bitbucket.org/2.0/repositories/atlassian/bbql/src/eefd5ef/tests\n{\n  "pagelen": 10,\n  "values": [\n    {\n      "path": "tests/test_project",\n      "type": "commit_directory",\n      "links": {\n        "self": {\n          "href": "https://api.bitbucket.org/2.0/repositories/atlassian/bbql/src/eefd5ef5d3df01aed629f650959d6706d54cd335/tests/test_project/"\n        },\n        "meta": {\n          "href": "https://api.bitbucket.org/2.0/repositories/atlassian/bbql/src/eefd5ef5d3df01aed629f650959d6706d54cd335/tests/test_project/?format=meta"\n        }\n      },\n      "commit": {\n        "type": "commit",\n        "hash": "eefd5ef5d3df01aed629f650959d6706d54cd335",\n        "links": {\n          "self": {\n            "href": "https://api.bitbucket.org/2.0/repositories/atlassian/bbql/commit/eefd5ef5d3df01aed629f650959d6706d54cd335"\n          },\n          "html": {\n            "href": "https://bitbucket.org/atlassian/bbql/commits/eefd5ef5d3df01aed629f650959d6706d54cd335"\n          }\n        }\n      }\n    },\n    {\n      "links": {\n        "self": {\n          "href": "https://api.bitbucket.org/2.0/repositories/atlassian/bbql/src/eefd5ef5d3df01aed629f650959d6706d54cd335/tests/__init__.py"\n        },\n        "meta": {\n          "href": "https://api.bitbucket.org/2.0/repositories/atlassian/bbql/src/eefd5ef5d3df01aed629f650959d6706d54cd335/tests/__init__.py?format=meta"\n        }\n      },\n      "path": "tests/__init__.py",\n      "commit": {\n        "type": "commit",\n        "hash": "eefd5ef5d3df01aed629f650959d6706d54cd335",\n        "links": {\n          "self": {\n            "href": "https://api.bitbucket.org/2.0/repositories/atlassian/bbql/commit/eefd5ef5d3df01aed629f650959d6706d54cd335"\n          },\n          "html": {\n            "href": "https://bitbucket.org/atlassian/bbql/commits/eefd5ef5d3df01aed629f650959d6706d54cd335"\n          }\n        }\n      },\n      "attributes": [],\n      "type": "commit_file",\n      "size": 0\n    }\n  ],\n  "page": 1,\n  "size": 2\n}\n```\n\nWhen listing the contents of the repo\'s root directory, the use of a\ntrailing slash at the end of the URL is required.\n\nThe response by default is not recursive, meaning that only the direct contents of\na path are returned. The response does not recurse down into\nsubdirectories. In order to "walk" the entire directory tree, the\nclient can either parse each response and follow the `self` links of each\n`commit_directory` object, or can specify a `max_depth` to recurse to.\n\nThe max_depth parameter will do a breadth-first search to return the contents of the subdirectories\nup to the depth specified. Breadth-first search was chosen as it leads to the least amount of\nfile system operations for git. If the `max_depth` parameter is specified to be too\nlarge, the call will time out and return a 555.\n\nEach returned object is either a `commit_file`, or a `commit_directory`,\nboth of which contain a `path` element. This path is the absolute path\nfrom the root of the repository. Each object also contains a `commit`\nobject which embeds the commit the file is on. Note that this is merely\nthe commit that was used in the URL. It is *not* the commit that last\nmodified the file.\n\nDirectory objects have 2 representations. Their `self` link returns the\npaginated contents of the directory. The `meta` link on the other hand\nreturns the actual `directory` object itself, e.g.:\n\n```javascript\n{\n  "path": "tests/test_project",\n  "type": "commit_directory",\n  "links": {\n    "self": {\n      "href": "https://api.bitbucket.org/2.0/repositories/atlassian/bbql/src/eefd5ef5d3df01aed629f650959d6706d54cd335/tests/test_project/"\n    },\n    "meta": {\n      "href": "https://api.bitbucket.org/2.0/repositories/atlassian/bbql/src/eefd5ef5d3df01aed629f650959d6706d54cd335/tests/test_project/?format=meta"\n    }\n  },\n  "commit": { ... }\n}\n```\n\n#### Querying, filtering and sorting\n\nLike most API endpoints, this API supports the Bitbucket\nquerying/filtering syntax and so you could filter a directory listing\nto only include entries that match certain criteria. For instance, to\nlist all binary files over 1kb use the expression:\n\n`size > 1024 and attributes = "binary"`\n\nwhich after urlencoding yields the query string:\n\n`?q=size%3E1024+and+attributes%3D%22binary%22`\n\nTo change the ordering of the response, use the `?sort` parameter:\n\n`.../src/eefd5ef/?sort=-size`\n\nSee [filtering and sorting](/cloud/bitbucket/rest/intro/#filtering) for more\ndetails.',
      summary: 'Get file or directory contents',
      responses: {
        '200': {
          description:
            "If the path matches a file, then the raw contents of the file are\nreturned.  If the `format=meta` query parameter is provided,\na json document containing the file's meta data is\nreturned.  If the `format=rendered` query parameter is provided,\nthe contents of the file in HTML-formated rendered markup is returned.\nIf the path matches a directory, then a paginated\nlist of file and directory entries is returned (if the\n`format=meta` query parameter was provided, then the json document\ncontaining the directory's meta data is returned.)\n",
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedTreeentriesSchema)),
            },
          },
        },
        '404': {
          description: 'If the path or commit in the URL does not exist.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '555': {
          description:
            'If the call times out, possibly because the specified recursion depth is too large.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['repository'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          commit: Schema.String,
          path: Schema.String,
          repo_slug: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['meta', 'rendered'])),
          q: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          max_depth: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repositories/:workspace/:repo_slug/watchers',
    describeRoute({
      tags: ['Repositories'],
      description: 'Returns a paginated list of all the watchers on the specified\nrepository.',
      summary: 'List repositories watchers',
      responses: {
        '200': {
          description: 'A paginated list of all the watchers on the specified repository.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedAccountsSchema)),
            },
          },
        },
      },
      security: [{ oauth2: ['repository'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PipelineNotTriggeredResponseSchema, ProjectSettingsSchema } from '../components'

const t = initTRPC.create()

export const projectRouter = t.router({
  getProjectProjectSlug: t.procedure
    .input(type({ 'project-slug': 'string' }))
    .output(
      type({
        slug: type('string').describe(
          'Project slug in the form `vcs-slug/org-name/repo-name`. The `/` characters may be URL-escaped. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug`, replace `org-name` with the organization ID (found in Organization Settings), and replace `repo-name` with the project ID (found in Project Settings).',
        ),
        name: type('string').describe('The name of the project'),
        id: 'string.uuid',
        organization_name: type('string').describe(
          'The name of the organization the project belongs to',
        ),
        organization_slug: type('string').describe(
          'The slug of the organization the project belongs to',
        ),
        organization_id: type('string.uuid').describe(
          'The id of the organization the project belongs to',
        ),
        vcs_info: type({
          vcs_url: type('string').describe("URL to the repository hosting the project's code"),
          provider: type("'Bitbucket' | 'CircleCI' | 'GitHub'").describe('The VCS provider'),
          default_branch: 'string',
        }).describe('Information about the VCS that hosts the project source code.'),
      }).describe('NOTE: The definition of Project is subject to change.'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectSlug: t.procedure
    .input(type({ 'project-slug': 'string' }))
    .output(
      type({ message: type('string').describe('A human-readable message') }).describe(
        'message response',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectSlugCheckoutKey: t.procedure
    .input(type({ 'project-slug': 'string', 'digest?': "'sha256' | 'md5'" }))
    .output(
      type({
        items: type(
          type({
            'public-key': type('string').describe('A public SSH key.'),
            type: type("'deploy-key' | 'github-user-key'").describe(
              'The type of checkout key. This may be either `deploy-key` or `github-user-key`.',
            ),
            fingerprint: type('string').describe('An SSH key fingerprint.'),
            preferred: type('boolean').describe(
              'A boolean value that indicates if this key is preferred.',
            ),
            'created-at': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The date and time the checkout key was created.'),
          }).describe('A checkout key'),
        ).array(),
        next_page_token: type('string').describe(
          'A token to pass as a `page-token` query parameter to return the next page of results.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectSlugCheckoutKey: t.procedure
    .input(
      type({
        'project-slug': 'string',
        type: type("'user-key' | 'deploy-key'").describe(
          'The type of checkout key to create. This may be either `deploy-key` or `user-key`.',
        ),
      }),
    )
    .output(
      type({
        'public-key': type('string').describe('A public SSH key.'),
        type: type("'deploy-key' | 'github-user-key'").describe(
          'The type of checkout key. This may be either `deploy-key` or `github-user-key`.',
        ),
        fingerprint: type('string').describe('An SSH key fingerprint.'),
        preferred: type('boolean').describe(
          'A boolean value that indicates if this key is preferred.',
        ),
        'created-at': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The date and time the checkout key was created.'),
      }).describe('A checkout key'),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectSlugCheckoutKeyFingerprint: t.procedure
    .input(type({ 'project-slug': 'string', fingerprint: 'string' }))
    .output(
      type({
        'public-key': type('string').describe('A public SSH key.'),
        type: type("'deploy-key' | 'github-user-key'").describe(
          'The type of checkout key. This may be either `deploy-key` or `github-user-key`.',
        ),
        fingerprint: type('string').describe('An SSH key fingerprint.'),
        preferred: type('boolean').describe(
          'A boolean value that indicates if this key is preferred.',
        ),
        'created-at': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The date and time the checkout key was created.'),
      }).describe('A checkout key'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectSlugCheckoutKeyFingerprint: t.procedure
    .input(type({ 'project-slug': 'string', fingerprint: 'string' }))
    .output(
      type({ message: type('string').describe('A human-readable message') }).describe(
        'message response',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectSlugEnvvar: t.procedure
    .input(type({ 'project-slug': 'string' }))
    .output(
      type({
        items: type(
          type({
            name: type('string').describe('The name of the environment variable.'),
            value: type('string').describe('The value of the environment variable.'),
            'created-at?': type('unknown').describe(
              'The creation timestamp of the environment variable.',
            ),
          }).describe(
            'An environment variable is a map containing a value and an optional timestamp.',
          ),
        ).array(),
        next_page_token: type('string').describe(
          'A token to pass as a `page-token` query parameter to return the next page of results.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectSlugEnvvar: t.procedure
    .input(
      type({
        'project-slug': 'string',
        name: type('string').describe('The name of the environment variable.'),
        value: type('string').describe('The value of the environment variable.'),
      }),
    )
    .output(
      type({
        name: type('string').describe('The name of the environment variable.'),
        value: type('string').describe('The value of the environment variable.'),
        'created-at?': type('unknown').describe(
          'The creation timestamp of the environment variable.',
        ),
      }).describe('An environment variable is a map containing a value and an optional timestamp.'),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectSlugEnvvarName: t.procedure
    .input(type({ 'project-slug': 'string', name: 'string' }))
    .output(
      type({
        name: type('string').describe('The name of the environment variable.'),
        value: type('string').describe('The value of the environment variable.'),
        'created-at?': type('unknown').describe(
          'The creation timestamp of the environment variable.',
        ),
      }).describe('An environment variable is a map containing a value and an optional timestamp.'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectSlugEnvvarName: t.procedure
    .input(type({ 'project-slug': 'string', name: 'string' }))
    .output(
      type({ message: type('string').describe('A human-readable message') }).describe(
        'message response',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectSlugJobJobNumberCancel: t.procedure
    .input(type({ 'job-number': 'unknown', 'project-slug': 'string' }))
    .output(
      type({ message: type('string').describe('A human-readable message') }).describe(
        'message response',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectSlugPipeline: t.procedure
    .input(type({ 'project-slug': 'string', 'branch?': 'string', 'page-token?': 'string' }))
    .output(
      type({
        items: type(
          type({
            id: type('string.uuid').describe('The unique ID of the pipeline.'),
            errors: type(
              type({
                type: type(
                  "'config' | 'invalid-trigger-setup' | 'config-fetch' | 'timeout' | 'permission' | 'other' | 'trigger-rule' | 'plan'",
                ).describe('The type of error.'),
                message: type('string').describe('A human-readable error message.'),
              }).describe('An error with a type and message.'),
            )
              .array()
              .describe('A sequence of errors that have occurred within the pipeline.'),
            project_slug: type('string').describe('The project-slug for the pipeline.'),
            'updated_at?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The date and time the pipeline was last updated.'),
            number: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('The number of the pipeline.'),
            'trigger_parameters?': type({
              '[string]': type(
                type(
                  type('string').or(
                    type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                  ),
                ).or('boolean'),
              ).or(type({})),
            }),
            state: type("'created' | 'errored' | 'setup-pending' | 'setup' | 'pending'").describe(
              'The current state of the pipeline.',
            ),
            created_at: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The date and time the pipeline was created.'),
            warnings: type(
              type({
                type: type('string').describe('The type of warning.'),
                message: type('string').describe('A human-readable warning message.'),
                description: type('string').describe('A short description of the warning type.'),
                'url?': type('string').describe('A URL with more information about the warning.'),
              }).describe('A warning with a type and message.'),
            )
              .array()
              .describe('A sequence of warnings that have occurred within the pipeline.'),
            trigger: type({
              type: type("'scheduled_pipeline' | 'explicit' | 'api' | 'webhook'").describe(
                'The type of trigger.',
              ),
              received_at: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('The date and time the trigger was received.'),
              actor: type({
                login: type('string').describe('The login information for the user on the VCS.'),
                avatar_url: type('string').describe("URL to the user's avatar on the VCS"),
              }).describe('The user who triggered the Pipeline.'),
            }).describe('A summary of the trigger.'),
            'vcs?': type({
              provider_name: type('string').describe(
                'Name of the VCS provider (e.g. GitHub, Bitbucket).',
              ),
              target_repository_url: type('string').describe(
                'URL for the repository the trigger targets (i.e. the repository where the PR will be merged). For fork-PR pipelines, this is the URL to the parent repo. For other pipelines, the `origin_` and `target_repository_url`s will be the same.',
              ),
              'branch?': type('string').describe(
                'The branch where the pipeline ran. The HEAD commit on this branch was used for the pipeline. Note that `branch` and `tag` are mutually exclusive. To trigger a pipeline for a PR by number use `pull/<number>/head` for the PR ref or `pull/<number>/merge` for the merge ref (GitHub only).',
              ),
              'review_id?': type('string').describe('The code review id.'),
              'review_url?': type('string').describe('The code review URL.'),
              revision: type('string').describe('The code revision the pipeline ran.'),
              'tag?': type('string').describe(
                'The tag used by the pipeline. The commit that this tag points to was used for the pipeline. Note that `branch` and `tag` are mutually exclusive.',
              ),
              'commit?': type({
                subject: type('string').describe('The subject of the commit message.'),
                body: type('string').describe('The body of the commit message.'),
              }).describe('The latest commit in the pipeline.'),
              origin_repository_url: type('string').describe(
                'URL for the repository where the trigger originated. For fork-PR pipelines, this is the URL to the fork. For other pipelines the `origin_` and `target_repository_url`s will be the same.',
              ),
            }).describe('VCS information for the pipeline.'),
          }).describe('A pipeline response.'),
        ).array(),
        next_page_token: type('string').describe(
          'A token to pass as a `page-token` query parameter to return the next page of results.',
        ),
      }).describe('List of pipelines'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectSlugPipeline: t.procedure
    .input(
      type({
        'project-slug': 'string',
        'branch?': type('string').describe(
          'The branch where the pipeline ran. The HEAD commit on this branch was used for the pipeline. Note that `branch` and `tag` are mutually exclusive. To trigger a pipeline for a PR by number use `pull/<number>/head` for the PR ref or `pull/<number>/merge` for the merge ref (GitHub only).',
        ),
        'tag?': type('string').describe(
          'The tag used by the pipeline. The commit that this tag points to was used for the pipeline. Note that `branch` and `tag` are mutually exclusive.',
        ),
        'parameters?': type({ '[string]': 'number.integer | string | boolean' }).describe(
          'An object containing pipeline parameters and their values. Pipeline parameters have the following size limits: 100 max entries, 128 maximum key length, 512 maximum value length.',
        ),
      }),
    )
    .output(
      type({
        id: type('string.uuid').describe('The unique ID of the pipeline.'),
        state: type("'created' | 'errored' | 'setup-pending' | 'setup' | 'pending'").describe(
          'The current state of the pipeline.',
        ),
        number: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The number of the pipeline.'),
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The date and time the pipeline was created.'),
      }).describe('A pipeline creation response.'),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectSlugPipelineMine: t.procedure
    .input(type({ 'project-slug': 'string', 'page-token?': 'string' }))
    .output(
      type({
        items: type(
          type({
            id: type('string.uuid').describe('The unique ID of the pipeline.'),
            errors: type(
              type({
                type: type(
                  "'config' | 'invalid-trigger-setup' | 'config-fetch' | 'timeout' | 'permission' | 'other' | 'trigger-rule' | 'plan'",
                ).describe('The type of error.'),
                message: type('string').describe('A human-readable error message.'),
              }).describe('An error with a type and message.'),
            )
              .array()
              .describe('A sequence of errors that have occurred within the pipeline.'),
            project_slug: type('string').describe('The project-slug for the pipeline.'),
            'updated_at?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The date and time the pipeline was last updated.'),
            number: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('The number of the pipeline.'),
            'trigger_parameters?': type({
              '[string]': type(
                type(
                  type('string').or(
                    type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                  ),
                ).or('boolean'),
              ).or(type({})),
            }),
            state: type("'created' | 'errored' | 'setup-pending' | 'setup' | 'pending'").describe(
              'The current state of the pipeline.',
            ),
            created_at: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The date and time the pipeline was created.'),
            warnings: type(
              type({
                type: type('string').describe('The type of warning.'),
                message: type('string').describe('A human-readable warning message.'),
                description: type('string').describe('A short description of the warning type.'),
                'url?': type('string').describe('A URL with more information about the warning.'),
              }).describe('A warning with a type and message.'),
            )
              .array()
              .describe('A sequence of warnings that have occurred within the pipeline.'),
            trigger: type({
              type: type("'scheduled_pipeline' | 'explicit' | 'api' | 'webhook'").describe(
                'The type of trigger.',
              ),
              received_at: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('The date and time the trigger was received.'),
              actor: type({
                login: type('string').describe('The login information for the user on the VCS.'),
                avatar_url: type('string').describe("URL to the user's avatar on the VCS"),
              }).describe('The user who triggered the Pipeline.'),
            }).describe('A summary of the trigger.'),
            'vcs?': type({
              provider_name: type('string').describe(
                'Name of the VCS provider (e.g. GitHub, Bitbucket).',
              ),
              target_repository_url: type('string').describe(
                'URL for the repository the trigger targets (i.e. the repository where the PR will be merged). For fork-PR pipelines, this is the URL to the parent repo. For other pipelines, the `origin_` and `target_repository_url`s will be the same.',
              ),
              'branch?': type('string').describe(
                'The branch where the pipeline ran. The HEAD commit on this branch was used for the pipeline. Note that `branch` and `tag` are mutually exclusive. To trigger a pipeline for a PR by number use `pull/<number>/head` for the PR ref or `pull/<number>/merge` for the merge ref (GitHub only).',
              ),
              'review_id?': type('string').describe('The code review id.'),
              'review_url?': type('string').describe('The code review URL.'),
              revision: type('string').describe('The code revision the pipeline ran.'),
              'tag?': type('string').describe(
                'The tag used by the pipeline. The commit that this tag points to was used for the pipeline. Note that `branch` and `tag` are mutually exclusive.',
              ),
              'commit?': type({
                subject: type('string').describe('The subject of the commit message.'),
                body: type('string').describe('The body of the commit message.'),
              }).describe('The latest commit in the pipeline.'),
              origin_repository_url: type('string').describe(
                'URL for the repository where the trigger originated. For fork-PR pipelines, this is the URL to the fork. For other pipelines the `origin_` and `target_repository_url`s will be the same.',
              ),
            }).describe('VCS information for the pipeline.'),
          }).describe('A pipeline response.'),
        ).array(),
        next_page_token: type('string').describe(
          'A token to pass as a `page-token` query parameter to return the next page of results.',
        ),
      }).describe('List of pipelines'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectSlugPipelinePipelineNumber: t.procedure
    .input(type({ 'project-slug': 'string', 'pipeline-number': 'unknown' }))
    .output(
      type({
        id: type('string.uuid').describe('The unique ID of the pipeline.'),
        errors: type(
          type({
            type: type(
              "'config' | 'invalid-trigger-setup' | 'config-fetch' | 'timeout' | 'permission' | 'other' | 'trigger-rule' | 'plan'",
            ).describe('The type of error.'),
            message: type('string').describe('A human-readable error message.'),
          }).describe('An error with a type and message.'),
        )
          .array()
          .describe('A sequence of errors that have occurred within the pipeline.'),
        project_slug: type('string').describe('The project-slug for the pipeline.'),
        'updated_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The date and time the pipeline was last updated.'),
        number: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The number of the pipeline.'),
        'trigger_parameters?': type({
          '[string]': type(
            type(
              type('string').or(
                type('bigint | number.integer')
                  .or(/^-?\d+$/)
                  .pipe((data) => BigInt(data))
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  ),
              ),
            ).or('boolean'),
          ).or(type({})),
        }),
        state: type("'created' | 'errored' | 'setup-pending' | 'setup' | 'pending'").describe(
          'The current state of the pipeline.',
        ),
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The date and time the pipeline was created.'),
        warnings: type(
          type({
            type: type('string').describe('The type of warning.'),
            message: type('string').describe('A human-readable warning message.'),
            description: type('string').describe('A short description of the warning type.'),
            'url?': type('string').describe('A URL with more information about the warning.'),
          }).describe('A warning with a type and message.'),
        )
          .array()
          .describe('A sequence of warnings that have occurred within the pipeline.'),
        trigger: type({
          type: type("'scheduled_pipeline' | 'explicit' | 'api' | 'webhook'").describe(
            'The type of trigger.',
          ),
          received_at: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('The date and time the trigger was received.'),
          actor: type({
            login: type('string').describe('The login information for the user on the VCS.'),
            avatar_url: type('string').describe("URL to the user's avatar on the VCS"),
          }).describe('The user who triggered the Pipeline.'),
        }).describe('A summary of the trigger.'),
        'vcs?': type({
          provider_name: type('string').describe(
            'Name of the VCS provider (e.g. GitHub, Bitbucket).',
          ),
          target_repository_url: type('string').describe(
            'URL for the repository the trigger targets (i.e. the repository where the PR will be merged). For fork-PR pipelines, this is the URL to the parent repo. For other pipelines, the `origin_` and `target_repository_url`s will be the same.',
          ),
          'branch?': type('string').describe(
            'The branch where the pipeline ran. The HEAD commit on this branch was used for the pipeline. Note that `branch` and `tag` are mutually exclusive. To trigger a pipeline for a PR by number use `pull/<number>/head` for the PR ref or `pull/<number>/merge` for the merge ref (GitHub only).',
          ),
          'review_id?': type('string').describe('The code review id.'),
          'review_url?': type('string').describe('The code review URL.'),
          revision: type('string').describe('The code revision the pipeline ran.'),
          'tag?': type('string').describe(
            'The tag used by the pipeline. The commit that this tag points to was used for the pipeline. Note that `branch` and `tag` are mutually exclusive.',
          ),
          'commit?': type({
            subject: type('string').describe('The subject of the commit message.'),
            body: type('string').describe('The body of the commit message.'),
          }).describe('The latest commit in the pipeline.'),
          origin_repository_url: type('string').describe(
            'URL for the repository where the trigger originated. For fork-PR pipelines, this is the URL to the fork. For other pipelines the `origin_` and `target_repository_url`s will be the same.',
          ),
        }).describe('VCS information for the pipeline.'),
      }).describe('A pipeline response.'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectSlugSchedule: t.procedure
    .input(type({ 'project-slug': 'string', 'page-token?': 'string' }))
    .output(
      type({
        items: type(
          type({
            id: type('string.uuid').describe('The unique ID of the schedule.'),
            timetable: type(
              type({
                'per-hour': type('number.integer').describe(
                  'Number of times a schedule triggers per hour, value must be between 1 and 60',
                ),
                'hours-of-day': type(
                  type('number.integer').describe(
                    'Hour in a day in UTC, value must be between 0 and 24',
                  ),
                )
                  .array()
                  .describe('Hours in a day in which the schedule triggers.'),
                'days-of-week': type(
                  type("'TUE' | 'SAT' | 'SUN' | 'MON' | 'THU' | 'WED' | 'FRI'").describe(
                    'Day in a week, in three letters format',
                  ),
                )
                  .array()
                  .describe('Days in a week in which the schedule triggers.'),
                'days-of-month?': type(
                  type('number.integer').describe('Day in a month, between 1 and 31.'),
                )
                  .array()
                  .describe(
                    'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                  ),
                'months?': type(
                  type(
                    "'MAR' | 'NOV' | 'DEC' | 'JUN' | 'MAY' | 'OCT' | 'FEB' | 'APR' | 'SEP' | 'AUG' | 'JAN' | 'JUL'",
                  ).describe('Month, in three letters format.'),
                )
                  .array()
                  .describe('Months in which the schedule triggers.'),
              }),
            )
              .or(
                type({
                  'per-hour': type('number.integer').describe(
                    'Number of times a schedule triggers per hour, value must be between 1 and 60',
                  ),
                  'hours-of-day': type(
                    type('number.integer').describe(
                      'Hour in a day in UTC, value must be between 0 and 24',
                    ),
                  )
                    .array()
                    .describe('Hours in a day in which the schedule triggers.'),
                  'days-of-month': type(
                    type('number.integer').describe('Day in a month, between 1 and 31.'),
                  )
                    .array()
                    .describe(
                      'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                    ),
                  'days-of-week?': type(
                    type("'TUE' | 'SAT' | 'SUN' | 'MON' | 'THU' | 'WED' | 'FRI'").describe(
                      'Day in a week, in three letters format',
                    ),
                  )
                    .array()
                    .describe('Days in a week in which the schedule triggers.'),
                  'months?': type(
                    type(
                      "'MAR' | 'NOV' | 'DEC' | 'JUN' | 'MAY' | 'OCT' | 'FEB' | 'APR' | 'SEP' | 'AUG' | 'JAN' | 'JUL'",
                    ).describe('Month, in three letters format.'),
                  )
                    .array()
                    .describe('Months in which the schedule triggers.'),
                }),
              )
              .describe('Timetable that specifies when a schedule triggers.'),
            'updated-at': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The date and time the pipeline was last updated.'),
            name: type('string').describe('Name of the schedule.'),
            'created-at': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The date and time the pipeline was created.'),
            'project-slug': type('string').describe('The project-slug for the schedule'),
            parameters: type({ '[string]': 'number.integer | string | boolean' }).describe(
              'Pipeline parameters represented as key-value pairs. Must contain branch or tag.',
            ),
            actor: type({
              avatar_url: type('string').describe("URL to the user's avatar on the VCS"),
              id: type('string.uuid').describe('The unique ID of the user.'),
              login: type('string').describe('The login information for the user on the VCS.'),
              name: type('string').describe('The name of the user.'),
            }).describe('The attribution actor who will run the scheduled pipeline.'),
            description: type('string').describe('Description of the schedule.'),
          }).describe('A schedule response'),
        ).array(),
        next_page_token: type('string').describe(
          'A token to pass as a `page-token` query parameter to return the next page of results.',
        ),
      }).describe('A sequence of schedules'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectSlugSchedule: t.procedure
    .input(
      type({
        'project-slug': 'string',
        name: type('string').describe('Name of the schedule.'),
        timetable: type(
          type({
            'per-hour': type('number.integer').describe(
              'Number of times a schedule triggers per hour, value must be between 1 and 60',
            ),
            'hours-of-day': type(
              type('number.integer').describe(
                'Hour in a day in UTC, value must be between 0 and 24',
              ),
            )
              .array()
              .describe('Hours in a day in which the schedule triggers.'),
            'days-of-week': type(
              type("'TUE' | 'SAT' | 'SUN' | 'MON' | 'THU' | 'WED' | 'FRI'").describe(
                'Day in a week, in three letters format',
              ),
            )
              .array()
              .describe('Days in a week in which the schedule triggers.'),
            'days-of-month?': type(
              type('number.integer').describe('Day in a month, between 1 and 31.'),
            )
              .array()
              .describe(
                'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
              ),
            'months?': type(
              type(
                "'MAR' | 'NOV' | 'DEC' | 'JUN' | 'MAY' | 'OCT' | 'FEB' | 'APR' | 'SEP' | 'AUG' | 'JAN' | 'JUL'",
              ).describe('Month, in three letters format.'),
            )
              .array()
              .describe('Months in which the schedule triggers.'),
          }),
        )
          .or(
            type({
              'per-hour': type('number.integer').describe(
                'Number of times a schedule triggers per hour, value must be between 1 and 60',
              ),
              'hours-of-day': type(
                type('number.integer').describe(
                  'Hour in a day in UTC, value must be between 0 and 24',
                ),
              )
                .array()
                .describe('Hours in a day in which the schedule triggers.'),
              'days-of-month': type(
                type('number.integer').describe('Day in a month, between 1 and 31.'),
              )
                .array()
                .describe(
                  'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                ),
              'days-of-week?': type(
                type("'TUE' | 'SAT' | 'SUN' | 'MON' | 'THU' | 'WED' | 'FRI'").describe(
                  'Day in a week, in three letters format',
                ),
              )
                .array()
                .describe('Days in a week in which the schedule triggers.'),
              'months?': type(
                type(
                  "'MAR' | 'NOV' | 'DEC' | 'JUN' | 'MAY' | 'OCT' | 'FEB' | 'APR' | 'SEP' | 'AUG' | 'JAN' | 'JUL'",
                ).describe('Month, in three letters format.'),
              )
                .array()
                .describe('Months in which the schedule triggers.'),
            }),
          )
          .describe('Timetable that specifies when a schedule triggers.'),
        'attribution-actor': type("'current' | 'system'").describe(
          'The attribution-actor of the scheduled pipeline.',
        ),
        parameters: type({ '[string]': 'number.integer | string | boolean' }).describe(
          'Pipeline parameters represented as key-value pairs. Must contain branch or tag.',
        ),
        'description?': type('string').describe('Description of the schedule.'),
      }),
    )
    .output(
      type({
        id: type('string.uuid').describe('The unique ID of the schedule.'),
        timetable: type(
          type({
            'per-hour': type('number.integer').describe(
              'Number of times a schedule triggers per hour, value must be between 1 and 60',
            ),
            'hours-of-day': type(
              type('number.integer').describe(
                'Hour in a day in UTC, value must be between 0 and 24',
              ),
            )
              .array()
              .describe('Hours in a day in which the schedule triggers.'),
            'days-of-week': type(
              type("'TUE' | 'SAT' | 'SUN' | 'MON' | 'THU' | 'WED' | 'FRI'").describe(
                'Day in a week, in three letters format',
              ),
            )
              .array()
              .describe('Days in a week in which the schedule triggers.'),
            'days-of-month?': type(
              type('number.integer').describe('Day in a month, between 1 and 31.'),
            )
              .array()
              .describe(
                'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
              ),
            'months?': type(
              type(
                "'MAR' | 'NOV' | 'DEC' | 'JUN' | 'MAY' | 'OCT' | 'FEB' | 'APR' | 'SEP' | 'AUG' | 'JAN' | 'JUL'",
              ).describe('Month, in three letters format.'),
            )
              .array()
              .describe('Months in which the schedule triggers.'),
          }),
        )
          .or(
            type({
              'per-hour': type('number.integer').describe(
                'Number of times a schedule triggers per hour, value must be between 1 and 60',
              ),
              'hours-of-day': type(
                type('number.integer').describe(
                  'Hour in a day in UTC, value must be between 0 and 24',
                ),
              )
                .array()
                .describe('Hours in a day in which the schedule triggers.'),
              'days-of-month': type(
                type('number.integer').describe('Day in a month, between 1 and 31.'),
              )
                .array()
                .describe(
                  'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                ),
              'days-of-week?': type(
                type("'TUE' | 'SAT' | 'SUN' | 'MON' | 'THU' | 'WED' | 'FRI'").describe(
                  'Day in a week, in three letters format',
                ),
              )
                .array()
                .describe('Days in a week in which the schedule triggers.'),
              'months?': type(
                type(
                  "'MAR' | 'NOV' | 'DEC' | 'JUN' | 'MAY' | 'OCT' | 'FEB' | 'APR' | 'SEP' | 'AUG' | 'JAN' | 'JUL'",
                ).describe('Month, in three letters format.'),
              )
                .array()
                .describe('Months in which the schedule triggers.'),
            }),
          )
          .describe('Timetable that specifies when a schedule triggers.'),
        'updated-at': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The date and time the pipeline was last updated.'),
        name: type('string').describe('Name of the schedule.'),
        'created-at': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The date and time the pipeline was created.'),
        'project-slug': type('string').describe('The project-slug for the schedule'),
        parameters: type({ '[string]': 'number.integer | string | boolean' }).describe(
          'Pipeline parameters represented as key-value pairs. Must contain branch or tag.',
        ),
        actor: type({
          avatar_url: type('string').describe("URL to the user's avatar on the VCS"),
          id: type('string.uuid').describe('The unique ID of the user.'),
          login: type('string').describe('The login information for the user on the VCS.'),
          name: type('string').describe('The name of the user.'),
        }).describe('The attribution actor who will run the scheduled pipeline.'),
        description: type('string').describe('Description of the schedule.'),
      }).describe('A schedule response'),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProviderOrganizationProjectSettings: t.procedure
    .input(
      type({
        provider: "'github' | 'gh' | 'bitbucket' | 'bb' | 'circleci'",
        organization: 'string',
        project: 'string',
      }),
    )
    .output(ProjectSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProjectProviderOrganizationProjectSettings: t.procedure
    .input(
      type({
        provider: "'github' | 'gh' | 'bitbucket' | 'bb' | 'circleci'",
        organization: 'string',
        project: 'string',
        'advanced?': type({
          'autocancel_builds?': type('boolean').describe(
            'Except for the default branch, cancel running pipelines on a branch when a new pipeline starts on that branch.',
          ),
          'build_fork_prs?': type('boolean').describe('Run builds for pull requests from forks.'),
          'build_prs_only?': type('boolean').describe(
            'Once enabled, we will only build branches that have associated pull requests open.',
          ),
          'disable_ssh?': type('boolean').describe(
            'When set to true, job re-runs with SSH debugging access will be disabled for the project.',
          ),
          'forks_receive_secret_env_vars?': type('boolean').describe(
            "Run builds for forked pull requests with this project's configuration, environment variables, and secrets.",
          ),
          'oss?': type('boolean').describe(
            'Free and Open Source. Enabling this grants additional credits, and lets others see your builds, both through the web UI and the API.',
          ),
          'set_github_status?': type('boolean').describe(
            "Report the status of every pushed commit to GitHub's status API. Updates reported per job.",
          ),
          'setup_workflows?': type('boolean').describe(
            'Enabling allows you to conditionally trigger configurations outside of the primary `.circleci` parent directory.',
          ),
          'write_settings_requires_admin?': type('boolean').describe(
            'Whether updating these settings requires a user to be an organization administrator. When disabled, updating settings can be done by any member.',
          ),
          'pr_only_branch_overrides?': type('string[]').describe(
            'This field is used in conjunction with the `build_prs_only`, it allows you to specify a list of branches that will always triger a build. The value passed will overwrite the existing value.',
          ),
          '+': 'reject',
        }),
      }),
    )
    .output(ProjectSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProviderOrganizationProjectPipelineRun: t.procedure
    .input(
      type({
        provider: "'github' | 'gh' | 'bitbucket' | 'bb' | 'circleci'",
        organization: 'string',
        project: 'string',
        'definition_id?': type('string.uuid').describe(
          'The unique id for the pipeline definition. This can be found in the page Project Settings > Pipelines.',
        ),
        'config?': type({
          'branch?': type('string').describe(
            'The branch that should be used to fetch the config file.\nNote that branch and tag are mutually exclusive.\nTo trigger a pipeline for a PR by number use pull/<number>/head for the PR ref or pull/<number>/merge for the merge ref (GitHub only)\n',
          ),
          'tag?': type('string').describe(
            'The tag that should be used to fetch the config file.\nThe commit that this tag points to is used for the pipeline.\nNote that branch and tag are mutually exclusive.\n',
          ),
          '+': 'reject',
        }),
        'checkout?': type({
          'branch?': type('string').describe(
            'The branch that should be used to check out code on a checkout step.\nNote that branch and tag are mutually exclusive.\nTo trigger a pipeline for a PR by number use pull/<number>/head for the PR ref or pull/<number>/merge for the merge ref (GitHub only)\n',
          ),
          'tag?': type('string').describe(
            'The tag that should be used to check out code on a checkout step.\nThe commit that this tag points to is used for the pipeline. Note that branch and tag are mutually exclusive.\n',
          ),
          '+': 'reject',
        }),
        'parameters?': type('unknown').describe(
          'An object containing pipeline parameters and their values.\nPipeline parameters have the following size limits: 100 max entries, 128 maximum key length, 512 maximum value length.\n',
        ),
      }),
    )
    .output(PipelineNotTriggeredResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { t, type UnwrapSchema } from 'elysia'

export const ProjectModel = {
  getProjectBySlugParams: t.Object({ 'project-slug': t.String() }),
  getProjectBySlugResponse200: t.Object(
    {
      slug: t.String({
        example: 'gh/CircleCI-Public/api-preview-docs',
        description:
          'Project slug in the form `vcs-slug/org-name/repo-name`. The `/` characters may be URL-escaped. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug`, replace `org-name` with the organization ID (found in Organization Settings), and replace `repo-name` with the project ID (found in Project Settings).',
      }),
      name: t.String({ example: 'api-preview-docs', description: 'The name of the project' }),
      id: t.String({ format: 'uuid' }),
      organization_name: t.String({
        example: 'CircleCI-Public',
        description: 'The name of the organization the project belongs to',
      }),
      organization_slug: t.String({
        example: 'gh/CircleCI-Public',
        description: 'The slug of the organization the project belongs to',
      }),
      organization_id: t.String({
        format: 'uuid',
        example: 'ec6887ec-7d44-4b31-b468-7e552408ee32',
        description: 'The id of the organization the project belongs to',
      }),
      vcs_info: t.Object(
        {
          vcs_url: t.String({
            example: 'https://github.com/CircleCI-Public/api-preview-docs',
            description: "URL to the repository hosting the project's code",
          }),
          provider: t.UnionEnum(['Bitbucket', 'CircleCI', 'GitHub'], {
            description: 'The VCS provider',
            default: undefined,
          }),
          default_branch: t.String({ example: 'main' }),
        },
        { description: 'Information about the VCS that hosts the project source code.' },
      ),
    },
    { title: 'Project', description: 'NOTE: The definition of Project is subject to change.' },
  ),
  getProjectBySlugResponsedefault: t.Object({ message: t.Optional(t.String()) }),
  deleteProjectBySlugParams: t.Object({ 'project-slug': t.String() }),
  deleteProjectBySlugResponse200: t.Object(
    { message: t.String({ description: 'A human-readable message' }) },
    { title: 'MessageResponse', description: 'message response' },
  ),
  deleteProjectBySlugResponsedefault: t.Object({ message: t.Optional(t.String()) }),
  listCheckoutKeysParams: t.Object({ 'project-slug': t.String() }),
  listCheckoutKeysQuery: t.Object({
    digest: t.Optional(t.UnionEnum(['sha256', 'md5'], { default: undefined })),
  }),
  listCheckoutKeysResponse200: t.Object(
    {
      items: t.Array(
        t.Object(
          {
            'public-key': t.String({ example: 'ssh-rsa ...', description: 'A public SSH key.' }),
            type: t.UnionEnum(['deploy-key', 'github-user-key'], {
              example: 'deploy-key',
              title: 'CheckoutKeyType',
              description:
                'The type of checkout key. This may be either `deploy-key` or `github-user-key`.',
              default: undefined,
            }),
            fingerprint: t.String({
              example: 'c9:0b:1c:4f:d5:65:56:b9:ad:88:f9:81:2b:37:74:2f',
              description: 'An SSH key fingerprint.',
            }),
            preferred: t.Boolean({
              example: true,
              description: 'A boolean value that indicates if this key is preferred.',
            }),
            'created-at': t.Date({
              example: '2015-09-21T17:29:21.042Z',
              description: 'The date and time the checkout key was created.',
            }),
          },
          { title: 'CheckoutKey', description: 'A checkout key' },
        ),
      ),
      next_page_token: t.String({
        description:
          'A token to pass as a `page-token` query parameter to return the next page of results.',
      }),
    },
    { title: 'CheckoutKeyListResponse' },
  ),
  listCheckoutKeysResponsedefault: t.Object({ message: t.Optional(t.String()) }),
  createCheckoutKeyParams: t.Object({ 'project-slug': t.String() }),
  createCheckoutKeyBody: t.Object(
    {
      type: t.UnionEnum(['user-key', 'deploy-key'], {
        example: 'deploy-key',
        title: 'CheckoutKeyInputType',
        description:
          'The type of checkout key to create. This may be either `deploy-key` or `user-key`.',
        default: undefined,
      }),
    },
    { title: 'CheckoutKeyInput' },
  ),
  createCheckoutKeyResponse201: t.Object(
    {
      'public-key': t.String({ example: 'ssh-rsa ...', description: 'A public SSH key.' }),
      type: t.UnionEnum(['deploy-key', 'github-user-key'], {
        example: 'deploy-key',
        title: 'CheckoutKeyType',
        description:
          'The type of checkout key. This may be either `deploy-key` or `github-user-key`.',
        default: undefined,
      }),
      fingerprint: t.String({
        example: 'c9:0b:1c:4f:d5:65:56:b9:ad:88:f9:81:2b:37:74:2f',
        description: 'An SSH key fingerprint.',
      }),
      preferred: t.Boolean({
        example: true,
        description: 'A boolean value that indicates if this key is preferred.',
      }),
      'created-at': t.Date({
        example: '2015-09-21T17:29:21.042Z',
        description: 'The date and time the checkout key was created.',
      }),
    },
    { title: 'CheckoutKey', description: 'A checkout key' },
  ),
  createCheckoutKeyResponsedefault: t.Object({ message: t.Optional(t.String()) }),
  getCheckoutKeyParams: t.Object({ 'project-slug': t.String(), fingerprint: t.String() }),
  getCheckoutKeyResponse200: t.Object(
    {
      'public-key': t.String({ example: 'ssh-rsa ...', description: 'A public SSH key.' }),
      type: t.UnionEnum(['deploy-key', 'github-user-key'], {
        example: 'deploy-key',
        title: 'CheckoutKeyType',
        description:
          'The type of checkout key. This may be either `deploy-key` or `github-user-key`.',
        default: undefined,
      }),
      fingerprint: t.String({
        example: 'c9:0b:1c:4f:d5:65:56:b9:ad:88:f9:81:2b:37:74:2f',
        description: 'An SSH key fingerprint.',
      }),
      preferred: t.Boolean({
        example: true,
        description: 'A boolean value that indicates if this key is preferred.',
      }),
      'created-at': t.Date({
        example: '2015-09-21T17:29:21.042Z',
        description: 'The date and time the checkout key was created.',
      }),
    },
    { title: 'CheckoutKey', description: 'A checkout key' },
  ),
  getCheckoutKeyResponsedefault: t.Object({ message: t.Optional(t.String()) }),
  deleteCheckoutKeyParams: t.Object({ 'project-slug': t.String(), fingerprint: t.String() }),
  deleteCheckoutKeyResponse200: t.Object(
    { message: t.String({ description: 'A human-readable message' }) },
    { title: 'MessageResponse', description: 'message response' },
  ),
  deleteCheckoutKeyResponsedefault: t.Object({ message: t.Optional(t.String()) }),
  listEnvVarsParams: t.Object({ 'project-slug': t.String() }),
  listEnvVarsResponse200: t.Object(
    {
      items: t.Array(
        t.Object(
          {
            name: t.String({
              example: 'foo',
              description: 'The name of the environment variable.',
            }),
            value: t.String({
              example: 'xxxx1234',
              description: 'The value of the environment variable.',
            }),
            'created-at': t.Optional(t.Unknown()),
          },
          {
            title: 'EnvironmentVariable',
            description:
              'An environment variable is a map containing a value and an optional timestamp.',
          },
        ),
      ),
      next_page_token: t.String({
        description:
          'A token to pass as a `page-token` query parameter to return the next page of results.',
      }),
    },
    { title: 'EnvironmentVariableListResponse' },
  ),
  listEnvVarsResponsedefault: t.Object({ message: t.Optional(t.String()) }),
  createEnvVarParams: t.Object({ 'project-slug': t.String() }),
  createEnvVarBody: t.Object(
    {
      name: t.String({ example: 'foo', description: 'The name of the environment variable.' }),
      value: t.String({
        example: 'xxxx1234',
        description: 'The value of the environment variable.',
      }),
    },
    {
      title: 'EnvironmentVariable',
      description: 'An environment variable request requires a name and a value',
    },
  ),
  createEnvVarResponse201: t.Object(
    {
      name: t.String({ example: 'foo', description: 'The name of the environment variable.' }),
      value: t.String({
        example: 'xxxx1234',
        description: 'The value of the environment variable.',
      }),
      'created-at': t.Optional(t.Unknown()),
    },
    {
      title: 'EnvironmentVariable',
      description: 'An environment variable is a map containing a value and an optional timestamp.',
    },
  ),
  createEnvVarResponsedefault: t.Object({ message: t.Optional(t.String()) }),
  getEnvVarParams: t.Object({ 'project-slug': t.String(), name: t.String() }),
  getEnvVarResponse200: t.Object(
    {
      name: t.String({ example: 'foo', description: 'The name of the environment variable.' }),
      value: t.String({
        example: 'xxxx1234',
        description: 'The value of the environment variable.',
      }),
      'created-at': t.Optional(t.Unknown()),
    },
    {
      title: 'EnvironmentVariable',
      description: 'An environment variable is a map containing a value and an optional timestamp.',
    },
  ),
  getEnvVarResponsedefault: t.Object({ message: t.Optional(t.String()) }),
  deleteEnvVarParams: t.Object({ 'project-slug': t.String(), name: t.String() }),
  deleteEnvVarResponse200: t.Object(
    { message: t.String({ description: 'A human-readable message' }) },
    { title: 'MessageResponse', description: 'message response' },
  ),
  deleteEnvVarResponsedefault: t.Object({ message: t.Optional(t.String()) }),
  cancelJobByJobNumberParams: t.Object({ 'job-number': t.Unknown(), 'project-slug': t.String() }),
  cancelJobByJobNumberResponse200: t.Object(
    { message: t.String({ description: 'A human-readable message' }) },
    { title: 'MessageResponse', description: 'message response' },
  ),
  cancelJobByJobNumberResponsedefault: t.Object({ message: t.Optional(t.String()) }),
  listPipelinesForProjectParams: t.Object({ 'project-slug': t.String() }),
  listPipelinesForProjectQuery: t.Object({
    branch: t.Optional(t.String()),
    'page-token': t.Optional(t.String()),
  }),
  listPipelinesForProjectResponse200: t.Object(
    {
      items: t.Array(
        t.Object(
          {
            id: t.String({
              format: 'uuid',
              example: '5034460f-c7c4-4c43-9457-de07e2029e7b',
              description: 'The unique ID of the pipeline.',
            }),
            errors: t.Array(
              t.Object(
                {
                  type: t.UnionEnum(
                    [
                      'config',
                      'invalid-trigger-setup',
                      'config-fetch',
                      'timeout',
                      'permission',
                      'other',
                      'trigger-rule',
                      'plan',
                    ],
                    { description: 'The type of error.', default: undefined },
                  ),
                  message: t.String({ description: 'A human-readable error message.' }),
                },
                { description: 'An error with a type and message.' },
              ),
              { description: 'A sequence of errors that have occurred within the pipeline.' },
            ),
            project_slug: t.String({
              example: 'gh/CircleCI-Public/api-preview-docs',
              description: 'The project-slug for the pipeline.',
            }),
            updated_at: t.Optional(
              t.Date({ description: 'The date and time the pipeline was last updated.' }),
            ),
            number: t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              example: 25,
              description: 'The number of the pipeline.',
            }),
            trigger_parameters: t.Optional(
              t.Record(
                t.String(),
                t.Union([
                  t.String(),
                  t.Integer({ format: 'int64', maximum: 9007199254740991 }),
                  t.Boolean(),
                  t.Object({}),
                ]),
              ),
            ),
            state: t.UnionEnum(['created', 'errored', 'setup-pending', 'setup', 'pending'], {
              description: 'The current state of the pipeline.',
              default: undefined,
            }),
            created_at: t.Date({ description: 'The date and time the pipeline was created.' }),
            warnings: t.Array(
              t.Object(
                {
                  type: t.String({ description: 'The type of warning.' }),
                  message: t.String({ description: 'A human-readable warning message.' }),
                  description: t.String({
                    description: 'A short description of the warning type.',
                  }),
                  url: t.Optional(
                    t.String({ description: 'A URL with more information about the warning.' }),
                  ),
                },
                { description: 'A warning with a type and message.' },
              ),
              { description: 'A sequence of warnings that have occurred within the pipeline.' },
            ),
            trigger: t.Object(
              {
                type: t.UnionEnum(['scheduled_pipeline', 'explicit', 'api', 'webhook'], {
                  description: 'The type of trigger.',
                  default: undefined,
                }),
                received_at: t.Date({ description: 'The date and time the trigger was received.' }),
                actor: t.Object(
                  {
                    login: t.String({
                      title: 'Login',
                      description: 'The login information for the user on the VCS.',
                    }),
                    avatar_url: t.String({ description: "URL to the user's avatar on the VCS" }),
                  },
                  { description: 'The user who triggered the Pipeline.' },
                ),
              },
              { description: 'A summary of the trigger.' },
            ),
            vcs: t.Optional(
              t.Object(
                {
                  provider_name: t.String({
                    example: 'GitHub',
                    description: 'Name of the VCS provider (e.g. GitHub, Bitbucket).',
                  }),
                  target_repository_url: t.String({
                    example: 'https://github.com/CircleCI-Public/api-preview-docs',
                    description:
                      'URL for the repository the trigger targets (i.e. the repository where the PR will be merged). For fork-PR pipelines, this is the URL to the parent repo. For other pipelines, the `origin_` and `target_repository_url`s will be the same.',
                  }),
                  branch: t.Optional(
                    t.String({
                      example: 'feature/design-new-api',
                      description:
                        'The branch where the pipeline ran. The HEAD commit on this branch was used for the pipeline. Note that `branch` and `tag` are mutually exclusive. To trigger a pipeline for a PR by number use `pull/<number>/head` for the PR ref or `pull/<number>/merge` for the merge ref (GitHub only).',
                    }),
                  ),
                  review_id: t.Optional(
                    t.String({ example: '123', description: 'The code review id.' }),
                  ),
                  review_url: t.Optional(
                    t.String({
                      example: 'https://github.com/CircleCI-Public/api-preview-docs/pull/123',
                      description: 'The code review URL.',
                    }),
                  ),
                  revision: t.String({
                    example: 'f454a02b5d10fcccfd7d9dd7608a76d6493a98b4',
                    description: 'The code revision the pipeline ran.',
                  }),
                  tag: t.Optional(
                    t.String({
                      example: 'v3.1.4159',
                      description:
                        'The tag used by the pipeline. The commit that this tag points to was used for the pipeline. Note that `branch` and `tag` are mutually exclusive.',
                    }),
                  ),
                  commit: t.Optional(
                    t.Object(
                      {
                        subject: t.String({ description: 'The subject of the commit message.' }),
                        body: t.String({ description: 'The body of the commit message.' }),
                      },
                      { description: 'The latest commit in the pipeline.' },
                    ),
                  ),
                  origin_repository_url: t.String({
                    example: 'https://github.com/CircleCI-Public/api-preview-docs',
                    description:
                      'URL for the repository where the trigger originated. For fork-PR pipelines, this is the URL to the fork. For other pipelines the `origin_` and `target_repository_url`s will be the same.',
                  }),
                },
                { description: 'VCS information for the pipeline.' },
              ),
            ),
          },
          { title: 'Pipeline', description: 'A pipeline response.' },
        ),
      ),
      next_page_token: t.String({
        description:
          'A token to pass as a `page-token` query parameter to return the next page of results.',
      }),
    },
    { title: 'PipelineListResponse', description: 'List of pipelines' },
  ),
  listPipelinesForProjectResponsedefault: t.Object({ message: t.Optional(t.String()) }),
  triggerPipelineParams: t.Object({ 'project-slug': t.String() }),
  triggerPipelineBody: t.Object(
    {
      branch: t.Optional(
        t.String({
          example: 'feature/design-new-api',
          description:
            'The branch where the pipeline ran. The HEAD commit on this branch was used for the pipeline. Note that `branch` and `tag` are mutually exclusive. To trigger a pipeline for a PR by number use `pull/<number>/head` for the PR ref or `pull/<number>/merge` for the merge ref (GitHub only).',
        }),
      ),
      tag: t.Optional(
        t.String({
          example: 'v3.1.4159',
          description:
            'The tag used by the pipeline. The commit that this tag points to was used for the pipeline. Note that `branch` and `tag` are mutually exclusive.',
        }),
      ),
      parameters: t.Optional(
        t.Record(
          t.String(),
          t.Union([t.Integer({ maximum: 9007199254740991 }), t.String(), t.Boolean()]),
          {
            example: { deploy_prod: true },
            description:
              'An object containing pipeline parameters and their values. Pipeline parameters have the following size limits: 100 max entries, 128 maximum key length, 512 maximum value length.',
          },
        ),
      ),
    },
    {
      title: 'TriggerPipelineParameters',
      description: 'The information you can supply when triggering a pipeline.',
    },
  ),
  triggerPipelineResponse201: t.Object(
    {
      id: t.String({
        format: 'uuid',
        example: '5034460f-c7c4-4c43-9457-de07e2029e7b',
        description: 'The unique ID of the pipeline.',
      }),
      state: t.UnionEnum(['created', 'errored', 'setup-pending', 'setup', 'pending'], {
        description: 'The current state of the pipeline.',
        default: undefined,
      }),
      number: t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 25,
        description: 'The number of the pipeline.',
      }),
      created_at: t.Date({ description: 'The date and time the pipeline was created.' }),
    },
    { title: 'PipelineCreation', description: 'A pipeline creation response.' },
  ),
  triggerPipelineResponsedefault: t.Object({ message: t.Optional(t.String()) }),
  listMyPipelinesParams: t.Object({ 'project-slug': t.String() }),
  listMyPipelinesQuery: t.Object({ 'page-token': t.Optional(t.String()) }),
  listMyPipelinesResponse200: t.Object(
    {
      items: t.Array(
        t.Object(
          {
            id: t.String({
              format: 'uuid',
              example: '5034460f-c7c4-4c43-9457-de07e2029e7b',
              description: 'The unique ID of the pipeline.',
            }),
            errors: t.Array(
              t.Object(
                {
                  type: t.UnionEnum(
                    [
                      'config',
                      'invalid-trigger-setup',
                      'config-fetch',
                      'timeout',
                      'permission',
                      'other',
                      'trigger-rule',
                      'plan',
                    ],
                    { description: 'The type of error.', default: undefined },
                  ),
                  message: t.String({ description: 'A human-readable error message.' }),
                },
                { description: 'An error with a type and message.' },
              ),
              { description: 'A sequence of errors that have occurred within the pipeline.' },
            ),
            project_slug: t.String({
              example: 'gh/CircleCI-Public/api-preview-docs',
              description: 'The project-slug for the pipeline.',
            }),
            updated_at: t.Optional(
              t.Date({ description: 'The date and time the pipeline was last updated.' }),
            ),
            number: t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              example: 25,
              description: 'The number of the pipeline.',
            }),
            trigger_parameters: t.Optional(
              t.Record(
                t.String(),
                t.Union([
                  t.String(),
                  t.Integer({ format: 'int64', maximum: 9007199254740991 }),
                  t.Boolean(),
                  t.Object({}),
                ]),
              ),
            ),
            state: t.UnionEnum(['created', 'errored', 'setup-pending', 'setup', 'pending'], {
              description: 'The current state of the pipeline.',
              default: undefined,
            }),
            created_at: t.Date({ description: 'The date and time the pipeline was created.' }),
            warnings: t.Array(
              t.Object(
                {
                  type: t.String({ description: 'The type of warning.' }),
                  message: t.String({ description: 'A human-readable warning message.' }),
                  description: t.String({
                    description: 'A short description of the warning type.',
                  }),
                  url: t.Optional(
                    t.String({ description: 'A URL with more information about the warning.' }),
                  ),
                },
                { description: 'A warning with a type and message.' },
              ),
              { description: 'A sequence of warnings that have occurred within the pipeline.' },
            ),
            trigger: t.Object(
              {
                type: t.UnionEnum(['scheduled_pipeline', 'explicit', 'api', 'webhook'], {
                  description: 'The type of trigger.',
                  default: undefined,
                }),
                received_at: t.Date({ description: 'The date and time the trigger was received.' }),
                actor: t.Object(
                  {
                    login: t.String({
                      title: 'Login',
                      description: 'The login information for the user on the VCS.',
                    }),
                    avatar_url: t.String({ description: "URL to the user's avatar on the VCS" }),
                  },
                  { description: 'The user who triggered the Pipeline.' },
                ),
              },
              { description: 'A summary of the trigger.' },
            ),
            vcs: t.Optional(
              t.Object(
                {
                  provider_name: t.String({
                    example: 'GitHub',
                    description: 'Name of the VCS provider (e.g. GitHub, Bitbucket).',
                  }),
                  target_repository_url: t.String({
                    example: 'https://github.com/CircleCI-Public/api-preview-docs',
                    description:
                      'URL for the repository the trigger targets (i.e. the repository where the PR will be merged). For fork-PR pipelines, this is the URL to the parent repo. For other pipelines, the `origin_` and `target_repository_url`s will be the same.',
                  }),
                  branch: t.Optional(
                    t.String({
                      example: 'feature/design-new-api',
                      description:
                        'The branch where the pipeline ran. The HEAD commit on this branch was used for the pipeline. Note that `branch` and `tag` are mutually exclusive. To trigger a pipeline for a PR by number use `pull/<number>/head` for the PR ref or `pull/<number>/merge` for the merge ref (GitHub only).',
                    }),
                  ),
                  review_id: t.Optional(
                    t.String({ example: '123', description: 'The code review id.' }),
                  ),
                  review_url: t.Optional(
                    t.String({
                      example: 'https://github.com/CircleCI-Public/api-preview-docs/pull/123',
                      description: 'The code review URL.',
                    }),
                  ),
                  revision: t.String({
                    example: 'f454a02b5d10fcccfd7d9dd7608a76d6493a98b4',
                    description: 'The code revision the pipeline ran.',
                  }),
                  tag: t.Optional(
                    t.String({
                      example: 'v3.1.4159',
                      description:
                        'The tag used by the pipeline. The commit that this tag points to was used for the pipeline. Note that `branch` and `tag` are mutually exclusive.',
                    }),
                  ),
                  commit: t.Optional(
                    t.Object(
                      {
                        subject: t.String({ description: 'The subject of the commit message.' }),
                        body: t.String({ description: 'The body of the commit message.' }),
                      },
                      { description: 'The latest commit in the pipeline.' },
                    ),
                  ),
                  origin_repository_url: t.String({
                    example: 'https://github.com/CircleCI-Public/api-preview-docs',
                    description:
                      'URL for the repository where the trigger originated. For fork-PR pipelines, this is the URL to the fork. For other pipelines the `origin_` and `target_repository_url`s will be the same.',
                  }),
                },
                { description: 'VCS information for the pipeline.' },
              ),
            ),
          },
          { title: 'Pipeline', description: 'A pipeline response.' },
        ),
      ),
      next_page_token: t.String({
        description:
          'A token to pass as a `page-token` query parameter to return the next page of results.',
      }),
    },
    { title: 'PipelineListResponse', description: 'List of pipelines' },
  ),
  listMyPipelinesResponsedefault: t.Object({ message: t.Optional(t.String()) }),
  getPipelineByNumberParams: t.Object({
    'project-slug': t.String(),
    'pipeline-number': t.Unknown(),
  }),
  getPipelineByNumberResponse200: t.Object(
    {
      id: t.String({
        format: 'uuid',
        example: '5034460f-c7c4-4c43-9457-de07e2029e7b',
        description: 'The unique ID of the pipeline.',
      }),
      errors: t.Array(
        t.Object(
          {
            type: t.UnionEnum(
              [
                'config',
                'invalid-trigger-setup',
                'config-fetch',
                'timeout',
                'permission',
                'other',
                'trigger-rule',
                'plan',
              ],
              { description: 'The type of error.', default: undefined },
            ),
            message: t.String({ description: 'A human-readable error message.' }),
          },
          { description: 'An error with a type and message.' },
        ),
        { description: 'A sequence of errors that have occurred within the pipeline.' },
      ),
      project_slug: t.String({
        example: 'gh/CircleCI-Public/api-preview-docs',
        description: 'The project-slug for the pipeline.',
      }),
      updated_at: t.Optional(
        t.Date({ description: 'The date and time the pipeline was last updated.' }),
      ),
      number: t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 25,
        description: 'The number of the pipeline.',
      }),
      trigger_parameters: t.Optional(
        t.Record(
          t.String(),
          t.Union([
            t.String(),
            t.Integer({ format: 'int64', maximum: 9007199254740991 }),
            t.Boolean(),
            t.Object({}),
          ]),
        ),
      ),
      state: t.UnionEnum(['created', 'errored', 'setup-pending', 'setup', 'pending'], {
        description: 'The current state of the pipeline.',
        default: undefined,
      }),
      created_at: t.Date({ description: 'The date and time the pipeline was created.' }),
      warnings: t.Array(
        t.Object(
          {
            type: t.String({ description: 'The type of warning.' }),
            message: t.String({ description: 'A human-readable warning message.' }),
            description: t.String({ description: 'A short description of the warning type.' }),
            url: t.Optional(
              t.String({ description: 'A URL with more information about the warning.' }),
            ),
          },
          { description: 'A warning with a type and message.' },
        ),
        { description: 'A sequence of warnings that have occurred within the pipeline.' },
      ),
      trigger: t.Object(
        {
          type: t.UnionEnum(['scheduled_pipeline', 'explicit', 'api', 'webhook'], {
            description: 'The type of trigger.',
            default: undefined,
          }),
          received_at: t.Date({ description: 'The date and time the trigger was received.' }),
          actor: t.Object(
            {
              login: t.String({
                title: 'Login',
                description: 'The login information for the user on the VCS.',
              }),
              avatar_url: t.String({ description: "URL to the user's avatar on the VCS" }),
            },
            { description: 'The user who triggered the Pipeline.' },
          ),
        },
        { description: 'A summary of the trigger.' },
      ),
      vcs: t.Optional(
        t.Object(
          {
            provider_name: t.String({
              example: 'GitHub',
              description: 'Name of the VCS provider (e.g. GitHub, Bitbucket).',
            }),
            target_repository_url: t.String({
              example: 'https://github.com/CircleCI-Public/api-preview-docs',
              description:
                'URL for the repository the trigger targets (i.e. the repository where the PR will be merged). For fork-PR pipelines, this is the URL to the parent repo. For other pipelines, the `origin_` and `target_repository_url`s will be the same.',
            }),
            branch: t.Optional(
              t.String({
                example: 'feature/design-new-api',
                description:
                  'The branch where the pipeline ran. The HEAD commit on this branch was used for the pipeline. Note that `branch` and `tag` are mutually exclusive. To trigger a pipeline for a PR by number use `pull/<number>/head` for the PR ref or `pull/<number>/merge` for the merge ref (GitHub only).',
              }),
            ),
            review_id: t.Optional(t.String({ example: '123', description: 'The code review id.' })),
            review_url: t.Optional(
              t.String({
                example: 'https://github.com/CircleCI-Public/api-preview-docs/pull/123',
                description: 'The code review URL.',
              }),
            ),
            revision: t.String({
              example: 'f454a02b5d10fcccfd7d9dd7608a76d6493a98b4',
              description: 'The code revision the pipeline ran.',
            }),
            tag: t.Optional(
              t.String({
                example: 'v3.1.4159',
                description:
                  'The tag used by the pipeline. The commit that this tag points to was used for the pipeline. Note that `branch` and `tag` are mutually exclusive.',
              }),
            ),
            commit: t.Optional(
              t.Object(
                {
                  subject: t.String({ description: 'The subject of the commit message.' }),
                  body: t.String({ description: 'The body of the commit message.' }),
                },
                { description: 'The latest commit in the pipeline.' },
              ),
            ),
            origin_repository_url: t.String({
              example: 'https://github.com/CircleCI-Public/api-preview-docs',
              description:
                'URL for the repository where the trigger originated. For fork-PR pipelines, this is the URL to the fork. For other pipelines the `origin_` and `target_repository_url`s will be the same.',
            }),
          },
          { description: 'VCS information for the pipeline.' },
        ),
      ),
    },
    { title: 'Pipeline', description: 'A pipeline response.' },
  ),
  getPipelineByNumberResponsedefault: t.Object({ message: t.Optional(t.String()) }),
  listSchedulesForProjectParams: t.Object({ 'project-slug': t.String() }),
  listSchedulesForProjectQuery: t.Object({ 'page-token': t.Optional(t.String()) }),
  listSchedulesForProjectResponse200: t.Object(
    {
      items: t.Array(
        t.Object(
          {
            id: t.String({ format: 'uuid', description: 'The unique ID of the schedule.' }),
            timetable: t.Union(
              [
                t.Object({
                  'per-hour': t.Integer({
                    format: 'integer',
                    maximum: 9007199254740991,
                    description:
                      'Number of times a schedule triggers per hour, value must be between 1 and 60',
                  }),
                  'hours-of-day': t.Array(
                    t.Integer({
                      format: 'integer',
                      maximum: 9007199254740991,
                      description: 'Hour in a day in UTC, value must be between 0 and 24',
                    }),
                    { description: 'Hours in a day in which the schedule triggers.' },
                  ),
                  'days-of-week': t.Array(
                    t.UnionEnum(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI'], {
                      description: 'Day in a week, in three letters format',
                      default: undefined,
                    }),
                    { description: 'Days in a week in which the schedule triggers.' },
                  ),
                  'days-of-month': t.Optional(
                    t.Array(
                      t.Integer({
                        format: 'integer',
                        maximum: 9007199254740991,
                        description: 'Day in a month, between 1 and 31.',
                      }),
                      {
                        description:
                          'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                      },
                    ),
                  ),
                  months: t.Optional(
                    t.Array(
                      t.UnionEnum(
                        [
                          'MAR',
                          'NOV',
                          'DEC',
                          'JUN',
                          'MAY',
                          'OCT',
                          'FEB',
                          'APR',
                          'SEP',
                          'AUG',
                          'JAN',
                          'JUL',
                        ],
                        { description: 'Month, in three letters format.', default: undefined },
                      ),
                      { description: 'Months in which the schedule triggers.' },
                    ),
                  ),
                }),
                t.Object({
                  'per-hour': t.Integer({
                    format: 'integer',
                    maximum: 9007199254740991,
                    description:
                      'Number of times a schedule triggers per hour, value must be between 1 and 60',
                  }),
                  'hours-of-day': t.Array(
                    t.Integer({
                      format: 'integer',
                      maximum: 9007199254740991,
                      description: 'Hour in a day in UTC, value must be between 0 and 24',
                    }),
                    { description: 'Hours in a day in which the schedule triggers.' },
                  ),
                  'days-of-month': t.Array(
                    t.Integer({
                      format: 'integer',
                      maximum: 9007199254740991,
                      description: 'Day in a month, between 1 and 31.',
                    }),
                    {
                      description:
                        'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                    },
                  ),
                  'days-of-week': t.Optional(
                    t.Array(
                      t.UnionEnum(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI'], {
                        description: 'Day in a week, in three letters format',
                        default: undefined,
                      }),
                      { description: 'Days in a week in which the schedule triggers.' },
                    ),
                  ),
                  months: t.Optional(
                    t.Array(
                      t.UnionEnum(
                        [
                          'MAR',
                          'NOV',
                          'DEC',
                          'JUN',
                          'MAY',
                          'OCT',
                          'FEB',
                          'APR',
                          'SEP',
                          'AUG',
                          'JAN',
                          'JUL',
                        ],
                        { description: 'Month, in three letters format.', default: undefined },
                      ),
                      { description: 'Months in which the schedule triggers.' },
                    ),
                  ),
                }),
              ],
              { description: 'Timetable that specifies when a schedule triggers.' },
            ),
            'updated-at': t.Date({
              description: 'The date and time the pipeline was last updated.',
            }),
            name: t.String({ description: 'Name of the schedule.' }),
            'created-at': t.Date({ description: 'The date and time the pipeline was created.' }),
            'project-slug': t.String({
              example: 'gh/CircleCI-Public/api-preview-docs',
              description: 'The project-slug for the schedule',
            }),
            parameters: t.Record(
              t.String(),
              t.Union([t.Integer({ maximum: 9007199254740991 }), t.String(), t.Boolean()]),
              {
                example: { deploy_prod: true, branch: 'feature/design-new-api' },
                description:
                  'Pipeline parameters represented as key-value pairs. Must contain branch or tag.',
              },
            ),
            actor: t.Object(
              {
                avatar_url: t.String({ description: "URL to the user's avatar on the VCS" }),
                id: t.String({ format: 'uuid', description: 'The unique ID of the user.' }),
                login: t.String({
                  title: 'Login',
                  description: 'The login information for the user on the VCS.',
                }),
                name: t.String({ description: 'The name of the user.' }),
              },
              {
                title: 'User',
                description: 'The attribution actor who will run the scheduled pipeline.',
              },
            ),
            description: t.String({ description: 'Description of the schedule.' }),
          },
          { title: 'Schedule', description: 'A schedule response' },
        ),
      ),
      next_page_token: t.String({
        description:
          'A token to pass as a `page-token` query parameter to return the next page of results.',
      }),
    },
    { description: 'A sequence of schedules' },
  ),
  listSchedulesForProjectResponsedefault: t.Object({ message: t.Optional(t.String()) }),
  createScheduleParams: t.Object({ 'project-slug': t.String() }),
  createScheduleBody: t.Object(
    {
      name: t.String({ description: 'Name of the schedule.' }),
      timetable: t.Union(
        [
          t.Object({
            'per-hour': t.Integer({
              format: 'integer',
              maximum: 9007199254740991,
              description:
                'Number of times a schedule triggers per hour, value must be between 1 and 60',
            }),
            'hours-of-day': t.Array(
              t.Integer({
                format: 'integer',
                maximum: 9007199254740991,
                description: 'Hour in a day in UTC, value must be between 0 and 24',
              }),
              { description: 'Hours in a day in which the schedule triggers.' },
            ),
            'days-of-week': t.Array(
              t.UnionEnum(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI'], {
                description: 'Day in a week, in three letters format',
                default: undefined,
              }),
              { description: 'Days in a week in which the schedule triggers.' },
            ),
            'days-of-month': t.Optional(
              t.Array(
                t.Integer({
                  format: 'integer',
                  maximum: 9007199254740991,
                  description: 'Day in a month, between 1 and 31.',
                }),
                {
                  description:
                    'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                },
              ),
            ),
            months: t.Optional(
              t.Array(
                t.UnionEnum(
                  [
                    'MAR',
                    'NOV',
                    'DEC',
                    'JUN',
                    'MAY',
                    'OCT',
                    'FEB',
                    'APR',
                    'SEP',
                    'AUG',
                    'JAN',
                    'JUL',
                  ],
                  { description: 'Month, in three letters format.', default: undefined },
                ),
                { description: 'Months in which the schedule triggers.' },
              ),
            ),
          }),
          t.Object({
            'per-hour': t.Integer({
              format: 'integer',
              maximum: 9007199254740991,
              description:
                'Number of times a schedule triggers per hour, value must be between 1 and 60',
            }),
            'hours-of-day': t.Array(
              t.Integer({
                format: 'integer',
                maximum: 9007199254740991,
                description: 'Hour in a day in UTC, value must be between 0 and 24',
              }),
              { description: 'Hours in a day in which the schedule triggers.' },
            ),
            'days-of-month': t.Array(
              t.Integer({
                format: 'integer',
                maximum: 9007199254740991,
                description: 'Day in a month, between 1 and 31.',
              }),
              {
                description:
                  'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
              },
            ),
            'days-of-week': t.Optional(
              t.Array(
                t.UnionEnum(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI'], {
                  description: 'Day in a week, in three letters format',
                  default: undefined,
                }),
                { description: 'Days in a week in which the schedule triggers.' },
              ),
            ),
            months: t.Optional(
              t.Array(
                t.UnionEnum(
                  [
                    'MAR',
                    'NOV',
                    'DEC',
                    'JUN',
                    'MAY',
                    'OCT',
                    'FEB',
                    'APR',
                    'SEP',
                    'AUG',
                    'JAN',
                    'JUL',
                  ],
                  { description: 'Month, in three letters format.', default: undefined },
                ),
                { description: 'Months in which the schedule triggers.' },
              ),
            ),
          }),
        ],
        { description: 'Timetable that specifies when a schedule triggers.' },
      ),
      'attribution-actor': t.UnionEnum(['current', 'system'], {
        example: 'current',
        description: 'The attribution-actor of the scheduled pipeline.',
        default: undefined,
      }),
      parameters: t.Record(
        t.String(),
        t.Union([t.Integer({ maximum: 9007199254740991 }), t.String(), t.Boolean()]),
        {
          example: { deploy_prod: true, branch: 'feature/design-new-api' },
          description:
            'Pipeline parameters represented as key-value pairs. Must contain branch or tag.',
        },
      ),
      description: t.Optional(t.String({ description: 'Description of the schedule.' })),
    },
    {
      title: 'CreateScheduleParameters',
      description: 'The parameters for a create schedule request',
    },
  ),
  createScheduleResponse201: t.Object(
    {
      id: t.String({ format: 'uuid', description: 'The unique ID of the schedule.' }),
      timetable: t.Union(
        [
          t.Object({
            'per-hour': t.Integer({
              format: 'integer',
              maximum: 9007199254740991,
              description:
                'Number of times a schedule triggers per hour, value must be between 1 and 60',
            }),
            'hours-of-day': t.Array(
              t.Integer({
                format: 'integer',
                maximum: 9007199254740991,
                description: 'Hour in a day in UTC, value must be between 0 and 24',
              }),
              { description: 'Hours in a day in which the schedule triggers.' },
            ),
            'days-of-week': t.Array(
              t.UnionEnum(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI'], {
                description: 'Day in a week, in three letters format',
                default: undefined,
              }),
              { description: 'Days in a week in which the schedule triggers.' },
            ),
            'days-of-month': t.Optional(
              t.Array(
                t.Integer({
                  format: 'integer',
                  maximum: 9007199254740991,
                  description: 'Day in a month, between 1 and 31.',
                }),
                {
                  description:
                    'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                },
              ),
            ),
            months: t.Optional(
              t.Array(
                t.UnionEnum(
                  [
                    'MAR',
                    'NOV',
                    'DEC',
                    'JUN',
                    'MAY',
                    'OCT',
                    'FEB',
                    'APR',
                    'SEP',
                    'AUG',
                    'JAN',
                    'JUL',
                  ],
                  { description: 'Month, in three letters format.', default: undefined },
                ),
                { description: 'Months in which the schedule triggers.' },
              ),
            ),
          }),
          t.Object({
            'per-hour': t.Integer({
              format: 'integer',
              maximum: 9007199254740991,
              description:
                'Number of times a schedule triggers per hour, value must be between 1 and 60',
            }),
            'hours-of-day': t.Array(
              t.Integer({
                format: 'integer',
                maximum: 9007199254740991,
                description: 'Hour in a day in UTC, value must be between 0 and 24',
              }),
              { description: 'Hours in a day in which the schedule triggers.' },
            ),
            'days-of-month': t.Array(
              t.Integer({
                format: 'integer',
                maximum: 9007199254740991,
                description: 'Day in a month, between 1 and 31.',
              }),
              {
                description:
                  'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
              },
            ),
            'days-of-week': t.Optional(
              t.Array(
                t.UnionEnum(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI'], {
                  description: 'Day in a week, in three letters format',
                  default: undefined,
                }),
                { description: 'Days in a week in which the schedule triggers.' },
              ),
            ),
            months: t.Optional(
              t.Array(
                t.UnionEnum(
                  [
                    'MAR',
                    'NOV',
                    'DEC',
                    'JUN',
                    'MAY',
                    'OCT',
                    'FEB',
                    'APR',
                    'SEP',
                    'AUG',
                    'JAN',
                    'JUL',
                  ],
                  { description: 'Month, in three letters format.', default: undefined },
                ),
                { description: 'Months in which the schedule triggers.' },
              ),
            ),
          }),
        ],
        { description: 'Timetable that specifies when a schedule triggers.' },
      ),
      'updated-at': t.Date({ description: 'The date and time the pipeline was last updated.' }),
      name: t.String({ description: 'Name of the schedule.' }),
      'created-at': t.Date({ description: 'The date and time the pipeline was created.' }),
      'project-slug': t.String({
        example: 'gh/CircleCI-Public/api-preview-docs',
        description: 'The project-slug for the schedule',
      }),
      parameters: t.Record(
        t.String(),
        t.Union([t.Integer({ maximum: 9007199254740991 }), t.String(), t.Boolean()]),
        {
          example: { deploy_prod: true, branch: 'feature/design-new-api' },
          description:
            'Pipeline parameters represented as key-value pairs. Must contain branch or tag.',
        },
      ),
      actor: t.Object(
        {
          avatar_url: t.String({ description: "URL to the user's avatar on the VCS" }),
          id: t.String({ format: 'uuid', description: 'The unique ID of the user.' }),
          login: t.String({
            title: 'Login',
            description: 'The login information for the user on the VCS.',
          }),
          name: t.String({ description: 'The name of the user.' }),
        },
        {
          title: 'User',
          description: 'The attribution actor who will run the scheduled pipeline.',
        },
      ),
      description: t.String({ description: 'Description of the schedule.' }),
    },
    { title: 'Schedule', description: 'A schedule response' },
  ),
  createScheduleResponsedefault: t.Object({ message: t.Optional(t.String()) }),
  getProjectSettingsParams: t.Object({
    provider: t.UnionEnum(['github', 'gh', 'bitbucket', 'bb', 'circleci'], { default: undefined }),
    organization: t.String(),
    project: t.String(),
  }),
  getProjectSettingsResponse401: t.Object(
    { message: t.Optional(t.String()) },
    { additionalProperties: false },
  ),
  getProjectSettingsResponse403: t.Object(
    { message: t.Optional(t.String({ default: 'Permission denied.' })) },
    { additionalProperties: false },
  ),
  getProjectSettingsResponse404: t.Object(
    { message: t.Optional(t.String({ default: 'Project not found.' })) },
    { additionalProperties: false },
  ),
  getProjectSettingsResponse429: t.Object(
    { message: t.Optional(t.String({ default: 'Rate limit exceeded.' })) },
    { additionalProperties: false },
  ),
  getProjectSettingsResponse500: t.Object(
    { message: t.Optional(t.String({ default: 'Internal server error.' })) },
    { additionalProperties: false },
  ),
  patchProjectSettingsParams: t.Object({
    provider: t.UnionEnum(['github', 'gh', 'bitbucket', 'bb', 'circleci'], { default: undefined }),
    organization: t.String(),
    project: t.String(),
  }),
  patchProjectSettingsResponse400: t.Object(
    { message: t.Optional(t.String()) },
    { additionalProperties: false },
  ),
  patchProjectSettingsResponse401: t.Object(
    { message: t.Optional(t.String()) },
    { additionalProperties: false },
  ),
  patchProjectSettingsResponse403: t.Object(
    { message: t.Optional(t.String({ default: 'Permission denied.' })) },
    { additionalProperties: false },
  ),
  patchProjectSettingsResponse404: t.Object(
    { message: t.Optional(t.String({ default: 'Project not found.' })) },
    { additionalProperties: false },
  ),
  patchProjectSettingsResponse429: t.Object(
    { message: t.Optional(t.String({ default: 'Rate limit exceeded.' })) },
    { additionalProperties: false },
  ),
  patchProjectSettingsResponse500: t.Object(
    { message: t.Optional(t.String({ default: 'Internal server error.' })) },
    { additionalProperties: false },
  ),
  triggerPipelineRunParams: t.Object({
    provider: t.UnionEnum(['github', 'gh', 'bitbucket', 'bb', 'circleci'], { default: undefined }),
    organization: t.String(),
    project: t.String(),
  }),
  triggerPipelineRunResponse400: t.Object(
    { message: t.Optional(t.String({ default: 'Unexpected request body provided.' })) },
    { additionalProperties: false },
  ),
  triggerPipelineRunResponse401: t.Object(
    { message: t.Optional(t.String()) },
    { additionalProperties: false },
  ),
  triggerPipelineRunResponse404: t.Object(
    { message: t.Optional(t.String()) },
    { additionalProperties: false },
  ),
} as const

export type ProjectModel = {
  [k in keyof typeof ProjectModel]: UnwrapSchema<(typeof ProjectModel)[k]>
}

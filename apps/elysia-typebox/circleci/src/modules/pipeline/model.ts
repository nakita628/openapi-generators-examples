import { t, type UnwrapSchema } from 'elysia'

export const PipelineModel = {
  listPipelinesQuery: t.Object({
    'org-slug': t.Optional(t.String()),
    'page-token': t.Optional(t.String()),
    mine: t.Optional(t.Boolean()),
  }),
  listPipelinesResponse200: t.Object(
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
  listPipelinesResponsedefault: t.Object({ message: t.Optional(t.String()) }),
  continuePipelineBody: t.Object({
    'continuation-key': t.String({
      title: 'PipelineContinuationKey',
      description: 'A pipeline continuation key.',
    }),
    configuration: t.String({ description: 'A configuration string for the pipeline.' }),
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
  }),
  continuePipelineResponse200: t.Object(
    { message: t.String({ description: 'A human-readable message' }) },
    { title: 'MessageResponse', description: 'message response' },
  ),
  continuePipelineResponsedefault: t.Object({ message: t.Optional(t.String()) }),
  getPipelineByIdParams: t.Object({ 'pipeline-id': t.String({ format: 'uuid' }) }),
  getPipelineByIdResponse200: t.Object(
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
  getPipelineByIdResponsedefault: t.Object({ message: t.Optional(t.String()) }),
  getPipelineConfigByIdParams: t.Object({ 'pipeline-id': t.String({ format: 'uuid' }) }),
  getPipelineConfigByIdResponse200: t.Object(
    {
      source: t.String({
        description:
          'The source configuration for the pipeline, before any config compilation has been performed. If there is no config, then this field will be empty.',
      }),
      compiled: t.String({
        description:
          "The compiled configuration for the pipeline, after all orb expansion has been performed. If there were errors processing the pipeline's configuration, then this field may be empty.",
      }),
      'setup-config': t.Optional(
        t.String({
          description:
            "The setup configuration for the pipeline used for Setup Workflows. If there were errors processing the pipeline's configuration or if setup workflows are not enabled, then this field should not exist",
        }),
      ),
      'compiled-setup-config': t.Optional(
        t.String({
          description:
            "The compiled setup configuration for the pipeline, after all orb expansion has been performed. If there were errors processing the pipeline's setup workflows, then this field may be empty.",
        }),
      ),
    },
    { title: 'PipelineConfig', description: 'The configuration strings for the pipeline.' },
  ),
  getPipelineConfigByIdResponsedefault: t.Object({ message: t.Optional(t.String()) }),
  listWorkflowsByPipelineIdParams: t.Object({ 'pipeline-id': t.String({ format: 'uuid' }) }),
  listWorkflowsByPipelineIdQuery: t.Object({ 'page-token': t.Optional(t.String()) }),
  listWorkflowsByPipelineIdResponse200: t.Object(
    {
      items: t.Array(
        t.Object(
          {
            pipeline_id: t.String({
              format: 'uuid',
              example: '5034460f-c7c4-4c43-9457-de07e2029e7b',
              description: 'The ID of the pipeline this workflow belongs to.',
            }),
            canceled_by: t.Optional(t.String({ format: 'uuid' })),
            id: t.String({ format: 'uuid', description: 'The unique ID of the workflow.' }),
            auto_rerun_number: t.Optional(
              t.Integer({
                format: 'int64',
                minimum: 1,
                maximum: 9007199254740991,
                example: 1,
                description:
                  'Present if this workflow was auto-rerun from a previous workflow. The Nth auto-rerun workflow will have auto_rerun_number N',
              }),
            ),
            name: t.String({ example: 'build-and-test', description: 'The name of the workflow.' }),
            project_slug: t.String({
              example: 'gh/CircleCI-Public/api-preview-docs',
              description: 'The project-slug for the pipeline this workflow belongs to.',
            }),
            errored_by: t.Optional(t.String({ format: 'uuid' })),
            tag: t.Optional(
              t.Literal('setup', { example: 'setup', description: 'Tag used for the workflow' }),
            ),
            status: t.UnionEnum(
              [
                'success',
                'running',
                'not_run',
                'failed',
                'error',
                'failing',
                'on_hold',
                'canceled',
                'unauthorized',
              ],
              { description: 'The current status of the workflow.', default: undefined },
            ),
            started_by: t.String({ format: 'uuid' }),
            max_auto_reruns: t.Optional(
              t.Integer({
                format: 'int64',
                minimum: 1,
                maximum: 9007199254740991,
                example: 5,
                description: 'The maximum number of auto reruns specified for the workflow.',
              }),
            ),
            pipeline_number: t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              example: 25,
              description: 'The number of the pipeline this workflow belongs to.',
            }),
            created_at: t.Date({ description: 'The date and time the workflow was created.' }),
            stopped_at: t.Date({ description: 'The date and time the workflow stopped.' }),
          },
          { title: 'Workflow', description: 'A workflow' },
        ),
        { title: 'Workflow list', description: 'A list of workflows.' },
      ),
      next_page_token: t.String({
        description:
          'A token to pass as a `page-token` query parameter to return the next page of results.',
      }),
    },
    {
      title: 'WorkflowListResponse',
      description: 'A list of workflows and associated pagination token.',
    },
  ),
  listWorkflowsByPipelineIdResponsedefault: t.Object({ message: t.Optional(t.String()) }),
  getPipelineValuesByIdParams: t.Object({ pipeline_id: t.String({ format: 'uuid' }) }),
  getPipelineValuesByIdResponse400: t.Object(
    { message: t.Optional(t.String({ default: 'Unexpected request body provided.' })) },
    { additionalProperties: false },
  ),
  getPipelineValuesByIdResponse401: t.Object(
    { message: t.Optional(t.String()) },
    { additionalProperties: false },
  ),
  getPipelineValuesByIdResponse404: t.Object(
    { message: t.Optional(t.String()) },
    { additionalProperties: false },
  ),
  getPipelineValuesByIdResponse500: t.Object(
    { message: t.Optional(t.String({ default: 'Internal server error.' })) },
    { additionalProperties: false },
  ),
} as const

export type PipelineModel = {
  [k in keyof typeof PipelineModel]: UnwrapSchema<(typeof PipelineModel)[k]>
}

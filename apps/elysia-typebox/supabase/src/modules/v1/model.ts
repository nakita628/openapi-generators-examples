import { t, type UnwrapSchema } from 'elysia'
import {
  ApiKeyResponseOutputSchema,
  BranchResponseOutputSchema,
  FunctionResponseOutputSchema,
  OrganizationResponseV1OutputSchema,
  SecretResponseOutputSchema,
  SupavisorConfigResponseOutputSchema,
  ThirdPartyAuthOutputSchema,
  V1OrganizationMemberResponseOutputSchema,
  V1ProjectWithDatabaseResponseOutputSchema,
  V1ServiceHealthResponseOutputSchema,
  V1StorageBucketResponseOutputSchema,
} from '../../components/schemas'

export const V1Model = {
  v1GetABranchConfigParams: t.Object({
    branch_id_or_ref: t.Union(
      [
        t.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          example: 'abcdefghijklmnopqrst',
          description: 'Project ref',
        }),
        t.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
          deprecated: true,
        }),
      ],
      { example: 'abcdefghijklmnopqrst' },
    ),
  }),
  v1DeleteABranchParams: t.Object({
    branch_id_or_ref: t.Union(
      [
        t.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          example: 'abcdefghijklmnopqrst',
          description: 'Project ref',
        }),
        t.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
          deprecated: true,
        }),
      ],
      { example: 'abcdefghijklmnopqrst' },
    ),
  }),
  v1DeleteABranchQuery: t.Object({ force: t.Optional(t.String({ example: false })) }),
  v1UpdateABranchConfigParams: t.Object({
    branch_id_or_ref: t.Union(
      [
        t.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          example: 'abcdefghijklmnopqrst',
          description: 'Project ref',
        }),
        t.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
          deprecated: true,
        }),
      ],
      { example: 'abcdefghijklmnopqrst' },
    ),
  }),
  v1PushABranchParams: t.Object({
    branch_id_or_ref: t.Union(
      [
        t.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          example: 'abcdefghijklmnopqrst',
          description: 'Project ref',
        }),
        t.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
          deprecated: true,
        }),
      ],
      { example: 'abcdefghijklmnopqrst' },
    ),
  }),
  v1MergeABranchParams: t.Object({
    branch_id_or_ref: t.Union(
      [
        t.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          example: 'abcdefghijklmnopqrst',
          description: 'Project ref',
        }),
        t.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
          deprecated: true,
        }),
      ],
      { example: 'abcdefghijklmnopqrst' },
    ),
  }),
  v1ResetABranchParams: t.Object({
    branch_id_or_ref: t.Union(
      [
        t.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          example: 'abcdefghijklmnopqrst',
          description: 'Project ref',
        }),
        t.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
          deprecated: true,
        }),
      ],
      { example: 'abcdefghijklmnopqrst' },
    ),
  }),
  v1RestoreABranchParams: t.Object({
    branch_id_or_ref: t.Union(
      [
        t.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          example: 'abcdefghijklmnopqrst',
          description: 'Project ref',
        }),
        t.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
          deprecated: true,
        }),
      ],
      { example: 'abcdefghijklmnopqrst' },
    ),
  }),
  v1DiffABranchParams: t.Object({
    branch_id_or_ref: t.Union(
      [
        t.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          example: 'abcdefghijklmnopqrst',
          description: 'Project ref',
        }),
        t.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
          deprecated: true,
        }),
      ],
      { example: 'abcdefghijklmnopqrst' },
    ),
  }),
  v1DiffABranchQuery: t.Object({
    included_schemas: t.Optional(t.String({ example: 'public,auth' })),
    pgdelta: t.Optional(t.String({ example: 'true' })),
  }),
  v1ListAllProjectsResponse200: t.Array(V1ProjectWithDatabaseResponseOutputSchema),
  v1GetAvailableRegionsQuery: t.Object({
    organization_slug: t.String({ example: 'tsrqponmlkjihgfedcba' }),
    continent: t.Optional(
      t.UnionEnum(['NA', 'SA', 'EU', 'AF', 'AS', 'OC', 'AN'], {
        example: 'NA',
        default: undefined,
      }),
    ),
    desired_instance_size: t.Optional(
      t.UnionEnum(
        [
          'nano',
          'micro',
          'small',
          'medium',
          'large',
          'xlarge',
          '2xlarge',
          '4xlarge',
          '8xlarge',
          '12xlarge',
          '16xlarge',
          '24xlarge',
          '24xlarge_optimized_memory',
          '24xlarge_optimized_cpu',
          '24xlarge_high_memory',
          '48xlarge',
          '48xlarge_optimized_memory',
          '48xlarge_optimized_cpu',
          '48xlarge_high_memory',
        ],
        { default: undefined },
      ),
    ),
  }),
  v1ListAllOrganizationsResponse200: t.Array(OrganizationResponseV1OutputSchema),
  v1AuthorizeUserQuery: t.Object({
    client_id: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
      example: '66666666-6666-4666-8666-666666666666',
    }),
    response_type: t.UnionEnum(['code', 'token', 'id_token token'], {
      example: 'code',
      default: undefined,
    }),
    redirect_uri: t.String({ example: 'https://app.acme.com/auth/callback' }),
    scope: t.Optional(t.String({ example: 'projects:read projects:write' })),
    state: t.Optional(t.String({ example: 'st_9f4d3a206b2e4a7e8c91' })),
    response_mode: t.Optional(t.String({ example: 'query' })),
    code_challenge: t.Optional(
      t.String({ example: 'Z_P4EKbGwIkA01e3Y5fp4tMCvn_Ae5nUw7qY7XwkTrQ' }),
    ),
    code_challenge_method: t.Optional(
      t.UnionEnum(['plain', 'sha256', 'S256'], { example: 'S256', default: undefined }),
    ),
    organization_slug: t.Optional(
      t.String({ pattern: '^[\\w-]+$', example: 'tsrqponmlkjihgfedcba' }),
    ),
    project_ref: t.Optional(
      t.String({
        pattern: '^[a-z]+$',
        minLength: 20,
        maxLength: 20,
        example: 'abcdefghijklmnopqrst',
      }),
    ),
    target_flow: t.Optional(t.String()),
    resource: t.Optional(t.String({ format: 'uri', example: 'https://mcp.supabase.com/projects' })),
  }),
  v1ExchangeOauthTokenBody: t.Object(
    {
      grant_type: t.Optional(
        t.UnionEnum(
          ['authorization_code', 'refresh_token', 'urn:ietf:params:oauth:grant-type:jwt-bearer'],
          { default: undefined },
        ),
      ),
      client_id: t.Optional(
        t.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
        }),
      ),
      client_secret: t.Optional(t.String()),
      code: t.Optional(t.String()),
      code_verifier: t.Optional(t.String()),
      redirect_uri: t.Optional(t.String()),
      refresh_token: t.Optional(t.String()),
      assertion: t.Optional(
        t.String({
          description:
            'IDJAG assertion JWT for grant_type=urn:ietf:params:oauth:grant-type:jwt-bearer. Beta - available on Team and Enterprise plans only.',
        }),
      ),
      resource: t.Optional(
        t.String({
          format: 'uri',
          description: 'Resource indicator for MCP (Model Context Protocol) clients',
        }),
      ),
      scope: t.Optional(t.String()),
    },
    {
      additionalProperties: false,
      example: {
        grant_type: 'authorization_code',
        client_id: '66666666-6666-4666-8666-666666666666',
        client_secret: 'sb_secret_live_example_9f4d3a206b2e4a7e8c91',
        code: 'oauth_code_9f4d3a206b2e4a7e8c91',
        code_verifier: 'qW0Z6d9pQnW0mL1dK1q9wFq6Yz2nV5rA8jT3mP7sH4c',
        redirect_uri: 'https://app.acme.com/auth/callback',
        scope: 'projects:read projects:write',
      },
    },
  ),
  v1OauthAuthorizeProjectClaimQuery: t.Object({
    project_ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
    client_id: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
      example: '66666666-6666-4666-8666-666666666666',
    }),
    response_type: t.UnionEnum(['code', 'token', 'id_token token'], {
      example: 'code',
      default: undefined,
    }),
    redirect_uri: t.String({ example: 'https://app.acme.com/auth/callback' }),
    state: t.Optional(t.String({ example: 'st_9f4d3a206b2e4a7e8c91' })),
    response_mode: t.Optional(t.String({ example: 'query' })),
    code_challenge: t.Optional(
      t.String({ example: 'Z_P4EKbGwIkA01e3Y5fp4tMCvn_Ae5nUw7qY7XwkTrQ' }),
    ),
    code_challenge_method: t.Optional(
      t.UnionEnum(['plain', 'sha256', 'S256'], { example: 'S256', default: undefined }),
    ),
  }),
  v1ListAllSnippetsQuery: t.Object({
    project_ref: t.Optional(
      t.String({
        pattern: '^[a-z]+$',
        minLength: 20,
        maxLength: 20,
        example: 'abcdefghijklmnopqrst',
      }),
    ),
    cursor: t.Optional(t.String()),
    limit: t.Optional(t.String()),
    sort_by: t.Optional(t.UnionEnum(['name', 'inserted_at'], { default: undefined })),
    sort_order: t.Optional(t.UnionEnum(['asc', 'desc'], { default: undefined })),
  }),
  v1GetASnippetParams: t.Object({
    id: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
      example: '44444444-4444-4444-8444-444444444444',
    }),
  }),
  v1ListActionRunsParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1ListActionRunsQuery: t.Object({
    offset: t.Optional(t.Number({ minimum: 0, example: 0 })),
    limit: t.Optional(t.Number({ minimum: 10, example: 20 })),
  }),
  v1CountActionRunsParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1GetActionRunParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
    run_id: t.String({ example: 'run_01hq3q9m7y5q7e4a7x2c8m1p4n' }),
  }),
  v1UpdateActionRunStatusParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
    run_id: t.String({ example: 'run_01hq3q9m7y5q7e4a7x2c8m1p4n' }),
  }),
  v1GetActionRunLogsParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
    run_id: t.String({ example: 'run_01hq3q9m7y5q7e4a7x2c8m1p4n' }),
  }),
  v1GetProjectApiKeysParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1GetProjectApiKeysQuery: t.Object({ reveal: t.Optional(t.String({ example: 'true' })) }),
  v1GetProjectApiKeysResponse200: t.Array(ApiKeyResponseOutputSchema),
  v1CreateProjectApiKeyParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1CreateProjectApiKeyQuery: t.Object({ reveal: t.Optional(t.String({ example: 'true' })) }),
  v1GetProjectLegacyApiKeysParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1UpdateProjectLegacyApiKeysParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1UpdateProjectLegacyApiKeysQuery: t.Object({ enabled: t.String({ example: 'true' }) }),
  v1GetProjectApiKeyParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
    id: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
      example: '22222222-2222-4222-8222-222222222222',
    }),
  }),
  v1GetProjectApiKeyQuery: t.Object({ reveal: t.Optional(t.String({ example: 'true' })) }),
  v1DeleteProjectApiKeyParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
    id: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
      example: '22222222-2222-4222-8222-222222222222',
    }),
  }),
  v1DeleteProjectApiKeyQuery: t.Object({
    reveal: t.Optional(t.String({ example: true })),
    was_compromised: t.Optional(t.String({ example: false })),
    reason: t.Optional(t.String({ example: 'rotating_key' })),
  }),
  v1UpdateProjectApiKeyParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
    id: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
      example: '22222222-2222-4222-8222-222222222222',
    }),
  }),
  v1UpdateProjectApiKeyQuery: t.Object({ reveal: t.Optional(t.String({ example: 'true' })) }),
  v1ListAllBranchesParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1ListAllBranchesResponse200: t.Array(BranchResponseOutputSchema),
  v1CreateABranchParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1DisablePreviewBranchingParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1GetABranchParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
    name: t.String({ example: 'preview-login-page' }),
  }),
  v1GetHostnameConfigParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1DeleteHostnameConfigParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1DeleteHostnameConfigQuery: t.Object({ remove_addon: t.Optional(t.String()) }),
  v1UpdateHostnameConfigParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1VerifyDnsConfigParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1ActivateCustomHostnameParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1GetJitAccessConfigParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1GetJitAccessConfigResponse200: t.Union([
    t.Object({
      state: t.UnionEnum(['enabled', 'disabled'], { default: undefined }),
      appliedSuccessfully: t.Optional(t.Boolean()),
    }),
    t.Object({
      state: t.Literal('unavailable'),
      unavailableReason: t.UnionEnum(
        [
          'platform_unsupported',
          'postgres_upgrade_required',
          'ssl_enforcement_required',
          'temporarily_unavailable',
        ],
        { default: undefined },
      ),
    }),
  ]),
  v1UpdateJitAccessConfigParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1UpdateJitAccessConfigResponse200: t.Union([
    t.Object({
      state: t.UnionEnum(['enabled', 'disabled'], { default: undefined }),
      appliedSuccessfully: t.Optional(t.Boolean()),
    }),
    t.Object({
      state: t.Literal('unavailable'),
      unavailableReason: t.UnionEnum(
        [
          'platform_unsupported',
          'postgres_upgrade_required',
          'ssl_enforcement_required',
          'temporarily_unavailable',
        ],
        { default: undefined },
      ),
    }),
  ]),
  v1ListAllNetworkBansParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1ListAllNetworkBansEnrichedParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1DeleteNetworkBansParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1GetNetworkRestrictionsParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1PatchNetworkRestrictionsParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1UpdateNetworkRestrictionsParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1ReviewNetworkRestrictionsParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1GetPgsodiumConfigParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1UpdatePgsodiumConfigParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1GetPostgrestServiceConfigParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1UpdatePostgrestServiceConfigParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1GetProjectParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1DeleteAProjectParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1UpdateAProjectParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1ListAllSecretsParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1ListAllSecretsResponse200: t.Array(SecretResponseOutputSchema),
  v1BulkCreateSecretsParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1BulkDeleteSecretsParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1GetSslEnforcementConfigParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1UpdateSslEnforcementConfigParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1GenerateTypescriptTypesParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1GenerateTypescriptTypesQuery: t.Object({
    included_schemas: t.Optional(t.String({ example: 'public,auth', default: 'public' })),
  }),
  v1GetVanitySubdomainConfigParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1DeactivateVanitySubdomainConfigParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1CheckVanitySubdomainAvailabilityParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1ActivateVanitySubdomainConfigParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1UpgradePostgresVersionParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1GetPostgresUpgradeEligibilityParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1GetPostgresUpgradeStatusParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1GetPostgresUpgradeStatusQuery: t.Object({
    tracking_id: t.Optional(t.String({ example: '9f4d3a20-6b2e-4a7e-8c91-1d5f3e7a2b4c' })),
  }),
  v1GetReadonlyModeStatusParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1DisableReadonlyModeTemporarilyParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1SetupAReadReplicaParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1RemoveAReadReplicaParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1GetServicesHealthParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1GetServicesHealthQuery: t.Object({
    services: t.Union(
      [
        t.String({
          example: ['auth,db', 'auth'],
          description:
            'Comma-separated list of enums:\n\n- `auth`\n- `db`\n- `db_postgres_user`\n- `pooler`\n- `realtime`\n- `rest`\n- `storage`\n- `pg_bouncer`',
        }),
        t.Array(
          t.UnionEnum(
            [
              'auth',
              'db',
              'db_postgres_user',
              'pooler',
              'realtime',
              'rest',
              'storage',
              'pg_bouncer',
            ],
            { default: undefined },
          ),
          { example: ['{field}=auth&{field}=db', '{field}=auth'], description: 'Array of enums.' },
        ),
      ],
      { example: ['auth,db', 'auth'] },
    ),
    timeout_ms: t.Optional(t.Integer({ minimum: 0, maximum: 10000, example: 2000 })),
  }),
  v1GetServicesHealthResponse200: t.Array(V1ServiceHealthResponseOutputSchema),
  v1GetLegacySigningKeyParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1CreateLegacySigningKeyParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1GetProjectSigningKeysParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1CreateProjectSigningKeyParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1GetProjectSigningKeyParams: t.Object({
    id: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
      example: '33333333-3333-4333-8333-333333333333',
    }),
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1RemoveProjectSigningKeyParams: t.Object({
    id: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
      example: '33333333-3333-4333-8333-333333333333',
    }),
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1UpdateProjectSigningKeyParams: t.Object({
    id: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
      example: '33333333-3333-4333-8333-333333333333',
    }),
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1GetAuthServiceConfigParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1UpdateAuthServiceConfigParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1ListProjectTpaIntegrationsParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1ListProjectTpaIntegrationsResponse200: t.Array(ThirdPartyAuthOutputSchema),
  v1CreateProjectTpaIntegrationParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1GetProjectTpaIntegrationParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
    tpa_id: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
      example: '88888888-8888-4888-8888-888888888888',
    }),
  }),
  v1DeleteProjectTpaIntegrationParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
    tpa_id: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
      example: '88888888-8888-4888-8888-888888888888',
    }),
  }),
  v1PauseAProjectParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1RestartAProjectParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1ListAvailableRestoreVersionsParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1RestoreAProjectParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1CancelAProjectRestorationParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1ListProjectAddonsParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1ApplyProjectAddonParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1RemoveProjectAddonParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
    addon_variant: t.Union(
      [
        t.UnionEnum(
          [
            'ci_micro',
            'ci_small',
            'ci_medium',
            'ci_large',
            'ci_xlarge',
            'ci_2xlarge',
            'ci_4xlarge',
            'ci_8xlarge',
            'ci_12xlarge',
            'ci_16xlarge',
            'ci_24xlarge',
            'ci_24xlarge_optimized_cpu',
            'ci_24xlarge_optimized_memory',
            'ci_24xlarge_high_memory',
            'ci_48xlarge',
            'ci_48xlarge_optimized_cpu',
            'ci_48xlarge_optimized_memory',
            'ci_48xlarge_high_memory',
          ],
          { default: undefined },
        ),
        t.Literal('cd_default'),
        t.UnionEnum(['pitr_7', 'pitr_14', 'pitr_28'], { default: undefined }),
        t.Literal('ipv4_default'),
      ],
      { example: 'pitr_7' },
    ),
  }),
  v1GetProjectClaimTokenParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1CreateProjectClaimTokenParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1DeleteProjectClaimTokenParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1GetPerformanceAdvisorsParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1GetSecurityAdvisorsParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1GetSecurityAdvisorsQuery: t.Object({
    lint_type: t.Optional(t.Literal('sql', { example: 'sql' })),
  }),
  v1GetProjectLogsAllParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1GetProjectLogsParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1GetProjectLogsQuery: t.Object({
    sql: t.Optional(t.String({ example: 'select event_message from edge_logs limit 10' })),
    lql: t.Optional(t.String({ example: 's:event_message' })),
    iso_timestamp_start: t.Optional(t.Date({ example: '2025-03-01T00:00:00Z' })),
    iso_timestamp_end: t.Optional(t.Date({ example: '2025-03-01T23:59:59Z' })),
  }),
  v1PostProjectLogsParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1GetProjectUsageApiCountParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1GetProjectUsageApiCountQuery: t.Object({
    interval: t.Optional(
      t.UnionEnum(['15min', '30min', '1hr', '3hr', '1day', '3day', '7day'], {
        example: '1day',
        default: undefined,
      }),
    ),
  }),
  v1GetProjectUsageRequestCountParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1GetProjectFunctionCombinedStatsParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1GetProjectFunctionCombinedStatsQuery: t.Object({
    interval: t.UnionEnum(['15min', '1hr', '3hr', '1day'], { example: '1hr', default: undefined }),
    function_id: t.String({ example: '3c078cce-ad70-4148-9f37-4da362789053' }),
  }),
  v1ScrapeProjectMetricsParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1CreateLoginRoleParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1DeleteLoginRolesParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1ListMigrationHistoryParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1UpsertAMigrationParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1UpsertAMigrationHeaders: t.Object({ 'idempotency-key': t.Optional(t.String()) }),
  v1ApplyAMigrationParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1ApplyAMigrationHeaders: t.Object({ 'idempotency-key': t.Optional(t.String()) }),
  v1RollbackMigrationsParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1RollbackMigrationsQuery: t.Object({
    gte: t.String({ pattern: '^\\d+$', example: '20250312000000' }),
  }),
  v1GetAMigrationParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
    version: t.String({ pattern: '^\\d+$', example: '20250312000000' }),
  }),
  v1PatchAMigrationParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
    version: t.String({ pattern: '^\\d+$', example: '20250312000000' }),
  }),
  v1RunAQueryParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1ReadOnlyQueryParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1EnableDatabaseWebhookParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1GetDatabaseMetadataParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1UpdateDatabasePasswordParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1GetJitAccessParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1UpdateJitAccessParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1AuthorizeJitAccessParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1ListJitAccessParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1InviteExternalJitAccessParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1AcceptInviteExternalJitAccessParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1DeleteInviteExternalJitAccessParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
    invite_id: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
      example: '55555555-5555-4555-8555-555555555555',
    }),
  }),
  v1DeleteJitAccessParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
    user_id: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
      example: '55555555-5555-4555-8555-555555555555',
    }),
  }),
  v1GetDatabaseOpenapiParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1GetDatabaseOpenapiQuery: t.Object({ schema: t.Optional(t.String({ default: 'public' })) }),
  v1GetDatabaseOpenapiResponse200: t.Object({}),
  v1ListAllFunctionsParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1ListAllFunctionsResponse200: t.Array(FunctionResponseOutputSchema),
  v1BulkUpdateFunctionsParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1CreateAFunctionParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1CreateAFunctionQuery: t.Object({
    slug: t.Optional(t.String({ pattern: '^[A-Za-z0-9_-]+$', example: 'hello-world' })),
    name: t.Optional(t.String({ example: 'Hello World' })),
    verify_jwt: t.Optional(t.String({ example: true })),
    import_map: t.Optional(t.String({ example: false })),
    entrypoint_path: t.Optional(t.String({ example: 'index.ts' })),
    import_map_path: t.Optional(t.String({ example: 'import_map.json' })),
    ezbr_sha256: t.Optional(
      t.String({ example: '44c691990518d25498f0fd80cf6631ecf2b58eb9c5eb2a087dd1688f2904dac7' }),
    ),
  }),
  v1DeleteAllFunctionsParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1DeployAFunctionParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1DeployAFunctionQuery: t.Object({
    slug: t.Optional(t.String({ pattern: '^[A-Za-z][A-Za-z0-9_-]*$', example: 'hello-world' })),
    bundleOnly: t.Optional(t.String({ example: false })),
  }),
  v1DeployAFunctionBody: t.Form(
    {
      file: t.Files(),
      metadata: t.Form({
        entrypoint_path: t.String(),
        import_map_path: t.Optional(t.String()),
        static_patterns: t.Optional(t.ArrayQuery(t.String())),
        verify_jwt: t.Optional(t.BooleanString()),
        name: t.Optional(t.String()),
      }),
    },
    {
      example: {
        file: ['./supabase/functions/hello-world/index.ts'],
        metadata: { entrypoint_path: 'index.ts', verify_jwt: true, name: 'Hello World' },
      },
    },
  ),
  v1GetAFunctionParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
    function_slug: t.String({ pattern: '^[A-Za-z0-9_-]+$', example: 'hello-world' }),
  }),
  v1DeleteAFunctionParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
    function_slug: t.String({ pattern: '^[A-Za-z0-9_-]+$', example: 'hello-world' }),
  }),
  v1UpdateAFunctionParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
    function_slug: t.String({ pattern: '^[A-Za-z0-9_-]+$', example: 'hello-world' }),
  }),
  v1UpdateAFunctionQuery: t.Object({
    slug: t.Optional(t.String({ pattern: '^[A-Za-z0-9_-]+$', example: 'hello-world' })),
    name: t.Optional(t.String({ example: 'Hello World' })),
    verify_jwt: t.Optional(t.String({ example: true })),
    import_map: t.Optional(t.String({ example: false })),
    entrypoint_path: t.Optional(t.String({ example: 'index.ts' })),
    import_map_path: t.Optional(t.String({ example: 'import_map.json' })),
    ezbr_sha256: t.Optional(
      t.String({ example: '44c691990518d25498f0fd80cf6631ecf2b58eb9c5eb2a087dd1688f2904dac7' }),
    ),
  }),
  v1GetAFunctionBodyParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
    function_slug: t.String({ pattern: '^[A-Za-z0-9_-]+$', example: 'hello-world' }),
  }),
  v1ListAllBucketsParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1ListAllBucketsResponse200: t.Array(V1StorageBucketResponseOutputSchema),
  v1GetDatabaseDiskParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1ModifyDatabaseDiskParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1GetDiskUtilizationParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1GetProjectDiskAutoscaleConfigParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1GetStorageConfigParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1UpdateStorageConfigParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1GetProjectPgbouncerConfigParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1GetPoolerConfigParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1GetPoolerConfigResponse200: t.Array(SupavisorConfigResponseOutputSchema),
  v1UpdatePoolerConfigParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1GetPostgresConfigParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1UpdatePostgresConfigParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1PatchPostgresConfigParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1GetRealtimeConfigParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1UpdateRealtimeConfigParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1ShutdownRealtimeParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1ListAllSsoProviderParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1CreateASsoProviderParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1GetASsoProviderParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
    provider_id: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
      example: '77777777-7777-4777-8777-777777777777',
    }),
  }),
  v1UpdateASsoProviderParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
    provider_id: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
      example: '77777777-7777-4777-8777-777777777777',
    }),
  }),
  v1DeleteASsoProviderParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
    provider_id: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
      example: '77777777-7777-4777-8777-777777777777',
    }),
  }),
  v1ListAllBackupsParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1RestorePitrBackupParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1GetRestorePointParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1GetRestorePointQuery: t.Object({ name: t.Optional(t.String({ maxLength: 20 })) }),
  v1CreateRestorePointParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1RestorePhysicalBackupParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1GetBackupScheduleParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1UpdateBackupScheduleParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1UndoParams: t.Object({
    ref: t.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      example: 'abcdefghijklmnopqrst',
    }),
  }),
  v1GetOrganizationEntitlementsParams: t.Object({
    slug: t.String({ pattern: '^[\\w-]+$', example: 'tsrqponmlkjihgfedcba' }),
  }),
  v1ListOrganizationMembersParams: t.Object({
    slug: t.String({ pattern: '^[\\w-]+$', example: 'tsrqponmlkjihgfedcba' }),
  }),
  v1ListOrganizationMembersResponse200: t.Array(V1OrganizationMemberResponseOutputSchema),
  v1GetAnOrganizationParams: t.Object({
    slug: t.String({ pattern: '^[\\w-]+$', example: 'tsrqponmlkjihgfedcba' }),
  }),
  v1GetOrganizationProjectClaimParams: t.Object({
    slug: t.String({ pattern: '^[\\w-]+$', example: 'tsrqponmlkjihgfedcba' }),
    token: t.String({ example: '0123456789abcdef0123456789abcdef01234567' }),
  }),
  v1ClaimProjectForOrganizationParams: t.Object({
    slug: t.String({ pattern: '^[\\w-]+$', example: 'tsrqponmlkjihgfedcba' }),
    token: t.String({ example: '0123456789abcdef0123456789abcdef01234567' }),
  }),
  v1GetAllProjectsForOrganizationParams: t.Object({
    slug: t.String({ pattern: '^[\\w-]+$', example: 'tsrqponmlkjihgfedcba' }),
  }),
  v1GetAllProjectsForOrganizationQuery: t.Object({
    offset: t.Optional(
      t.Integer({ minimum: 0, maximum: 9007199254740991, example: 0, default: 0 }),
    ),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, example: 20, default: 100 })),
    search: t.Optional(t.String({ example: 'acme' })),
    sort: t.Optional(
      t.UnionEnum(['name_asc', 'name_desc', 'created_asc', 'created_desc'], {
        example: 'created_desc',
        default: 'name_asc',
      }),
    ),
    statuses: t.Optional(t.String({ example: 'ACTIVE_HEALTHY,INACTIVE' })),
  }),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }

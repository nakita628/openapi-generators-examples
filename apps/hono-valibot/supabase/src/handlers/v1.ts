import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  UpdateBranchBodySchema,
  BranchActionBodySchema,
  V1CreateProjectBodySchema,
  CreateOrganizationV1Schema,
  OAuthTokenBodySchema,
  OAuthRevokeTokenBodySchema,
  UpdateRunStatusBodySchema,
  CreateApiKeyBodySchema,
  UpdateApiKeyBodySchema,
  CreateBranchBodySchema,
  UpdateCustomHostnameBodySchema,
  JitAccessRequestRequestSchema,
  RemoveNetworkBanRequestSchema,
  NetworkRestrictionsRequestSchema,
  NetworkRestrictionsPatchRequestSchema,
  NetworkRestrictionsReviewRequestSchema,
  UpdatePgsodiumConfigBodySchema,
  V1UpdatePostgrestConfigBodySchema,
  V1UpdateProjectBodySchema,
  CreateSecretBodySchema,
  DeleteSecretsBodySchema,
  SslEnforcementRequestSchema,
  VanitySubdomainBodySchema,
  UpgradeDatabaseBodySchema,
  SetUpReadReplicaBodySchema,
  RemoveReadReplicaBodySchema,
  CreateSigningKeyBodySchema,
  UpdateSigningKeyBodySchema,
  UpdateAuthConfigBodySchema,
  CreateThirdPartyAuthBodySchema,
  ApplyProjectAddonBodySchema,
  V1PostProjectLogsBodySchema,
  CreateRoleBodySchema,
  V1CreateMigrationBodySchema,
  V1UpsertMigrationBodySchema,
  V1PatchMigrationBodySchema,
  V1RunQueryBodySchema,
  V1ReadOnlyQueryBodySchema,
  V1UpdatePasswordBodySchema,
  AuthorizeJitAccessBodySchema,
  UpdateJitAccessBodySchema,
  InviteExternalUserJitAccessBodySchema,
  AcceptInviteExternalUserJitAccessBodySchema,
  V1CreateFunctionBodySchema,
  BulkUpdateFunctionBodySchema,
  V1UpdateFunctionBodyJsonSchema,
  DiskRequestBodySchema,
  UpdateStorageConfigBodySchema,
  UpdateSupavisorConfigBodySchema,
  UpdatePostgresConfigBodySchema,
  UpdateRealtimeConfigBodySchema,
  CreateProviderBodySchema,
  UpdateProviderBodySchema,
  V1RestorePitrBodySchema,
  V1RestorePointPostBodySchema,
  V1RestoreBackupBodySchema,
  V1UpdateBackupScheduleBodySchema,
  V1UndoBodySchema,
} from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/branches/:branch_id_or_ref',
    sValidator(
      'param',
      v.object({
        branch_id_or_ref: v.pipe(
          v.union([
            v.pipe(
              v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
              v.description('Project ref'),
              v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
            ),
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.metadata({ deprecated: true }),
            ),
          ]),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/branches/:branch_id_or_ref',
    sValidator(
      'param',
      v.object({
        branch_id_or_ref: v.pipe(
          v.union([
            v.pipe(
              v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
              v.description('Project ref'),
              v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
            ),
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.metadata({ deprecated: true }),
            ),
          ]),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(v.object({ force: v.pipe(v.string(), v.metadata({ examples: [false] })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/branches/:branch_id_or_ref',
    sValidator(
      'param',
      v.object({
        branch_id_or_ref: v.pipe(
          v.union([
            v.pipe(
              v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
              v.description('Project ref'),
              v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
            ),
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.metadata({ deprecated: true }),
            ),
          ]),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    sValidator('json', UpdateBranchBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/branches/:branch_id_or_ref/push',
    sValidator(
      'param',
      v.object({
        branch_id_or_ref: v.pipe(
          v.union([
            v.pipe(
              v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
              v.description('Project ref'),
              v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
            ),
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.metadata({ deprecated: true }),
            ),
          ]),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    sValidator('json', BranchActionBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/branches/:branch_id_or_ref/merge',
    sValidator(
      'param',
      v.object({
        branch_id_or_ref: v.pipe(
          v.union([
            v.pipe(
              v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
              v.description('Project ref'),
              v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
            ),
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.metadata({ deprecated: true }),
            ),
          ]),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    sValidator('json', BranchActionBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/branches/:branch_id_or_ref/reset',
    sValidator(
      'param',
      v.object({
        branch_id_or_ref: v.pipe(
          v.union([
            v.pipe(
              v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
              v.description('Project ref'),
              v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
            ),
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.metadata({ deprecated: true }),
            ),
          ]),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    sValidator('json', BranchActionBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/branches/:branch_id_or_ref/restore',
    sValidator(
      'param',
      v.object({
        branch_id_or_ref: v.pipe(
          v.union([
            v.pipe(
              v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
              v.description('Project ref'),
              v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
            ),
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.metadata({ deprecated: true }),
            ),
          ]),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/branches/:branch_id_or_ref/diff',
    sValidator(
      'param',
      v.object({
        branch_id_or_ref: v.pipe(
          v.union([
            v.pipe(
              v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
              v.description('Project ref'),
              v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
            ),
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.metadata({ deprecated: true }),
            ),
          ]),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          included_schemas: v.pipe(v.string(), v.metadata({ examples: ['public,auth'] })),
          pgdelta: v.pipe(v.string(), v.metadata({ examples: ['true'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/projects', (c) => { throw new Error('Not implemented') })
  .post('/v1/projects', sValidator('json', V1CreateProjectBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/projects/available-regions',
    sValidator(
      'query',
      v.object({
        organization_slug: v.pipe(v.string(), v.metadata({ examples: ['tsrqponmlkjihgfedcba'] })),
        continent: v.optional(
          v.pipe(
            v.picklist(['NA', 'SA', 'EU', 'AF', 'AS', 'OC', 'AN']),
            v.metadata({ examples: ['NA'] }),
          ),
        ),
        desired_instance_size: v.optional(
          v.picklist([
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
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/organizations', (c) => { throw new Error('Not implemented') })
  .post('/v1/organizations', sValidator('json', CreateOrganizationV1Schema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/oauth/authorize',
    sValidator(
      'query',
      v.object({
        client_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['66666666-6666-4666-8666-666666666666'] }),
        ),
        response_type: v.pipe(
          v.picklist(['code', 'token', 'id_token token']),
          v.metadata({ examples: ['code'] }),
        ),
        redirect_uri: v.pipe(
          v.string(),
          v.metadata({ examples: ['https://app.acme.com/auth/callback'] }),
        ),
        scope: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['projects:read projects:write'] })),
        ),
        state: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['st_9f4d3a206b2e4a7e8c91'] })),
        ),
        response_mode: v.optional(v.pipe(v.string(), v.metadata({ examples: ['query'] }))),
        code_challenge: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ examples: ['Z_P4EKbGwIkA01e3Y5fp4tMCvn_Ae5nUw7qY7XwkTrQ'] }),
          ),
        ),
        code_challenge_method: v.optional(
          v.pipe(v.picklist(['plain', 'sha256', 'S256']), v.metadata({ examples: ['S256'] })),
        ),
        organization_slug: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[\w-]+$/)),
            v.metadata({ examples: ['tsrqponmlkjihgfedcba'] }),
          ),
        ),
        project_ref: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
            v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
          ),
        ),
        target_flow: v.optional(v.string()),
        resource: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.metadata({ examples: ['https://mcp.supabase.com/projects'] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/oauth/token', sValidator('form', OAuthTokenBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/oauth/revoke', sValidator('json', OAuthRevokeTokenBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/oauth/authorize/project-claim',
    sValidator(
      'query',
      v.object({
        project_ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
        client_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['66666666-6666-4666-8666-666666666666'] }),
        ),
        response_type: v.pipe(
          v.picklist(['code', 'token', 'id_token token']),
          v.metadata({ examples: ['code'] }),
        ),
        redirect_uri: v.pipe(
          v.string(),
          v.metadata({ examples: ['https://app.acme.com/auth/callback'] }),
        ),
        state: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['st_9f4d3a206b2e4a7e8c91'] })),
        ),
        response_mode: v.optional(v.pipe(v.string(), v.metadata({ examples: ['query'] }))),
        code_challenge: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ examples: ['Z_P4EKbGwIkA01e3Y5fp4tMCvn_Ae5nUw7qY7XwkTrQ'] }),
          ),
        ),
        code_challenge_method: v.optional(
          v.pipe(v.picklist(['plain', 'sha256', 'S256']), v.metadata({ examples: ['S256'] })),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/snippets',
    sValidator(
      'query',
      v.partial(
        v.object({
          project_ref: v.pipe(
            v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
            v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
          ),
          cursor: v.string(),
          limit: v.string(),
          sort_by: v.picklist(['name', 'inserted_at']),
          sort_order: v.picklist(['asc', 'desc']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/snippets/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['44444444-4444-4444-8444-444444444444'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/profile', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/projects/:ref/actions',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(0),
            ),
            v.metadata({ examples: [0] }),
          ),
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 10 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(10),
            ),
            v.metadata({ examples: [20] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/v1/projects/:ref/actions',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/actions/:run_id',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
        run_id: v.pipe(v.string(), v.metadata({ examples: ['run_01hq3q9m7y5q7e4a7x2c8m1p4n'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:ref/actions/:run_id/status',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
        run_id: v.pipe(v.string(), v.metadata({ examples: ['run_01hq3q9m7y5q7e4a7x2c8m1p4n'] })),
      }),
    ),
    sValidator('json', UpdateRunStatusBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/actions/:run_id/logs',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
        run_id: v.pipe(v.string(), v.metadata({ examples: ['run_01hq3q9m7y5q7e4a7x2c8m1p4n'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/api-keys',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(v.object({ reveal: v.pipe(v.string(), v.metadata({ examples: ['true'] })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/api-keys',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(v.object({ reveal: v.pipe(v.string(), v.metadata({ examples: ['true'] })) })),
    ),
    sValidator('json', CreateApiKeyBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/api-keys/legacy',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/projects/:ref/api-keys/legacy',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({ enabled: v.pipe(v.string(), v.metadata({ examples: ['true'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/api-keys/:id',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['22222222-2222-4222-8222-222222222222'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(v.object({ reveal: v.pipe(v.string(), v.metadata({ examples: ['true'] })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref/api-keys/:id',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['22222222-2222-4222-8222-222222222222'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          reveal: v.pipe(v.string(), v.metadata({ examples: [true] })),
          was_compromised: v.pipe(v.string(), v.metadata({ examples: [false] })),
          reason: v.pipe(v.string(), v.metadata({ examples: ['rotating_key'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:ref/api-keys/:id',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['22222222-2222-4222-8222-222222222222'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(v.object({ reveal: v.pipe(v.string(), v.metadata({ examples: ['true'] })) })),
    ),
    sValidator('json', UpdateApiKeyBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/branches',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/branches',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    sValidator('json', CreateBranchBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref/branches',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/branches/:name',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
        name: v.pipe(v.string(), v.metadata({ examples: ['preview-login-page'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/custom-hostname',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref/custom-hostname',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ remove_addon: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/custom-hostname/initialize',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    sValidator('json', UpdateCustomHostnameBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/custom-hostname/reverify',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/custom-hostname/activate',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/jit-access',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/projects/:ref/jit-access',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    sValidator('json', JitAccessRequestRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/network-bans/retrieve',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/network-bans/retrieve/enriched',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref/network-bans',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    sValidator('json', RemoveNetworkBanRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/network-restrictions',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:ref/network-restrictions',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    sValidator('json', NetworkRestrictionsPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/network-restrictions/apply',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    sValidator('json', NetworkRestrictionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/network-restrictions/review',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    sValidator('json', NetworkRestrictionsReviewRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/pgsodium',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/projects/:ref/pgsodium',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    sValidator('json', UpdatePgsodiumConfigBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/postgrest',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:ref/postgrest',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    sValidator('json', V1UpdatePostgrestConfigBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:ref',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    sValidator('json', V1UpdateProjectBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/secrets',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/secrets',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    sValidator('json', CreateSecretBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref/secrets',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    sValidator('json', DeleteSecretsBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/ssl-enforcement',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/projects/:ref/ssl-enforcement',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    sValidator('json', SslEnforcementRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/types/typescript',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        included_schemas: v.pipe(
          v.optional(v.string(), 'public'),
          v.metadata({ examples: ['public,auth'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/vanity-subdomain',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref/vanity-subdomain',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/vanity-subdomain/check-availability',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    sValidator('json', VanitySubdomainBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/vanity-subdomain/activate',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    sValidator('json', VanitySubdomainBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/upgrade',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    sValidator('json', UpgradeDatabaseBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/upgrade/eligibility',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/upgrade/status',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          tracking_id: v.pipe(
            v.string(),
            v.metadata({ examples: ['9f4d3a20-6b2e-4a7e-8c91-1d5f3e7a2b4c'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/readonly',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/readonly/temporary-disable',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/read-replicas/setup',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    sValidator('json', SetUpReadReplicaBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/read-replicas/remove',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    sValidator('json', RemoveReadReplicaBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/health',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        services: v.pipe(
          v.union([
            v.pipe(
              v.string(),
              v.description(
                'Comma-separated list of enums:\n\n- `auth`\n- `db`\n- `db_postgres_user`\n- `pooler`\n- `realtime`\n- `rest`\n- `storage`\n- `pg_bouncer`',
              ),
              v.metadata({ examples: [['auth,db', 'auth']] }),
            ),
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.picklist([
                    'auth',
                    'db',
                    'db_postgres_user',
                    'pooler',
                    'realtime',
                    'rest',
                    'storage',
                    'pg_bouncer',
                  ]),
                ),
              ),
              v.description('Array of enums.'),
              v.metadata({ examples: [['{field}=auth&{field}=db', '{field}=auth']] }),
            ),
          ]),
          v.metadata({ examples: [['auth,db', 'auth']] }),
        ),
        timeout_ms: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 10000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(10000),
            ),
            v.metadata({ examples: [2000] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/config/auth/signing-keys/legacy',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/config/auth/signing-keys/legacy',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/config/auth/signing-keys',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/config/auth/signing-keys',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    sValidator('json', CreateSigningKeyBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/config/auth/signing-keys/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['33333333-3333-4333-8333-333333333333'] }),
        ),
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref/config/auth/signing-keys/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['33333333-3333-4333-8333-333333333333'] }),
        ),
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:ref/config/auth/signing-keys/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['33333333-3333-4333-8333-333333333333'] }),
        ),
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    sValidator('json', UpdateSigningKeyBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/config/auth',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:ref/config/auth',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    sValidator('json', UpdateAuthConfigBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/config/auth/third-party-auth',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/config/auth/third-party-auth',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    sValidator('json', CreateThirdPartyAuthBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/config/auth/third-party-auth/:tpa_id',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
        tpa_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['88888888-8888-4888-8888-888888888888'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref/config/auth/third-party-auth/:tpa_id',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
        tpa_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['88888888-8888-4888-8888-888888888888'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/pause',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/restart',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/restore',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/restore',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/restore/cancel',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/billing/addons',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:ref/billing/addons',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    sValidator('json', ApplyProjectAddonBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref/billing/addons/:addon_variant',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
        addon_variant: v.pipe(
          v.union([
            v.picklist([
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
            ]),
            v.literal('cd_default'),
            v.picklist(['pitr_7', 'pitr_14', 'pitr_28']),
            v.literal('ipv4_default'),
          ]),
          v.metadata({ examples: ['pitr_7'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/claim-token',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/claim-token',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref/claim-token',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/advisors/performance',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/advisors/security',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({ lint_type: v.pipe(v.literal('sql'), v.metadata({ examples: ['sql'] })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/analytics/endpoints/logs.all',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/analytics/endpoints/logs',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          sql: v.pipe(
            v.string(),
            v.metadata({ examples: ['select event_message from edge_logs limit 10'] }),
          ),
          lql: v.pipe(v.string(), v.metadata({ examples: ['s:event_message'] })),
          iso_timestamp_start: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
              ),
            ),
            v.metadata({ examples: ['2025-03-01T00:00:00Z'] }),
          ),
          iso_timestamp_end: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
              ),
            ),
            v.metadata({ examples: ['2025-03-01T23:59:59Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/analytics/endpoints/logs',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    sValidator('json', V1PostProjectLogsBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/analytics/endpoints/usage.api-counts',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          interval: v.pipe(
            v.picklist(['15min', '30min', '1hr', '3hr', '1day', '3day', '7day']),
            v.metadata({ examples: ['1day'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/analytics/endpoints/usage.api-requests-count',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/analytics/endpoints/functions.combined-stats',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        interval: v.pipe(
          v.picklist(['15min', '1hr', '3hr', '1day']),
          v.metadata({ examples: ['1hr'] }),
        ),
        function_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['3c078cce-ad70-4148-9f37-4da362789053'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/analytics/endpoints/metrics',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/cli/login-role',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    sValidator('json', CreateRoleBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref/cli/login-role',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/database/migrations',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/projects/:ref/database/migrations',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
    sValidator('json', V1UpsertMigrationBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/database/migrations',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
    sValidator('json', V1CreateMigrationBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref/database/migrations',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        gte: v.pipe(
          v.pipe(v.string(), v.regex(/^\d+$/)),
          v.metadata({ examples: ['20250312000000'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/database/migrations/:version',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
        version: v.pipe(
          v.pipe(v.string(), v.regex(/^\d+$/)),
          v.metadata({ examples: ['20250312000000'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:ref/database/migrations/:version',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
        version: v.pipe(
          v.pipe(v.string(), v.regex(/^\d+$/)),
          v.metadata({ examples: ['20250312000000'] }),
        ),
      }),
    ),
    sValidator('json', V1PatchMigrationBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/database/query',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    sValidator('json', V1RunQueryBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/database/query/read-only',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    sValidator('json', V1ReadOnlyQueryBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/database/webhooks/enable',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/database/context',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:ref/database/password',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    sValidator('json', V1UpdatePasswordBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/database/jit',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/projects/:ref/database/jit',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    sValidator('json', UpdateJitAccessBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/database/jit',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    sValidator('json', AuthorizeJitAccessBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/database/jit/list',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/database/jit/invite',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    sValidator('json', InviteExternalUserJitAccessBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/database/jit/invite/accept',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    sValidator('json', AcceptInviteExternalUserJitAccessBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref/database/jit/invite/:invite_id',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
        invite_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['55555555-5555-4555-8555-555555555555'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref/database/jit/:user_id',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['55555555-5555-4555-8555-555555555555'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/database/openapi',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    sValidator('query', v.object({ schema: v.optional(v.string(), 'public') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/functions',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/projects/:ref/functions',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    sValidator('json', BulkUpdateFunctionBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/functions',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          slug: v.pipe(
            v.pipe(v.string(), v.regex(/^[A-Za-z0-9_-]+$/)),
            v.metadata({ examples: ['hello-world'] }),
          ),
          name: v.pipe(v.string(), v.metadata({ examples: ['Hello World'] })),
          verify_jwt: v.pipe(v.string(), v.metadata({ examples: [true] })),
          import_map: v.pipe(v.string(), v.metadata({ examples: [false] })),
          entrypoint_path: v.pipe(v.string(), v.metadata({ examples: ['index.ts'] })),
          import_map_path: v.pipe(v.string(), v.metadata({ examples: ['import_map.json'] })),
          ezbr_sha256: v.pipe(
            v.string(),
            v.metadata({
              examples: ['44c691990518d25498f0fd80cf6631ecf2b58eb9c5eb2a087dd1688f2904dac7'],
            }),
          ),
        }),
      ),
    ),
    sValidator('json', V1CreateFunctionBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref/functions',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/functions/deploy',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          slug: v.pipe(
            v.pipe(v.string(), v.regex(/^[A-Za-z][A-Za-z0-9_-]*$/)),
            v.metadata({ examples: ['hello-world'] }),
          ),
          bundleOnly: v.pipe(v.string(), v.metadata({ examples: [false] })),
        }),
      ),
    ),
    sValidator(
      'form',
      v.pipe(
        v.object({
          file: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.file()),
          ),
          metadata: v.object({
            entrypoint_path: v.string(),
            import_map_path: v.optional(v.string()),
            static_patterns: v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ),
            verify_jwt: v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            name: v.optional(v.string()),
          }),
        }),
        v.metadata({
          examples: [
            {
              file: ['./supabase/functions/hello-world/index.ts'],
              metadata: { entrypoint_path: 'index.ts', verify_jwt: true, name: 'Hello World' },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/functions/:function_slug',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
        function_slug: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Za-z0-9_-]+$/)),
          v.metadata({ examples: ['hello-world'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref/functions/:function_slug',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
        function_slug: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Za-z0-9_-]+$/)),
          v.metadata({ examples: ['hello-world'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:ref/functions/:function_slug',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
        function_slug: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Za-z0-9_-]+$/)),
          v.metadata({ examples: ['hello-world'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          slug: v.pipe(
            v.pipe(v.string(), v.regex(/^[A-Za-z0-9_-]+$/)),
            v.metadata({ examples: ['hello-world'] }),
          ),
          name: v.pipe(v.string(), v.metadata({ examples: ['Hello World'] })),
          verify_jwt: v.pipe(v.string(), v.metadata({ examples: [true] })),
          import_map: v.pipe(v.string(), v.metadata({ examples: [false] })),
          entrypoint_path: v.pipe(v.string(), v.metadata({ examples: ['index.ts'] })),
          import_map_path: v.pipe(v.string(), v.metadata({ examples: ['import_map.json'] })),
          ezbr_sha256: v.pipe(
            v.string(),
            v.metadata({
              examples: ['44c691990518d25498f0fd80cf6631ecf2b58eb9c5eb2a087dd1688f2904dac7'],
            }),
          ),
        }),
      ),
    ),
    sValidator('json', V1UpdateFunctionBodyJsonSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/functions/:function_slug/body',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
        function_slug: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Za-z0-9_-]+$/)),
          v.metadata({ examples: ['hello-world'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/storage/buckets',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/config/disk',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/config/disk',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    sValidator('json', DiskRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/config/disk/util',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/config/disk/autoscale',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/config/storage',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:ref/config/storage',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    sValidator('json', UpdateStorageConfigBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/config/database/pgbouncer',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/config/database/pooler',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:ref/config/database/pooler',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    sValidator('json', UpdateSupavisorConfigBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/config/database/postgres',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/projects/:ref/config/database/postgres',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    sValidator('json', UpdatePostgresConfigBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:ref/config/database/postgres',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    sValidator('json', UpdatePostgresConfigBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/config/realtime',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:ref/config/realtime',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    sValidator('json', UpdateRealtimeConfigBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/config/realtime/shutdown',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/config/auth/sso/providers',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/config/auth/sso/providers',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    sValidator('json', CreateProviderBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/config/auth/sso/providers/:provider_id',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
        provider_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['77777777-7777-4777-8777-777777777777'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/projects/:ref/config/auth/sso/providers/:provider_id',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
        provider_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['77777777-7777-4777-8777-777777777777'] }),
        ),
      }),
    ),
    sValidator('json', UpdateProviderBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref/config/auth/sso/providers/:provider_id',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
        provider_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['77777777-7777-4777-8777-777777777777'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/database/backups',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/database/backups/restore-pitr',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    sValidator('json', V1RestorePitrBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/database/backups/restore-point',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ name: v.pipe(v.string(), v.maxCodePoints(20)) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/database/backups/restore-point',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    sValidator('json', V1RestorePointPostBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/database/backups/restore',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    sValidator('json', V1RestoreBackupBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/database/backups/schedule',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:ref/database/backups/schedule',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    sValidator('json', V1UpdateBackupScheduleBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/database/backups/undo',
    sValidator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    sValidator('json', V1UndoBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:slug/entitlements',
    sValidator(
      'param',
      v.object({
        slug: v.pipe(
          v.pipe(v.string(), v.regex(/^[\w-]+$/)),
          v.metadata({ examples: ['tsrqponmlkjihgfedcba'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:slug/members',
    sValidator(
      'param',
      v.object({
        slug: v.pipe(
          v.pipe(v.string(), v.regex(/^[\w-]+$/)),
          v.metadata({ examples: ['tsrqponmlkjihgfedcba'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:slug',
    sValidator(
      'param',
      v.object({
        slug: v.pipe(
          v.pipe(v.string(), v.regex(/^[\w-]+$/)),
          v.metadata({ examples: ['tsrqponmlkjihgfedcba'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:slug/project-claim/:token',
    sValidator(
      'param',
      v.object({
        slug: v.pipe(
          v.pipe(v.string(), v.regex(/^[\w-]+$/)),
          v.metadata({ examples: ['tsrqponmlkjihgfedcba'] }),
        ),
        token: v.pipe(
          v.string(),
          v.metadata({ examples: ['0123456789abcdef0123456789abcdef01234567'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:slug/project-claim/:token',
    sValidator(
      'param',
      v.object({
        slug: v.pipe(
          v.pipe(v.string(), v.regex(/^[\w-]+$/)),
          v.metadata({ examples: ['tsrqponmlkjihgfedcba'] }),
        ),
        token: v.pipe(
          v.string(),
          v.metadata({ examples: ['0123456789abcdef0123456789abcdef01234567'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:slug/projects',
    sValidator(
      'param',
      v.object({
        slug: v.pipe(
          v.pipe(v.string(), v.regex(/^[\w-]+$/)),
          v.metadata({ examples: ['tsrqponmlkjihgfedcba'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 9007199254740991 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(9007199254740991),
            ),
            '0',
          ),
          v.metadata({ examples: [0], default: 0 }),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ examples: [20], default: 100 }),
        ),
        search: v.optional(v.pipe(v.string(), v.metadata({ examples: ['acme'] }))),
        sort: v.pipe(
          v.optional(
            v.picklist(['name_asc', 'name_desc', 'created_asc', 'created_desc']),
            'name_asc',
          ),
          v.metadata({ examples: ['created_desc'] }),
        ),
        statuses: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['ACTIVE_HEALTHY,INACTIVE'] })),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

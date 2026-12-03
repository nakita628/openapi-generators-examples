import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        branch_id_or_ref: z
          .union([
            z
              .string()
              .regex(/^[a-z]+$/)
              .length(20)
              .meta({ description: 'Project ref', examples: ['abcdefghijklmnopqrst'] }),
            z
              .uuid()
              .regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              )
              .meta({ deprecated: true }),
          ])
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/branches/:branch_id_or_ref',
    sValidator(
      'param',
      z.object({
        branch_id_or_ref: z
          .union([
            z
              .string()
              .regex(/^[a-z]+$/)
              .length(20)
              .meta({ description: 'Project ref', examples: ['abcdefghijklmnopqrst'] }),
            z
              .uuid()
              .regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              )
              .meta({ deprecated: true }),
          ])
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        force: z
          .string()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/branches/:branch_id_or_ref',
    sValidator(
      'param',
      z.object({
        branch_id_or_ref: z
          .union([
            z
              .string()
              .regex(/^[a-z]+$/)
              .length(20)
              .meta({ description: 'Project ref', examples: ['abcdefghijklmnopqrst'] }),
            z
              .uuid()
              .regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              )
              .meta({ deprecated: true }),
          ])
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    sValidator('json', UpdateBranchBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/branches/:branch_id_or_ref/push',
    sValidator(
      'param',
      z.object({
        branch_id_or_ref: z
          .union([
            z
              .string()
              .regex(/^[a-z]+$/)
              .length(20)
              .meta({ description: 'Project ref', examples: ['abcdefghijklmnopqrst'] }),
            z
              .uuid()
              .regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              )
              .meta({ deprecated: true }),
          ])
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    sValidator('json', BranchActionBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/branches/:branch_id_or_ref/merge',
    sValidator(
      'param',
      z.object({
        branch_id_or_ref: z
          .union([
            z
              .string()
              .regex(/^[a-z]+$/)
              .length(20)
              .meta({ description: 'Project ref', examples: ['abcdefghijklmnopqrst'] }),
            z
              .uuid()
              .regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              )
              .meta({ deprecated: true }),
          ])
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    sValidator('json', BranchActionBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/branches/:branch_id_or_ref/reset',
    sValidator(
      'param',
      z.object({
        branch_id_or_ref: z
          .union([
            z
              .string()
              .regex(/^[a-z]+$/)
              .length(20)
              .meta({ description: 'Project ref', examples: ['abcdefghijklmnopqrst'] }),
            z
              .uuid()
              .regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              )
              .meta({ deprecated: true }),
          ])
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    sValidator('json', BranchActionBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/branches/:branch_id_or_ref/restore',
    sValidator(
      'param',
      z.object({
        branch_id_or_ref: z
          .union([
            z
              .string()
              .regex(/^[a-z]+$/)
              .length(20)
              .meta({ description: 'Project ref', examples: ['abcdefghijklmnopqrst'] }),
            z
              .uuid()
              .regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              )
              .meta({ deprecated: true }),
          ])
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/branches/:branch_id_or_ref/diff',
    sValidator(
      'param',
      z.object({
        branch_id_or_ref: z
          .union([
            z
              .string()
              .regex(/^[a-z]+$/)
              .length(20)
              .meta({ description: 'Project ref', examples: ['abcdefghijklmnopqrst'] }),
            z
              .uuid()
              .regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              )
              .meta({ deprecated: true }),
          ])
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        included_schemas: z
          .string()
          .meta({ examples: ['public,auth'] })
          .exactOptional(),
        pgdelta: z
          .string()
          .meta({ examples: ['true'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/projects', (c) => { throw new Error('Not implemented') })
  .post('/v1/projects', sValidator('json', V1CreateProjectBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/projects/available-regions',
    sValidator(
      'query',
      z.object({
        organization_slug: z.string().meta({ examples: ['tsrqponmlkjihgfedcba'] }),
        continent: z
          .enum(['NA', 'SA', 'EU', 'AF', 'AS', 'OC', 'AN'])
          .meta({ examples: ['NA'] })
          .exactOptional(),
        desired_instance_size: z
          .enum([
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
          ])
          .exactOptional(),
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
      z.object({
        client_id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          )
          .meta({ examples: ['66666666-6666-4666-8666-666666666666'] }),
        response_type: z.enum(['code', 'token', 'id_token token']).meta({ examples: ['code'] }),
        redirect_uri: z.string().meta({ examples: ['https://app.acme.com/auth/callback'] }),
        scope: z
          .string()
          .meta({ examples: ['projects:read projects:write'] })
          .exactOptional(),
        state: z
          .string()
          .meta({ examples: ['st_9f4d3a206b2e4a7e8c91'] })
          .exactOptional(),
        response_mode: z
          .string()
          .meta({ examples: ['query'] })
          .exactOptional(),
        code_challenge: z
          .string()
          .meta({ examples: ['Z_P4EKbGwIkA01e3Y5fp4tMCvn_Ae5nUw7qY7XwkTrQ'] })
          .exactOptional(),
        code_challenge_method: z
          .enum(['plain', 'sha256', 'S256'])
          .meta({ examples: ['S256'] })
          .exactOptional(),
        organization_slug: z
          .string()
          .regex(/^[\w-]+$/)
          .meta({ examples: ['tsrqponmlkjihgfedcba'] })
          .exactOptional(),
        project_ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] })
          .exactOptional(),
        target_flow: z.string().exactOptional(),
        resource: z
          .url()
          .meta({ examples: ['https://mcp.supabase.com/projects'] })
          .exactOptional(),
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
      z.object({
        project_ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
        client_id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          )
          .meta({ examples: ['66666666-6666-4666-8666-666666666666'] }),
        response_type: z.enum(['code', 'token', 'id_token token']).meta({ examples: ['code'] }),
        redirect_uri: z.string().meta({ examples: ['https://app.acme.com/auth/callback'] }),
        state: z
          .string()
          .meta({ examples: ['st_9f4d3a206b2e4a7e8c91'] })
          .exactOptional(),
        response_mode: z
          .string()
          .meta({ examples: ['query'] })
          .exactOptional(),
        code_challenge: z
          .string()
          .meta({ examples: ['Z_P4EKbGwIkA01e3Y5fp4tMCvn_Ae5nUw7qY7XwkTrQ'] })
          .exactOptional(),
        code_challenge_method: z
          .enum(['plain', 'sha256', 'S256'])
          .meta({ examples: ['S256'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/snippets',
    sValidator(
      'query',
      z.object({
        project_ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] })
          .exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z.string().exactOptional(),
        sort_by: z.enum(['name', 'inserted_at']).exactOptional(),
        sort_order: z.enum(['asc', 'desc']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/snippets/:id',
    sValidator(
      'param',
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          )
          .meta({ examples: ['44444444-4444-4444-8444-444444444444'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/profile', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/projects/:ref/actions',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(0),
          )
          .meta({ examples: [0] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(10),
          )
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/v1/projects/:ref/actions',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/actions/:run_id',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
        run_id: z.string().meta({ examples: ['run_01hq3q9m7y5q7e4a7x2c8m1p4n'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:ref/actions/:run_id/status',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
        run_id: z.string().meta({ examples: ['run_01hq3q9m7y5q7e4a7x2c8m1p4n'] }),
      }),
    ),
    sValidator('json', UpdateRunStatusBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/actions/:run_id/logs',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
        run_id: z.string().meta({ examples: ['run_01hq3q9m7y5q7e4a7x2c8m1p4n'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/api-keys',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        reveal: z
          .string()
          .meta({ examples: ['true'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/api-keys',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        reveal: z
          .string()
          .meta({ examples: ['true'] })
          .exactOptional(),
      }),
    ),
    sValidator('json', CreateApiKeyBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/api-keys/legacy',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/projects/:ref/api-keys/legacy',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    sValidator('query', z.object({ enabled: z.string().meta({ examples: ['true'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/api-keys/:id',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          )
          .meta({ examples: ['22222222-2222-4222-8222-222222222222'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        reveal: z
          .string()
          .meta({ examples: ['true'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref/api-keys/:id',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          )
          .meta({ examples: ['22222222-2222-4222-8222-222222222222'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        reveal: z
          .string()
          .meta({ examples: [true] })
          .exactOptional(),
        was_compromised: z
          .string()
          .meta({ examples: [false] })
          .exactOptional(),
        reason: z
          .string()
          .meta({ examples: ['rotating_key'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:ref/api-keys/:id',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          )
          .meta({ examples: ['22222222-2222-4222-8222-222222222222'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        reveal: z
          .string()
          .meta({ examples: ['true'] })
          .exactOptional(),
      }),
    ),
    sValidator('json', UpdateApiKeyBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/branches',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/branches',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    sValidator('json', CreateBranchBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref/branches',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/branches/:name',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
        name: z.string().meta({ examples: ['preview-login-page'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/custom-hostname',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref/custom-hostname',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    sValidator('query', z.object({ remove_addon: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/custom-hostname/initialize',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    sValidator('json', UpdateCustomHostnameBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/custom-hostname/reverify',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/custom-hostname/activate',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/jit-access',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/projects/:ref/jit-access',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    sValidator('json', JitAccessRequestRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/network-bans/retrieve',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/network-bans/retrieve/enriched',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref/network-bans',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    sValidator('json', RemoveNetworkBanRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/network-restrictions',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:ref/network-restrictions',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    sValidator('json', NetworkRestrictionsPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/network-restrictions/apply',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    sValidator('json', NetworkRestrictionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/network-restrictions/review',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    sValidator('json', NetworkRestrictionsReviewRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/pgsodium',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/projects/:ref/pgsodium',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    sValidator('json', UpdatePgsodiumConfigBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/postgrest',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:ref/postgrest',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    sValidator('json', V1UpdatePostgrestConfigBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:ref',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    sValidator('json', V1UpdateProjectBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/secrets',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/secrets',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    sValidator('json', CreateSecretBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref/secrets',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    sValidator('json', DeleteSecretsBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/ssl-enforcement',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/projects/:ref/ssl-enforcement',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    sValidator('json', SslEnforcementRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/types/typescript',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        included_schemas: z
          .string()
          .default('public')
          .meta({ examples: ['public,auth'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/vanity-subdomain',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref/vanity-subdomain',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/vanity-subdomain/check-availability',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    sValidator('json', VanitySubdomainBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/vanity-subdomain/activate',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    sValidator('json', VanitySubdomainBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/upgrade',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    sValidator('json', UpgradeDatabaseBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/upgrade/eligibility',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/upgrade/status',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        tracking_id: z
          .string()
          .meta({ examples: ['9f4d3a20-6b2e-4a7e-8c91-1d5f3e7a2b4c'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/readonly',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/readonly/temporary-disable',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/read-replicas/setup',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    sValidator('json', SetUpReadReplicaBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/read-replicas/remove',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    sValidator('json', RemoveReadReplicaBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/health',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        services: z
          .union([
            z
              .string()
              .meta({
                description:
                  'Comma-separated list of enums:\n\n- `auth`\n- `db`\n- `db_postgres_user`\n- `pooler`\n- `realtime`\n- `rest`\n- `storage`\n- `pg_bouncer`',
                examples: [['auth,db', 'auth']],
              }),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.enum([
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
              )
              .meta({
                description: 'Array of enums.',
                examples: [['{field}=auth&{field}=db', '{field}=auth']],
              }),
          ])
          .meta({ examples: [['auth,db', 'auth']] }),
        timeout_ms: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(10000),
          )
          .meta({ examples: [2000] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/config/auth/signing-keys/legacy',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/config/auth/signing-keys/legacy',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/config/auth/signing-keys',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/config/auth/signing-keys',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    sValidator('json', CreateSigningKeyBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/config/auth/signing-keys/:id',
    sValidator(
      'param',
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          )
          .meta({ examples: ['33333333-3333-4333-8333-333333333333'] }),
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref/config/auth/signing-keys/:id',
    sValidator(
      'param',
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          )
          .meta({ examples: ['33333333-3333-4333-8333-333333333333'] }),
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:ref/config/auth/signing-keys/:id',
    sValidator(
      'param',
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          )
          .meta({ examples: ['33333333-3333-4333-8333-333333333333'] }),
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    sValidator('json', UpdateSigningKeyBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/config/auth',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:ref/config/auth',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    sValidator('json', UpdateAuthConfigBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/config/auth/third-party-auth',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/config/auth/third-party-auth',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    sValidator('json', CreateThirdPartyAuthBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/config/auth/third-party-auth/:tpa_id',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
        tpa_id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          )
          .meta({ examples: ['88888888-8888-4888-8888-888888888888'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref/config/auth/third-party-auth/:tpa_id',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
        tpa_id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          )
          .meta({ examples: ['88888888-8888-4888-8888-888888888888'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/pause',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/restart',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/restore',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/restore',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/restore/cancel',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/billing/addons',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:ref/billing/addons',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    sValidator('json', ApplyProjectAddonBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref/billing/addons/:addon_variant',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
        addon_variant: z
          .union([
            z.enum([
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
            z.literal('cd_default'),
            z.enum(['pitr_7', 'pitr_14', 'pitr_28']),
            z.literal('ipv4_default'),
          ])
          .meta({ examples: ['pitr_7'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/claim-token',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/claim-token',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref/claim-token',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/advisors/performance',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/advisors/security',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        lint_type: z
          .literal('sql')
          .meta({ examples: ['sql'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/analytics/endpoints/logs.all',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/analytics/endpoints/logs',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        sql: z
          .string()
          .meta({ examples: ['select event_message from edge_logs limit 10'] })
          .exactOptional(),
        lql: z
          .string()
          .meta({ examples: ['s:event_message'] })
          .exactOptional(),
        iso_timestamp_start: z.iso
          .datetime({ offset: true })
          .regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
          )
          .meta({ examples: ['2025-03-01T00:00:00Z'] })
          .exactOptional(),
        iso_timestamp_end: z.iso
          .datetime({ offset: true })
          .regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
          )
          .meta({ examples: ['2025-03-01T23:59:59Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/analytics/endpoints/logs',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    sValidator('json', V1PostProjectLogsBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/analytics/endpoints/usage.api-counts',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        interval: z
          .enum(['15min', '30min', '1hr', '3hr', '1day', '3day', '7day'])
          .meta({ examples: ['1day'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/analytics/endpoints/usage.api-requests-count',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/analytics/endpoints/functions.combined-stats',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        interval: z.enum(['15min', '1hr', '3hr', '1day']).meta({ examples: ['1hr'] }),
        function_id: z.string().meta({ examples: ['3c078cce-ad70-4148-9f37-4da362789053'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/analytics/endpoints/metrics',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/cli/login-role',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    sValidator('json', CreateRoleBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref/cli/login-role',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/database/migrations',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/projects/:ref/database/migrations',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    sValidator('json', V1UpsertMigrationBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/database/migrations',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    sValidator('json', V1CreateMigrationBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref/database/migrations',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        gte: z
          .string()
          .regex(/^\d+$/)
          .meta({ examples: ['20250312000000'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/database/migrations/:version',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
        version: z
          .string()
          .regex(/^\d+$/)
          .meta({ examples: ['20250312000000'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:ref/database/migrations/:version',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
        version: z
          .string()
          .regex(/^\d+$/)
          .meta({ examples: ['20250312000000'] }),
      }),
    ),
    sValidator('json', V1PatchMigrationBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/database/query',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    sValidator('json', V1RunQueryBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/database/query/read-only',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    sValidator('json', V1ReadOnlyQueryBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/database/webhooks/enable',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/database/context',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:ref/database/password',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    sValidator('json', V1UpdatePasswordBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/database/jit',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/projects/:ref/database/jit',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    sValidator('json', UpdateJitAccessBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/database/jit',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    sValidator('json', AuthorizeJitAccessBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/database/jit/list',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/database/jit/invite',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    sValidator('json', InviteExternalUserJitAccessBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/database/jit/invite/accept',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    sValidator('json', AcceptInviteExternalUserJitAccessBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref/database/jit/invite/:invite_id',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
        invite_id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          )
          .meta({ examples: ['55555555-5555-4555-8555-555555555555'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref/database/jit/:user_id',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
        user_id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          )
          .meta({ examples: ['55555555-5555-4555-8555-555555555555'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/database/openapi',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    sValidator('query', z.object({ schema: z.string().default('public').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/functions',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/projects/:ref/functions',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    sValidator('json', BulkUpdateFunctionBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/functions',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        slug: z
          .string()
          .regex(/^[A-Za-z0-9_-]+$/)
          .meta({ examples: ['hello-world'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Hello World'] })
          .exactOptional(),
        verify_jwt: z
          .string()
          .meta({ examples: [true] })
          .exactOptional(),
        import_map: z
          .string()
          .meta({ examples: [false] })
          .exactOptional(),
        entrypoint_path: z
          .string()
          .meta({ examples: ['index.ts'] })
          .exactOptional(),
        import_map_path: z
          .string()
          .meta({ examples: ['import_map.json'] })
          .exactOptional(),
        ezbr_sha256: z
          .string()
          .meta({ examples: ['44c691990518d25498f0fd80cf6631ecf2b58eb9c5eb2a087dd1688f2904dac7'] })
          .exactOptional(),
      }),
    ),
    sValidator('json', V1CreateFunctionBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref/functions',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/functions/deploy',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        slug: z
          .string()
          .regex(/^[A-Za-z][A-Za-z0-9_-]*$/)
          .meta({ examples: ['hello-world'] })
          .exactOptional(),
        bundleOnly: z
          .string()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z
        .object({
          file: z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.file()),
          ),
          metadata: z.object({
            entrypoint_path: z.string(),
            import_map_path: z.string().exactOptional(),
            static_patterns: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .exactOptional(),
            verify_jwt: z.stringbool().exactOptional(),
            name: z.string().exactOptional(),
          }),
        })
        .meta({
          examples: [
            {
              file: ['./supabase/functions/hello-world/index.ts'],
              metadata: { entrypoint_path: 'index.ts', verify_jwt: true, name: 'Hello World' },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/functions/:function_slug',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
        function_slug: z
          .string()
          .regex(/^[A-Za-z0-9_-]+$/)
          .meta({ examples: ['hello-world'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref/functions/:function_slug',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
        function_slug: z
          .string()
          .regex(/^[A-Za-z0-9_-]+$/)
          .meta({ examples: ['hello-world'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:ref/functions/:function_slug',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
        function_slug: z
          .string()
          .regex(/^[A-Za-z0-9_-]+$/)
          .meta({ examples: ['hello-world'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        slug: z
          .string()
          .regex(/^[A-Za-z0-9_-]+$/)
          .meta({ examples: ['hello-world'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Hello World'] })
          .exactOptional(),
        verify_jwt: z
          .string()
          .meta({ examples: [true] })
          .exactOptional(),
        import_map: z
          .string()
          .meta({ examples: [false] })
          .exactOptional(),
        entrypoint_path: z
          .string()
          .meta({ examples: ['index.ts'] })
          .exactOptional(),
        import_map_path: z
          .string()
          .meta({ examples: ['import_map.json'] })
          .exactOptional(),
        ezbr_sha256: z
          .string()
          .meta({ examples: ['44c691990518d25498f0fd80cf6631ecf2b58eb9c5eb2a087dd1688f2904dac7'] })
          .exactOptional(),
      }),
    ),
    sValidator('json', V1UpdateFunctionBodyJsonSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/functions/:function_slug/body',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
        function_slug: z
          .string()
          .regex(/^[A-Za-z0-9_-]+$/)
          .meta({ examples: ['hello-world'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/storage/buckets',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/config/disk',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/config/disk',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    sValidator('json', DiskRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/config/disk/util',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/config/disk/autoscale',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/config/storage',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:ref/config/storage',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    sValidator('json', UpdateStorageConfigBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/config/database/pgbouncer',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/config/database/pooler',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:ref/config/database/pooler',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    sValidator('json', UpdateSupavisorConfigBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/config/database/postgres',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/projects/:ref/config/database/postgres',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    sValidator('json', UpdatePostgresConfigBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:ref/config/database/postgres',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    sValidator('json', UpdatePostgresConfigBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/config/realtime',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:ref/config/realtime',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    sValidator('json', UpdateRealtimeConfigBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/config/realtime/shutdown',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/config/auth/sso/providers',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/config/auth/sso/providers',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    sValidator('json', CreateProviderBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/config/auth/sso/providers/:provider_id',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
        provider_id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          )
          .meta({ examples: ['77777777-7777-4777-8777-777777777777'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/projects/:ref/config/auth/sso/providers/:provider_id',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
        provider_id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          )
          .meta({ examples: ['77777777-7777-4777-8777-777777777777'] }),
      }),
    ),
    sValidator('json', UpdateProviderBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref/config/auth/sso/providers/:provider_id',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
        provider_id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          )
          .meta({ examples: ['77777777-7777-4777-8777-777777777777'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/database/backups',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/database/backups/restore-pitr',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    sValidator('json', V1RestorePitrBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/database/backups/restore-point',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    sValidator('query', z.object({ name: z.string().max(20).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/database/backups/restore-point',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    sValidator('json', V1RestorePointPostBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/database/backups/restore',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    sValidator('json', V1RestoreBackupBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/database/backups/schedule',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:ref/database/backups/schedule',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    sValidator('json', V1UpdateBackupScheduleBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/database/backups/undo',
    sValidator(
      'param',
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    ),
    sValidator('json', V1UndoBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:slug/entitlements',
    sValidator(
      'param',
      z.object({
        slug: z
          .string()
          .regex(/^[\w-]+$/)
          .meta({ examples: ['tsrqponmlkjihgfedcba'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:slug/members',
    sValidator(
      'param',
      z.object({
        slug: z
          .string()
          .regex(/^[\w-]+$/)
          .meta({ examples: ['tsrqponmlkjihgfedcba'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:slug',
    sValidator(
      'param',
      z.object({
        slug: z
          .string()
          .regex(/^[\w-]+$/)
          .meta({ examples: ['tsrqponmlkjihgfedcba'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:slug/project-claim/:token',
    sValidator(
      'param',
      z.object({
        slug: z
          .string()
          .regex(/^[\w-]+$/)
          .meta({ examples: ['tsrqponmlkjihgfedcba'] }),
        token: z.string().meta({ examples: ['0123456789abcdef0123456789abcdef01234567'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:slug/project-claim/:token',
    sValidator(
      'param',
      z.object({
        slug: z
          .string()
          .regex(/^[\w-]+$/)
          .meta({ examples: ['tsrqponmlkjihgfedcba'] }),
        token: z.string().meta({ examples: ['0123456789abcdef0123456789abcdef01234567'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:slug/projects',
    sValidator(
      'param',
      z.object({
        slug: z
          .string()
          .regex(/^[\w-]+$/)
          .meta({ examples: ['tsrqponmlkjihgfedcba'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(9007199254740991),
          )
          .default(0)
          .meta({ examples: [0] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .meta({ examples: [20] })
          .exactOptional(),
        search: z
          .string()
          .meta({ examples: ['acme'] })
          .exactOptional(),
        sort: z
          .enum(['name_asc', 'name_desc', 'created_asc', 'created_desc'])
          .default('name_asc')
          .meta({ examples: ['created_desc'] })
          .exactOptional(),
        statuses: z
          .string()
          .meta({ examples: ['ACTIVE_HEALTHY,INACTIVE'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

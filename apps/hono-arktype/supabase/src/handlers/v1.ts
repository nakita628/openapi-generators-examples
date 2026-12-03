import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        branch_id_or_ref: type(
          type('string')
            .and(/^[a-z]+$/)
            .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters'))
            .describe('Project ref'),
        ).or(
          type('string.uuid').and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/branches/:branch_id_or_ref',
    sValidator(
      'param',
      type({
        branch_id_or_ref: type(
          type('string')
            .and(/^[a-z]+$/)
            .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters'))
            .describe('Project ref'),
        ).or(
          type('string.uuid').and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator('query', type({ 'force?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/branches/:branch_id_or_ref',
    sValidator(
      'param',
      type({
        branch_id_or_ref: type(
          type('string')
            .and(/^[a-z]+$/)
            .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters'))
            .describe('Project ref'),
        ).or(
          type('string.uuid').and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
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
      type({
        branch_id_or_ref: type(
          type('string')
            .and(/^[a-z]+$/)
            .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters'))
            .describe('Project ref'),
        ).or(
          type('string.uuid').and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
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
      type({
        branch_id_or_ref: type(
          type('string')
            .and(/^[a-z]+$/)
            .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters'))
            .describe('Project ref'),
        ).or(
          type('string.uuid').and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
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
      type({
        branch_id_or_ref: type(
          type('string')
            .and(/^[a-z]+$/)
            .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters'))
            .describe('Project ref'),
        ).or(
          type('string.uuid').and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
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
      type({
        branch_id_or_ref: type(
          type('string')
            .and(/^[a-z]+$/)
            .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters'))
            .describe('Project ref'),
        ).or(
          type('string.uuid').and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/branches/:branch_id_or_ref/diff',
    sValidator(
      'param',
      type({
        branch_id_or_ref: type(
          type('string')
            .and(/^[a-z]+$/)
            .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters'))
            .describe('Project ref'),
        ).or(
          type('string.uuid').and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator('query', type({ 'included_schemas?': 'string', 'pgdelta?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/projects', (c) => { throw new Error('Not implemented') })
  .post('/v1/projects', sValidator('json', V1CreateProjectBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/projects/available-regions',
    sValidator(
      'query',
      type({
        organization_slug: 'string',
        'continent?': "'NA' | 'SA' | 'EU' | 'AF' | 'AS' | 'OC' | 'AN'",
        'desired_instance_size?': type.enumerated(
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
      type({
        client_id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        response_type: "'code' | 'token' | 'id_token token'",
        redirect_uri: 'string',
        'scope?': 'string',
        'state?': 'string',
        'response_mode?': 'string',
        'code_challenge?': 'string',
        'code_challenge_method?': "'plain' | 'sha256' | 'S256'",
        'organization_slug?': type('string').and(/^[\w-]+$/),
        'project_ref?': type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        'target_flow?': 'string',
        'resource?': 'string.url',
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
      type({
        project_ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        client_id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        response_type: "'code' | 'token' | 'id_token token'",
        redirect_uri: 'string',
        'state?': 'string',
        'response_mode?': 'string',
        'code_challenge?': 'string',
        'code_challenge_method?': "'plain' | 'sha256' | 'S256'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/snippets',
    sValidator(
      'query',
      type({
        'project_ref?': type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        'cursor?': 'string',
        'limit?': 'string',
        'sort_by?': "'name' | 'inserted_at'",
        'sort_order?': "'asc' | 'desc'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/snippets/:id',
    sValidator(
      'param',
      type({
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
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
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 0'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 10'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/v1/projects/:ref/actions',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/actions/:run_id',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        run_id: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:ref/actions/:run_id/status',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        run_id: 'string',
      }),
    ),
    sValidator('json', UpdateRunStatusBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/actions/:run_id/logs',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        run_id: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/api-keys',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    sValidator('query', type({ 'reveal?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/api-keys',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    sValidator('query', type({ 'reveal?': 'string' })),
    sValidator('json', CreateApiKeyBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/api-keys/legacy',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/projects/:ref/api-keys/legacy',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    sValidator('query', type({ enabled: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/api-keys/:id',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      }),
    ),
    sValidator('query', type({ 'reveal?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref/api-keys/:id',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      }),
    ),
    sValidator(
      'query',
      type({ 'reveal?': 'string', 'was_compromised?': 'string', 'reason?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:ref/api-keys/:id',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      }),
    ),
    sValidator('query', type({ 'reveal?': 'string' })),
    sValidator('json', UpdateApiKeyBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/branches',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/branches',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    sValidator('json', CreateBranchBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref/branches',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/branches/:name',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        name: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/custom-hostname',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref/custom-hostname',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    sValidator('query', type({ 'remove_addon?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/custom-hostname/initialize',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    sValidator('json', UpdateCustomHostnameBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/custom-hostname/reverify',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/custom-hostname/activate',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/jit-access',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/projects/:ref/jit-access',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    sValidator('json', JitAccessRequestRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/network-bans/retrieve',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/network-bans/retrieve/enriched',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref/network-bans',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    sValidator('json', RemoveNetworkBanRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/network-restrictions',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:ref/network-restrictions',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    sValidator('json', NetworkRestrictionsPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/network-restrictions/apply',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    sValidator('json', NetworkRestrictionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/network-restrictions/review',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    sValidator('json', NetworkRestrictionsReviewRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/pgsodium',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/projects/:ref/pgsodium',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    sValidator('json', UpdatePgsodiumConfigBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/postgrest',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:ref/postgrest',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    sValidator('json', V1UpdatePostgrestConfigBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:ref',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    sValidator('json', V1UpdateProjectBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/secrets',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/secrets',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    sValidator('json', CreateSecretBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref/secrets',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    sValidator('json', DeleteSecretsBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/ssl-enforcement',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/projects/:ref/ssl-enforcement',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    sValidator('json', SslEnforcementRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/types/typescript',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    sValidator('query', type({ 'included_schemas?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/vanity-subdomain',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref/vanity-subdomain',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/vanity-subdomain/check-availability',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    sValidator('json', VanitySubdomainBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/vanity-subdomain/activate',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    sValidator('json', VanitySubdomainBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/upgrade',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    sValidator('json', UpgradeDatabaseBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/upgrade/eligibility',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/upgrade/status',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    sValidator('query', type({ 'tracking_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/readonly',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/readonly/temporary-disable',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/read-replicas/setup',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    sValidator('json', SetUpReadReplicaBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/read-replicas/remove',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    sValidator('json', RemoveReadReplicaBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/health',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        services: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').describe(
              'Comma-separated list of enums:\n\n- `auth`\n- `db`\n- `db_postgres_user`\n- `pooler`\n- `realtime`\n- `rest`\n- `storage`\n- `pg_bouncer`',
            ),
            type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  "'auth' | 'db' | 'db_postgres_user' | 'pooler' | 'realtime' | 'rest' | 'storage' | 'pg_bouncer'",
                ).array(),
              )
              .describe('Array of enums.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'timeout_ms?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 10000'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/config/auth/signing-keys/legacy',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/config/auth/signing-keys/legacy',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/config/auth/signing-keys',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/config/auth/signing-keys',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    sValidator('json', CreateSigningKeyBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/config/auth/signing-keys/:id',
    sValidator(
      'param',
      type({
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref/config/auth/signing-keys/:id',
    sValidator(
      'param',
      type({
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:ref/config/auth/signing-keys/:id',
    sValidator(
      'param',
      type({
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    sValidator('json', UpdateSigningKeyBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/config/auth',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:ref/config/auth',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    sValidator('json', UpdateAuthConfigBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/config/auth/third-party-auth',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/config/auth/third-party-auth',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    sValidator('json', CreateThirdPartyAuthBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/config/auth/third-party-auth/:tpa_id',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        tpa_id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref/config/auth/third-party-auth/:tpa_id',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        tpa_id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/pause',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/restart',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/restore',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/restore',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/restore/cancel',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/billing/addons',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:ref/billing/addons',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    sValidator('json', ApplyProjectAddonBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref/billing/addons/:addon_variant',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        addon_variant: type(
          type(
            type(
              type.enumerated(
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
              ),
            ).or("'cd_default'"),
          ).or("'pitr_7' | 'pitr_14' | 'pitr_28'"),
        ).or("'ipv4_default'"),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/claim-token',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/claim-token',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref/claim-token',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/advisors/performance',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/advisors/security',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    sValidator('query', type({ 'lint_type?': "'sql'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/analytics/endpoints/logs.all',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/analytics/endpoints/logs',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'sql?': 'string',
        'lql?': 'string',
        'iso_timestamp_start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).and(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
        ),
        'iso_timestamp_end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).and(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/analytics/endpoints/logs',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    sValidator('json', V1PostProjectLogsBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/analytics/endpoints/usage.api-counts',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    sValidator(
      'query',
      type({ 'interval?': "'15min' | '30min' | '1hr' | '3hr' | '1day' | '3day' | '7day'" }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/analytics/endpoints/usage.api-requests-count',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/analytics/endpoints/functions.combined-stats',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    sValidator(
      'query',
      type({ interval: "'15min' | '1hr' | '3hr' | '1day'", function_id: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/analytics/endpoints/metrics',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/cli/login-role',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    sValidator('json', CreateRoleBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref/cli/login-role',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/database/migrations',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/projects/:ref/database/migrations',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    sValidator('header', type({ 'idempotency-key?': 'string' })),
    sValidator('json', V1UpsertMigrationBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/database/migrations',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    sValidator('header', type({ 'idempotency-key?': 'string' })),
    sValidator('json', V1CreateMigrationBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref/database/migrations',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    sValidator('query', type({ gte: type('string').and(/^\d+$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/database/migrations/:version',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        version: type('string').and(/^\d+$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:ref/database/migrations/:version',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        version: type('string').and(/^\d+$/),
      }),
    ),
    sValidator('json', V1PatchMigrationBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/database/query',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    sValidator('json', V1RunQueryBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/database/query/read-only',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    sValidator('json', V1ReadOnlyQueryBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/database/webhooks/enable',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/database/context',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:ref/database/password',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    sValidator('json', V1UpdatePasswordBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/database/jit',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/projects/:ref/database/jit',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    sValidator('json', UpdateJitAccessBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/database/jit',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    sValidator('json', AuthorizeJitAccessBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/database/jit/list',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/database/jit/invite',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    sValidator('json', InviteExternalUserJitAccessBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/database/jit/invite/accept',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    sValidator('json', AcceptInviteExternalUserJitAccessBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref/database/jit/invite/:invite_id',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        invite_id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref/database/jit/:user_id',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        user_id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/database/openapi',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    sValidator('query', type({ 'schema?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/functions',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/projects/:ref/functions',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    sValidator('json', BulkUpdateFunctionBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/functions',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'slug?': type('string').and(/^[A-Za-z0-9_-]+$/),
        'name?': 'string',
        'verify_jwt?': 'string',
        'import_map?': 'string',
        'entrypoint_path?': 'string',
        'import_map_path?': 'string',
        'ezbr_sha256?': 'string',
      }),
    ),
    sValidator('json', V1CreateFunctionBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref/functions',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/functions/deploy',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    sValidator(
      'query',
      type({ 'slug?': type('string').and(/^[A-Za-z][A-Za-z0-9_-]*$/), 'bundleOnly?': 'string' }),
    ),
    sValidator(
      'form',
      type({
        file: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('File[]'),
        metadata: type({
          entrypoint_path: 'string',
          'import_map_path?': 'string',
          'static_patterns?': type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
          'verify_jwt?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
            (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
          'name?': 'string',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/functions/:function_slug',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        function_slug: type('string').and(/^[A-Za-z0-9_-]+$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref/functions/:function_slug',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        function_slug: type('string').and(/^[A-Za-z0-9_-]+$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:ref/functions/:function_slug',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        function_slug: type('string').and(/^[A-Za-z0-9_-]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'slug?': type('string').and(/^[A-Za-z0-9_-]+$/),
        'name?': 'string',
        'verify_jwt?': 'string',
        'import_map?': 'string',
        'entrypoint_path?': 'string',
        'import_map_path?': 'string',
        'ezbr_sha256?': 'string',
      }),
    ),
    sValidator('json', V1UpdateFunctionBodyJsonSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/functions/:function_slug/body',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        function_slug: type('string').and(/^[A-Za-z0-9_-]+$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/storage/buckets',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/config/disk',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/config/disk',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    sValidator('json', DiskRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/config/disk/util',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/config/disk/autoscale',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/config/storage',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:ref/config/storage',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    sValidator('json', UpdateStorageConfigBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/config/database/pgbouncer',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/config/database/pooler',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:ref/config/database/pooler',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    sValidator('json', UpdateSupavisorConfigBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/config/database/postgres',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/projects/:ref/config/database/postgres',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    sValidator('json', UpdatePostgresConfigBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:ref/config/database/postgres',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    sValidator('json', UpdatePostgresConfigBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/config/realtime',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:ref/config/realtime',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    sValidator('json', UpdateRealtimeConfigBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/config/realtime/shutdown',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/config/auth/sso/providers',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/config/auth/sso/providers',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    sValidator('json', CreateProviderBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/config/auth/sso/providers/:provider_id',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        provider_id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/projects/:ref/config/auth/sso/providers/:provider_id',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        provider_id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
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
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        provider_id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/database/backups',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/database/backups/restore-pitr',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    sValidator('json', V1RestorePitrBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/database/backups/restore-point',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'name?': type('string').narrow(
          (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/database/backups/restore-point',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    sValidator('json', V1RestorePointPostBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/database/backups/restore',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    sValidator('json', V1RestoreBackupBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/database/backups/schedule',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:ref/database/backups/schedule',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    sValidator('json', V1UpdateBackupScheduleBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/database/backups/undo',
    sValidator(
      'param',
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    ),
    sValidator('json', V1UndoBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:slug/entitlements',
    sValidator('param', type({ slug: type('string').and(/^[\w-]+$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:slug/members',
    sValidator('param', type({ slug: type('string').and(/^[\w-]+$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:slug',
    sValidator('param', type({ slug: type('string').and(/^[\w-]+$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:slug/project-claim/:token',
    sValidator('param', type({ slug: type('string').and(/^[\w-]+$/), token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:slug/project-claim/:token',
    sValidator('param', type({ slug: type('string').and(/^[\w-]+$/), token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:slug/projects',
    sValidator('param', type({ slug: type('string').and(/^[\w-]+$/) })),
    sValidator(
      'query',
      type({
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9007199254740991'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'search?': 'string',
        'sort?': "'name_asc' | 'name_desc' | 'created_asc' | 'created_desc'",
        'statuses?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
